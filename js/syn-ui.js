/* Copyright (c) WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond #1004 - Synesthesia. */
/* Synesthesia world UI: paint with sound, compose with colour.
   Canvas strokes sing (pitch from height, timbre from colour, rhythm from
   stroke speed); colour harmonies map to chords; a generative accompaniment,
   loop recorder, seeded gallery and challenges share the same note model.
   AudioContext and canvas are guarded so jsdom boot smoke opens cleanly. */
;(function () {
'use strict';
var root = (typeof window !== 'undefined') ? window : globalThis;
var WB = root.WB || (root.WB = { logic: {} });
WB.logic = WB.logic || {};
var S = WB.logic.synesthesia = WB.logic.synesthesia || {};
S.data = S.data || {};
function T() { return S.theory; }
function E() { return S.engine; }
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function isNum(v) { return typeof v === 'number' && isFinite(v); }

var CANVAS_W = 960;
var CANVAS_H = 540;

function makeEl(tag, cls, text) {
  var el = null;
  if (WB && typeof WB.el === 'function') {
    try { el = WB.el(tag, cls || '', text || ''); } catch (e) { el = null; }
  }
  if (!el && typeof document !== 'undefined' && document.createElement) {
    el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
  }
  return el;
}
function append(parent, child) {
  if (parent && child && parent.appendChild) parent.appendChild(child);
  return child;
}
function clearEl(el) {
  if (!el) return;
  try {
    while (el.firstChild) el.removeChild(el.firstChild);
  } catch (e) { /* fall through */ }
  try { el.textContent = ''; } catch (e) { /* ignore */ }
}
function setStyle(el, styles) {
  if (!el || !el.style) return el;
  Object.keys(styles).forEach(function (k) {
    try { el.style[k] = styles[k]; } catch (e) { /* ignore */ }
  });
  return el;
}
function on(el, eventName, handler) {
  if (el && el.addEventListener) el.addEventListener(eventName, handler);
  return handler;
}
function off(el, eventName, handler) {
  if (el && el.removeEventListener) {
    try { el.removeEventListener(eventName, handler); } catch (e) { /* ignore */ }
  }
}
function button(parent, label, handler, title) {
  var b = makeEl('button', 'syn-btn', label);
  if (b) {
    b.type = 'button';
    if (title && b.setAttribute) b.setAttribute('title', title);
    setStyle(b, { cursor: 'pointer', padding: '6px 12px', borderRadius: '999px',
      border: '1px solid rgba(255,255,255,.28)', background: 'rgba(255,255,255,.08)',
      color: 'inherit', font: 'inherit', fontSize: '13px' });
    on(b, 'click', handler);
  }
  return append(parent, b);
}
function labelled(parent, labelText, control) {
  var wrap = makeEl('label', 'syn-field');
  setStyle(wrap, { display: 'flex', flexDirection: 'column', gap: '3px',
    fontSize: '11px', letterSpacing: '.06em', textTransform: 'uppercase',
    opacity: '0.92' });
  append(wrap, makeEl('span', '', labelText));
  append(wrap, control);
  return append(parent, wrap);
}
function selectEl(options, value, handler) {
  var sel = makeEl('select', 'syn-select');
  setStyle(sel, { padding: '5px 8px', borderRadius: '8px', maxWidth: '230px',
    background: 'rgba(20,20,34,.92)', color: '#f4f1ff',
    border: '1px solid rgba(255,255,255,.25)', font: 'inherit', fontSize: '13px' });
  (options || []).forEach(function (opt) {
    var o = makeEl('option', '', opt.label);
    if (o) {
      o.value = String(opt.value);
      if (o.setAttribute) o.setAttribute('value', String(opt.value));
      append(sel, o);
    }
  });
  if (sel) {
    sel.value = String(value);
    on(sel, 'change', function (ev) {
      handler(ev && ev.target ? ev.target.value : sel.value);
    });
  }
  return sel;
}
function rangeEl(min, max, step, value, handler) {
  var input = makeEl('input', 'syn-range');
  if (input) {
    input.type = 'range';
    input.min = String(min); input.max = String(max);
    input.step = String(step); input.value = String(value);
    setStyle(input, { width: '130px', accentColor: '#c792ff' });
    on(input, 'input', function (ev) {
      handler(Number(ev && ev.target ? ev.target.value : input.value));
    });
    on(input, 'change', function (ev) {
      handler(Number(ev && ev.target ? ev.target.value : input.value));
    });
  }
  return input;
}
function textInput(value, placeholder, handler) {
  var input = makeEl('input', 'syn-text');
  if (input) {
    input.type = 'text';
    input.value = value || '';
    if (input.setAttribute) input.setAttribute('placeholder', placeholder || '');
    setStyle(input, { padding: '6px 10px', borderRadius: '8px',
      background: 'rgba(20,20,34,.92)', color: '#f4f1ff',
      border: '1px solid rgba(255,255,255,.25)', font: 'inherit', fontSize: '13px' });
    on(input, 'input', function (ev) {
      handler(ev && ev.target ? ev.target.value : input.value);
    });
  }
  return input;
}
function panel(parent, title) {
  var box = makeEl('section', 'syn-panel');
  setStyle(box, { border: '1px solid rgba(255,255,255,.16)', borderRadius: '16px',
    padding: '14px 16px', background: 'rgba(255,255,255,.045)',
    display: 'flex', flexDirection: 'column', gap: '10px', minWidth: '260px',
    flex: '1 1 300px' });
  var head = makeEl('h3', '', title);
  setStyle(head, { margin: '0', fontSize: '15px', letterSpacing: '.04em' });
  append(box, head);
  append(parent, box);
  return box;
}
function row(parent, gap) {
  var r = makeEl('div', 'syn-row');
  setStyle(r, { display: 'flex', flexWrap: 'wrap', gap: (gap || 10) + 'px',
    alignItems: 'end' });
  return append(parent, r);
}
function noteText(parent, text) {
  var p = makeEl('p', 'syn-note', text);
  setStyle(p, { margin: '0', fontSize: '13px', lineHeight: '1.55', opacity: '0.88' });
  return append(parent, p);
}
function soulRemember(text) {
  try {
    if (WB.soul && typeof WB.soul.remember === 'function') {
      WB.soul.remember('synesthesia', text);
    }
    if (WB.soul && typeof WB.soul.mutate === 'function') WB.soul.mutate(2, 'synesthesia');
    if (WB.bus && typeof WB.bus.emit === 'function') {
      WB.bus.emit('memory:add', { world: 'synesthesia', text: text });
    }
  } catch (e) { /* soul is optional */ }
}

function open(el, ctx) {
  var t = T(), engine = E();
  clearEl(el);
  var state = {
    scaleTypeIndex: 0, rootPc: 0, moodIndex: 7, harmonyType: 2,
    harmonyIndex: 0, instrumentIndex: 12, brushIndex: 4,
    temperamentIndex: 0, tempoBpm: 96, density: 0.6,
    hue: 265, sat: 78, light: 62,
    strokes: [], notes: [], currentStroke: null, strokeSeq: 0,
    painting: false, lastPoint: null, lastNoteAt: 0, lastNotePoint: null,
    recording: false, recordStartedAt: 0, loopBars: 4,
    challenge: null, challengeNotes: [], challengeHues: [], totalPoints: 0,
    progressionTemplateIndex: 0, seed: 1004, title: 'Untitled synesthesia',
    playheadBeat: null, generativeBars: [], destroyed: false
  };
  state.scale = t.findScaleInstance(state.scaleTypeIndex, state.rootPc) ||
    t.scaleInstance(0);
  state.harmony = t.harmonyForHue(state.hue, state.harmonyType, 1);
  state.harmonyIndex = state.harmony.index;
  var audio = S.audio.createAudioEngine({ volume: 0.8 });
  var gallery = engine.createGallery();
  var loop = engine.createLoopRecorder({ bars: state.loopBars, beatsPerBar: 4 });
  var listeners = [];
  function listen(target, name, handler) {
    on(target, name, handler);
    listeners.push([target, name, handler]);
  }

  var rootBox = makeEl('div', 'syn-world');
  setStyle(rootBox, { color: '#f4f1ff', fontFamily: 'system-ui, sans-serif',
    padding: '18px', display: 'flex', flexDirection: 'column', gap: '14px',
    background: 'radial-gradient(1200px 600px at 20% 0%, #2a1a4d 0%, #12101f 55%, #0b0a14 100%)',
    borderRadius: '20px', boxSizing: 'border-box' });
  append(el, rootBox);

  /* ---------- header ---------- */
  var header = row(rootBox, 14);
  var titleBox = makeEl('div', '');
  setStyle(titleBox, { flex: '1 1 340px' });
  var h1 = makeEl('h2', '', '🎨 Synesthesia 共感畫布');
  setStyle(h1, { margin: '0 0 4px', fontSize: '28px' });
  append(titleBox, h1);
  noteText(titleBox, 'Paint with sound, compose with colour. Strokes sing: ' +
    'height is pitch, colour is timbre, speed is rhythm. Colour harmonies ' +
    'become chords, and a generative band accompanies your painting. ' +
    'Seeded gallery pieces are generative 示意 / 虛構 artworks.');
  append(header, titleBox);
  var audioBox = makeEl('div', '');
  setStyle(audioBox, { display: 'flex', flexDirection: 'column', gap: '6px',
    alignItems: 'flex-start' });
  var audioStatus = makeEl('div', '', audio.isSupported() ?
    '🔇 Audio ready — enable sound to hear strokes sing.' :
    '🔇 WebAudio unavailable here; painting still works silently.');
  setStyle(audioStatus, { fontSize: '13px', opacity: '0.9' });
  append(audioBox, audioStatus);
  var audioRow = row(audioBox, 8);
  button(audioRow, '🔊 Enable audio', function () { enableAudio(); });
  button(audioRow, '⏹ Stop all sound', function () {
    audio.stopAll();
    setStatus('All sound stopped.');
  });
  labelled(audioRow, 'Volume', rangeEl(0, 1, 0.01, 0.8, function (v) {
    audio.setVolume(v);
  }));
  append(header, audioBox);
  var status = makeEl('div', 'syn-status', '');
  setStyle(status, { fontSize: '13px', minHeight: '18px', color: '#d9c8ff' });
  append(rootBox, status);
  function setStatus(text) { if (status) status.textContent = text; }
  function enableAudio() {
    var context = audio.ensureContext();
    if (context) {
      audioStatus.textContent = '🔊 Audio on (' + audio.state() + '). Paint to sing.';
      setStatus('Audio enabled. Every stroke now plays through the selected instrument.');
      var chord = currentColourChord();
      audio.playChord(chord.notes, t.instrument(state.instrumentIndex),
        { velocity: 0.5, durationBeats: 2 });
    } else {
      audioStatus.textContent = '🔇 WebAudio unavailable; silent painting mode.';
      setStatus('No AudioContext in this environment — notes are still recorded and analysed.');
    }
    return !!context;
  }

  /* ---------- toolbar ---------- */
  var toolbar = makeEl('div', 'syn-toolbar');
  setStyle(toolbar, { display: 'flex', flexWrap: 'wrap', gap: '12px',
    alignItems: 'end', border: '1px solid rgba(255,255,255,.16)',
    borderRadius: '16px', padding: '12px 14px', background: 'rgba(255,255,255,.045)' });
  append(rootBox, toolbar);

  var scaleOptions = (S.data.scaleTypes || []).map(function (rowData, i) {
    return { value: i, label: rowData[0] + ' (' + rowData[3].length + ' notes)' };
  });
  var scaleSelect = selectEl(scaleOptions, state.scaleTypeIndex, function (v) {
    setScale(Number(v), state.rootPc);
  });
  labelled(toolbar, 'Scale / mode (' + scaleOptions.length + ')', scaleSelect);
  var rootSelect = selectEl(t.NOTE_NAMES.map(function (n, i) {
    return { value: i, label: n };
  }), state.rootPc, function (v) { setScale(state.scaleTypeIndex, Number(v)); });
  labelled(toolbar, 'Root', rootSelect);
  var moodSelect = selectEl(t.MOODS.map(function (m, i) {
    return { value: i, label: m };
  }), state.moodIndex, function (v) {
    state.moodIndex = Number(v);
    refreshArtworkGrid();
    setStatus('Mood: ' + t.MOODS[state.moodIndex] + '. Generative band and gallery follow it.');
  });
  labelled(toolbar, 'Mood', moodSelect);
  var harmonyTypeOptions = (S.data.harmonyTypes || []).map(function (rowData, i) {
    return { value: i, label: rowData[0] };
  });
  var harmonySelect = selectEl(harmonyTypeOptions, state.harmonyType, function (v) {
    state.harmonyType = Number(v);
    refreshHarmony();
  });
  labelled(toolbar, 'Colour harmony', harmonySelect);

  var instrumentFamilySelect = null, instrumentSelect = null;
  var instrumentWrap = makeEl('div', '');
  setStyle(instrumentWrap, { display: 'flex', gap: '8px', alignItems: 'end' });
  append(toolbar, instrumentWrap);
  function refreshInstrumentOptions(family) {
    clearEl(instrumentWrap);
    var families = (S.data.instrumentFamilies || []).map(function (f) { return f[0]; });
    instrumentFamilySelect = selectEl(families.map(function (f) {
      return { value: f, label: f };
    }), family || 'pad', function (v) { refreshInstrumentOptions(v); });
    labelled(instrumentWrap, 'Instrument family', instrumentFamilySelect);
    var presets = t.findInstruments(family || 'pad', null, 72);
    instrumentSelect = selectEl(presets.map(function (p) {
      return { value: p.index, label: p.name + ' · ' + p.waveform };
    }), presets.length ? presets[0].index : 0, function (v) {
      setInstrument(Number(v));
    });
    labelled(instrumentWrap, 'Preset (' + (S.data.instruments || []).length + ' total)',
      instrumentSelect);
    if (presets.length) setInstrument(presets[0].index, true);
  }
  var brushWrap = makeEl('div', '');
  setStyle(brushWrap, { display: 'flex', gap: '8px', alignItems: 'end' });
  append(toolbar, brushWrap);
  var brushSelect = null;
  function refreshBrushOptions(family) {
    clearEl(brushWrap);
    var families = (S.data.brushFamilies || []).map(function (f) { return f[0]; });
    var famSelect = selectEl(families.map(function (f) {
      return { value: f, label: f };
    }), family || 'neon', function (v) { refreshBrushOptions(v); });
    labelled(brushWrap, 'Brush family', famSelect);
    var presets = t.brushesForFamily(family || 'neon', 72);
    brushSelect = selectEl(presets.map(function (p) {
      return { value: p.index, label: p.name + ' · ' +
        Math.round(p.sizeMin) + '-' + Math.round(p.sizeMax) + 'px' };
    }), presets.length ? presets[0].index : 0, function (v) {
      state.brushIndex = Number(v);
      describeBrush();
    });
    labelled(brushWrap, 'Brush (' + (S.data.brushes || []).length + ' total)', brushSelect);
    if (presets.length) state.brushIndex = presets[0].index;
  }
  var temperamentOptions = (S.data.temperaments || []).map(function (rowData, i) {
    return { value: i, label: rowData[0] };
  });
  labelled(toolbar, 'Temperament', selectEl(temperamentOptions, 0, function (v) {
    state.temperamentIndex = Number(v);
    audio.setTemperament(state.temperamentIndex);
    setStatus('Temperament: ' + t.temperament(state.temperamentIndex).name +
      ' (frequencies from the note table).');
  }));
  var tempoLabel = makeEl('span', '', state.tempoBpm + ' BPM');
  var tempoWrap = makeEl('div', '');
  append(tempoWrap, rangeEl(48, 176, 1, state.tempoBpm, function (v) {
    state.tempoBpm = Math.round(v);
    tempoLabel.textContent = state.tempoBpm + ' BPM';
    audio.setDelayBeats(0.75, state.tempoBpm);
  }));
  append(tempoWrap, tempoLabel);
  labelled(toolbar, 'Tempo', tempoWrap);
  var densityLabel = makeEl('span', '', Math.round(state.density * 100) + '%');
  var densityWrap = makeEl('div', '');
  append(densityWrap, rangeEl(0.1, 1, 0.01, state.density, function (v) {
    state.density = v;
    densityLabel.textContent = Math.round(v * 100) + '%';
  }));
  append(densityWrap, densityLabel);
  labelled(toolbar, 'Accompaniment density', densityWrap);

  function setScale(typeIndex, rootPc, quiet) {
    state.scaleTypeIndex = typeIndex;
    state.rootPc = rootPc;
    state.scale = t.findScaleInstance(typeIndex, rootPc) || t.scaleInstance(0);
    if (scaleSelect) scaleSelect.value = String(typeIndex);
    if (rootSelect) rootSelect.value = String(rootPc);
    drawCanvas();
    updateAnalysis();
    if (!quiet) {
      setStatus('Scale: ' + state.scale.label + ' — notes ' +
        state.scale.pitchClasses.map(function (pc) { return t.pcName(pc); }).join(' ') +
        ' · consonance ' + Math.round(state.scale.consonance * 100) + '%.');
    }
    return state.scale;
  }
  function setInstrument(index, quiet) {
    state.instrumentIndex = index;
    if (instrumentSelect) instrumentSelect.value = String(index);
    if (!quiet) {
      var preset = t.instrument(index);
      setStatus('Instrument: ' + preset.name + ' (' + preset.family + ', ' +
        preset.waveform + ', cutoff ' + preset.cutoffHz + ' Hz, reverb ' +
        Math.round(preset.reverbSend * 100) + '%).');
      if (audio.hasContext()) {
        audio.playNote({ midi: 69, velocity: 0.6, durationBeats: 1, role: 'preview' }, preset);
      }
    }
  }
  function describeBrush() {
    var b = t.brush(state.brushIndex);
    setStatus('Brush: ' + b.name + ' — size ' + Math.round(b.sizeMin) + '-' +
      Math.round(b.sizeMax) + 'px, opacity ' + Math.round(b.opacity * 100) +
      '%, grain ' + Math.round(b.grain * 100) + '%, pitch bend ±' +
      b.pitchBendSemis + ' semitones.');
  }

  /* ---------- palette + colour chord ---------- */
  var paletteBox = makeEl('div', 'syn-palette');
  setStyle(paletteBox, { display: 'flex', flexWrap: 'wrap', gap: '12px',
    alignItems: 'center', border: '1px solid rgba(255,255,255,.16)',
    borderRadius: '16px', padding: '12px 14px', background: 'rgba(255,255,255,.045)' });
  append(rootBox, paletteBox);
  var swatchRow = row(paletteBox, 8);
  var colourPreview = makeEl('div', '');
  setStyle(colourPreview, { width: '54px', height: '54px', borderRadius: '14px',
    border: '2px solid rgba(255,255,255,.5)' });
  append(paletteBox, colourPreview);
  var colourReadout = makeEl('div', '');
  setStyle(colourReadout, { fontSize: '13px', lineHeight: '1.5', flex: '1 1 260px' });
  append(paletteBox, colourReadout);
  var hueSlider = rangeEl(0, 359, 1, state.hue, function (v) {
    setColour(v, state.sat, state.light);
  });
  labelled(paletteBox, 'Hue', hueSlider);
  var satSlider = rangeEl(0, 100, 1, state.sat, function (v) {
    setColour(state.hue, v, state.light, true);
  });
  labelled(paletteBox, 'Saturation', satSlider);
  var lightSlider = rangeEl(8, 92, 1, state.light, function (v) {
    setColour(state.hue, state.sat, v, true);
  });
  labelled(paletteBox, 'Lightness', lightSlider);
  var colourBtnRow = row(paletteBox, 8);
  button(colourBtnRow, '🎹 Play colour chord', function () { playColourChord(); });
  button(colourBtnRow, '➡ Suggest next colour', function () {
    var next = engine.suggestNextColour(state.hue, state.harmonyType);
    setColour(next.hue, state.sat, state.light);
    setStatus('Next colour in the ' + next.harmony.typeName + ' harmony: hue ' +
      next.hue + '° = pitch class ' + t.pcName(next.pc) + '.');
  });
  button(colourBtnRow, '🎛 Instrument for this colour', function () {
    var preset = engine.suggestInstrumentForColour(state.hue, state.sat, state.light, state.seed);
    setInstrument(preset.index);
  });
  button(colourBtnRow, '🌈 Random palette', function () {
    var pal = t.palette(Math.floor(Math.random() * (S.data.palettes || [1]).length));
    if (pal && pal.colours.length) {
      state.harmonyIndex = pal.harmonyIndex;
      state.harmony = t.harmony(pal.harmonyIndex);
      setColour(pal.colours[0].hue, pal.colours[0].sat, pal.colours[0].light);
      setStatus('Palette #' + pal.index + ' (' + pal.mood + '): ' +
        pal.colours.map(function (c) { return c.hex; }).join(' '));
    }
  });

  function currentColourChord() {
    return engine.colourToChord(state.hue, state.sat, state.light, state.scale);
  }
  function refreshHarmony() {
    state.harmony = t.harmonyForHue(state.hue, state.harmonyType, state.sat > 65 ? 1 : 0);
    state.harmonyIndex = state.harmony.index;
    clearEl(swatchRow);
    state.harmony.colours.forEach(function (c) {
      var sw = makeEl('button', 'syn-swatch', '');
      sw.type = 'button';
      if (sw.setAttribute) {
        sw.setAttribute('title', 'hue ' + c.hue + '° = ' + t.pcName(c.pc));
        sw.setAttribute('aria-label', 'colour hue ' + c.hue);
      }
      setStyle(sw, { width: '42px', height: '42px', borderRadius: '12px',
        background: c.css, border: '2px solid rgba(255,255,255,.45)',
        cursor: 'pointer', padding: '0' });
      on(sw, 'click', function () {
        setColour(c.hue, c.sat, c.light);
        playColourChord();
      });
      append(swatchRow, sw);
    });
    updateColourReadout();
  }
  function updateColourReadout() {
    var chord = currentColourChord();
    var pitch = t.colourToPitch(state.hue, state.sat, state.light, state.scale, 65);
    colourPreview.style.background = t.hslString(state.hue, state.sat, state.light);
    colourReadout.textContent =
      'Colour hsl(' + Math.round(state.hue) + ', ' + Math.round(state.sat) + '%, ' +
      Math.round(state.light) + '%) = ' + t.rgbToHex(t.hslToRgb(state.hue, state.sat, state.light)) +
      ' → pitch ' + pitch.name + ' (' + pitch.waveform + ', cutoff ' + pitch.cutoffHz +
      ' Hz) · chord ' + chord.symbol + ' (' + chord.name + ') · ' +
      state.harmony.typeName + ' harmony, tension ' +
      Math.round(state.harmony.tension * 100) + '%';
    return chord;
  }
  function setColour(hue, sat, light, keepHarmony) {
    state.hue = ((Math.round(hue) % 360) + 360) % 360;
    state.sat = clamp(Math.round(sat), 0, 100);
    state.light = clamp(Math.round(light), 5, 95);
    if (hueSlider) hueSlider.value = String(state.hue);
    if (satSlider) satSlider.value = String(state.sat);
    if (lightSlider) lightSlider.value = String(state.light);
    if (!keepHarmony) refreshHarmony();
    else updateColourReadout();
    return currentColourChord();
  }
  function playColourChord() {
    enableAudioIfNeeded();
    var chord = currentColourChord();
    audio.playChord(chord.notes, t.instrument(state.instrumentIndex),
      { velocity: 0.66, durationBeats: 2.5, strumSec: 0.045 });
    chord.notes.forEach(function (midi, i) {
      registerNote({ midi: midi, velocity: 0.66, durationBeats: 2.5,
        hue: state.harmony.hues[i % state.harmony.hues.length],
        sat: state.sat, light: state.light, role: 'chord',
        beat: currentBeat(), instrumentIndex: state.instrumentIndex }, false);
    });
    state.challengeHues = state.harmony.hues.slice();
    setStatus('Colour chord: ' + chord.symbol + ' — ' +
      chord.notes.map(function (m) { return t.noteName(m); }).join(' ') +
      ' (' + chord.voicing.styleName + ' voicing).');
    updateAnalysis();
    return chord;
  }
  function enableAudioIfNeeded() {
    if (!audio.hasContext() && audio.isSupported()) enableAudio();
  }

  /* ---------- canvas ---------- */
  var canvasWrap = makeEl('div', 'syn-canvas-wrap');
  setStyle(canvasWrap, { border: '1px solid rgba(255,255,255,.2)',
    borderRadius: '18px', overflow: 'hidden', background: '#101018',
    position: 'relative' });
  append(rootBox, canvasWrap);
  var canvas = makeEl('canvas', 'syn-canvas');
  if (canvas) {
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    if (canvas.setAttribute) {
      canvas.setAttribute('width', String(CANVAS_W));
      canvas.setAttribute('height', String(CANVAS_H));
      canvas.setAttribute('aria-label',
        'Synesthesia painting canvas. Drag to paint singing strokes.');
      canvas.setAttribute('tabindex', '0');
    }
    setStyle(canvas, { display: 'block', width: '100%', height: 'auto',
      touchAction: 'none', cursor: 'crosshair' });
  }
  append(canvasWrap, canvas);
  var canvasCtx = null;
  try {
    canvasCtx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  } catch (e) { canvasCtx = null; }
  if (!canvasCtx) {
    noteText(canvasWrap, 'Canvas 2D is unavailable in this environment; ' +
      'painting logic, analysis, gallery and challenges still work via the controls.');
  }
  var canvasBar = row(rootBox, 8);
  button(canvasBar, '🧹 Clear painting', function () { clearPainting(); });
  button(canvasBar, '↩ Undo stroke', function () { undoStroke(); });
  button(canvasBar, '▶ Replay painting', function () { replayPainting(); });
  button(canvasBar, '🖼 Export PNG', function () { exportPng(true); });
  button(canvasBar, '✒ Export SVG', function () { downloadText(exportSvg(), 'synesthesia.svg', 'image/svg+xml'); });
  button(canvasBar, '🎼 Export MIDI', function () { exportMidi(); });
  button(canvasBar, '🧾 Export JSON', function () {
    downloadText(engine.pieceToJson(currentPiece()), 'synesthesia-piece.json', 'application/json');
  });
  var paintHint = makeEl('span', '',
    'Drag on the canvas: top = high pitch, bottom = low. Fast strokes = short bright notes.');
  setStyle(paintHint, { fontSize: '12px', opacity: '0.8' });
  append(canvasBar, paintHint);

  function drawCanvas() {
    if (!canvasCtx) return false;
    var g = canvasCtx;
    try {
      var gradient = g.createLinearGradient ? g.createLinearGradient(0, 0, 0, CANVAS_H) : null;
      if (gradient && gradient.addColorStop) {
        gradient.addColorStop(0, '#1d1436');
        gradient.addColorStop(0.55, '#12101f');
        gradient.addColorStop(1, '#0a1626');
        g.fillStyle = gradient;
      } else {
        g.fillStyle = '#12101f';
      }
      g.fillRect(0, 0, CANVAS_W, CANVAS_H);
      /* Staff lanes for scale tones across the pitch range. */
      var lowMidi = 41, highMidi = 89;
      for (var midi = lowMidi; midi <= highMidi; midi++) {
        var y = CANVAS_H - ((midi - lowMidi) / (highMidi - lowMidi)) * CANVAS_H;
        var inScale = state.scale && t.isInScale(state.scale, midi);
        var isRoot = state.scale && t.pcOf(midi) === state.scale.rootPc;
        g.strokeStyle = isRoot ? 'rgba(255,214,120,.4)' :
          inScale ? 'rgba(255,255,255,.13)' : 'rgba(255,255,255,.035)';
        g.lineWidth = isRoot ? 1.4 : 1;
        g.beginPath(); g.moveTo(0, y); g.lineTo(CANVAS_W, y); g.stroke();
        if (isRoot && g.fillText) {
          g.fillStyle = 'rgba(255,214,120,.75)';
          g.font = '11px system-ui, sans-serif';
          g.fillText(t.noteName(midi), 8, y - 3);
        }
      }
      /* Bar lines every quarter of the canvas. */
      g.strokeStyle = 'rgba(255,255,255,.09)';
      for (var bar = 1; bar < 4; bar++) {
        var bx = (CANVAS_W / 4) * bar;
        g.beginPath(); g.moveTo(bx, 0); g.lineTo(bx, CANVAS_H); g.stroke();
      }
      state.strokes.forEach(function (stroke) { drawStroke(g, stroke); });
      if (state.currentStroke) drawStroke(g, state.currentStroke);
      /* Note dots glow at their pitch height. */
      state.notes.slice(-240).forEach(function (note) {
        var ny = CANVAS_H - ((note.midi - lowMidi) / (highMidi - lowMidi)) * CANVAS_H;
        var nx = isNum(note.x) ? note.x :
          ((note.beat || 0) % 16) / 16 * CANVAS_W;
        g.fillStyle = t.hslString(note.hue || 265, note.sat || 75, note.light || 65, 0.85);
        g.beginPath();
        g.arc(clamp(nx, 4, CANVAS_W - 4), clamp(ny, 4, CANVAS_H - 4),
          3 + (note.velocity || 0.6) * 6, 0, Math.PI * 2);
        g.fill();
      });
      if (isNum(state.playheadBeat)) {
        var px = ((state.playheadBeat % 16) / 16) * CANVAS_W;
        g.strokeStyle = 'rgba(255,255,255,.65)';
        g.lineWidth = 2;
        g.beginPath(); g.moveTo(px, 0); g.lineTo(px, CANVAS_H); g.stroke();
      }
      if (g.fillText) {
        g.fillStyle = 'rgba(255,255,255,.72)';
        g.font = '13px system-ui, sans-serif';
        g.fillText(state.scale ? state.scale.label : '', CANVAS_W - 250, 22);
      }
    } catch (e) {
      return false;
    }
    return true;
  }
  function drawStroke(g, stroke) {
    if (!stroke.points || stroke.points.length < 1) return;
    var brushPreset = t.brush(stroke.brushIndex || 0);
    g.strokeStyle = t.hslString(stroke.hue, stroke.sat, stroke.light,
      stroke.opacity || brushPreset.opacity);
    g.lineWidth = stroke.size || 6;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    if (g.shadowBlur !== undefined) {
      g.shadowBlur = brushPreset.family === 'neon' ? 16 : 4;
      g.shadowColor = t.hslString(stroke.hue, stroke.sat, stroke.light, 0.8);
    }
    g.beginPath();
    stroke.points.forEach(function (pt, i) {
      if (i === 0) g.moveTo(pt.x, pt.y);
      else g.lineTo(pt.x, pt.y);
    });
    if (stroke.points.length === 1) {
      g.lineTo(stroke.points[0].x + 0.1, stroke.points[0].y + 0.1);
    }
    g.stroke();
    if (g.shadowBlur !== undefined) g.shadowBlur = 0;
    /* Grain speckles for chalk / spray / glitter families. */
    if (brushPreset.grain > 0.45 && g.fillRect) {
      var rand = t.rng(t.hash(JSON.stringify(stroke.points.slice(0, 4)) + stroke.hue));
      g.fillStyle = t.hslString(stroke.hue, stroke.sat, Math.min(92, stroke.light + 18), 0.5);
      stroke.points.forEach(function (pt) {
        for (var i = 0; i < 3; i++) {
          g.fillRect(pt.x + (rand() - 0.5) * (stroke.size || 8) * 2.4,
            pt.y + (rand() - 0.5) * (stroke.size || 8) * 2.4, 1.6, 1.6);
        }
      });
    }
  }

  /* ---------- painting ---------- */
  function currentBeat() {
    if (state.recording && state.recordStartedAt) {
      var elapsedSec = (Date.now() - state.recordStartedAt) / 1000;
      return (elapsedSec * state.tempoBpm / 60) % loop.loopBeats;
    }
    return state.notes.length ? (state.notes[state.notes.length - 1].beat || 0) + 0.5 : 0;
  }
  function registerNote(note, alreadyPlayed) {
    note.beat = isNum(note.beat) ? note.beat : currentBeat();
    state.notes.push(note);
    if (state.challenge) {
      state.challengeNotes.push(note);
      if (isNum(note.hue)) state.challengeHues.push(note.hue);
    }
    if (state.recording) loop.record(note, note.beat);
    return note;
  }
  function paintPoint(x, y, options) {
    var o = options || {};
    var nowMs = isNum(o.time) ? o.time : Date.now();
    var brushPreset = t.brush(state.brushIndex);
    if (!state.currentStroke) {
      state.strokeSeq++;
      state.currentStroke = {
        id: state.strokeSeq, hue: state.hue, sat: state.sat, light: state.light,
        size: brushPreset.sizeMax * 0.55, opacity: brushPreset.opacity,
        brushIndex: state.brushIndex, points: []
      };
      state.lastPoint = null;
      state.lastNotePoint = null;
    }
    var point = { x: Math.round(clamp(x, 0, CANVAS_W)), y: Math.round(clamp(y, 0, CANVAS_H)) };
    var speed = 0, dx = 0;
    if (state.lastPoint) {
      dx = point.x - state.lastPoint.x;
      var dy = point.y - state.lastPoint.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var dt = Math.max(1, nowMs - state.lastPoint.time);
      speed = dist / dt * 1000;
      if (dist < 3 && !o.force) return null;
    }
    state.currentStroke.points.push(point);
    state.currentStroke.size = t.brushSizeAt(brushPreset, speed, o.pressure);
    state.lastPoint = { x: point.x, y: point.y, time: nowMs };
    var note = null;
    var noteDist = state.lastNotePoint ?
      Math.sqrt(Math.pow(point.x - state.lastNotePoint.x, 2) +
        Math.pow(point.y - state.lastNotePoint.y, 2)) : 999;
    var minDist = 14 + brushPreset.spacing * 46;
    if (o.force || noteDist >= minDist || nowMs - state.lastNoteAt > 260) {
      note = engine.strokePointToNote({
        x: point.x, y: point.y, hue: state.hue, sat: state.sat,
        light: state.light, speed: speed, dx: dx, pressure: o.pressure,
        beat: currentBeat()
      }, {
        width: CANVAS_W, height: CANVAS_H, scaleInstance: state.scale,
        brush: brushPreset, instrumentIndex: state.instrumentIndex
      });
      note.strokeId = state.currentStroke.id;
      registerNote(note, true);
      state.lastNoteAt = nowMs;
      state.lastNotePoint = point;
      if (audio.hasContext()) {
        audio.playNote(Object.assign({}, note, {
          durationSec: clamp(note.durationBeats * 60 / state.tempoBpm, 0.09, 3)
        }), t.instrument(state.instrumentIndex));
        if (speed > 650) audio.playBrushNoise(speed, state.hue);
      }
      setStatus('♪ ' + note.name + ' · velocity ' + Math.round(note.velocity * 100) +
        '% · pan ' + note.pan + ' · ' + note.waveform + ' timbre from colour.');
    }
    drawCanvas();
    return note;
  }
  function endStroke() {
    if (state.currentStroke && state.currentStroke.points.length) {
      state.strokes.push(state.currentStroke);
    }
    state.currentStroke = null;
    state.painting = false;
    state.lastPoint = null;
    drawCanvas();
    updateAnalysis();
  }
  function paintStroke(points, options) {
    var o = options || {};
    if (isNum(o.hue)) setColour(o.hue, isNum(o.sat) ? o.sat : state.sat,
      isNum(o.light) ? o.light : state.light, true);
    var notes = [];
    var baseTime = Date.now();
    (points || []).forEach(function (pt, i) {
      var note = paintPoint(pt.x, pt.y, {
        time: baseTime + i * (o.stepMs || 90),
        pressure: pt.pressure, force: i === 0
      });
      if (note) notes.push(note);
    });
    endStroke();
    return notes;
  }
  function canvasCoords(ev) {
    var x = 0, y = 0;
    if (canvas && canvas.getBoundingClientRect) {
      try {
        var rect = canvas.getBoundingClientRect();
        var clientX = isNum(ev.clientX) ? ev.clientX : rect.left;
        var clientY = isNum(ev.clientY) ? ev.clientY : rect.top;
        x = (clientX - rect.left) / Math.max(1, rect.width) * CANVAS_W;
        y = (clientY - rect.top) / Math.max(1, rect.height) * CANVAS_H;
        return { x: x, y: y, pressure: ev.pressure };
      } catch (e) { /* fall through */ }
    }
    x = isNum(ev.offsetX) ? ev.offsetX : 0;
    y = isNum(ev.offsetY) ? ev.offsetY : 0;
    return { x: x, y: y, pressure: ev.pressure };
  }
  function onPointerDown(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    enableAudioIfNeeded();
    state.painting = true;
    var c = canvasCoords(ev || {});
    paintPoint(c.x, c.y, { pressure: c.pressure, force: true });
  }
  function onPointerMove(ev) {
    if (!state.painting) return;
    if (ev && ev.preventDefault) ev.preventDefault();
    var c = canvasCoords(ev || {});
    paintPoint(c.x, c.y, { pressure: c.pressure });
  }
  function onPointerUp() { if (state.painting) endStroke(); }
  if (canvas) {
    listen(canvas, 'pointerdown', onPointerDown);
    listen(canvas, 'pointermove', onPointerMove);
    listen(canvas, 'pointerup', onPointerUp);
    listen(canvas, 'pointerleave', onPointerUp);
    listen(canvas, 'mousedown', onPointerDown);
    listen(canvas, 'mousemove', onPointerMove);
    listen(canvas, 'mouseup', onPointerUp);
    listen(canvas, 'keydown', function (ev) {
      var key = ev && ev.key ? String(ev.key).toLowerCase() : '';
      var scaleNotes = t.scaleNotesMidi(state.scale, 65);
      var idx = 'asdfghjkl'.indexOf(key);
      if (idx >= 0 && scaleNotes.length) {
        enableAudioIfNeeded();
        var midi = scaleNotes[idx % scaleNotes.length] + 12 * Math.floor(idx / scaleNotes.length);
        var note = { midi: midi, name: t.noteName(midi), velocity: 0.72,
          durationBeats: 0.8, hue: t.pcToHue(t.pcOf(midi)), sat: state.sat,
          light: state.light, pan: 0, role: 'keys', beat: currentBeat(),
          instrumentIndex: state.instrumentIndex };
        registerNote(note, true);
        if (audio.hasContext()) audio.playNote(note, t.instrument(state.instrumentIndex));
        setColour(note.hue, state.sat, state.light);
        drawCanvas();
        updateAnalysis();
      }
    });
  }
  function clearPainting() {
    state.strokes = [];
    state.notes = [];
    state.currentStroke = null;
    state.challengeNotes = [];
    drawCanvas();
    updateAnalysis();
    setStatus('Canvas cleared. A fresh silence, ready for colour.');
  }
  function undoStroke() {
    var removed = state.strokes.pop();
    if (!removed) { setStatus('Nothing to undo.'); return null; }
    state.notes = state.notes.filter(function (n) { return n.strokeId !== removed.id; });
    drawCanvas();
    updateAnalysis();
    setStatus('Removed stroke #' + removed.id + ' and its notes.');
    return removed;
  }
  function replayPainting() {
    if (!state.notes.length) {
      setStatus('Paint something first, then replay it.');
      return null;
    }
    enableAudioIfNeeded();
    var events = state.notes.map(function (n, i) {
      return Object.assign({}, n, {
        beat: isNum(n.beat) ? n.beat % 16 : i * 0.5
      });
    });
    var scheduled = audio.scheduleEvents(events, {
      tempoBpm: state.tempoBpm, loopBeats: 16,
      instrumentFor: function (ev) {
        return t.instrument(isNum(ev.instrumentIndex) ? ev.instrumentIndex : state.instrumentIndex);
      },
      onTick: function (beat) { state.playheadBeat = beat; drawCanvas(); },
      onEvent: function (ev) {
        setStatus('▶ ' + (ev.name || t.noteName(ev.midi)) + ' · ' + (ev.role || 'paint'));
      }
    });
    setStatus('Replaying ' + events.length + ' painted notes in a 4-bar loop. Stop with “Stop all sound”.');
    return scheduled;
  }
  function currentPiece() {
    return engine.validatePiece({
      title: state.title, scaleInstanceIndex: state.scale.index,
      scaleLabel: state.scale.label, harmonyIndex: state.harmonyIndex,
      instrumentIndex: state.instrumentIndex, brushIndex: state.brushIndex,
      tempoBpm: state.tempoBpm, mood: t.MOODS[state.moodIndex],
      notes: state.notes, strokes: state.strokes,
      width: CANVAS_W, height: CANVAS_H
    });
  }
  function loadPiece(piece) {
    var valid = engine.validatePiece(piece);
    state.title = valid.title;
    state.strokes = valid.strokes.map(function (s, i) {
      return Object.assign({ id: i + 1 }, s);
    });
    state.strokeSeq = state.strokes.length;
    state.notes = valid.notes.slice();
    state.tempoBpm = valid.tempoBpm;
    if (isNum(valid.scaleInstanceIndex)) {
      var inst = t.scaleInstance(valid.scaleInstanceIndex);
      setScale(inst.typeIndex, inst.rootPc, true);
    }
    if (isNum(valid.instrumentIndex)) setInstrument(valid.instrumentIndex, true);
    if (isNum(valid.brushIndex)) state.brushIndex = valid.brushIndex;
    if (isNum(valid.harmonyIndex)) {
      state.harmony = t.harmony(valid.harmonyIndex);
      state.harmonyIndex = valid.harmonyIndex;
      state.harmonyType = state.harmony.type;
      if (state.harmony.colours.length) {
        setColour(state.harmony.colours[0].hue, state.harmony.colours[0].sat,
          state.harmony.colours[0].light, true);
      }
      refreshHarmony();
    }
    drawCanvas();
    updateAnalysis();
    setStatus('Loaded “' + valid.title + '” — ' + valid.strokes.length +
      ' strokes, ' + valid.notes.length + ' notes.');
    return valid;
  }
  function downloadBlob(blob, filename) {
    try {
      if (typeof URL === 'undefined' || !URL.createObjectURL) throw new Error('no blob url');
      var url = URL.createObjectURL(blob);
      var a = makeEl('a', '');
      a.href = url;
      a.download = filename;
      if (a.setAttribute) a.setAttribute('download', filename);
      append(rootBox, a);
      if (a.click) a.click();
      setTimeout(function () {
        try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
      }, 4000);
      setStatus('Exported ' + filename + '.');
      return true;
    } catch (e) {
      setStatus('Export prepared (' + filename + ') but download is unavailable here.');
      return false;
    }
  }
  function downloadText(text, filename, mime) {
    try {
      return downloadBlob(new Blob([text], { type: mime || 'text/plain' }), filename);
    } catch (e) {
      setStatus('Export text ready (' + text.length + ' chars); download unavailable here.');
      return false;
    }
  }
  function exportPng(download) {
    drawCanvas();
    var dataUrl = null;
    try {
      if (canvas && canvas.toDataURL) dataUrl = canvas.toDataURL('image/png');
    } catch (e) { dataUrl = null; }
    if (!dataUrl) {
      setStatus('PNG export needs a real canvas; try SVG export instead.');
      return null;
    }
    if (download) {
      try {
        var a = makeEl('a', '');
        a.href = dataUrl;
        a.download = 'synesthesia.png';
        append(rootBox, a);
        if (a.click) a.click();
        setStatus('Exported synesthesia.png (' + Math.round(dataUrl.length / 1024) + ' KB).');
      } catch (e) {
        setStatus('PNG rendered but download was blocked.');
      }
    }
    return dataUrl;
  }
  function exportSvg() {
    var svg = engine.pieceToSvg(currentPiece());
    setStatus('SVG export ready (' + svg.length + ' chars).');
    return svg;
  }
  function exportMidi() {
    var bytes = engine.eventsToMidiBytes(state.notes, state.tempoBpm);
    try {
      downloadBlob(new Blob([bytes], { type: 'audio/midi' }), 'synesthesia.mid');
    } catch (e) {
      setStatus('MIDI export ready (' + bytes.length + ' bytes); download unavailable here.');
    }
    return bytes;
  }

  /* ---------- panels ---------- */
  var panels = makeEl('div', 'syn-panels');
  setStyle(panels, { display: 'flex', flexWrap: 'wrap', gap: '14px' });
  append(rootBox, panels);

  /* Generative accompaniment */
  var seqPanel = panel(panels, '🤖 Generative accompaniment');
  noteText(seqPanel, 'A deterministic band: progression pad with voice leading, ' +
    'bass / arp / stab / percussion patterns, Euclidean gates, catalog motifs ' +
    'and a Markov melody constrained to your scale.');
  var progOptions = (S.data.progressionTemplates || []).map(function (rowData, i) {
    return { value: i, label: rowData[0] + ' (' + rowData[1] + ')' };
  });
  var progSelect = selectEl(progOptions, state.progressionTemplateIndex, function (v) {
    state.progressionTemplateIndex = Number(v);
    describeProgression();
  });
  labelled(seqPanel, 'Progression (' + progOptions.length + ' templates)', progSelect);
  var seedInput = textInput(String(state.seed), 'seed', function (v) {
    var n = parseInt(v, 10);
    if (isNum(n)) state.seed = n;
  });
  labelled(seqPanel, 'Seed', seedInput);
  var seqReadout = makeEl('div', '');
  setStyle(seqReadout, { fontSize: '13px', lineHeight: '1.55' });
  append(seqPanel, seqReadout);
  var seqRow = row(seqPanel, 8);
  button(seqRow, '▶ Play generative band', function () { playGenerative(); });
  button(seqRow, '⏹ Stop band', function () {
    audio.stopScheduler();
    state.playheadBeat = null;
    drawCanvas();
    setStatus('Generative band stopped.');
  });
  button(seqRow, '🎲 New seed', function () {
    state.seed = Math.floor(Math.random() * 1000000000);
    if (seedInput) seedInput.value = String(state.seed);
    describeProgression();
    setStatus('New generative seed: ' + state.seed);
  });
  button(seqRow, '🎹 Progression for palette', function () {
    var chords = engine.paletteToProgression(
      Math.floor(Math.random() * (S.data.palettes || [1]).length), state.scale);
    seqReadout.textContent = 'Palette progression: ' +
      chords.map(function (c) { return c.symbol; }).join(' → ');
    enableAudioIfNeeded();
    chords.forEach(function (chord, i) {
      audio.playChord(chord.notes, t.instrument(state.instrumentIndex), {
        velocity: 0.55, durationBeats: 2,
        when: audio.hasContext() ? audio.now() + i * (120 / state.tempoBpm) : undefined
      });
    });
  });
  function progressionIndexForTemplate(templateIndex, keyPc) {
    var rows = S.data.progressions || [];
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][0] === templateIndex && rows[i][1] === keyPc) return i;
    }
    return 0;
  }
  function describeProgression() {
    var prog = t.progression(progressionIndexForTemplate(
      state.progressionTemplateIndex, state.rootPc));
    seqReadout.textContent = prog.label + ': ' +
      prog.chords.map(function (c) { return c.roman + ' ' + c.symbol; }).join(' → ') +
      ' · ' + prog.totalBeats + ' beats · mean tension ' +
      Math.round(prog.meanTension * 100) + '% · mood ' + prog.template.mood;
    return prog;
  }
  function playGenerative(barsToPlay) {
    enableAudioIfNeeded();
    var sequencer = engine.createSequencer({
      seed: state.seed, scaleInstance: state.scale,
      progressionIndex: progressionIndexForTemplate(
        state.progressionTemplateIndex, state.rootPc),
      tempoBpm: state.tempoBpm, density: state.density,
      moodIndex: state.moodIndex
    });
    var bars = sequencer.generateBars(barsToPlay || 4);
    state.generativeBars = bars;
    var events = [];
    bars.forEach(function (bar) { events = events.concat(bar.events); });
    var arc = engine.tensionArc(bars);
    seqReadout.textContent = sequencer.progression.label + ' · seed ' + state.seed +
      ' · ' + events.length + ' events · tension arc ' +
      arc.map(function (a) { return a.chord + ' ' + Math.round(a.tension * 100) + '%'; }).join(' → ');
    var roleInstruments = {
      pad: t.instrumentForMood(state.moodIndex, 'pad', state.seed),
      bass: t.instrumentForMood(state.moodIndex, 'bass', state.seed + 1),
      arp: t.instrumentForMood(state.moodIndex, 'arp', state.seed + 2),
      melody: t.instrument(state.instrumentIndex),
      stab: t.instrumentForMood(state.moodIndex, 'keys', state.seed + 3),
      countermelody: t.instrumentForMood(state.moodIndex, 'flute', state.seed + 4),
      'bell-line': t.instrumentForMood(state.moodIndex, 'bell', state.seed + 5),
      percussion: t.instrumentForMood(state.moodIndex, 'percussion', state.seed + 6)
    };
    audio.setEffectsPreset(state.seed % (S.data.effects || [1]).length);
    audio.setDelayBeats(0.75, state.tempoBpm);
    var scheduled = audio.scheduleEvents(events, {
      tempoBpm: state.tempoBpm, loopBeats: (barsToPlay || 4) * 4,
      instrumentFor: function (ev) {
        return roleInstruments[ev.role] || roleInstruments.melody;
      },
      onTick: function (beat) { state.playheadBeat = beat; drawCanvas(); },
      onEvent: function (ev) {
        if (ev.role === 'melody') {
          setStatus('🤖 ' + ev.name + ' over ' + sequencer.progression.label);
        }
      }
    });
    soulRemember('Played generative accompaniment ' + sequencer.progression.label +
      ' in ' + state.scale.label);
    setStatus('Generative band playing: ' + events.length + ' events, looping ' +
      (barsToPlay || 4) + ' bars at ' + state.tempoBpm + ' BPM.');
    return { sequencer: sequencer, bars: bars, events: events, scheduled: scheduled };
  }

  /* Loop recorder */
  var loopPanel = panel(panels, '🔁 Loop recorder');
  noteText(loopPanel, 'Record painted notes into a quantised loop, overdub ' +
    'layers, transpose and humanise. Recording captures every note you paint.');
  var loopReadout = makeEl('div', '');
  setStyle(loopReadout, { fontSize: '13px', lineHeight: '1.55' });
  append(loopPanel, loopReadout);
  var loopRow = row(loopPanel, 8);
  var recordBtn = button(loopRow, '● Record painting', function () {
    toggleRecording();
  });
  button(loopRow, '▶ Play loop', function () { playLoop(); });
  button(loopRow, '⏹ Stop loop', function () {
    audio.stopScheduler();
    state.playheadBeat = null;
    drawCanvas();
  });
  var loopRow2 = row(loopPanel, 8);
  labelled(loopRow2, 'Bars', selectEl([1, 2, 4, 8].map(function (n) {
    return { value: n, label: n + ' bars' };
  }), state.loopBars, function (v) {
    state.loopBars = Number(v);
    var saved = loop.serialize();
    loop = engine.createLoopRecorder({ bars: state.loopBars, beatsPerBar: 4 });
    saved.bars = state.loopBars;
    loop.load(saved);
    updateLoopReadout();
  }));
  button(loopRow2, '🧲 Quantize 1/16', function () {
    loop.quantize(0.25);
    updateLoopReadout();
    setStatus('Loop quantised to sixteenth notes.');
  });
  button(loopRow2, '➕ Overdub layer', function () {
    var layer = loop.newLayer();
    updateLoopReadout();
    setStatus('Overdub layer ' + (layer + 1) + ' armed. Paint to add to it.');
  });
  button(loopRow2, '↩ Undo loop edit', function () {
    setStatus(loop.undo() ? 'Loop edit undone.' : 'Nothing to undo in the loop.');
    updateLoopReadout();
  });
  button(loopRow2, '🧹 Clear loop', function () {
    loop.clear();
    updateLoopReadout();
    setStatus('Loop cleared.');
  });
  function toggleRecording(force) {
    state.recording = isNum(force) ? !!force : !state.recording;
    if (state.recording) {
      state.recordStartedAt = Date.now();
      if (recordBtn) recordBtn.textContent = '■ Stop recording';
      setStatus('Recording into a ' + loop.bars + '-bar loop at ' +
        state.tempoBpm + ' BPM. Paint now.');
    } else {
      if (recordBtn) recordBtn.textContent = '● Record painting';
      setStatus('Recording stopped: ' + loop.events().length + ' notes in the loop.');
      soulRemember('Recorded a ' + loop.bars + '-bar synesthesia loop with ' +
        loop.events().length + ' notes');
    }
    updateLoopReadout();
    return state.recording;
  }
  function updateLoopReadout() {
    var stats = loop.stats();
    loopReadout.textContent = loop.bars + ' bars · ' + stats.layers + ' layer(s) · ' +
      stats.events + ' notes' +
      (stats.events ? ' · chord ' +
        (stats.analysis.detectedChord ? stats.analysis.detectedChord.symbol : '—') +
        ' · consonance ' + Math.round(stats.analysis.consonance * 100) + '%' : '') +
      (state.recording ? ' · ● RECORDING' : '');
    return stats;
  }
  function playLoop() {
    var events = loop.events();
    if (!events.length) {
      setStatus('Loop is empty — record some painting first.');
      return null;
    }
    enableAudioIfNeeded();
    var scheduled = audio.scheduleEvents(events, {
      tempoBpm: state.tempoBpm, loopBeats: loop.loopBeats,
      instrumentFor: function (ev) {
        return t.instrument(isNum(ev.instrumentIndex) ? ev.instrumentIndex : state.instrumentIndex);
      },
      onTick: function (beat) { state.playheadBeat = beat; drawCanvas(); }
    });
    setStatus('Playing loop: ' + events.length + ' notes, ' + loop.bars + ' bars.');
    return scheduled;
  }

  /* Analysis */
  var analysisPanel = panel(panels, '🔍 Painting analysis');
  var analysisReadout = makeEl('div', '');
  setStyle(analysisReadout, { fontSize: '13px', lineHeight: '1.6' });
  append(analysisPanel, analysisReadout);
  var suggestionRow = row(analysisPanel, 8);
  var analysisBtnRow = row(analysisPanel, 8);
  button(analysisBtnRow, '🎹 Play detected chord', function () {
    var analysis = engine.analyseNotes(state.notes);
    if (!analysis.detectedChord) {
      setStatus('Paint some notes first so a chord can be detected.');
      return;
    }
    enableAudioIfNeeded();
    var voicing = t.nearestVoicing(analysis.detectedChord.rootPc,
      analysis.detectedChord.chordType, null, 62);
    audio.playChord(voicing.notes, t.instrument(state.instrumentIndex),
      { velocity: 0.65, durationBeats: 2.5 });
    setStatus('Detected chord ' + analysis.detectedChord.symbol + ' (' +
      analysis.detectedChord.name + '), ' + voicing.styleName + ' voicing.');
  });
  button(analysisBtnRow, '🧭 Chord suggestions for scale', function () {
    var sugg = t.scaleChordSuggestions(state.scale.typeIndex, null, 8);
    analysisReadout.textContent = 'Chords inside ' + state.scale.label + ': ' +
      sugg.map(function (s) {
        return t.chordSymbol(t.mod(state.rootPc + s.degreePc, 12), s.chordType) +
          (s.tensionChord ? ' (tension)' : '');
      }).join(' · ');
  });
  function updateAnalysis() {
    var analysis = engine.analyseNotes(state.notes);
    if (!analysis.count) {
      analysisReadout.textContent = 'Paint to analyse: chord detection, consonance, ' +
        'pitch-class set, colour harmony and scale suggestions appear here. ' +
        'Current scale ' + state.scale.label + ' (' +
        state.scale.pitchClasses.map(function (pc) { return t.pcName(pc); }).join(' ') + ').';
      clearEl(suggestionRow);
      return analysis;
    }
    var bars = analysis.histogram.map(function (w, pc) {
      var blocks = Math.round(clamp(w, 0, 4) * 3);
      return t.pcName(pc) + ' ' + '█'.repeat(blocks);
    }).join('  ');
    analysisReadout.textContent =
      analysis.count + ' notes · range ' + t.noteName(analysis.lowest) + '–' +
      t.noteName(analysis.highest) + ' · chord ' +
      (analysis.detectedChord ? analysis.detectedChord.symbol + ' (' +
        analysis.detectedChord.name + (analysis.detectedChord.exact ? ', exact' : ', approx') + ')' : '—') +
      ' · consonance ' + Math.round(analysis.consonance * 100) + '%' +
      ' · colour harmony ' + Math.round(analysis.harmonyScore * 100) + '%' +
      ' · pc-set [' + analysis.pcSet.pcs.map(function (pc) { return t.pcName(pc); }).join(' ') +
      '] interval vector <' + analysis.pcSet.intervalVector.join('') + '>' +
      (analysis.pcSet.symmetric ? ' · symmetric set' : '') + '\n' + bars;
    clearEl(suggestionRow);
    analysis.scaleSuggestions.slice(0, 4).forEach(function (inst) {
      button(suggestionRow, inst.label + ' ' + Math.round(inst.fit * 100) + '%', function () {
        setScale(inst.typeIndex, inst.rootPc);
      });
    });
    return analysis;
  }

  /* Gallery */
  var galleryPanel = panel(panels, '🖼 Gallery');
  noteText(galleryPanel, 'Save your paintings locally (localStorage), or open ' +
    'seeded generative artworks — ' + (S.data.artworks || []).length +
    ' catalogued pieces derived deterministically from seed + scale + palette + motif.');
  var titleInput = textInput(state.title, 'Piece title', function (v) {
    state.title = v;
  });
  labelled(galleryPanel, 'Title', titleInput);
  var galleryRow = row(galleryPanel, 8);
  button(galleryRow, '💾 Save piece', function () { savePiece(); });
  button(galleryRow, '🎲 Random seeded artwork', function () {
    loadArtwork(engine.randomArtworkIndex(Date.now() % 100000000, state.moodIndex), true);
  });
  var savedList = makeEl('div', '');
  setStyle(savedList, { display: 'flex', flexDirection: 'column', gap: '6px' });
  append(galleryPanel, savedList);
  var artworkGrid = makeEl('div', '');
  setStyle(artworkGrid, { display: 'flex', flexWrap: 'wrap', gap: '8px' });
  append(galleryPanel, artworkGrid);
  function savePiece() {
    var piece = currentPiece();
    var saved = gallery.save(piece);
    if (saved) {
      setStatus('Saved “' + saved.title + '” to your gallery (' +
        gallery.count() + ' piece(s) stored locally).');
      soulRemember('Saved synesthesia piece “' + saved.title + '”');
    } else {
      setStatus('Could not save: localStorage is unavailable or full.');
    }
    refreshSavedList();
    return saved;
  }
  function refreshSavedList() {
    clearEl(savedList);
    var pieces = gallery.list();
    if (!pieces.length) {
      noteText(savedList, 'No saved pieces yet. Paint, title it, and save.');
      return pieces;
    }
    pieces.slice(0, 8).forEach(function (summary) {
      var line = row(savedList, 8);
      var label = makeEl('span', '', '“' + summary.title + '” · ' + summary.notes +
        ' notes · ' + summary.strokes + ' strokes' +
        (summary.scaleLabel ? ' · ' + summary.scaleLabel : ''));
      setStyle(label, { fontSize: '13px', flex: '1 1 200px' });
      append(line, label);
      button(line, 'Open', function () {
        var piece = gallery.load(summary.id);
        if (piece) loadPiece(piece);
      });
      button(line, 'Replay', function () {
        var piece = gallery.load(summary.id);
        if (piece) { loadPiece(piece); replayPainting(); }
      });
      button(line, 'Delete', function () {
        gallery.remove(summary.id);
        refreshSavedList();
        setStatus('Deleted “' + summary.title + '” from the gallery.');
      });
    });
    return pieces;
  }
  function refreshArtworkGrid() {
    clearEl(artworkGrid);
    var artworks = t.artworksForMood(state.moodIndex, 12,
      Math.floor(Math.random() * 40));
    artworks.forEach(function (art) {
      var scale = t.scaleInstance(art.scaleInstanceIndex);
      var harm = t.harmony(art.harmonyIndex);
      var card = makeEl('button', 'syn-art-card', '');
      card.type = 'button';
      setStyle(card, { textAlign: 'left', cursor: 'pointer', borderRadius: '12px',
        padding: '9px 11px', color: '#f4f1ff', font: 'inherit', fontSize: '12px',
        border: '1px solid rgba(255,255,255,.25)', minWidth: '150px', flex: '1 1 150px',
        background: 'linear-gradient(135deg, ' +
          harm.colours.map(function (c) { return c.css; }).join(', ') + ')' });
      card.textContent = art.title + '\n' + scale.label + ' · ' + art.tempoBpm +
        ' BPM · ' + art.mood;
      if (card.setAttribute) card.setAttribute('title',
        'Seeded artwork #' + art.index + ' (seed ' + art.seed + ')');
      on(card, 'click', function () { loadArtwork(art.index, true); });
      append(artworkGrid, card);
    });
    return artworks;
  }
  function loadArtwork(index, play) {
    var piece = engine.artworkPiece(index, CANVAS_W, CANVAS_H);
    var art = t.artwork(index);
    loadPiece(piece);
    state.seed = art.seed;
    state.moodIndex = art.moodIndex;
    if (moodSelect) moodSelect.value = String(art.moodIndex);
    setStatus('Seeded artwork “' + art.title + '” #' + art.index + ' — ' +
      t.scaleInstance(art.scaleInstanceIndex).label + ', ' + art.tempoBpm +
      ' BPM, ' + piece.strokes.length + ' generated strokes (示意).');
    soulRemember('Opened seeded synesthesia artwork “' + art.title + '”');
    if (play) {
      enableAudioIfNeeded();
      var notes = engine.artworkNotes(index);
      audio.scheduleEvents(notes.events, {
        tempoBpm: art.tempoBpm, loopBeats: Math.min(art.bars, 8) * 4,
        instrumentFor: function (ev) {
          return ev.role === 'melody' ? t.instrument(art.instrumentIndex) :
            t.instrumentForMood(art.moodIndex,
              ev.role === 'bass' ? 'bass' : ev.role === 'pad' ? 'pad' : 'arp',
              art.seed + ev.role.length);
        },
        onTick: function (beat) { state.playheadBeat = beat; drawCanvas(); }
      });
    }
    return piece;
  }

  /* Challenges */
  var challengePanel = panel(panels, '🏆 Challenges');
  noteText(challengePanel, 'Paint a melody, match a colour harmony, echo a ' +
    'rhythm, find the chord inside a colour, or stay inside a scale. ' +
    (S.data.challenges || []).length + ' challenges catalogued.');
  var challengeKindSelect = selectEl((S.data.challengeTypes || []).map(function (rowData) {
    return { value: rowData[0], label: rowData[0].replace(/-/g, ' ') };
  }), 'paint-melody', function () { /* applied on New challenge */ });
  labelled(challengePanel, 'Kind', challengeKindSelect);
  var challengeReadout = makeEl('div', '');
  setStyle(challengeReadout, { fontSize: '13px', lineHeight: '1.6' });
  append(challengePanel, challengeReadout);
  var challengeSwatches = row(challengePanel, 8);
  var challengeRow = row(challengePanel, 8);
  button(challengeRow, '🎯 New challenge', function () {
    newChallenge(challengeKindSelect ? challengeKindSelect.value : null);
  });
  button(challengeRow, '✅ Check my painting', function () { checkChallenge(); });
  button(challengeRow, '🔊 Hear target', function () { playChallengeTarget(); });
  function newChallenge(kind) {
    var pool = kind ? t.challengesForKind(kind, 120) : [];
    var ch = pool.length ? pool[Math.floor(Math.random() * pool.length)] :
      t.challenge(Math.floor(Math.random() * (S.data.challenges || [1]).length));
    return startChallenge(ch.index);
  }
  function startChallenge(index) {
    var described = engine.describeChallenge(index);
    state.challenge = described;
    state.challengeNotes = [];
    state.challengeHues = [];
    clearEl(challengeSwatches);
    if (described.target && described.target.colours) {
      described.target.colours.forEach(function (c) {
        var sw = makeEl('div', '');
        setStyle(sw, { width: '34px', height: '34px', borderRadius: '10px',
          background: c.css, border: '2px solid rgba(255,255,255,.45)' });
        if (sw.setAttribute) sw.setAttribute('title', 'hue ' + c.hue + '°');
        append(challengeSwatches, sw);
      });
    }
    if (described.challenge.kind === 'scale-explorer' && described.target) {
      setScale(described.target.typeIndex, described.target.rootPc, true);
    }
    challengeReadout.textContent = '🎯 ' + described.title + ' · ' +
      described.challenge.points + ' pts · difficulty ' +
      Math.round(described.challenge.difficulty * 100) + '%\n' +
      described.instruction + '\nPaint now, then press “Check my painting”. ' +
      'Total points: ' + state.totalPoints;
    setStatus('Challenge started: ' + described.title + '.');
    return described;
  }
  function playChallengeTarget() {
    if (!state.challenge) {
      setStatus('Start a challenge first.');
      return null;
    }
    enableAudioIfNeeded();
    var described = state.challenge;
    var preset = t.instrument(state.instrumentIndex);
    if (described.challenge.kind === 'paint-melody' ||
        described.challenge.kind === 'rhythm-echo') {
      var motif = described.target;
      var events = motif.degrees.map(function (degree, i) {
        var midi = t.degreeToMidi(state.scale, degree + 7, 60);
        return { midi: midi, beat: i * 0.5, durationBeats: 0.45,
          velocity: motif.velocities[i] || 0.7, role: 'target',
          hue: t.pcToHue(t.pcOf(midi)) };
      });
      audio.scheduleEvents(events, { tempoBpm: state.tempoBpm, loopBeats: 0,
        instrumentFor: function () { return preset; } });
      setStatus('Target melody: ' + events.map(function (e) {
        return t.noteName(e.midi);
      }).join(' '));
      return events;
    }
    if (described.target && described.target.hues) {
      var chord = engine.colourToChord(described.target.hues[0], 75, 58, state.scale);
      audio.playChord(chord.notes, preset, { velocity: 0.65, durationBeats: 2.5 });
      setStatus('Target harmony chord: ' + described.target.chordSymbol + '.');
      return chord;
    }
    setStatus('This challenge target is described in words — paint it.');
    return null;
  }
  function checkChallenge() {
    if (!state.challenge) {
      setStatus('Start a challenge first, paint, then check.');
      return null;
    }
    var result = engine.scoreChallenge(state.challenge, {
      notes: state.challengeNotes.length ? state.challengeNotes : state.notes,
      hues: state.challengeHues.length ? state.challengeHues :
        [state.hue].concat(state.harmony.hues),
      scaleInstance: state.scale
    });
    state.totalPoints += result.points;
    challengeReadout.textContent =
      (result.passed ? '🎉 Passed! ' : 'Keep painting — ') +
      'Score ' + Math.round(result.score * 100) + '% · grade ' + result.grade +
      ' · +' + result.points + ' pts (total ' + state.totalPoints + ')\n' +
      state.challenge.instruction;
    setStatus('Challenge ' + state.challenge.challenge.kind + ': ' +
      Math.round(result.score * 100) + '% (grade ' + result.grade + '), +' +
      result.points + ' points.');
    if (result.passed) {
      soulRemember('Passed synesthesia challenge ' +
        state.challenge.challenge.kind + ' with grade ' + result.grade);
      enableAudioIfNeeded();
      var fanfare = [0, 4, 7, 12].map(function (iv) { return 69 + iv; });
      audio.playChord(fanfare, t.instrument(state.instrumentIndex),
        { velocity: 0.6, durationBeats: 2, strumSec: 0.09 });
    }
    return result;
  }

  /* ---------- footer ---------- */
  var counts = t.catalogCounts();
  var footer = makeEl('p', '',
    'Catalogues consumed live: ' + counts.scaleTypes + ' scale types · ' +
    counts.scaleInstances + ' scale instances · ' + counts.voicings +
    ' chord voicings · ' + counts.colors + ' colours · ' + counts.harmonies +
    ' harmonies · ' + counts.instruments + ' instruments · ' + counts.brushes +
    ' brushes · ' + counts.rhythms + ' Euclidean rhythms · ' + counts.motifs +
    ' motifs · ' + counts.artworks + ' seeded artworks · ' + counts.challenges +
    ' challenges. Keyboard: A S D F G H J K L play scale notes on the canvas. ' +
    'Copyright © WhiskyBoss, All Rights Reserved.');
  setStyle(footer, { fontSize: '12px', lineHeight: '1.6', opacity: '0.75', margin: '0' });
  append(rootBox, footer);

  /* ---------- init ---------- */
  refreshInstrumentOptions('pad');
  refreshBrushOptions('neon');
  refreshHarmony();
  describeProgression();
  updateLoopReadout();
  updateAnalysis();
  refreshSavedList();
  refreshArtworkGrid();
  drawCanvas();
  setStatus('Welcome to Synesthesia. Enable audio, pick a colour, and drag on the canvas to paint singing strokes.');
  if (ctx && ctx.world) { /* coordinator context is informational */ }

  var api = {
    state: state, audio: audio, gallery: gallery,
    get loop() { return loop; },
    canvas: canvas, drawCanvas: drawCanvas,
    setScale: setScale, setColour: setColour, setColor: setColour,
    setInstrument: setInstrument, enableAudio: enableAudio,
    paintPoint: paintPoint, paintStroke: paintStroke, endStroke: endStroke,
    clearPainting: clearPainting, undoStroke: undoStroke,
    replayPainting: replayPainting, playColourChord: playColourChord,
    playColorChord: playColourChord, currentColourChord: currentColourChord,
    playGenerative: playGenerative, describeProgression: describeProgression,
    toggleRecording: toggleRecording, playLoop: playLoop,
    updateAnalysis: updateAnalysis, updateLoopReadout: updateLoopReadout,
    currentPiece: currentPiece, loadPiece: loadPiece, savePiece: savePiece,
    refreshSavedList: refreshSavedList, refreshArtworkGrid: refreshArtworkGrid,
    loadArtwork: loadArtwork, newChallenge: newChallenge,
    startChallenge: startChallenge, checkChallenge: checkChallenge,
    playChallengeTarget: playChallengeTarget,
    exportPng: exportPng, exportSvg: exportSvg, exportMidi: exportMidi,
    setStatus: setStatus
  };
  try { el.__synesthesia = api; } catch (e) { /* ignore */ }
  S.lastOpenApi = api;

  function destroy() {
    state.destroyed = true;
    listeners.forEach(function (entry) { off(entry[0], entry[1], entry[2]); });
    listeners = [];
    try { audio.dispose(); } catch (e) { /* ignore */ }
    clearEl(el);
  }
  api.destroy = destroy;
  return destroy;
}

var worldDef = {
  id: 'synesthesia',
  name: 'Synesthesia',
  icon: '🎨',
  zh: '共感畫布',
  desc: 'Paint with sound, compose with colour: singing strokes, colour-to-chord ' +
    'harmonies, generative accompaniment, loop recorder, seeded gallery and challenges.',
  color: '#8b5cf6',
  open: open
};
S.world = worldDef;
S.open = open;
if (WB && typeof WB.registerWorld === 'function') {
  WB.registerWorld(worldDef);
} else {
  S.pendingWorld = worldDef;
}
})();
