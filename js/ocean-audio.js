// WhiskyBoss Beyond — Ocean of Data (site #1004)
// Copyright © WhiskyBoss, All Rights Reserved.
// ocean-audio.js — WebAudio sea sounds: waves, creature calls (from the
// creature.call MIDI notes in the data), beacon chimes, storm rumble.
// Fully guarded: no AudioContext (jsdom / old browser) => silent no-ops.
'use strict';
(function () {
  var root = (typeof window !== 'undefined' ? window : globalThis);
  var WB = root.WB || {};
  root.WB = WB;
  WB.oceanAudio = WB.oceanAudio || {};

  var ctx = null, master = null, waveNodes = null, muted = false;

  function ensureCtx() {
    if (ctx) return ctx;
    try {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.5;
      master.connect(ctx.destination);
    } catch (e) { ctx = null; }
    return ctx;
  }
  function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function tone(freq, when, dur, type, gainVal) {
    if (!ensureCtx()) return false;
    try {
      var osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(gainVal || 0.18, when + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(g); g.connect(master);
      osc.start(when); osc.stop(when + dur + 0.05);
      return true;
    } catch (e) { return false; }
  }
  // Guardian creature call: plays its 5 data-driven notes as a little phrase.
  function creatureCall(creature) {
    if (!creature || !creature.call || !ensureCtx()) return false;
    var t0 = ctx.currentTime + 0.03;
    creature.call.forEach(function (m, i) {
      tone(midiHz(m), t0 + i * 0.22, 0.34, 'sine', 0.16);
      tone(midiHz(m) * 2, t0 + i * 0.22, 0.2, 'triangle', 0.05);
    });
    return true;
  }
  // Region anthem: the sea's note scale from ocean-data-regions.
  function regionAnthem(region) {
    if (!region || !region.notes || !ensureCtx()) return false;
    var t0 = ctx.currentTime + 0.03;
    region.notes.forEach(function (m, i) {
      tone(midiHz(m), t0 + i * 0.3, 0.55, 'triangle', 0.13);
    });
    return true;
  }
  function beaconChime(entry) {
    if (!ensureCtx()) return false;
    var base = entry && entry.region && entry.region.notes ? entry.region.notes[0] : 69;
    var t0 = ctx.currentTime + 0.02;
    tone(midiHz(base + 12), t0, 0.7, 'sine', 0.12);
    tone(midiHz(base + 19), t0 + 0.18, 0.9, 'sine', 0.09);
    return true;
  }
  function treasureFanfare() {
    if (!ensureCtx()) return false;
    var t0 = ctx.currentTime + 0.02;
    [60, 64, 67, 72, 76, 79].forEach(function (m, i) {
      tone(midiHz(m), t0 + i * 0.13, 0.5, 'triangle', 0.16);
    });
    return true;
  }
  function stormRumble(intensity) {
    if (!ensureCtx()) return false;
    var t0 = ctx.currentTime + 0.02;
    tone(46 + (intensity || 0.5) * 22, t0, 1.6, 'sawtooth', 0.05 + (intensity || 0.5) * 0.08);
    tone(31, t0 + 0.1, 1.9, 'sine', 0.12);
    return true;
  }
  // Looping filtered-noise waves; intensity follows storm/day state.
  function startWaves() {
    if (!ensureCtx() || waveNodes) return !!waveNodes;
    try {
      var len = ctx.sampleRate * 3;
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var ch = buf.getChannelData(0), last = 0;
      for (var i = 0; i < len; i++) {
        var white = Math.random() * 2 - 1;
        last = (last + 0.03 * white) / 1.03;
        ch[i] = last * 3.2;
      }
      var src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      var filter = ctx.createBiquadFilter();
      filter.type = 'lowpass'; filter.frequency.value = 520;
      var g = ctx.createGain(); g.gain.value = 0.12;
      var lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
      var lfoGain = ctx.createGain(); lfoGain.gain.value = 0.06;
      lfo.connect(lfoGain); lfoGain.connect(g.gain);
      src.connect(filter); filter.connect(g); g.connect(master);
      src.start(); lfo.start();
      waveNodes = { src: src, gain: g, filter: filter, lfo: lfo };
      return true;
    } catch (e) { waveNodes = null; return false; }
  }
  function setWaveIntensity(v) {
    if (!waveNodes || !ctx) return;
    try {
      waveNodes.gain.gain.setTargetAtTime(0.05 + Math.min(1, v) * 0.22, ctx.currentTime, 0.4);
      waveNodes.filter.frequency.setTargetAtTime(380 + Math.min(1, v) * 900, ctx.currentTime, 0.4);
    } catch (e) {}
  }
  function stopWaves() {
    if (!waveNodes) return;
    try { waveNodes.src.stop(); waveNodes.lfo.stop(); } catch (e) {}
    waveNodes = null;
  }
  function setMuted(m) {
    muted = !!m;
    if (master && ctx) {
      try { master.gain.setTargetAtTime(muted ? 0 : 0.5, ctx.currentTime, 0.05); } catch (e) {}
    }
    return muted;
  }
  function isMuted() { return muted; }
  function available() { return !!(root.AudioContext || root.webkitAudioContext); }

  WB.oceanAudio = {
    creatureCall: creatureCall, regionAnthem: regionAnthem,
    beaconChime: beaconChime, treasureFanfare: treasureFanfare,
    stormRumble: stormRumble, startWaves: startWaves,
    setWaveIntensity: setWaveIntensity, stopWaves: stopWaves,
    setMuted: setMuted, isMuted: isMuted, available: available,
    midiHz: midiHz
  };
})();
