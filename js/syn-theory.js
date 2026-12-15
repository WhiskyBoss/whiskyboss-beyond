/* Copyright (c) WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond #1004 - Synesthesia. */
/* Pure music / colour theory + catalog decoders. Headless-safe: no DOM access.
   All catalog data lives in syn-data-*.js tuples; decoders here expand them
   lazily so file load order does not matter. */
;(function () {
'use strict';
var root = (typeof window !== 'undefined') ? window : globalThis;
var WB = root.WB || (root.WB = { logic: {} });
WB.logic = WB.logic || {};
var S = WB.logic.synesthesia = WB.logic.synesthesia || {};
S.data = S.data || {};

var NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
var NOTE_NAMES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
var SOLFEGE = ['Do', 'Di', 'Re', 'Ri', 'Mi', 'Fa', 'Fi', 'Sol', 'Si', 'La', 'Li', 'Ti'];
var MOODS = ['serene', 'bright', 'dark', 'mysterious', 'joyful', 'melancholy',
  'tense', 'dreamy', 'heroic', 'playful', 'ancient', 'cosmic'];
var WAVEFORMS = ['sine', 'triangle', 'sawtooth', 'square'];
var INTERVAL_NAMES = ['perfect unison', 'minor second', 'major second', 'minor third',
  'major third', 'perfect fourth', 'tritone', 'perfect fifth', 'minor sixth',
  'major sixth', 'minor seventh', 'major seventh', 'perfect octave'];
var INTERVAL_SHORT = ['P1', 'm2', 'M2', 'm3', 'M3', 'P4', 'TT', 'P5', 'm6', 'M6', 'm7', 'M7', 'P8'];
var SEMI_CONSONANCE = [1, 0.10, 0.32, 0.70, 0.76, 0.93, 0.20, 0.97, 0.55, 0.74, 0.45, 0.18];
var DEGREE_NAMES = ['tonic', 'supertonic', 'mediant', 'subdominant', 'dominant',
  'submediant', 'leading tone', 'octave tonic'];
var ROMAN = ['I', 'bII', 'II', 'bIII', 'III', 'IV', '#IV', 'V', 'bVI', 'VI', 'bVII', 'VII'];

function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function lerp(a, b, t) { return a + (b - a) * t; }
function mod(n, m) { return ((n % m) + m) % m; }
function round2(v) { return Math.round(v * 100) / 100; }
function round3(v) { return Math.round(v * 1000) / 1000; }
function isNum(v) { return typeof v === 'number' && isFinite(v); }
function safeNum(v, def) { return isNum(v) ? v : def; }

/* Deterministic RNG (mulberry32); prefer the shared WB.rng when core loaded. */
function rng(seed) {
  if (WB && typeof WB.rng === 'function') {
    try { return WB.rng(seed >>> 0); } catch (e) { /* fall through */ }
  }
  var a = (seed >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(str) {
  if (WB && typeof WB.hash === 'function') {
    try { return WB.hash(String(str)); } catch (e) { /* fall through */ }
  }
  var h = 2166136261;
  var s = String(str);
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function pick(rand, arr) {
  if (!arr || !arr.length) return null;
  return arr[Math.floor(rand() * arr.length) % arr.length];
}
function shuffle(rand, arr) {
  var out = arr.slice();
  for (var i = out.length - 1; i > 0; i--) {
    var j = Math.floor(rand() * (i + 1));
    var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
  }
  return out;
}
function weightedPick(rand, items, weights) {
  var total = 0, i;
  for (i = 0; i < weights.length; i++) total += Math.max(0, weights[i]);
  if (total <= 0) return pick(rand, items);
  var r = rand() * total;
  for (i = 0; i < items.length; i++) {
    r -= Math.max(0, weights[i]);
    if (r <= 0) return items[i];
  }
  return items[items.length - 1];
}

/* ---------------- pitch basics ---------------- */
function pcOf(midi) { return mod(Math.round(midi), 12); }
function octaveOf(midi) { return Math.floor(midi / 12) - 1; }
function noteName(midi, flats) {
  var names = flats ? NOTE_NAMES_FLAT : NOTE_NAMES;
  return names[pcOf(midi)] + octaveOf(midi);
}
function pcName(pc, flats) {
  return (flats ? NOTE_NAMES_FLAT : NOTE_NAMES)[mod(Math.round(pc), 12)];
}
function midiToFreq(midi, temperamentIndex) {
  var table = S.data.noteTable;
  if (table && isNum(temperamentIndex) && temperamentIndex > 0 &&
      midi >= 21 && midi <= 108) {
    var row = table[temperamentIndex * 88 + (Math.round(midi) - 21)];
    if (row && row[0] === temperamentIndex && row[1] === Math.round(midi)) return row[5];
  }
  return 440 * Math.pow(2, (midi - 69) / 12);
}
function freqToMidi(freq) {
  if (!isNum(freq) || freq <= 0) return 69;
  return 69 + 12 * Math.log2(freq / 440);
}
function centsBetween(freqA, freqB) {
  if (!(freqA > 0) || !(freqB > 0)) return 0;
  return 1200 * Math.log2(freqB / freqA);
}
function transpose(midi, semitones) { return midi + semitones; }
function intervalSemitones(a, b) { return b - a; }
function intervalName(semitones) {
  var s = Math.abs(Math.round(semitones));
  var oct = Math.floor(s / 12);
  var base = INTERVAL_NAMES[s % 12];
  if (oct === 0) return base;
  if (s % 12 === 0) return oct === 1 ? 'perfect octave' : (oct + ' octaves');
  return 'compound ' + base + ' (+' + oct + ' oct)';
}
function intervalShort(semitones) {
  var s = Math.abs(Math.round(semitones));
  if (s <= 12) return INTERVAL_SHORT[s];
  return INTERVAL_SHORT[s % 12] + '+' + Math.floor(s / 12) + '8ve';
}
function intervalConsonance(semitones) {
  return SEMI_CONSONANCE[mod(Math.round(semitones), 12)];
}
function isConsonantInterval(semitones) {
  return intervalConsonance(semitones) >= 0.7;
}
function nearestRatio(cents) {
  var ratios = S.data.ratios || [];
  var best = null, bestErr = 1e9;
  var target = mod(cents, 1200);
  for (var i = 0; i < ratios.length; i++) {
    var err = Math.abs(ratios[i][2] - target);
    if (err < bestErr) { bestErr = err; best = ratios[i]; }
  }
  if (!best) return null;
  return { num: best[0], den: best[1], cents: best[2], errorCents: round2(bestErr),
    simplicity: best[5] };
}

/* ---------------- pitch-class sets ---------------- */
function maskOf(pcs) {
  var m = 0;
  for (var i = 0; i < pcs.length; i++) m |= 1 << mod(Math.round(pcs[i]), 12);
  return m;
}
function pcsOfMask(mask) {
  var out = [];
  for (var i = 0; i < 12; i++) if (mask & (1 << i)) out.push(i);
  return out;
}
function transposeMask(mask, semitones) {
  var pcs = pcsOfMask(mask), out = [];
  for (var i = 0; i < pcs.length; i++) out.push(pcs[i] + semitones);
  return maskOf(out);
}
function invertMask(mask, axis) {
  var pcs = pcsOfMask(mask), out = [];
  for (var i = 0; i < pcs.length; i++) out.push((axis || 0) - pcs[i]);
  return maskOf(out);
}
function intervalVector(pcs) {
  var set = pcsOfMask(maskOf(pcs));
  var v = [0, 0, 0, 0, 0, 0];
  for (var i = 0; i < set.length; i++) {
    for (var j = i + 1; j < set.length; j++) {
      var d = mod(set[j] - set[i], 12);
      var ic = Math.min(d, 12 - d);
      if (ic > 0) v[ic - 1]++;
    }
  }
  return v;
}
function primeForm(pcs) {
  var set = pcsOfMask(maskOf(pcs));
  if (!set.length) return 0;
  var best = null, bestKey = null;
  var forms = [set, pcsOfMask(invertMask(maskOf(set), 0))];
  for (var f = 0; f < forms.length; f++) {
    var inv = forms[f];
    for (var i = 0; i < inv.length; i++) {
      var rot = [];
      for (var j = 0; j < inv.length; j++) rot.push(mod(inv[(i + j) % inv.length] - inv[i], 12));
      rot.sort(function (a, b) { return a - b; });
      var key = [rot[rot.length - 1]].concat(rot.slice().reverse());
      if (!bestKey || compareArrays(key, bestKey) < 0) { bestKey = key; best = rot; }
    }
  }
  return maskOf(best);
}
function compareArrays(a, b) {
  var n = Math.min(a.length, b.length);
  for (var i = 0; i < n; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return a.length - b.length;
}
function consonanceOfPcs(pcs) {
  var set = pcsOfMask(maskOf(pcs));
  if (set.length < 2) return 1;
  var sum = 0, n = 0;
  for (var i = 0; i < set.length; i++) {
    for (var j = i + 1; j < set.length; j++) {
      sum += SEMI_CONSONANCE[mod(set[j] - set[i], 12)];
      n++;
    }
  }
  return round3(sum / n);
}
var _pcSetIndex = null;
function pcSetInfo(mask) {
  var rows = S.data.pcSets || [];
  if (!_pcSetIndex || _pcSetIndex.length !== rows.length) {
    _pcSetIndex = {};
    for (var i = 0; i < rows.length; i++) _pcSetIndex[rows[i][0]] = rows[i];
  }
  var row = _pcSetIndex[mask & 0xFFF];
  if (!row) {
    var pcs = pcsOfMask(mask);
    return { mask: mask & 0xFFF, size: pcs.length, primeMask: primeForm(pcs),
      intervalVector: intervalVector(pcs), consonance: consonanceOfPcs(pcs),
      symmetric: false, distinctTranspositions: 12, complementMask: (~mask) & 0xFFF,
      pcs: pcs, catalogued: false };
  }
  return { mask: row[0], size: row[1], primeMask: row[2], intervalVector: row[3].slice(),
    consonance: row[4], symmetric: !!row[5], distinctTranspositions: row[6],
    complementMask: row[7], pcs: pcsOfMask(row[0]), catalogued: true };
}
function setClassMembers(mask) {
  var info = pcSetInfo(mask);
  var seen = {}, out = [];
  for (var t = 0; t < 12; t++) {
    var m1 = transposeMask(info.primeMask, t);
    var m2 = transposeMask(invertMask(info.primeMask, 0), t);
    if (!seen[m1]) { seen[m1] = 1; out.push(m1); }
    if (!seen[m2]) { seen[m2] = 1; out.push(m2); }
  }
  return out;
}

/* ---------------- scales ---------------- */
function scaleType(index) {
  var rows = S.data.scaleTypes || [];
  var r = rows[mod(Math.round(index || 0), Math.max(1, rows.length))];
  if (!r) return null;
  return { index: rows.indexOf(r), name: r[0], parent: r[1], mode: r[2],
    intervals: r[3].slice(), mask: r[4], family: r[5], mood: MOODS[r[6]] || 'serene',
    moodIndex: r[6], brightness: r[7], tension: r[8] };
}
function scaleInstance(index) {
  var rows = S.data.scaleInstances || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var type = scaleType(r[0]);
  var notes = type.intervals.map(function (iv) { return mod(r[1] + iv, 12); });
  return { index: idx, typeIndex: r[0], type: type, rootPc: r[1],
    rootName: pcName(r[1]), mask: r[2], hue: r[3], consonance: r[4],
    tension: r[5], characteristicPc: mod(r[1] + r[6], 12), size: r[7],
    pitchClasses: notes,
    label: pcName(r[1]) + ' ' + type.name };
}
function findScaleInstance(typeIndex, rootPc) {
  var rows = S.data.scaleInstances || [];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] === typeIndex && rows[i][1] === mod(rootPc, 12)) return scaleInstance(i);
  }
  return null;
}
function scaleNotesMidi(instance, baseMidi) {
  var base = safeNum(baseMidi, 60);
  var rootMidi = base - pcOf(base) + instance.rootPc;
  if (rootMidi > base + 6) rootMidi -= 12;
  return instance.type.intervals.map(function (iv) { return rootMidi + iv; });
}
function degreeToMidi(instance, degree, baseMidi) {
  var iv = instance.type.intervals;
  var n = iv.length;
  var oct = Math.floor(degree / n);
  var idx = mod(degree, n);
  var base = safeNum(baseMidi, 60);
  var rootMidi = base - pcOf(base) + instance.rootPc;
  if (rootMidi > base + 6) rootMidi -= 12;
  return rootMidi + oct * 12 + iv[idx];
}
function midiToDegree(instance, midi) {
  var rel = mod(midi - instance.rootPc, 12);
  var idx = instance.type.intervals.indexOf(rel);
  return idx; /* -1 when chromatic */
}
function isInScale(instance, midi) {
  return !!(instance.mask & (1 << pcOf(midi)));
}
function quantizeToScale(instance, midi, direction) {
  if (!instance) return Math.round(midi);
  var m = Math.round(midi);
  if (isInScale(instance, m)) return m;
  for (var d = 1; d <= 6; d++) {
    var up = m + d, down = m - d;
    if (direction === 'up') { if (isInScale(instance, up)) return up; }
    else if (direction === 'down') { if (isInScale(instance, down)) return down; }
    else {
      /* prefer the closer tone; ties resolve upward (brighter) */
      if (isInScale(instance, up)) return up;
      if (isInScale(instance, down)) return down;
    }
  }
  return m;
}
function scaleFit(instance, midis) {
  if (!midis || !midis.length) return 0;
  var inside = 0;
  for (var i = 0; i < midis.length; i++) if (isInScale(instance, midis[i])) inside++;
  return round3(inside / midis.length);
}
function suggestScales(midis, limit) {
  var rows = S.data.scaleInstances || [];
  var scored = [];
  var pcs = {};
  (midis || []).forEach(function (m) { pcs[pcOf(m)] = (pcs[pcOf(m)] || 0) + 1; });
  for (var i = 0; i < rows.length; i++) {
    var mask = rows[i][2], hit = 0, total = 0;
    for (var pc in pcs) {
      total += pcs[pc];
      if (mask & (1 << Number(pc))) hit += pcs[pc];
    }
    if (!total) break;
    var fit = hit / total;
    if (fit >= 0.6) scored.push({ index: i, fit: round3(fit), size: rows[i][7] });
  }
  scored.sort(function (a, b) {
    return (b.fit - a.fit) || (Math.abs(a.size - 7) - Math.abs(b.size - 7));
  });
  return scored.slice(0, limit || 8).map(function (s) {
    var inst = scaleInstance(s.index);
    inst.fit = s.fit;
    return inst;
  });
}
function searchScaleTypes(query, moodIndex) {
  var rows = S.data.scaleTypes || [];
  var q = String(query || '').toLowerCase();
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (isNum(moodIndex) && rows[i][6] !== moodIndex) continue;
    var hay = (rows[i][0] + ' ' + rows[i][1]).toLowerCase();
    if (!q || hay.indexOf(q) >= 0) out.push(scaleType(i));
  }
  return out;
}
function scaleChordSuggestions(typeIndex, degreePc, limit) {
  var rows = S.data.scaleChords || [];
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (rows[i][0] !== typeIndex) continue;
    if (isNum(degreePc) && rows[i][2] !== mod(degreePc, 12)) continue;
    out.push({ scaleType: rows[i][0], chordType: rows[i][1], degreePc: rows[i][2],
      score: rows[i][3], tensionChord: rows[i][4] === 1,
      chord: chordType(rows[i][1]) });
  }
  out.sort(function (a, b) { return b.score - a.score; });
  return out.slice(0, limit || 12);
}

/* ---------------- chords ---------------- */
function chordType(index) {
  var rows = S.data.chordTypes || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  return { index: idx, symbol: r[0], name: r[1], intervals: r[2].slice(),
    quality: r[3], tension: r[4], size: r[5],
    pitchClasses: pcsOfMask(maskOf(r[2])) };
}
function chordSymbol(rootPc, typeIndex) {
  var ct = chordType(typeIndex);
  return pcName(rootPc) + (ct ? ct.symbol : '');
}
function chordPitchClasses(rootPc, typeIndex) {
  var ct = chordType(typeIndex);
  if (!ct) return [mod(rootPc, 12)];
  return ct.pitchClasses.map(function (pc) { return mod(pc + rootPc, 12); });
}
function chordNotesMidi(rootPc, typeIndex, baseMidi) {
  var ct = chordType(typeIndex);
  var base = safeNum(baseMidi, 60);
  var rootMidi = base - pcOf(base) + mod(rootPc, 12);
  if (rootMidi > base + 6) rootMidi -= 12;
  return ct.intervals.map(function (iv) { return rootMidi + iv; });
}
function detectChord(midis) {
  var pcs = pcsOfMask(maskOf((midis || []).map(pcOf)));
  if (!pcs.length) return null;
  var bassPc = midis && midis.length ? pcOf(Math.min.apply(null, midis)) : pcs[0];
  var rows = S.data.chordTypes || [];
  var best = null;
  for (var rootPc = 0; rootPc < 12; rootPc++) {
    for (var ci = 0; ci < rows.length; ci++) {
      var chordPcs = chordPitchClasses(rootPc, ci);
      var chordMask = maskOf(chordPcs);
      var inputMask = maskOf(pcs);
      var matched = pcsOfMask(chordMask & inputMask).length;
      var extra = pcsOfMask(inputMask & ~chordMask).length;
      var missing = pcsOfMask(chordMask & ~inputMask).length;
      var score = matched * 3 - extra * 4 - missing * 1.2;
      if (rootPc === bassPc) score += 0.8;
      if (extra === 0 && missing === 0) score += 5;
      if (!best || score > best.score) {
        best = { rootPc: rootPc, chordType: ci, score: round3(score),
          exact: extra === 0 && missing === 0, extra: extra, missing: missing,
          bassPc: bassPc, inversion: chordPcs.indexOf(bassPc) };
      }
    }
  }
  if (best) {
    best.symbol = chordSymbol(best.rootPc, best.chordType) +
      (best.bassPc !== best.rootPc ? '/' + pcName(best.bassPc) : '');
    best.name = pcName(best.rootPc) + ' ' + chordType(best.chordType).name;
    best.pitchClasses = chordPitchClasses(best.rootPc, best.chordType);
    best.consonance = consonanceOfPcs(pcs);
  }
  return best;
}
function voicing(index) {
  var rows = S.data.voicings || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var styles = S.data.voicingStyles || [];
  return { index: idx, chordType: r[0], rootPc: r[1], style: r[2],
    styleName: styles[r[2]] ? styles[r[2]][0] : 'close', inversion: r[3],
    notes: r[4].slice(), span: r[5], centroid: r[6],
    symbol: chordSymbol(r[1], r[0]) };
}
var _voicingIndex = null;
function voicingsFor(rootPc, typeIndex) {
  var rows = S.data.voicings || [];
  if (!_voicingIndex || _voicingIndex.length !== rows.length) {
    _voicingIndex = { length: rows.length, map: {} };
    for (var i = 0; i < rows.length; i++) {
      var key = rows[i][1] + ':' + rows[i][0];
      (_voicingIndex.map[key] = _voicingIndex.map[key] || []).push(i);
    }
  }
  var idxs = _voicingIndex.map[mod(rootPc, 12) + ':' + typeIndex] || [];
  return idxs.map(voicing);
}
function voiceLeadingCost(notesA, notesB) {
  if (!notesA || !notesA.length || !notesB || !notesB.length) return 0;
  var a = notesA.slice().sort(function (x, y) { return x - y; });
  var b = notesB.slice().sort(function (x, y) { return x - y; });
  var n = Math.max(a.length, b.length);
  var cost = Math.abs(a.length - b.length) * 2;
  for (var i = 0; i < n; i++) {
    var av = a[Math.min(i, a.length - 1)];
    var bv = b[Math.min(i, b.length - 1)];
    cost += Math.abs(bv - av);
    if (Math.abs(bv - av) > 7) cost += 3; /* leap penalty */
  }
  return round2(cost);
}
function nearestVoicing(rootPc, typeIndex, previousNotes, register) {
  var candidates = voicingsFor(rootPc, typeIndex);
  if (!candidates.length) {
    return { notes: chordNotesMidi(rootPc, typeIndex, register || 60),
      symbol: chordSymbol(rootPc, typeIndex), styleName: 'close', cost: 0 };
  }
  var target = safeNum(register, 62);
  var best = null, bestScore = 1e18;
  candidates.forEach(function (v) {
    [-12, 0, 12].forEach(function (shift) {
      var notes = v.notes.map(function (n) { return n + shift; });
      if (notes[0] < 33 || notes[notes.length - 1] > 96) return;
      var centroid = notes.reduce(function (s, n) { return s + n; }, 0) / notes.length;
      var score = Math.abs(centroid - target) * 1.5 + v.span * 0.15 +
        Math.max(0, 4 - notes.length) * 4; /* prefer fuller voicings */
      if (previousNotes && previousNotes.length) {
        score += voiceLeadingCost(previousNotes, notes);
      }
      if (score < bestScore) {
        bestScore = score;
        best = { index: v.index, chordType: v.chordType, rootPc: v.rootPc,
          style: v.style, styleName: v.styleName, inversion: v.inversion,
          notes: notes, span: v.span, centroid: round2(centroid),
          symbol: v.symbol, cost: round2(score) };
      }
    });
  });
  return best;
}
function progressionTemplate(index) {
  var rows = S.data.progressionTemplates || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  return { index: idx, name: r[0], mode: r[1],
    steps: r[2].map(function (s) {
      return { degreePc: s[0], chordType: s[1], beats: s[2] };
    }),
    mood: MOODS[r[3]] || 'serene', moodIndex: r[3] };
}
function progression(index) {
  var rows = S.data.progressions || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var template = progressionTemplate(r[0]);
  var keyPc = r[1];
  var chords = template.steps.map(function (s) {
    var rootPc = mod(keyPc + s.degreePc, 12);
    return { degreePc: s.degreePc, roman: ROMAN[s.degreePc], rootPc: rootPc,
      chordType: s.chordType, beats: s.beats,
      symbol: chordSymbol(rootPc, s.chordType) };
  });
  return { index: idx, template: template, keyPc: keyPc, keyName: pcName(keyPc),
    meanTension: r[2], totalBeats: r[3], chords: chords,
    label: pcName(keyPc) + ' ' + template.name };
}
function findProgressions(mode, moodIndex, limit) {
  var templates = S.data.progressionTemplates || [];
  var out = [];
  for (var i = 0; i < templates.length; i++) {
    if (mode && templates[i][1] !== mode) continue;
    if (isNum(moodIndex) && templates[i][3] !== moodIndex) continue;
    out.push(progressionTemplate(i));
    if (out.length >= (limit || 24)) break;
  }
  return out;
}
function cadenceAt(index) {
  var rows = S.data.cadences || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  return { index: idx, name: r[0], keyPc: r[1], style: r[3],
    chords: r[2].map(function (s) {
      var rootPc = mod(r[1] + s[0], 12);
      return { rootPc: rootPc, chordType: s[1], symbol: chordSymbol(rootPc, s[1]) };
    }) };
}

/* ---------------- colour ---------------- */
function hslToRgb(h, s, l) {
  h = mod(h, 360) / 360; s = clamp(s, 0, 100) / 100; l = clamp(l, 0, 100) / 100;
  if (s === 0) { var v = Math.round(l * 255); return [v, v, v]; }
  var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  var p = 2 * l - q;
  function f(t) {
    t = mod(t, 1);
    if (t < 1 / 6) return p + (q - p) * 6 * t;
    if (t < 1 / 2) return q;
    if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
    return p;
  }
  return [Math.round(f(h + 1 / 3) * 255), Math.round(f(h) * 255),
    Math.round(f(h - 1 / 3) * 255)];
}
function rgbToHex(rgb) {
  return '#' + rgb.map(function (v) {
    var s = clamp(Math.round(v), 0, 255).toString(16);
    return s.length < 2 ? '0' + s : s;
  }).join('');
}
function hexToRgb(hex) {
  var s = String(hex || '').replace(/^#/, '');
  if (s.length === 3) s = s.split('').map(function (c) { return c + c; }).join('');
  if (!/^[0-9a-fA-F]{6}$/.test(s)) return [128, 128, 128];
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16),
    parseInt(s.slice(4, 6), 16)];
}
function rgbToHsl(rgb) {
  var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
  var max = Math.max(r, g, b), min = Math.min(r, g, b);
  var l = (max + min) / 2, h = 0, s = 0;
  if (max !== min) {
    var d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return [Math.round(h), Math.round(s * 100), Math.round(l * 100)];
}
function hslString(h, s, l, alpha) {
  if (isNum(alpha)) return 'hsla(' + Math.round(mod(h, 360)) + ',' +
    Math.round(clamp(s, 0, 100)) + '%,' + Math.round(clamp(l, 0, 100)) + '%,' + alpha + ')';
  return 'hsl(' + Math.round(mod(h, 360)) + ',' + Math.round(clamp(s, 0, 100)) +
    '%,' + Math.round(clamp(l, 0, 100)) + '%)';
}
function hueDistance(a, b) {
  var d = Math.abs(mod(a, 360) - mod(b, 360));
  return Math.min(d, 360 - d);
}
function colourDistance(rgbA, rgbB) {
  /* redmean approximation of perceptual distance */
  var rm = (rgbA[0] + rgbB[0]) / 2;
  var dr = rgbA[0] - rgbB[0], dg = rgbA[1] - rgbB[1], db = rgbA[2] - rgbB[2];
  return round2(Math.sqrt((2 + rm / 256) * dr * dr + 4 * dg * dg +
    (2 + (255 - rm) / 256) * db * db));
}
function relativeLuminance(rgb) {
  function f(v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  }
  return round3(0.2126 * f(rgb[0]) + 0.7152 * f(rgb[1]) + 0.0722 * f(rgb[2]));
}
function contrastRatio(rgbA, rgbB) {
  var la = relativeLuminance(rgbA), lb = relativeLuminance(rgbB);
  return round2((Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05));
}
function hueToPc(hue, mode) {
  if (mode === 'fifths') return mod(Math.round(mod(hue, 360) / 30) * 7, 12);
  return mod(Math.round(mod(hue, 360) / 30), 12);
}
function pcToHue(pc, mode) {
  if (mode === 'fifths') return mod(mod(pc, 12) * 7, 12) * 30;
  return mod(pc, 12) * 30;
}
function colour(index) {
  var rows = S.data.colors || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  return { index: idx, hue: r[0], sat: r[1], light: r[2], rgb: r[3].slice(),
    hex: rgbToHex(r[3]), css: hslString(r[0], r[1], r[2]), pc: r[4],
    octave: r[5], waveform: WAVEFORMS[r[6]], waveformIndex: r[6],
    warmth: r[7], energy: r[8] };
}
function nearestColour(hue, sat, light) {
  var rows = S.data.colors || [];
  var best = null, bestScore = 1e18;
  for (var i = 0; i < rows.length; i++) {
    var r = rows[i];
    var score = Math.pow(hueDistance(r[0], hue) / 30, 2) +
      Math.pow((r[1] - sat) / 25, 2) + Math.pow((r[2] - light) / 25, 2);
    if (score < bestScore) { bestScore = score; best = i; }
  }
  return colour(best || 0);
}
function colourToPitch(hue, sat, light, instance, baseMidi) {
  var pc = hueToPc(hue);
  var octave = 2 + clamp(Math.floor(light / 20), 0, 4);
  var midi = (octave + 1) * 12 + pc;
  if (isNum(baseMidi)) {
    while (midi < baseMidi - 18) midi += 12;
    while (midi > baseMidi + 18) midi -= 12;
  }
  if (instance) midi = quantizeToScale(instance, midi);
  return { midi: midi, pc: pcOf(midi), name: noteName(midi),
    waveform: sat < 35 ? 'sine' : sat < 60 ? 'triangle' : sat < 85 ? 'sawtooth' : 'square',
    cutoffHz: Math.round(300 + (sat / 100) * 5200 + (light / 100) * 1600),
    brightness: round3(clamp(sat / 130 + light / 220, 0, 1)) };
}
function harmony(index) {
  var rows = S.data.harmonies || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var types = S.data.harmonyTypes || [];
  return { index: idx, baseHue: r[0], type: r[1],
    typeName: types[r[1]] ? types[r[1]][0] : 'analogous', variant: r[2],
    hues: r[3].slice(), pitchClasses: r[4].slice(), chordType: r[5],
    chordSymbol: chordSymbol(r[4][0], r[5]), mood: MOODS[r[6]] || 'serene',
    moodIndex: r[6], tension: r[7],
    colours: r[3].map(function (h, i) {
      var sat = r[2] ? 78 : 58;
      var light = 38 + (i % 3) * 14;
      return { hue: h, sat: sat, light: light, css: hslString(h, sat, light),
        hex: rgbToHex(hslToRgb(h, sat, light)), pc: hueToPc(h) };
    }) };
}
function harmonyForHue(hue, typeIndex, variant) {
  var rows = S.data.harmonies || [];
  var best = null, bestDist = 1e9;
  for (var i = 0; i < rows.length; i++) {
    if (isNum(typeIndex) && rows[i][1] !== typeIndex) continue;
    if (isNum(variant) && rows[i][2] !== variant) continue;
    var d = hueDistance(rows[i][0], hue);
    if (d < bestDist) { bestDist = d; best = i; }
  }
  return harmony(best || 0);
}
function harmonyScore(hues) {
  if (!hues || hues.length < 2) return 1;
  var pcs = hues.map(function (h) { return hueToPc(h); });
  var cons = consonanceOfPcs(pcs);
  var spread = 0;
  for (var i = 0; i < hues.length; i++) {
    for (var j = i + 1; j < hues.length; j++) {
      spread += hueDistance(hues[i], hues[j]) / 180;
    }
  }
  var pairs = hues.length * (hues.length - 1) / 2;
  return round3(clamp(cons * 0.75 + (spread / pairs) * 0.25, 0, 1));
}
function palette(index) {
  var rows = S.data.palettes || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  return { index: idx, seed: r[0], harmonyIndex: r[1],
    colourIndices: r[2].slice(), colours: r[2].map(colour),
    mood: MOODS[r[3]] || 'serene', moodIndex: r[3], saturation: r[4] };
}
function palettesForMood(moodIndex, limit) {
  var rows = S.data.palettes || [];
  var out = [];
  for (var i = 0; i < rows.length && out.length < (limit || 12); i++) {
    if (rows[i][3] === moodIndex) out.push(palette(i));
  }
  return out;
}

/* ---------------- rhythm ---------------- */
function euclidean(pulses, steps, rotation) {
  steps = Math.max(1, Math.round(steps || 8));
  pulses = clamp(Math.round(pulses || 0), 0, steps);
  if (pulses === 0) return new Array(steps).fill(0);
  if (pulses === steps) return new Array(steps).fill(1);
  var pattern = [], counts = [], remainders = [pulses];
  var divisor = steps - pulses, level = 0;
  while (true) {
    counts.push(Math.floor(divisor / remainders[level]));
    remainders.push(divisor % remainders[level]);
    divisor = remainders[level];
    level++;
    if (remainders[level] <= 1) break;
  }
  counts.push(divisor);
  (function build(lv) {
    if (lv === -1) pattern.push(0);
    else if (lv === -2) pattern.push(1);
    else {
      for (var i = 0; i < counts[lv]; i++) build(lv - 1);
      if (remainders[lv] !== 0) build(lv - 2);
    }
  })(level);
  var first = pattern.indexOf(1);
  pattern = pattern.slice(first).concat(pattern.slice(0, first));
  var rot = mod(Math.round(rotation || 0), steps);
  return pattern.slice(rot).concat(pattern.slice(0, rot));
}
function rotatePattern(pattern, rotation) {
  if (!pattern || !pattern.length) return [];
  var rot = mod(Math.round(rotation || 0), pattern.length);
  return pattern.slice(rot).concat(pattern.slice(0, rot));
}
function patternDensity(pattern) {
  if (!pattern || !pattern.length) return 0;
  return round3(pattern.reduce(function (s, v) { return s + (v ? 1 : 0); }, 0) / pattern.length);
}
function syncopation(pattern) {
  if (!pattern || !pattern.length) return 0;
  var score = 0, hits = 0;
  for (var i = 0; i < pattern.length; i++) {
    if (!pattern[i]) continue;
    hits++;
    if (i % 2 === 1) score += 1;
    else if (i % 4 === 2) score += 0.5;
    if (!pattern[(i + 1) % pattern.length] && i % 4 === 3) score += 0.4;
  }
  return hits ? round3(score / hits) : 0;
}
function rhythm(index) {
  var rows = S.data.rhythms || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  return { index: idx, steps: r[0], pulses: r[1], rotation: r[2],
    pattern: r[3].split('').map(Number), patternString: r[3],
    density: r[4], syncopation: r[5],
    label: 'E(' + r[1] + ',' + r[0] + ') rot ' + r[2] };
}
function findRhythms(steps, minDensity, maxDensity, limit) {
  var rows = S.data.rhythms || [];
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (isNum(steps) && rows[i][0] !== steps) continue;
    if (isNum(minDensity) && rows[i][4] < minDensity) continue;
    if (isNum(maxDensity) && rows[i][4] > maxDensity) continue;
    out.push(rhythm(i));
    if (out.length >= (limit || 24)) break;
  }
  return out;
}
function quantizeBeat(beat, grid) {
  var g = safeNum(grid, 0.25);
  if (g <= 0) return beat;
  return round3(Math.round(beat / g) * g);
}
function swingTime(beat, swing, subdivision) {
  var sub = safeNum(subdivision, 0.5);
  var pos = mod(beat, sub * 2);
  if (pos >= sub && pos < sub * 2) return round3(beat + clamp(swing || 0, 0, 0.6) * sub);
  return beat;
}

