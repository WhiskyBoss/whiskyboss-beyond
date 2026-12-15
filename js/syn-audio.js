/* Copyright (c) WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond #1004 - Synesthesia. */
/* WebAudio engine. The AudioContext is created lazily on a user gesture and
   every entry point degrades to a silent recorder when WebAudio is absent
   (jsdom, older browsers), so painting and logic keep working without sound. */
;(function () {
'use strict';
var root = (typeof window !== 'undefined') ? window : globalThis;
var WB = root.WB || (root.WB = { logic: {} });
WB.logic = WB.logic || {};
var S = WB.logic.synesthesia = WB.logic.synesthesia || {};
S.data = S.data || {};
function T() { return S.theory; }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function isNum(v) { return typeof v === 'number' && isFinite(v); }

function audioContextCtor() {
  if (typeof AudioContext !== 'undefined') return AudioContext;
  if (root && typeof root.AudioContext !== 'undefined') return root.AudioContext;
  if (root && typeof root.webkitAudioContext !== 'undefined') return root.webkitAudioContext;
  return null;
}
function isAudioSupported() { return !!audioContextCtor(); }

function createAudioEngine(options) {
  var opts = options || {};
  var ctx = null;
  var master = null, compressor = null, analyser = null;
  var delayNode = null, delayGain = null, delayFeedback = null, delayFilter = null;
  var reverbNode = null, reverbGain = null;
  var chorusDelay = null, chorusGain = null, chorusLfo = null, chorusDepth = null;
  var voices = [];
  var silentLog = [];
  var schedulerTimer = null;
  var scheduled = null;
  var volume = clamp(isNum(opts.volume) ? opts.volume : 0.8, 0, 1);
  var temperamentIndex = isNum(opts.temperamentIndex) ? opts.temperamentIndex : 0;
  var effects = null;
  var disposed = false;

  function ensureContext() {
    if (ctx) {
      if (ctx.state === 'suspended' && ctx.resume) {
        try { ctx.resume(); } catch (e) { /* ignore */ }
      }
      return ctx;
    }
    var Ctor = audioContextCtor();
    if (!Ctor) return null;
    try {
      ctx = new Ctor();
    } catch (e) {
      ctx = null;
      return null;
    }
    buildGraph();
    return ctx;
  }
  function makeImpulse(decaySec, wet) {
    var rate = ctx.sampleRate || 44100;
    var length = Math.max(1, Math.floor(rate * clamp(decaySec, 0.1, 8)));
    var buffer = ctx.createBuffer(2, length, rate);
    var rand = T().rng(1234567);
    for (var ch = 0; ch < 2; ch++) {
      var data = buffer.getChannelData(ch);
      for (var i = 0; i < length; i++) {
        var t = i / length;
        data[i] = (rand() * 2 - 1) * Math.pow(1 - t, 2.4) * (0.4 + wet);
      }
    }
    return buffer;
  }
  function buildGraph() {
    master = ctx.createGain();
    master.gain.value = volume;
    if (ctx.createDynamicsCompressor) {
      compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -18;
      compressor.knee.value = 24;
      compressor.ratio.value = 8;
      compressor.attack.value = 0.004;
      compressor.release.value = 0.24;
      master.connect(compressor);
      compressor.connect(ctx.destination);
    } else {
      master.connect(ctx.destination);
    }
    if (ctx.createAnalyser) {
      analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      master.connect(analyser);
    }
    /* Feedback delay send. */
    delayNode = ctx.createDelay(2);
    delayNode.delayTime.value = 0.375;
    delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.32;
    delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 3200;
    delayGain = ctx.createGain();
    delayGain.gain.value = 0.5;
    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayNode.connect(delayGain);
    delayGain.connect(master);
    /* Generated-impulse reverb send. */
    if (ctx.createConvolver) {
      reverbNode = ctx.createConvolver();
      reverbNode.buffer = makeImpulse(2.8, 0.5);
      reverbGain = ctx.createGain();
      reverbGain.gain.value = 0.55;
      reverbNode.connect(reverbGain);
      reverbGain.connect(master);
    }
    /* Chorus: modulated short delay. */
    chorusDelay = ctx.createDelay(0.05);
    chorusDelay.delayTime.value = 0.018;
    chorusGain = ctx.createGain();
    chorusGain.gain.value = 0.35;
    chorusDelay.connect(chorusGain);
    chorusGain.connect(master);
    if (ctx.createOscillator && ctx.createGain) {
      chorusLfo = ctx.createOscillator();
      chorusLfo.frequency.value = 0.6;
      chorusDepth = ctx.createGain();
      chorusDepth.gain.value = 0.004;
      chorusLfo.connect(chorusDepth);
      chorusDepth.connect(chorusDelay.delayTime);
      try { chorusLfo.start(); } catch (e) { /* ignore */ }
    }
    if (effects) applyEffects(effects);
  }
  function applyEffects(preset) {
    effects = preset;
    if (!ctx || !preset) return;
    if (delayFeedback) delayFeedback.gain.value = clamp(preset.feedback, 0, 0.85);
    if (delayFilter) delayFilter.frequency.value = clamp(preset.filterHz, 200, 12000);
    if (reverbGain) reverbGain.gain.value = clamp(preset.wet, 0, 1);
    if (chorusGain) chorusGain.gain.value = clamp(preset.chorusDepth * 0.6, 0, 0.8);
    if (reverbNode && ctx.createConvolver) {
      try { reverbNode.buffer = makeImpulse(preset.decaySec, preset.wet); }
      catch (e) { /* keep old impulse */ }
    }
  }
  function setEffectsPreset(index) {
    var preset = T().effectsPreset(index);
    applyEffects(preset);
    return preset;
  }
  function setVolume(v) {
    volume = clamp(v, 0, 1);
    if (master && ctx) {
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.03);
    }
    return volume;
  }
  function now() { return ctx ? ctx.currentTime : 0; }

  function playNote(event, instrumentPreset, when) {
    var ev = event || {};
    var midi = clamp(Math.round(ev.midi || 60), 12, 120);
    var preset = instrumentPreset || T().instrument(ev.instrumentIndex || 0);
    var startAt = isNum(when) ? when : now();
    var durationSec = isNum(ev.durationSec) ? ev.durationSec :
      clamp((ev.durationBeats || 0.5) * 0.5, 0.08, 6);
    silentLog.push({ midi: midi, velocity: ev.velocity || 0.7,
      role: ev.role || 'paint', at: startAt, preset: preset ? preset.name : null });
    if (silentLog.length > 600) silentLog.shift();
    if (!ctx || disposed) return { silent: true, midi: midi, preset: preset };
    if (ev.role === 'percussion') return playDrum(ev, startAt);
    var t = startAt;
    var freq = T().midiToFreq(midi, temperamentIndex);
    var velocity = clamp(ev.velocity || 0.7, 0.03, 1);
    var voiceGain = ctx.createGain();
    var peak = velocity * (ev.role === 'pad' ? 0.16 : 0.3);
    var attack = Math.max(0.002, preset.attack);
    var decay = Math.max(0.02, preset.decay);
    var sustainLevel = Math.max(0.0001, peak * preset.sustain);
    var release = Math.max(0.03, preset.release);
    var noteEnd = t + Math.max(durationSec, attack + decay + 0.05);
    voiceGain.gain.setValueAtTime(0.0001, t);
    voiceGain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + attack);
    voiceGain.gain.exponentialRampToValueAtTime(sustainLevel, t + attack + decay);
    voiceGain.gain.setValueAtTime(sustainLevel, noteEnd);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, noteEnd + release);

    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    var cutoff = clamp(isNum(ev.cutoffHz) ? ev.cutoffHz : preset.cutoffHz, 80, 14000);
    filter.frequency.setValueAtTime(cutoff, t);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(120, cutoff * 0.45), t + attack + decay + durationSec * 0.5);
    filter.Q.value = clamp(preset.q, 0.3, 14);

    var panner = null;
    if (ctx.createStereoPanner) {
      panner = ctx.createStereoPanner();
      panner.pan.value = clamp(ev.pan || 0, -1, 1);
    }
    var out = panner || voiceGain;
    filter.connect(voiceGain);
    if (panner) voiceGain.connect(panner);
    out.connect(master);
    /* Sends scaled by the preset. */
    if (delayNode && preset.delaySend > 0.01) {
      var dSend = ctx.createGain();
      dSend.gain.value = preset.delaySend * 0.7;
      out.connect(dSend); dSend.connect(delayNode);
    }
    if (reverbNode && preset.reverbSend > 0.01) {
      var rSend = ctx.createGain();
      rSend.gain.value = preset.reverbSend * 0.8;
      out.connect(rSend); rSend.connect(reverbNode);
    }
    if (chorusDelay && preset.chorusSend > 0.01) {
      var cSend = ctx.createGain();
      cSend.gain.value = preset.chorusSend * 0.5;
      out.connect(cSend); cSend.connect(chorusDelay);
    }
    var osc = ctx.createOscillator();
    osc.type = ev.waveform && ev.role === 'paint' && preset.family === 'pad' ?
      preset.waveform : preset.waveform;
    osc.frequency.setValueAtTime(freq, t);
    if (preset.glideSec > 0.01) {
      osc.frequency.setValueAtTime(freq * Math.pow(2, -2 / 12), t);
      osc.frequency.exponentialRampToValueAtTime(freq, t + preset.glideSec);
    }
    if (isNum(ev.bendSemis) && ev.bendSemis !== 0) {
      osc.frequency.exponentialRampToValueAtTime(
        freq * Math.pow(2, ev.bendSemis / 12), t + Math.min(0.4, durationSec));
    }
    osc.detune.value = preset.detuneCents;
    osc.connect(filter);
    var sub = null, subGainNode = null;
    if (preset.subGain > 0.02) {
      sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.value = freq / 2;
      subGainNode = ctx.createGain();
      subGainNode.gain.value = preset.subGain * 0.6;
      sub.connect(subGainNode);
      subGainNode.connect(filter);
    }
    var lfo = null, lfoGain = null;
    if (preset.vibratoCents > 0.5) {
      lfo = ctx.createOscillator();
      lfo.frequency.value = preset.vibratoHz;
      lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(0, t);
      lfoGain.gain.linearRampToValueAtTime(preset.vibratoCents, t + 0.35);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.detune);
    }
    var stopAt = noteEnd + release + 0.1;
    try { osc.start(t); osc.stop(stopAt); } catch (e) { /* ignore */ }
    if (sub) { try { sub.start(t); sub.stop(stopAt); } catch (e) { /* ignore */ } }
    if (lfo) { try { lfo.start(t); lfo.stop(stopAt); } catch (e) { /* ignore */ } }
    var voice = { osc: osc, sub: sub, lfo: lfo, gain: voiceGain, stopAt: stopAt, midi: midi };
    voices.push(voice);
    voices = voices.filter(function (v) { return v.stopAt > ctx.currentTime; });
    if (osc.addEventListener) {
      osc.addEventListener('ended', function () {
        voices = voices.filter(function (v) { return v !== voice; });
      });
    }
    return { silent: false, midi: midi, preset: preset, stopAt: stopAt };
  }
  function playDrum(event, when) {
    var t = isNum(when) ? when : now();
    var voiceCode = isNum(event.drumVoice) ? event.drumVoice :
      (event.midi <= 38 ? 0 : event.midi <= 42 ? 1 : event.midi <= 46 ? 2 : 3);
    var velocity = clamp(event.velocity || 0.7, 0.03, 1);
    if (!ctx) return { silent: true, drumVoice: voiceCode };
    if (voiceCode === 0) { /* kick: pitch-dropping sine */
      var osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(150, t);
      osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
      g.gain.setValueAtTime(velocity * 0.9, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
      osc.connect(g); g.connect(master);
      try { osc.start(t); osc.stop(t + 0.32); } catch (e) { /* ignore */ }
      return { silent: false, drumVoice: 0 };
    }
    /* noise-based snare / hat / shaker */
    var rate = ctx.sampleRate || 44100;
    var dur = voiceCode === 1 ? 0.18 : voiceCode === 2 ? 0.05 : 0.09;
    var buffer = ctx.createBuffer(1, Math.floor(rate * dur), rate);
    var data = buffer.getChannelData(0);
    var rand = T().rng(9000 + voiceCode);
    for (var i = 0; i < data.length; i++) {
      data[i] = (rand() * 2 - 1) * Math.pow(1 - i / data.length, 1.6);
    }
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    var filter = ctx.createBiquadFilter();
    filter.type = voiceCode === 1 ? 'bandpass' : 'highpass';
    filter.frequency.value = voiceCode === 1 ? 1800 : 7000;
    var gain = ctx.createGain();
    gain.gain.value = velocity * (voiceCode === 1 ? 0.55 : 0.3);
    src.connect(filter); filter.connect(gain); gain.connect(master);
    if (reverbNode && voiceCode === 1) {
      var send = ctx.createGain();
      send.gain.value = 0.25;
      gain.connect(send); send.connect(reverbNode);
    }
    try { src.start(t); } catch (e) { /* ignore */ }
    return { silent: false, drumVoice: voiceCode };
  }
  function playChord(notes, instrumentPreset, options) {
    var o = options || {};
    var base = isNum(o.when) ? o.when : now();
    var strum = isNum(o.strumSec) ? o.strumSec : 0.035;
    return (notes || []).map(function (midi, i) {
      return playNote({ midi: midi, velocity: o.velocity || 0.65,
        durationBeats: o.durationBeats || 2, role: o.role || 'chord',
        pan: clamp((i - (notes.length - 1) / 2) / 4, -0.8, 0.8) },
        instrumentPreset, base + i * strum);
    });
  }
  function playBrushNoise(speed, hue) {
    silentLog.push({ midi: null, role: 'brush', speed: speed, hue: hue, at: now() });
    if (!ctx) return { silent: true };
    var rate = ctx.sampleRate || 44100;
    var dur = 0.09;
    var buffer = ctx.createBuffer(1, Math.floor(rate * dur), rate);
    var data = buffer.getChannelData(0);
    var rand = T().rng(Math.floor((hue || 0) * 10 + (speed || 0)));
    for (var i = 0; i < data.length; i++) {
      data[i] = (rand() * 2 - 1) * (1 - i / data.length);
    }
    var src = ctx.createBufferSource();
    src.buffer = buffer;
    var filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = clamp(500 + (speed || 0) * 2 + (hue || 0) * 6, 300, 9000);
    filter.Q.value = 1.4;
    var gain = ctx.createGain();
    gain.gain.value = clamp(0.02 + (speed || 0) / 9000, 0.02, 0.16);
    src.connect(filter); filter.connect(gain); gain.connect(master);
    try { src.start(); } catch (e) { /* ignore */ }
    return { silent: false };
  }
  function metronomeClick(accent, when) {
    return playNote({ midi: accent ? 96 : 88, velocity: accent ? 0.5 : 0.32,
      durationBeats: 0.12, role: 'click' },
      { name: 'click', waveform: 'sine', attack: 0.001, decay: 0.05,
        sustain: 0, release: 0.05, cutoffHz: 6000, q: 1, detuneCents: 0,
        subGain: 0, vibratoHz: 5, vibratoCents: 0, glideSec: 0,
        delaySend: 0, reverbSend: 0.1, chorusSend: 0, family: 'percussion' },
      when);
  }
  /* Lookahead scheduler: converts beat-stamped events to audio time. In
     silent mode it still walks the timeline with timers so the UI playhead
     and tests observe the same sequence. */
  function scheduleEvents(events, options) {
    stopScheduler();
    var o = options || {};
    var tempoBpm = clamp(o.tempoBpm || 96, 30, 300);
    var secPerBeat = 60 / tempoBpm;
    var loopBeats = isNum(o.loopBeats) ? o.loopBeats : 0;
    var sorted = (events || []).slice().sort(function (a, b) {
      return (a.beat || 0) - (b.beat || 0);
    });
    var startedAt = ctx ? ctx.currentTime + 0.08 : Date.now() / 1000;
    var cursor = 0, cycle = 0, fired = [];
    scheduled = { events: sorted, tempoBpm: tempoBpm, loopBeats: loopBeats,
      startedAt: startedAt, fired: fired, playing: true };
    function horizon() {
      return (ctx ? ctx.currentTime : Date.now() / 1000) + 0.22;
    }
    function tick() {
      if (!scheduled || !scheduled.playing) return;
      var until = horizon();
      var guard = 0;
      while (guard++ < 500) {
        if (cursor >= sorted.length) {
          if (loopBeats > 0) { cursor = 0; cycle++; }
          else { stopScheduler(); if (o.onEnd) o.onEnd(fired); return; }
        }
        var ev = sorted[cursor];
        var beatTime = startedAt + (cycle * loopBeats + (ev.beat || 0)) * secPerBeat;
        if (beatTime > until) break;
        var preset = o.instrumentFor ? o.instrumentFor(ev) :
          T().instrument(isNum(ev.instrumentIndex) ? ev.instrumentIndex :
            (isNum(o.instrumentIndex) ? o.instrumentIndex : 0));
        var withDur = Object.assign({}, ev, {
          durationSec: clamp((ev.durationBeats || 0.5) * secPerBeat, 0.06, 8)
        });
        playNote(withDur, preset, ctx ? Math.max(beatTime, ctx.currentTime) : beatTime);
        fired.push(ev);
        if (o.onEvent) {
          try { o.onEvent(ev, beatTime); } catch (e) { /* UI callback guard */ }
        }
        cursor++;
      }
      if (o.onTick) {
        var elapsedBeats = ((ctx ? ctx.currentTime : Date.now() / 1000) - startedAt) / secPerBeat;
        try { o.onTick(loopBeats > 0 ? elapsedBeats % loopBeats : elapsedBeats); }
        catch (e) { /* ignore */ }
      }
    }
    tick();
    if (typeof setInterval !== 'undefined') {
      schedulerTimer = setInterval(tick, 47);
    }
    return scheduled;
  }
  function stopScheduler() {
    if (schedulerTimer !== null && typeof clearInterval !== 'undefined') {
      clearInterval(schedulerTimer);
    }
    schedulerTimer = null;
    if (scheduled) scheduled.playing = false;
  }
  function stopAll() {
    stopScheduler();
    if (ctx) {
      var t = ctx.currentTime;
      voices.forEach(function (v) {
        try {
          v.gain.gain.cancelScheduledValues(t);
          v.gain.gain.setTargetAtTime(0.0001, t, 0.03);
          v.osc.stop(t + 0.15);
          if (v.sub) v.sub.stop(t + 0.15);
          if (v.lfo) v.lfo.stop(t + 0.15);
        } catch (e) { /* already stopped */ }
      });
    }
    voices = [];
  }
  function analyserLevel() {
    if (!analyser || !ctx) return 0;
    try {
      var data = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(data);
      var sum = 0;
      for (var i = 0; i < data.length; i++) sum += data[i];
      return clamp(sum / data.length / 160, 0, 1);
    } catch (e) { return 0; }
  }
  function dispose() {
    disposed = true;
    stopAll();
    if (chorusLfo) { try { chorusLfo.stop(); } catch (e) { /* ignore */ } }
    if (ctx && ctx.close) {
      try { ctx.close(); } catch (e) { /* ignore */ }
    }
    ctx = null;
  }
  return {
    ensureContext: ensureContext, isSupported: isAudioSupported,
    isRunning: function () { return !!ctx && ctx.state === 'running'; },
    hasContext: function () { return !!ctx; },
    state: function () { return ctx ? ctx.state : 'silent'; },
    now: now, playNote: playNote, playChord: playChord, playDrum: playDrum,
    playBrushNoise: playBrushNoise, metronomeClick: metronomeClick,
    scheduleEvents: scheduleEvents, stopScheduler: stopScheduler,
    stopAll: stopAll, setVolume: setVolume,
    getVolume: function () { return volume; },
    setEffectsPreset: setEffectsPreset,
    setDelayBeats: function (beats, tempoBpm) {
      if (delayNode) {
        delayNode.delayTime.value = clamp(beats * 60 / clamp(tempoBpm || 96, 30, 300), 0.02, 1.9);
      }
    },
    setTemperament: function (index) { temperamentIndex = index; },
    analyserLevel: analyserLevel, dispose: dispose,
    silentLog: silentLog,
    activeVoices: function () { return voices.length; },
    isPlaying: function () { return !!(scheduled && scheduled.playing); }
  };
}

S.audio = { createAudioEngine: createAudioEngine, isAudioSupported: isAudioSupported };
if (!S.createAudioEngine) S.createAudioEngine = createAudioEngine;
})();
