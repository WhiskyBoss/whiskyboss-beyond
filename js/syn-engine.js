/* Copyright (c) WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond #1004 - Synesthesia. */
/* Generative engine: stroke->note mapping, accompaniment sequencer, loop
   recorder, challenge scoring, gallery storage and seeded artwork derivation.
   Pure logic (storage adapter injectable); no DOM or AudioContext access. */
;(function () {
'use strict';
var root = (typeof window !== 'undefined') ? window : globalThis;
var WB = root.WB || (root.WB = { logic: {} });
WB.logic = WB.logic || {};
var S = WB.logic.synesthesia = WB.logic.synesthesia || {};
S.data = S.data || {};
function T() { return S.theory; }
function clamp(v, a, b) { return T().clamp(v, a, b); }
function mod(n, m) { return T().mod(n, m); }
function isNum(v) { return typeof v === 'number' && isFinite(v); }

/* ---------------- stroke -> note ----------------
   Pitch from vertical position (top = high), pan from horizontal position,
   timbre (waveform + filter cutoff) from colour saturation/lightness,
   velocity and note length from stroke speed, bend from horizontal drift. */
function strokePointToNote(point, options) {
  var t = T();
  var opts = options || {};
  var width = Math.max(1, opts.width || 960);
  var height = Math.max(1, opts.height || 540);
  var x = clamp(point.x || 0, 0, width);
  var y = clamp(point.y || 0, 0, height);
  var lowMidi = isNum(opts.lowMidi) ? opts.lowMidi : 41;   /* F2 */
  var highMidi = isNum(opts.highMidi) ? opts.highMidi : 89; /* F6 */
  var rawMidi = highMidi - (y / height) * (highMidi - lowMidi);
  var instance = opts.scaleInstance || null;
  var midi = instance ? t.quantizeToScale(instance, rawMidi) : Math.round(rawMidi);
  var hue = isNum(point.hue) ? point.hue : (isNum(opts.hue) ? opts.hue : t.pcToHue(t.pcOf(midi)));
  var sat = isNum(point.sat) ? point.sat : (isNum(opts.sat) ? opts.sat : 70);
  var light = isNum(point.light) ? point.light : (isNum(opts.light) ? opts.light : 55);
  var speed = Math.max(0, point.speed || 0);
  var brushPreset = opts.brush || null;
  var velocity = t.velocityFromSpeed(speed, brushPreset ? brushPreset.velocityCurve : 0);
  if (isNum(point.pressure) && point.pressure > 0) {
    velocity = t.round3(clamp(velocity * 0.55 + point.pressure * 0.6, 0.05, 1));
  }
  /* Fast strokes sing short staccato notes; slow strokes sustain. */
  var durationBeats = t.round3(clamp(1.6 - speed / 700, 0.18, 2.5));
  var colourPitch = t.colourToPitch(hue, sat, light, null, midi);
  return {
    midi: midi,
    name: t.noteName(midi),
    pc: t.pcOf(midi),
    rawMidi: t.round2(rawMidi),
    velocity: velocity,
    durationBeats: durationBeats,
    pan: t.round3(clamp((x / width) * 2 - 1, -1, 1)),
    hue: Math.round(mod(hue, 360)),
    sat: Math.round(clamp(sat, 0, 100)),
    light: Math.round(clamp(light, 0, 100)),
    waveform: colourPitch.waveform,
    cutoffHz: colourPitch.cutoffHz,
    brightness: colourPitch.brightness,
    bendSemis: t.round2(clamp((point.dx || 0) / 60, -1, 1) *
      (brushPreset ? Math.min(brushPreset.pitchBendSemis, 4) : 1)),
    x: Math.round(x), y: Math.round(y),
    beat: isNum(point.beat) ? point.beat : null,
    instrumentIndex: isNum(opts.instrumentIndex) ? opts.instrumentIndex : null,
    role: 'paint'
  };
}
function strokeToNotes(points, options) {
  var opts = options || {};
  var minDistance = isNum(opts.minDistance) ? opts.minDistance : 26;
  var notes = [];
  var last = null;
  (points || []).forEach(function (p, i) {
    if (last) {
      var dx = p.x - last.x, dy = p.y - last.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var dt = Math.max(1, (p.time || i * 16) - (last.time || (i - 1) * 16));
      p = Object.assign({}, p, { speed: dist / dt * 1000, dx: dx });
      if (dist < minDistance && i < points.length - 1) return;
    }
    var note = strokePointToNote(p, opts);
    note.strokeIndex = isNum(opts.strokeIndex) ? opts.strokeIndex : 0;
    notes.push(note);
    last = p;
  });
  return notes;
}
function analyseNotes(notes) {
  var t = T();
  var list = notes || [];
  var midis = list.map(function (n) { return n.midi; });
  var histogram = new Array(12).fill(0);
  var hueHistogram = new Array(12).fill(0);
  list.forEach(function (n) {
    histogram[t.pcOf(n.midi)] += n.velocity || 0.7;
    if (isNum(n.hue)) hueHistogram[Math.round(mod(n.hue, 360) / 30) % 12]++;
  });
  var pcs = [];
  histogram.forEach(function (w, pc) { if (w > 0) pcs.push(pc); });
  var detected = midis.length ? t.detectChord(midis) : null;
  var suggestions = midis.length ? t.suggestScales(midis, 6) : [];
  var hues = list.filter(function (n) { return isNum(n.hue); })
    .map(function (n) { return n.hue; });
  var meanVelocity = list.length ?
    list.reduce(function (s, n) { return s + (n.velocity || 0); }, 0) / list.length : 0;
  var range = midis.length ? Math.max.apply(null, midis) - Math.min.apply(null, midis) : 0;
  return {
    count: list.length,
    pitchClasses: pcs,
    histogram: histogram.map(function (v) { return t.round3(v); }),
    hueHistogram: hueHistogram,
    detectedChord: detected,
    consonance: t.consonanceOfPcs(pcs),
    pcSet: t.pcSetInfo(t.maskOf(pcs)),
    scaleSuggestions: suggestions,
    harmonyScore: t.harmonyScore(hues),
    meanVelocity: t.round3(meanVelocity),
    rangeSemitones: range,
    lowest: midis.length ? Math.min.apply(null, midis) : null,
    highest: midis.length ? Math.max.apply(null, midis) : null
  };
}
function colourToChord(hue, sat, light, instance) {
  var t = T();
  var harm = t.harmonyForHue(hue, null, sat > 65 ? 1 : 0);
  var rootPc = t.hueToPc(hue);
  var chordTypeIndex = harm.chordType;
  var suggestion = null;
  if (instance) {
    var degreePc = mod(rootPc - instance.rootPc, 12);
    var sugg = t.scaleChordSuggestions(instance.typeIndex, degreePc, 1);
    if (sugg.length) {
      suggestion = sugg[0];
      chordTypeIndex = sugg[0].chordType;
    }
  }
  var voicing = t.nearestVoicing(rootPc, chordTypeIndex, null, 62);
  return {
    hue: Math.round(mod(hue, 360)), sat: sat, light: light,
    rootPc: rootPc, rootName: t.pcName(rootPc),
    chordType: chordTypeIndex, symbol: t.chordSymbol(rootPc, chordTypeIndex),
    name: t.pcName(rootPc) + ' ' + t.chordType(chordTypeIndex).name,
    notes: voicing.notes, voicing: voicing, harmony: harm,
    scaleSuggestion: suggestion,
    pitchClasses: t.chordPitchClasses(rootPc, chordTypeIndex)
  };
}
function paletteToProgression(paletteIndex, instance) {
  var t = T();
  var pal = t.palette(paletteIndex);
  if (!pal) return [];
  return pal.colours.map(function (c) {
    return colourToChord(c.hue, c.sat, c.light, instance);
  });
}
function suggestNextColour(hue, harmonyType) {
  var t = T();
  var harm = t.harmonyForHue(hue, isNum(harmonyType) ? harmonyType : null, 0);
  var others = harm.hues.filter(function (h) { return t.hueDistance(h, hue) > 10; });
  var nextHue = others.length ? others[0] : mod(hue + 180, 360);
  return { hue: nextHue, harmony: harm, pc: t.hueToPc(nextHue),
    css: t.hslString(nextHue, 72, 56) };
}
function suggestInstrumentForColour(hue, sat, light, seed) {
  var t = T();
  var family = sat > 80 ? 'lead' : sat > 55 ? 'keys' : light > 65 ? 'bell' :
    light < 32 ? 'bass' : 'pad';
  return t.instrumentForMood(Math.round(mod(hue, 360) / 30) % 12, family, seed || 0);
}

/* ---------------- generative sequencer ----------------
   Deterministic per seed. Each bar: progression chord (pad voicing with
   voice leading), bass + arp/stab accompaniment patterns, Euclidean-gated
   percussion, and a melody that alternates catalog motifs with a Markov
   walk constrained to the current scale. Phrase-final bars land on a
   cadence chord. Events carry hue so the UI can paint what it plays. */
function createSequencer(options) {
  var t = T();
  var opts = options || {};
  var seed = isNum(opts.seed) ? opts.seed : 1004;
  var rand = t.rng(seed);
  var scale = opts.scaleInstance || t.scaleInstance(0);
  var progressionIndex = isNum(opts.progressionIndex) ? opts.progressionIndex :
    Math.floor(rand() * (S.data.progressions || [1]).length);
  var prog = t.progression(progressionIndex);
  var tempoBpm = clamp(opts.tempoBpm || 96, 40, 208);
  var density = clamp(isNum(opts.density) ? opts.density : 0.6, 0.05, 1);
  var moodIndex = isNum(opts.moodIndex) ? opts.moodIndex : prog.template.moodIndex;
  var markovStyle = isNum(opts.markovStyle) ? opts.markovStyle :
    mod(moodIndex * 3 + Math.floor(rand() * 5), (S.data.markovStyles || [1]).length);
  var swing = clamp(isNum(opts.swing) ? opts.swing : 0.08, 0, 0.5);
  var beatsPerBar = isNum(opts.beatsPerBar) ? opts.beatsPerBar : 4;
  var stepsPerBar = beatsPerBar * 4; /* sixteenth grid */
  var previousVoicing = null;
  var melodyPc = scale.rootPc;
  var barCounter = 0;

  function chordAtBeat(beatInProg) {
    var acc = 0;
    for (var i = 0; i < prog.chords.length; i++) {
      if (beatInProg < acc + prog.chords[i].beats) {
        return { chord: prog.chords[i], offset: beatInProg - acc, index: i };
      }
      acc += prog.chords[i].beats;
    }
    return { chord: prog.chords[0], offset: 0, index: 0 };
  }
  function patternForRole(role, bar) {
    var candidates = t.accompanimentForRole(role, null, 60);
    if (!candidates.length) return null;
    var local = t.rng(seed + bar * 131 + role.length * 17 + role.charCodeAt(0));
    var usable = candidates.filter(function (p) {
      return Math.abs(p.density - density) < 0.45;
    });
    return t.pick(local, usable.length ? usable : candidates);
  }
  function hueForMidi(midi) { return t.pcToHue(t.pcOf(midi)); }
  function makeEvent(beat, midi, durationBeats, velocity, role, extra) {
    var ev = {
      beat: t.round3(beat), midi: Math.round(midi), name: t.noteName(midi),
      durationBeats: t.round3(durationBeats),
      velocity: t.round3(clamp(velocity, 0.03, 1)), role: role,
      hue: hueForMidi(midi), pan: 0
    };
    if (extra) Object.assign(ev, extra);
    return ev;
  }
  function generateBar(barIndex) {
    var bar = isNum(barIndex) ? barIndex : barCounter;
    var events = [];
    var barStartBeat = bar * beatsPerBar;
    var beatInProg = mod(barStartBeat, prog.totalBeats);
    var here = chordAtBeat(beatInProg);
    var chord = here.chord;
    var isPhraseEnd = mod(bar + 1, 4) === 0;
    if (isPhraseEnd) {
      var cad = t.cadenceAt(seed + bar);
      if (cad && cad.chords.length) {
        var final = cad.chords[cad.chords.length - 1];
        chord = { rootPc: final.rootPc, chordType: final.chordType,
          beats: beatsPerBar, symbol: final.symbol, degreePc: 0, roman: 'I' };
      }
    }
    /* Pad voicing, voice-led from the previous bar. */
    var voicing = t.nearestVoicing(chord.rootPc, chord.chordType, previousVoicing, 60);
    previousVoicing = voicing.notes;
    voicing.notes.forEach(function (midi, i) {
      events.push(makeEvent(barStartBeat, midi, beatsPerBar * 0.98,
        0.34 + density * 0.18, 'pad', { pan: clamp((i - 1.5) / 3, -0.7, 0.7) }));
    });
    /* Accompaniment roles on the sixteenth grid. */
    var roles = ['bass', 'arp', 'stab', 'percussion'];
    if (density > 0.45) roles.push('countermelody');
    if (density > 0.7) roles.push('bell-line');
    roles.forEach(function (role) {
      var pattern = patternForRole(role, bar);
      if (!pattern) return;
      var rhythmGate = t.rhythm(pattern.rhythmIndex);
      for (var step = 0; step < stepsPerBar; step++) {
        var pIdx = step % pattern.steps;
        var value = pattern.pattern[pIdx];
        if (value === -99) continue;
        var gate = rhythmGate.pattern[step % rhythmGate.steps];
        if (!gate && role !== 'bass' && rand() > 0.25) continue;
        if (rand() > density + 0.25 && step % 4 !== 0) continue;
        var beat = barStartBeat + step / 4;
        beat = t.swingTime(beat, swing + pattern.swing * 0.4, 0.5);
        beat += (rand() - 0.5) * pattern.humanize;
        if (role === 'percussion') {
          events.push(makeEvent(beat, 36 + value * 4, 0.12,
            value === 0 ? 0.9 : 0.5, 'percussion', { drumVoice: value, hue: 280 }));
          continue;
        }
        var midi;
        if (role === 'bass') {
          midi = 36 + chord.rootPc + (value === 12 ? 12 : value === 7 ? 7 : value === -5 ? -5 : 0);
          if (midi < 31) midi += 12;
        } else if (role === 'arp' || role === 'bell-line') {
          var chordPcs = t.chordPitchClasses(chord.rootPc, chord.chordType);
          var pc = chordPcs[mod(Math.floor(value / 4), chordPcs.length)];
          midi = 60 + pc + 12 * Math.floor(value / 12);
          if (role === 'bell-line') midi += 12;
        } else if (role === 'stab') {
          voicing.notes.slice(0, 3).forEach(function (n) {
            events.push(makeEvent(beat, n + 12, 0.3, 0.42, 'stab'));
          });
          continue;
        } else { /* countermelody: scale degrees around the chord */
          midi = t.degreeToMidi(scale, value, 55);
          midi = t.quantizeToScale(scale, midi);
        }
        events.push(makeEvent(beat, midi,
          role === 'bass' ? 0.42 : 0.3,
          role === 'bass' ? 0.82 : 0.5 + density * 0.25, role,
          { pan: role === 'arp' ? 0.35 : role === 'countermelody' ? -0.35 : 0 }));
      }
    });
    /* Melody: catalog motif on even bars, Markov walk on odd bars. */
    var motifCandidates = t.motifsForMood(moodIndex, null, 40);
    if (bar % 2 === 0 && motifCandidates.length) {
      var motif = motifCandidates[mod(Math.floor(rand() * 997) + bar, motifCandidates.length)];
      var motifRhythm = t.rhythm(motif.rhythmIndex);
      var stepBeats = beatsPerBar / Math.max(4, motif.length);
      motif.degrees.forEach(function (degree, i) {
        if (rand() > density + 0.3 && i > 0) return;
        var beat = barStartBeat + i * stepBeats;
        beat = t.swingTime(beat, swing, 0.5);
        var midi = t.degreeToMidi(scale, degree + 7, 60);
        /* lean motif tones toward the current chord */
        if (i % 4 === 0) {
          var chordPcs = t.chordPitchClasses(chord.rootPc, chord.chordType);
          if (chordPcs.indexOf(t.pcOf(midi)) < 0) midi = t.quantizeToScale(scale, midi + 1);
        }
        melodyPc = t.pcOf(midi);
        events.push(makeEvent(beat, midi, stepBeats * 1.7,
          motif.velocities[i] || 0.7, 'melody', { motifIndex: motif.index }));
      });
      void motifRhythm;
    } else {
      var notesInBar = Math.max(2, Math.round(4 + density * 8));
      for (var i = 0; i < notesInBar; i++) {
        var beat2 = barStartBeat + (i / notesInBar) * beatsPerBar;
        melodyPc = t.markovNext(rand, markovStyle, melodyPc, scale.mask);
        var midi2 = 72 + melodyPc;
        while (midi2 > 86) midi2 -= 12;
        while (midi2 < 62) midi2 += 12;
        midi2 = t.quantizeToScale(scale, midi2);
        events.push(makeEvent(t.swingTime(beat2, swing, 0.5), midi2,
          beatsPerBar / notesInBar * 1.6, 0.55 + rand() * 0.35, 'melody',
          { markovStyle: markovStyle }));
      }
    }
    events.sort(function (a, b) { return a.beat - b.beat || a.midi - b.midi; });
    barCounter = bar + 1;
    return {
      bar: bar, startBeat: barStartBeat, chord: chord,
      chordSymbol: chord.symbol, voicing: voicing, events: events,
      progressionLabel: prog.label, tempoBpm: tempoBpm,
      tension: t.chordType(chord.chordType).tension
    };
  }
  function generateBars(count, startBar) {
    var out = [];
    var start = isNum(startBar) ? startBar : barCounter;
    for (var i = 0; i < (count || 4); i++) out.push(generateBar(start + i));
    return out;
  }
  function allEvents(count, startBar) {
    var events = [];
    generateBars(count, startBar).forEach(function (bar) {
      events = events.concat(bar.events);
    });
    return events;
  }
  return {
    seed: seed, scale: scale, progression: prog, tempoBpm: tempoBpm,
    density: density, moodIndex: moodIndex, markovStyle: markovStyle,
    beatsPerBar: beatsPerBar, generateBar: generateBar,
    generateBars: generateBars, allEvents: allEvents,
    setDensity: function (d) { density = clamp(d, 0.05, 1); this.density = density; },
    setTempo: function (bpm) { tempoBpm = clamp(bpm, 40, 208); this.tempoBpm = tempoBpm; }
  };
}
function tensionArc(bars) {
  return (bars || []).map(function (bar) {
    return { bar: bar.bar, chord: bar.chordSymbol, tension: bar.tension,
      events: bar.events.length };
  });
}

/* ---------------- loop recorder ---------------- */
function createLoopRecorder(options) {
  var t = T();
  var opts = options || {};
  var bars = clamp(Math.round(opts.bars || 4), 1, 32);
  var beatsPerBar = isNum(opts.beatsPerBar) ? opts.beatsPerBar : 4;
  var loopBeats = bars * beatsPerBar;
  var layers = [[]];
  var currentLayer = 0;
  var undoStack = [];
  function snapshot() {
    undoStack.push(JSON.stringify(layers));
    if (undoStack.length > 40) undoStack.shift();
  }
  function normaliseEvent(ev, beat) {
    return {
      midi: Math.round(ev.midi), name: t.noteName(ev.midi),
      beat: t.round3(mod(isNum(beat) ? beat : (ev.beat || 0), loopBeats)),
      durationBeats: t.round3(clamp(ev.durationBeats || 0.5, 0.05, loopBeats)),
      velocity: t.round3(clamp(ev.velocity || 0.7, 0.03, 1)),
      hue: isNum(ev.hue) ? Math.round(mod(ev.hue, 360)) : t.pcToHue(t.pcOf(ev.midi)),
      sat: isNum(ev.sat) ? ev.sat : 70, light: isNum(ev.light) ? ev.light : 55,
      pan: t.round3(clamp(ev.pan || 0, -1, 1)), role: ev.role || 'paint',
      instrumentIndex: isNum(ev.instrumentIndex) ? ev.instrumentIndex : null,
      waveform: ev.waveform || null, cutoffHz: ev.cutoffHz || null
    };
  }
  return {
    bars: bars, beatsPerBar: beatsPerBar, loopBeats: loopBeats,
    record: function (ev, beat) {
      var note = normaliseEvent(ev, beat);
      layers[currentLayer].push(note);
      layers[currentLayer].sort(function (a, b) { return a.beat - b.beat; });
      return note;
    },
    recordMany: function (events, startBeat) {
      var self = this, out = [];
      (events || []).forEach(function (ev, i) {
        out.push(self.record(ev, (startBeat || 0) + (isNum(ev.beat) ? ev.beat : i * 0.5)));
      });
      return out;
    },
    newLayer: function () {
      snapshot();
      layers.push([]);
      currentLayer = layers.length - 1;
      return currentLayer;
    },
    setLayer: function (i) {
      currentLayer = clamp(Math.round(i), 0, layers.length - 1);
      return currentLayer;
    },
    layerCount: function () { return layers.length; },
    events: function (layerIndex) {
      if (isNum(layerIndex)) return (layers[layerIndex] || []).slice();
      var out = [];
      layers.forEach(function (layer, li) {
        layer.forEach(function (ev) { out.push(Object.assign({ layer: li }, ev)); });
      });
      return out.sort(function (a, b) { return a.beat - b.beat || a.midi - b.midi; });
    },
    eventsInBar: function (bar) {
      var start = mod(bar, bars) * beatsPerBar;
      return this.events().filter(function (ev) {
        return ev.beat >= start && ev.beat < start + beatsPerBar;
      });
    },
    quantize: function (grid) {
      snapshot();
      var g = isNum(grid) ? grid : 0.25;
      layers.forEach(function (layer) {
        layer.forEach(function (ev) {
          ev.beat = mod(t.quantizeBeat(ev.beat, g), loopBeats);
        });
        layer.sort(function (a, b) { return a.beat - b.beat; });
      });
      return this.events();
    },
    transpose: function (semitones) {
      snapshot();
      layers.forEach(function (layer) {
        layer.forEach(function (ev) {
          ev.midi = clamp(ev.midi + semitones, 21, 108);
          ev.name = t.noteName(ev.midi);
        });
      });
      return this.events();
    },
    humanize: function (amount, seed) {
      snapshot();
      var rand = t.rng(seed || 7);
      var amt = clamp(isNum(amount) ? amount : 0.03, 0, 0.25);
      layers.forEach(function (layer) {
        layer.forEach(function (ev) {
          ev.beat = t.round3(mod(ev.beat + (rand() - 0.5) * 2 * amt, loopBeats));
          ev.velocity = t.round3(clamp(ev.velocity + (rand() - 0.5) * 0.15, 0.03, 1));
        });
      });
      return this.events();
    },
    clear: function (layerIndex) {
      snapshot();
      if (isNum(layerIndex)) layers[layerIndex] = [];
      else { layers = [[]]; currentLayer = 0; }
    },
    undo: function () {
      if (!undoStack.length) return false;
      layers = JSON.parse(undoStack.pop());
      currentLayer = Math.min(currentLayer, layers.length - 1);
      return true;
    },
    stats: function () {
      var evs = this.events();
      return { events: evs.length, layers: layers.length, bars: bars,
        analysis: analyseNotes(evs) };
    },
    serialize: function () {
      return { version: 1, bars: bars, beatsPerBar: beatsPerBar,
        layers: layers.map(function (l) { return l.slice(); }) };
    },
    load: function (data) {
      if (!data || !Array.isArray(data.layers)) return false;
      snapshot();
      bars = clamp(Math.round(data.bars || bars), 1, 32);
      beatsPerBar = isNum(data.beatsPerBar) ? data.beatsPerBar : beatsPerBar;
      loopBeats = bars * beatsPerBar;
      this.bars = bars; this.beatsPerBar = beatsPerBar; this.loopBeats = loopBeats;
      layers = data.layers.map(function (layer) {
        return (layer || []).map(function (ev) { return normaliseEvent(ev, ev.beat); });
      });
      if (!layers.length) layers = [[]];
      currentLayer = layers.length - 1;
      return true;
    }
  };
}

/* ---------------- challenges ---------------- */
function describeChallenge(index) {
  var t = T();
  var ch = t.challenge(index);
  var target = null, instruction = '';
  if (ch.kind === 'paint-melody' || ch.kind === 'rhythm-echo') {
    target = t.motif(ch.targetIndex % (S.data.motifs || [1]).length);
    instruction = 'Paint the ' + target.contour + ' melody (' + target.length +
      ' notes, ' + target.mood + '). Higher on the canvas = higher pitch.';
  } else if (ch.kind === 'match-harmony' || ch.kind === 'palette-match') {
    target = t.harmony(ch.targetIndex % (S.data.harmonies || [1]).length);
    instruction = 'Match the ' + target.typeName + ' harmony around hue ' +
      target.baseHue + ' degrees using your palette colours.';
  } else if (ch.kind === 'colour-chord') {
    target = t.harmony(ch.targetIndex % (S.data.harmonies || [1]).length);
    instruction = 'Play the chord hidden in this colour harmony: ' +
      target.chordSymbol + ' (hues ' + target.hues.join(', ') + ').';
  } else if (ch.kind === 'scale-explorer') {
    target = t.scaleInstance(ch.targetIndex % (S.data.scaleInstances || [1]).length);
    instruction = 'Paint only inside ' + target.label + ' (' + target.size +
      ' notes). Chromatic notes lose points.';
  } else if (ch.kind === 'consonance-target') {
    target = { consonance: 0.55 + ch.difficulty * 0.4 };
    instruction = 'Reach a consonance of at least ' +
      Math.round(target.consonance * 100) + '% with at least ' + ch.noteCount + ' notes.';
  } else {
    target = { tempoBpm: 60 + Math.round(ch.difficulty * 80) };
    instruction = 'Paint steady strokes near ' + target.tempoBpm +
      ' BPM: one note per beat, evenly spaced.';
  }
  return { challenge: ch, target: target, instruction: instruction,
    title: ch.kind.replace(/-/g, ' ') + ' - ' + ch.mood };
}
function editDistance(a, b) {
  var m = a.length, n = b.length;
  var dp = [];
  for (var i = 0; i <= m; i++) { dp.push([i]); }
  for (var j = 1; j <= n; j++) dp[0][j] = j;
  for (i = 1; i <= m; i++) {
    for (j = 1; j <= n; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
  }
  return dp[m][n];
}
function scoreMelody(targetDegrees, playedNotes, scaleInstance) {
  var t = T();
  var playedDegrees = (playedNotes || []).map(function (n) {
    var midi = isNum(n) ? n : n.midi;
    if (scaleInstance) {
      var degree = t.midiToDegree(scaleInstance, midi);
      var octave = Math.floor((midi - 60) / 12);
      return degree < 0 ? -99 : degree + octave * scaleInstance.size;
    }
    return t.pcOf(midi);
  });
  /* normalise both sequences to start at 0 so transposition is free */
  function norm(seq) {
    if (!seq.length) return seq;
    var base = seq[0];
    return seq.map(function (v) { return v - base; });
  }
  var a = norm(targetDegrees || []), b = norm(playedDegrees);
  if (!a.length) return { score: 0, grade: 'F', pitchScore: 0, contourScore: 0 };
  var dist = editDistance(a, b);
  var pitchScore = clamp(1 - dist / Math.max(a.length, b.length, 1), 0, 1);
  function contour(seq) {
    var out = [];
    for (var i = 1; i < seq.length; i++) {
      out.push(seq[i] > seq[i - 1] ? 1 : seq[i] < seq[i - 1] ? -1 : 0);
    }
    return out;
  }
  var ca = contour(a), cb = contour(b);
  var contourScore = ca.length ?
    clamp(1 - editDistance(ca, cb) / Math.max(ca.length, cb.length, 1), 0, 1) : 1;
  var score = t.round3(pitchScore * 0.7 + contourScore * 0.3);
  return { score: score, grade: gradeFor(score), pitchScore: t.round3(pitchScore),
    contourScore: t.round3(contourScore), playedDegrees: playedDegrees };
}
function scoreHarmony(targetHues, chosenHues) {
  var t = T();
  if (!targetHues || !targetHues.length || !chosenHues || !chosenHues.length) {
    return { score: 0, grade: 'F', matches: [] };
  }
  var matches = targetHues.map(function (th) {
    var best = 180;
    chosenHues.forEach(function (ch) { best = Math.min(best, t.hueDistance(th, ch)); });
    return { targetHue: th, errorDegrees: Math.round(best),
      score: t.round3(clamp(1 - best / 90, 0, 1)) };
  });
  var score = t.round3(matches.reduce(function (s, m) { return s + m.score; }, 0) / matches.length);
  return { score: score, grade: gradeFor(score), matches: matches,
    harmonyScore: t.harmonyScore(chosenHues) };
}
function scoreRhythm(targetPattern, playedBeats, beatsPerBar) {
  var t = T();
  var steps = targetPattern ? targetPattern.length : 16;
  var played = new Array(steps).fill(0);
  (playedBeats || []).forEach(function (beat) {
    var pos = mod(beat, beatsPerBar || 4) / (beatsPerBar || 4);
    played[Math.floor(pos * steps) % steps] = 1;
  });
  var hits = 0, targetHits = 0, falseHits = 0;
  for (var i = 0; i < steps; i++) {
    if (targetPattern[i]) { targetHits++; if (played[i]) hits++; }
    else if (played[i]) falseHits++;
  }
  var score = targetHits ? clamp(hits / targetHits - falseHits * 0.08, 0, 1) : 0;
  return { score: t.round3(score), grade: gradeFor(score), hits: hits,
    targetHits: targetHits, falseHits: falseHits, playedPattern: played };
}
function scoreChallenge(described, attempt) {
  var t = T();
  var ch = described.challenge;
  var notes = (attempt && attempt.notes) || [];
  var hues = (attempt && attempt.hues) || notes.map(function (n) { return n.hue; })
    .filter(isNum);
  var result;
  if (ch.kind === 'paint-melody') {
    result = scoreMelody(described.target.degrees, notes, attempt && attempt.scaleInstance);
  } else if (ch.kind === 'rhythm-echo') {
    var rhythm = t.rhythm(described.target.rhythmIndex);
    result = scoreRhythm(rhythm.pattern,
      notes.map(function (n, i) { return isNum(n.beat) ? n.beat : i * 0.5; }), 4);
  } else if (ch.kind === 'match-harmony' || ch.kind === 'palette-match') {
    result = scoreHarmony(described.target.hues, hues);
  } else if (ch.kind === 'colour-chord') {
    var detected = notes.length ? t.detectChord(notes.map(function (n) { return n.midi; })) : null;
    var ok = detected && detected.symbol.replace(/\/.*$/, '') === described.target.chordSymbol;
    var partial = detected && detected.rootPc === described.target.pitchClasses[0];
    result = { score: ok ? 1 : partial ? 0.5 : 0, detected: detected };
    result.grade = gradeFor(result.score);
  } else if (ch.kind === 'scale-explorer') {
    var fit = notes.length ? t.scaleFit(described.target,
      notes.map(function (n) { return n.midi; })) : 0;
    var enough = clamp(notes.length / ch.noteCount, 0, 1);
    result = { score: t.round3(fit * enough), fit: fit };
    result.grade = gradeFor(result.score);
  } else if (ch.kind === 'consonance-target') {
    var analysis = analyseNotes(notes);
    var ratio = described.target.consonance ?
      clamp(analysis.consonance / described.target.consonance, 0, 1) : 0;
    result = { score: t.round3(ratio * clamp(notes.length / ch.noteCount, 0, 1)),
      consonance: analysis.consonance };
    result.grade = gradeFor(result.score);
  } else { /* tempo-stroke */
    var beats = notes.map(function (n) { return n.beat; }).filter(isNum)
      .sort(function (a, b) { return a - b; });
    var gaps = [];
    for (var i = 1; i < beats.length; i++) gaps.push(beats[i] - beats[i - 1]);
    var mean = gaps.length ? gaps.reduce(function (s, g) { return s + g; }, 0) / gaps.length : 0;
    var variance = gaps.length ? gaps.reduce(function (s, g) {
      return s + Math.pow(g - mean, 2);
    }, 0) / gaps.length : 1;
    var steadiness = clamp(1 - Math.sqrt(variance), 0, 1);
    var tempoFit = mean ? clamp(1 - Math.abs(mean - 1), 0, 1) : 0;
    result = { score: t.round3(steadiness * 0.6 + tempoFit * 0.4),
      steadiness: t.round3(steadiness), meanGapBeats: t.round3(mean) };
    result.grade = gradeFor(result.score);
  }
  result.points = Math.round(ch.points * result.score);
  result.passed = result.score >= 0.6;
  result.kind = ch.kind;
  return result;
}
function gradeFor(score) {
  if (score >= 0.95) return 'S';
  if (score >= 0.85) return 'A';
  if (score >= 0.7) return 'B';
  if (score >= 0.55) return 'C';
  if (score >= 0.4) return 'D';
  return 'F';
}

/* ---------------- gallery / pieces ---------------- */
function memoryStorage() {
  var map = {};
  return {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; },
    setItem: function (k, v) { map[k] = String(v); },
    removeItem: function (k) { delete map[k]; },
    _map: map
  };
}
function browserStorage() {
  try {
    if (typeof localStorage !== 'undefined') {
      var probe = '__syn_probe__';
      localStorage.setItem(probe, '1');
      localStorage.removeItem(probe);
      return localStorage;
    }
  } catch (e) { /* private mode etc. */ }
  return memoryStorage();
}
var GALLERY_KEY = 'wb:synesthesia:gallery';
function createGallery(storage) {
  var store = storage || browserStorage();
  function readAll() {
    try {
      var raw = store.getItem(GALLERY_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) { return []; }
  }
  function writeAll(pieces) {
    try { store.setItem(GALLERY_KEY, JSON.stringify(pieces)); return true; }
    catch (e) { return false; }
  }
  return {
    list: function () {
      return readAll().map(function (p) {
        return { id: p.id, title: p.title, createdAt: p.createdAt,
          notes: (p.notes || []).length, strokes: (p.strokes || []).length,
          scaleLabel: p.scaleLabel || '', mood: p.mood || '' };
      });
    },
    save: function (piece) {
      var pieces = readAll();
      var record = validatePiece(piece);
      if (!record.id) {
        record.id = 'piece-' + T().hash(JSON.stringify(record.notes) + ':' + pieces.length);
      }
      if (!record.createdAt) record.createdAt = new Date().toISOString();
      var existing = -1;
      pieces.forEach(function (p, i) { if (p.id === record.id) existing = i; });
      if (existing >= 0) pieces[existing] = record;
      else pieces.unshift(record);
      if (pieces.length > 60) pieces = pieces.slice(0, 60);
      return writeAll(pieces) ? record : null;
    },
    load: function (id) {
      var found = null;
      readAll().forEach(function (p) { if (p.id === id) found = p; });
      return found ? validatePiece(found) : null;
    },
    remove: function (id) {
      var pieces = readAll().filter(function (p) { return p.id !== id; });
      return writeAll(pieces);
    },
    clear: function () { return writeAll([]); },
    count: function () { return readAll().length; }
  };
}
function validatePiece(piece) {
  var p = piece || {};
  function cleanNotes(notes) {
    return (notes || []).filter(function (n) { return n && isNum(n.midi); })
      .slice(0, 4000).map(function (n) {
        return { midi: clamp(Math.round(n.midi), 21, 108),
          beat: isNum(n.beat) ? n.beat : 0,
          durationBeats: clamp(n.durationBeats || 0.5, 0.05, 16),
          velocity: clamp(n.velocity || 0.7, 0.03, 1),
          hue: isNum(n.hue) ? Math.round(mod(n.hue, 360)) : 200,
          sat: isNum(n.sat) ? n.sat : 70, light: isNum(n.light) ? n.light : 55,
          pan: clamp(n.pan || 0, -1, 1), role: String(n.role || 'paint') };
      });
  }
  function cleanStrokes(strokes) {
    return (strokes || []).slice(0, 600).map(function (s) {
      return { hue: isNum(s.hue) ? Math.round(mod(s.hue, 360)) : 200,
        sat: isNum(s.sat) ? s.sat : 70, light: isNum(s.light) ? s.light : 55,
        size: clamp(s.size || 6, 1, 90), opacity: clamp(s.opacity || 0.85, 0.05, 1),
        brushIndex: isNum(s.brushIndex) ? s.brushIndex : 0,
        points: (s.points || []).slice(0, 800).map(function (pt) {
          return { x: Math.round(pt.x || 0), y: Math.round(pt.y || 0) };
        }) };
    }).filter(function (s) { return s.points.length > 0; });
  }
  return {
    id: p.id ? String(p.id) : null,
    title: String(p.title || 'Untitled synesthesia').slice(0, 90),
    createdAt: p.createdAt || null,
    scaleInstanceIndex: isNum(p.scaleInstanceIndex) ? p.scaleInstanceIndex : 0,
    scaleLabel: String(p.scaleLabel || ''),
    harmonyIndex: isNum(p.harmonyIndex) ? p.harmonyIndex : 0,
    instrumentIndex: isNum(p.instrumentIndex) ? p.instrumentIndex : 0,
    brushIndex: isNum(p.brushIndex) ? p.brushIndex : 0,
    tempoBpm: clamp(p.tempoBpm || 96, 40, 208),
    mood: String(p.mood || ''),
    notes: cleanNotes(p.notes),
    strokes: cleanStrokes(p.strokes),
    width: clamp(p.width || 960, 100, 4000),
    height: clamp(p.height || 540, 100, 4000)
  };
}
function pieceStats(piece) {
  var valid = validatePiece(piece);
  var analysis = analyseNotes(valid.notes);
  var strokePoints = valid.strokes.reduce(function (s, st) { return s + st.points.length; }, 0);
  return { title: valid.title, notes: valid.notes.length,
    strokes: valid.strokes.length, strokePoints: strokePoints,
    analysis: analysis,
    durationBeats: valid.notes.length ?
      Math.max.apply(null, valid.notes.map(function (n) { return n.beat + n.durationBeats; })) : 0 };
}

/* ---------------- seeded artworks ----------------
   A catalog artwork is a seed plus catalog references; strokes and notes are
   derived deterministically so the gallery can render/play any of the
   thousands of pieces without storing pixels. */
function artworkStrokes(artworkIndex, width, height) {
  var t = T();
  var art = t.artwork(artworkIndex);
  var w = width || 960, h = height || 540;
  var rand = t.rng(art.seed);
  var pal = t.palette(art.paletteIndex);
  var brushPreset = t.brush(art.brushIndex);
  var motif = t.motif(art.motifIndex);
  var strokes = [];
  var count = Math.round(art.strokeCount * (0.5 + art.density));
  for (var i = 0; i < count; i++) {
    var colour = pal.colours[i % pal.colours.length];
    var degree = motif.degrees[i % motif.degrees.length];
    var cx = (0.08 + 0.84 * rand()) * w;
    var cy = h * clamp(0.82 - (degree + 2) / 18 - rand() * 0.18, 0.06, 0.94);
    var length = 30 + rand() * 190;
    var angle = rand() * Math.PI * 2;
    var curve = (rand() - 0.5) * 2.4;
    var points = [];
    var segments = 7 + Math.floor(rand() * 9);
    for (var sIdx = 0; sIdx <= segments; sIdx++) {
      var tt = sIdx / segments;
      var bend = Math.sin(tt * Math.PI) * curve * 34;
      points.push({
        x: Math.round(cx + Math.cos(angle) * length * (tt - 0.5) -
          Math.sin(angle) * bend),
        y: Math.round(cy + Math.sin(angle) * length * (tt - 0.5) +
          Math.cos(angle) * bend + Math.sin(tt * Math.PI * 2 + i) * 7)
      });
    }
    strokes.push({
      hue: Math.round(mod(colour.hue + (rand() - 0.5) * brushPreset.hueJitter, 360)),
      sat: Math.round(clamp(colour.sat + (rand() - 0.5) * brushPreset.satJitter, 5, 100)),
      light: Math.round(clamp(colour.light + (rand() - 0.5) * 18, 12, 92)),
      size: t.round2(t.lerp(brushPreset.sizeMin, brushPreset.sizeMax, rand()) * 0.7),
      opacity: t.round2(clamp(brushPreset.opacity * (0.55 + rand() * 0.6), 0.08, 1)),
      brushIndex: art.brushIndex, points: points
    });
  }
  return { artwork: art, strokes: strokes, palette: pal, brush: brushPreset };
}
function artworkNotes(artworkIndex) {
  var t = T();
  var art = t.artwork(artworkIndex);
  var scale = t.scaleInstance(art.scaleInstanceIndex);
  var sequencer = createSequencer({
    seed: art.seed, scaleInstance: scale,
    progressionIndex: art.progressionIndex, tempoBpm: art.tempoBpm,
    density: art.density, moodIndex: art.moodIndex
  });
  var bars = sequencer.generateBars(Math.min(art.bars, 8));
  var events = [];
  bars.forEach(function (bar) { events = events.concat(bar.events); });
  return { artwork: art, scale: scale, bars: bars, events: events,
    progression: sequencer.progression };
}
function artworkPiece(artworkIndex, width, height) {
  var derived = artworkStrokes(artworkIndex, width, height);
  var notes = artworkNotes(artworkIndex);
  var art = derived.artwork;
  return validatePiece({
    id: 'artwork-' + art.index, title: art.title + ' (seeded 示意)',
    scaleInstanceIndex: art.scaleInstanceIndex,
    scaleLabel: notes.scale.label, harmonyIndex: art.harmonyIndex,
    instrumentIndex: art.instrumentIndex, brushIndex: art.brushIndex,
    tempoBpm: art.tempoBpm, mood: art.mood,
    notes: notes.events, strokes: derived.strokes,
    width: width || 960, height: height || 540
  });
}
function randomArtworkIndex(seed, moodIndex) {
  var t = T();
  var rand = t.rng(isNum(seed) ? seed : Date.now() % 100000000);
  if (isNum(moodIndex)) {
    var pool = t.artworksForMood(moodIndex, 200, Math.floor(rand() * 300));
    if (pool.length) return t.pick(rand, pool).index;
  }
  return Math.floor(rand() * (S.data.artworks || [1]).length);
}

/* ---------------- export helpers ---------------- */
function escapeXml(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function pieceToSvg(piece) {
  var t = T();
  var valid = validatePiece(piece);
  var parts = [];
  parts.push('<svg xmlns="http://www.w3.org/2000/svg" width="' + valid.width +
    '" height="' + valid.height + '" viewBox="0 0 ' + valid.width + ' ' + valid.height + '">');
  parts.push('<title>' + escapeXml(valid.title) + ' - WhiskyBoss Synesthesia</title>');
  parts.push('<rect width="100%" height="100%" fill="#101018"/>');
  valid.strokes.forEach(function (stroke) {
    if (stroke.points.length < 2) return;
    var d = stroke.points.map(function (pt, i) {
      return (i === 0 ? 'M' : 'L') + pt.x + ' ' + pt.y;
    }).join(' ');
    parts.push('<path d="' + d + '" fill="none" stroke="' +
      t.hslString(stroke.hue, stroke.sat, stroke.light) +
      '" stroke-width="' + stroke.size + '" stroke-linecap="round" opacity="' +
      stroke.opacity + '"/>');
  });
  valid.notes.forEach(function (note) {
    var x = Math.round((mod(note.beat, 16) / 16) * valid.width);
    var y = Math.round(valid.height - ((note.midi - 36) / 60) * valid.height);
    parts.push('<circle cx="' + x + '" cy="' + clamp(y, 4, valid.height - 4) +
      '" r="' + Math.round(3 + note.velocity * 6) + '" fill="' +
      t.hslString(note.hue, note.sat, note.light) + '" opacity="0.8"/>');
  });
  parts.push('</svg>');
  return parts.join('\n');
}
function eventsToCsv(events) {
  var lines = ['beat,midi,name,duration_beats,velocity,role,hue,pan'];
  (events || []).forEach(function (ev) {
    lines.push([ev.beat || 0, ev.midi, ev.name || T().noteName(ev.midi),
      ev.durationBeats || 0.5, ev.velocity || 0.7, ev.role || 'paint',
      isNum(ev.hue) ? ev.hue : '', isNum(ev.pan) ? ev.pan : 0].join(','));
  });
  return lines.join('\n');
}
function pieceToJson(piece) {
  return JSON.stringify(validatePiece(piece), null, 2);
}
function parsePieceJson(text) {
  try { return validatePiece(JSON.parse(text)); }
  catch (e) { return null; }
}
/* Standard MIDI File (format 0) writer so painted loops can leave the site. */
function eventsToMidiBytes(events, tempoBpm) {
  var ticksPerBeat = 480;
  var sorted = (events || []).slice().sort(function (a, b) {
    return (a.beat || 0) - (b.beat || 0);
  });
  var track = [];
  function vlq(value) {
    var bytes = [value & 0x7F];
    value >>= 7;
    while (value > 0) { bytes.unshift((value & 0x7F) | 0x80); value >>= 7; }
    return bytes;
  }
  function pushDelta(ticks) { vlq(Math.max(0, Math.round(ticks))).forEach(function (b) { track.push(b); }); }
  var microsPerBeat = Math.round(60000000 / clamp(tempoBpm || 96, 30, 300));
  pushDelta(0);
  track.push(0xFF, 0x51, 0x03,
    (microsPerBeat >> 16) & 0xFF, (microsPerBeat >> 8) & 0xFF, microsPerBeat & 0xFF);
  var timeline = [];
  sorted.forEach(function (ev) {
    var start = Math.round((ev.beat || 0) * ticksPerBeat);
    var dur = Math.max(30, Math.round((ev.durationBeats || 0.5) * ticksPerBeat));
    var channel = ev.role === 'percussion' ? 9 : 0;
    timeline.push({ tick: start, on: true, midi: clamp(Math.round(ev.midi), 0, 127),
      vel: clamp(Math.round((ev.velocity || 0.7) * 127), 1, 127), channel: channel });
    timeline.push({ tick: start + dur, on: false, midi: clamp(Math.round(ev.midi), 0, 127),
      vel: 0, channel: channel });
  });
  timeline.sort(function (a, b) { return a.tick - b.tick || (a.on === b.on ? 0 : a.on ? 1 : -1); });
  var lastTick = 0;
  timeline.forEach(function (item) {
    pushDelta(item.tick - lastTick);
    lastTick = item.tick;
    track.push((item.on ? 0x90 : 0x80) | item.channel, item.midi, item.vel);
  });
  pushDelta(ticksPerBeat);
  track.push(0xFF, 0x2F, 0x00);
  var header = [0x4D, 0x54, 0x68, 0x64, 0, 0, 0, 6, 0, 0, 0, 1,
    (ticksPerBeat >> 8) & 0xFF, ticksPerBeat & 0xFF];
  var trackHeader = [0x4D, 0x54, 0x72, 0x6B,
    (track.length >> 24) & 0xFF, (track.length >> 16) & 0xFF,
    (track.length >> 8) & 0xFF, track.length & 0xFF];
  return new Uint8Array(header.concat(trackHeader).concat(track));
}

S.engine = {
  strokePointToNote: strokePointToNote, strokeToNotes: strokeToNotes,
  analyseNotes: analyseNotes, analyzeNotes: analyseNotes,
  colourToChord: colourToChord, colorToChord: colourToChord,
  paletteToProgression: paletteToProgression,
  suggestNextColour: suggestNextColour, suggestNextColor: suggestNextColour,
  suggestInstrumentForColour: suggestInstrumentForColour,
  createSequencer: createSequencer, tensionArc: tensionArc,
  createLoopRecorder: createLoopRecorder,
  describeChallenge: describeChallenge, scoreMelody: scoreMelody,
  scoreHarmony: scoreHarmony, scoreRhythm: scoreRhythm,
  scoreChallenge: scoreChallenge, gradeFor: gradeFor,
  editDistance: editDistance,
  memoryStorage: memoryStorage, browserStorage: browserStorage,
  createGallery: createGallery, validatePiece: validatePiece,
  pieceStats: pieceStats, GALLERY_KEY: GALLERY_KEY,
  artworkStrokes: artworkStrokes, artworkNotes: artworkNotes,
  artworkPiece: artworkPiece, randomArtworkIndex: randomArtworkIndex,
  pieceToSvg: pieceToSvg, eventsToCsv: eventsToCsv,
  pieceToJson: pieceToJson, parsePieceJson: parsePieceJson,
  eventsToMidiBytes: eventsToMidiBytes
};
['strokePointToNote', 'createSequencer', 'createLoopRecorder',
 'describeChallenge', 'scoreChallenge', 'createGallery', 'artworkPiece']
  .forEach(function (k) { if (!S[k]) S[k] = S.engine[k]; });
})();