/* ---------------- preset decoders ---------------- */
function instrument(index) {
  var rows = S.data.instruments || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var fams = S.data.instrumentFamilies || [];
  var words = S.data.instrumentWords || [[['Velvet']], [['Wave']]];
  var adj = words[0][0][r[1]] || 'Velvet';
  var noun = words[1][0][r[2]] || 'Wave';
  return { index: idx, family: fams[r[0]] ? fams[r[0]][0] : 'pad', familyIndex: r[0],
    name: adj + ' ' + noun + (r[3] > 1 ? ' ' + r[3] : ''),
    variant: r[3], waveform: WAVEFORMS[r[4]], waveformIndex: r[4],
    attack: r[5], decay: r[6], sustain: r[7], release: r[8],
    cutoffHz: r[9], q: r[10], detuneCents: r[11], subGain: r[12],
    vibratoHz: r[13], vibratoCents: r[14], glideSec: r[15],
    delaySend: r[16], reverbSend: r[17], chorusSend: r[18], brightness: r[19] };
}
function findInstruments(family, minBrightness, limit) {
  var rows = S.data.instruments || [];
  var fams = S.data.instrumentFamilies || [];
  var famIdx = -1;
  for (var f = 0; f < fams.length; f++) if (fams[f][0] === family) famIdx = f;
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (famIdx >= 0 && rows[i][0] !== famIdx) continue;
    if (isNum(minBrightness) && rows[i][19] < minBrightness) continue;
    out.push(instrument(i));
    if (out.length >= (limit || 24)) break;
  }
  return out;
}
function instrumentForMood(moodIndex, family, seed) {
  var rand = rng(hash('inst:' + moodIndex + ':' + family + ':' + (seed || 0)));
  var candidates = findInstruments(family, null, 400);
  if (!candidates.length) return instrument(0);
  var targetBrightness = [0.35, 0.8, 0.3, 0.45, 0.85, 0.4, 0.65, 0.5, 0.75, 0.8, 0.38, 0.6][mod(moodIndex, 12)];
  candidates.sort(function (a, b) {
    return Math.abs(a.brightness - targetBrightness) - Math.abs(b.brightness - targetBrightness);
  });
  return candidates[Math.floor(rand() * Math.min(24, candidates.length))];
}
function brush(index) {
  var rows = S.data.brushes || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var fams = S.data.brushFamilies || [];
  return { index: idx, family: fams[r[0]] ? fams[r[0]][0] : 'ink', familyIndex: r[0],
    name: (fams[r[0]] ? fams[r[0]][0] : 'ink') + ' brush ' + (idx + 1),
    sizeMin: r[1], sizeMax: r[2], opacity: r[3], hardness: r[4], grain: r[5],
    flow: r[6], hueJitter: r[7], satJitter: r[8], spacing: r[9],
    shape: r[10], blend: r[11], pitchBendSemis: r[12], velocityCurve: r[13] };
}
function brushesForFamily(family, limit) {
  var rows = S.data.brushes || [];
  var fams = S.data.brushFamilies || [];
  var famIdx = -1, out = [];
  for (var f = 0; f < fams.length; f++) if (fams[f][0] === family) famIdx = f;
  for (var i = 0; i < rows.length && out.length < (limit || 24); i++) {
    if (famIdx < 0 || rows[i][0] === famIdx) out.push(brush(i));
  }
  return out;
}
function brushSizeAt(preset, speed, pressure) {
  var t = clamp(1 - safeNum(speed, 0) / 900, 0, 1);
  var p = isNum(pressure) && pressure > 0 ? pressure : 0.55;
  return round2(lerp(preset.sizeMin, preset.sizeMax, clamp(t * 0.65 + p * 0.35, 0, 1)));
}
function velocityFromSpeed(speed, curve) {
  var t = clamp(safeNum(speed, 0) / 1100, 0, 1);
  var v;
  if (curve === 1) v = t * t;
  else if (curve === 2) v = Math.sqrt(t);
  else if (curve === 3) v = 1 - Math.pow(1 - t, 3);
  else v = t;
  return round3(clamp(0.22 + v * 0.78, 0.05, 1));
}
function effectsPreset(index) {
  var rows = S.data.effects || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var kinds = ['hall', 'plate', 'cathedral', 'room', 'dub echo', 'shimmer'];
  return { index: idx, kind: kinds[r[0]] || 'hall', kindIndex: r[0], wet: r[1],
    decaySec: r[2], feedback: r[3], delayBeats: r[4], chorusDepth: r[5],
    filterHz: r[6], drive: r[7], width: r[8] };
}
function motif(index) {
  var rows = S.data.motifs || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var contours = S.data.contours || [];
  return { index: idx, contour: contours[r[0]] ? contours[r[0]][0] : 'arch',
    contourIndex: r[0], degrees: r[1].slice(), rhythmIndex: r[2],
    velocities: r[3].slice(), mood: MOODS[r[4]] || 'serene', moodIndex: r[4],
    articulation: r[5], tension: r[6], length: r[1].length };
}
function motifsForMood(moodIndex, contourIndex, limit) {
  var rows = S.data.motifs || [];
  var out = [];
  for (var i = 0; i < rows.length && out.length < (limit || 24); i++) {
    if (isNum(moodIndex) && rows[i][4] !== moodIndex) continue;
    if (isNum(contourIndex) && rows[i][0] !== contourIndex) continue;
    out.push(motif(i));
  }
  return out;
}
function accompanimentPattern(index) {
  var rows = S.data.accompaniment || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var roles = S.data.accompRoles || [];
  return { index: idx, role: roles[r[0]] ? roles[r[0]][0] : 'arp', roleIndex: r[0],
    steps: r[1], pattern: r[2].slice(), density: r[3], rhythmIndex: r[4],
    swing: r[5], humanize: r[6], registerMidi: r[7] };
}
function accompanimentForRole(role, maxDensity, limit) {
  var rows = S.data.accompaniment || [];
  var roles = S.data.accompRoles || [];
  var roleIdx = -1, out = [];
  for (var f = 0; f < roles.length; f++) if (roles[f][0] === role) roleIdx = f;
  for (var i = 0; i < rows.length && out.length < (limit || 24); i++) {
    if (roleIdx >= 0 && rows[i][0] !== roleIdx) continue;
    if (isNum(maxDensity) && rows[i][3] > maxDensity) continue;
    out.push(accompanimentPattern(i));
  }
  return out;
}
var _markovIndex = null;
function markovWeights(styleIndex, fromPc) {
  var rows = S.data.markov || [];
  if (!_markovIndex || _markovIndex.length !== rows.length) {
    _markovIndex = { length: rows.length, map: {} };
    for (var i = 0; i < rows.length; i++) {
      var key = rows[i][0] + ':' + rows[i][1];
      (_markovIndex.map[key] = _markovIndex.map[key] || [])[rows[i][2]] = rows[i][3];
    }
  }
  var styles = S.data.markovStyles || [];
  var si = mod(Math.round(styleIndex || 0), Math.max(1, styles.length));
  var w = _markovIndex.map[si + ':' + mod(fromPc, 12)] || [];
  var out = [];
  for (var pc = 0; pc < 12; pc++) out.push(safeNum(w[pc], 0.05));
  return out;
}
function markovNext(rand, styleIndex, fromPc, allowedMask) {
  var weights = markovWeights(styleIndex, fromPc);
  if (isNum(allowedMask)) {
    weights = weights.map(function (w, pc) {
      return (allowedMask & (1 << pc)) ? w : w * 0.02;
    });
  }
  return weightedPick(rand, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], weights);
}
function artwork(index) {
  var rows = S.data.artworks || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var words = S.data.titleWords || [[['Silent']], [['Garden']]];
  var adj = words[0][0][r[1]] || 'Silent';
  var noun = words[1][0][r[2]] || 'Garden';
  return { index: idx, seed: r[0], title: adj + ' ' + noun,
    scaleInstanceIndex: r[3], harmonyIndex: r[4], instrumentIndex: r[5],
    brushIndex: r[6], motifIndex: r[7], tempoBpm: r[8], bars: r[9],
    density: r[10], mood: MOODS[r[11]] || 'serene', moodIndex: r[11],
    strokeCount: r[12], paletteIndex: r[13], progressionIndex: r[14] };
}
function artworksForMood(moodIndex, limit, offset) {
  var rows = S.data.artworks || [];
  var out = [], skipped = 0;
  for (var i = 0; i < rows.length && out.length < (limit || 24); i++) {
    if (rows[i][11] !== moodIndex) continue;
    if (skipped < (offset || 0)) { skipped++; continue; }
    out.push(artwork(i));
  }
  return out;
}
function challenge(index) {
  var rows = S.data.challenges || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  var r = rows[idx];
  var types = S.data.challengeTypes || [];
  return { index: idx, kind: types[r[0]] ? types[r[0]][0] : 'paint-melody',
    kindIndex: r[0], targetIndex: r[1], tolerance: r[2], timeSec: r[3],
    points: r[4], difficulty: r[5], mood: MOODS[r[6]] || 'serene',
    moodIndex: r[6], noteCount: r[7] };
}
function challengesForKind(kind, limit) {
  var rows = S.data.challenges || [];
  var types = S.data.challengeTypes || [];
  var kindIdx = -1, out = [];
  for (var f = 0; f < types.length; f++) if (types[f][0] === kind) kindIdx = f;
  for (var i = 0; i < rows.length && out.length < (limit || 24); i++) {
    if (kindIdx < 0 || rows[i][0] === kindIdx) out.push(challenge(i));
  }
  return out;
}
function temperament(index) {
  var rows = S.data.temperaments || [];
  if (!rows.length) return null;
  var idx = mod(Math.round(index || 0), rows.length);
  return { index: idx, name: rows[idx][0], centsPerPc: rows[idx][1].slice() };
}
function catalogCounts() {
  var d = S.data, out = {};
  Object.keys(d).forEach(function (k) {
    out[k] = Array.isArray(d[k]) ? d[k].length : 0;
  });
  return out;
}
function totalCatalogRows() {
  var counts = catalogCounts(), total = 0;
  Object.keys(counts).forEach(function (k) { total += counts[k]; });
  return total;
}

S.theory = {
  NOTE_NAMES: NOTE_NAMES, NOTE_NAMES_FLAT: NOTE_NAMES_FLAT, SOLFEGE: SOLFEGE,
  MOODS: MOODS, WAVEFORMS: WAVEFORMS, INTERVAL_NAMES: INTERVAL_NAMES,
  INTERVAL_SHORT: INTERVAL_SHORT, SEMI_CONSONANCE: SEMI_CONSONANCE,
  DEGREE_NAMES: DEGREE_NAMES, ROMAN: ROMAN,
  clamp: clamp, lerp: lerp, mod: mod, round2: round2, round3: round3,
  rng: rng, hash: hash, pick: pick, shuffle: shuffle, weightedPick: weightedPick,
  pcOf: pcOf, octaveOf: octaveOf, noteName: noteName, pcName: pcName,
  midiToFreq: midiToFreq, freqToMidi: freqToMidi, centsBetween: centsBetween,
  transpose: transpose, intervalSemitones: intervalSemitones,
  intervalName: intervalName, intervalShort: intervalShort,
  intervalConsonance: intervalConsonance, isConsonantInterval: isConsonantInterval,
  nearestRatio: nearestRatio,
  maskOf: maskOf, pcsOfMask: pcsOfMask, transposeMask: transposeMask,
  invertMask: invertMask, intervalVector: intervalVector, primeForm: primeForm,
  consonanceOfPcs: consonanceOfPcs, pcSetInfo: pcSetInfo,
  setClassMembers: setClassMembers,
  scaleType: scaleType, scaleInstance: scaleInstance,
  findScaleInstance: findScaleInstance, scaleNotesMidi: scaleNotesMidi,
  degreeToMidi: degreeToMidi, midiToDegree: midiToDegree,
  isInScale: isInScale, quantizeToScale: quantizeToScale, scaleFit: scaleFit,
  suggestScales: suggestScales, searchScaleTypes: searchScaleTypes,
  scaleChordSuggestions: scaleChordSuggestions,
  chordType: chordType, chordSymbol: chordSymbol,
  chordPitchClasses: chordPitchClasses, chordNotesMidi: chordNotesMidi,
  detectChord: detectChord, voicing: voicing, voicingsFor: voicingsFor,
  voiceLeadingCost: voiceLeadingCost, nearestVoicing: nearestVoicing,
  progressionTemplate: progressionTemplate, progression: progression,
  findProgressions: findProgressions, cadenceAt: cadenceAt,
  hslToRgb: hslToRgb, rgbToHex: rgbToHex, hexToRgb: hexToRgb, rgbToHsl: rgbToHsl,
  hslString: hslString, hueDistance: hueDistance, colourDistance: colourDistance,
  colorDistance: colourDistance, relativeLuminance: relativeLuminance,
  contrastRatio: contrastRatio, hueToPc: hueToPc, pcToHue: pcToHue,
  colour: colour, color: colour, nearestColour: nearestColour,
  nearestColor: nearestColour, colourToPitch: colourToPitch,
  colorToPitch: colourToPitch, harmony: harmony, harmonyForHue: harmonyForHue,
  harmonyScore: harmonyScore, palette: palette, palettesForMood: palettesForMood,
  euclidean: euclidean, rotatePattern: rotatePattern,
  patternDensity: patternDensity, syncopation: syncopation, rhythm: rhythm,
  findRhythms: findRhythms, quantizeBeat: quantizeBeat, swingTime: swingTime,
  instrument: instrument, findInstruments: findInstruments,
  instrumentForMood: instrumentForMood, brush: brush,
  brushesForFamily: brushesForFamily, brushSizeAt: brushSizeAt,
  velocityFromSpeed: velocityFromSpeed, effectsPreset: effectsPreset,
  motif: motif, motifsForMood: motifsForMood,
  accompanimentPattern: accompanimentPattern,
  accompanimentForRole: accompanimentForRole, markovWeights: markovWeights,
  markovNext: markovNext, artwork: artwork, artworksForMood: artworksForMood,
  challenge: challenge, challengesForKind: challengesForKind,
  temperament: temperament, catalogCounts: catalogCounts,
  totalCatalogRows: totalCatalogRows
};
/* Flatten the most-used theory helpers onto S for UI/engine convenience. */
['clamp', 'lerp', 'mod', 'rng', 'hash', 'pcOf', 'noteName', 'pcName',
 'midiToFreq', 'scaleInstance', 'chordType', 'detectChord', 'colour',
 'harmony', 'instrument', 'brush', 'motif', 'artwork', 'challenge',
 'progression', 'rhythm', 'palette', 'nearestVoicing'].forEach(function (k) {
  if (!S[k]) S[k] = S.theory[k];
});
S.MOODS = MOODS;
S.NOTE_NAMES = NOTE_NAMES;
})();
