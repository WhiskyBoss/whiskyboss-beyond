/* WhiskyBoss Beyond — 4D Explorer UI. Copyright © WhiskyBoss, All Rights Reserved. */
(function () {
'use strict';
var root = typeof window !== 'undefined' ? window : globalThis;
var WB = root.WB || (root.WB = {});
WB.logic = WB.logic || {};
WB.fourdData = WB.fourdData || {};

function L() { return WB.logic.fourd; }
function D() { return WB.fourdData || {}; }
function soulGet(key, def) {
  try {
    if (WB.soul && WB.soul.get) return WB.soul.get(key, def);
  } catch (e) { /* soul optional */ }
  return def;
}
function soulSet(key, val) {
  try {
    if (WB.soul && WB.soul.set) WB.soul.set(key, val);
  } catch (e) { /* soul optional */ }
}
function remember(text) {
  try {
    if (WB.soul && WB.soul.remember) WB.soul.remember('fourd', text);
    if (WB.soul && WB.soul.mutate) WB.soul.mutate(1, 'fourd');
    if (WB.bus && WB.bus.emit) WB.bus.emit('memory:add', { world: 'fourd', text: text });
  } catch (e) { /* optional */ }
}
function h(tag, cls, text, parent) {
  var el;
  if (WB.el) {
    el = WB.el(tag, cls, text);
  } else {
    el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
  }
  if (parent) parent.appendChild(el);
  return el;
}
function button(label, parent, onClick, cls) {
  var b = h('button', cls || 'fd-btn', label, parent);
  b.type = 'button';
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
function selectEl(parent, options, value, onChange) {
  var sel = h('select', 'fd-select', null, parent);
  options.forEach(function (opt) {
    var o = h('option', null, opt.label, sel);
    o.value = opt.value;
  });
  if (value != null) sel.value = value;
  if (onChange) sel.addEventListener('change', function () { onChange(sel.value); });
  return sel;
}
function slider(parent, label, min, max, step, value, onInput) {
  var wrap = h('label', 'fd-slider', null, parent);
  var name = h('span', 'fd-slider-name', label, wrap);
  var input = h('input', 'fd-range', null, wrap);
  input.type = 'range';
  input.min = min; input.max = max; input.step = step; input.value = value;
  var val = h('span', 'fd-slider-val', String(value), wrap);
  input.addEventListener('input', function () {
    val.textContent = input.value;
    onInput(parseFloat(input.value));
  });
  return {
    input: input, name: name, val: val,
    set: function (v) { input.value = v; val.textContent = String(Math.round(v)); }
  };
}
function injectStyle() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('fd-style')) return;
  var style = document.createElement('style');
  style.id = 'fd-style';
  style.textContent = [
    '.fd-root{font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#e8ecf8;background:radial-gradient(1200px 700px at 20% 0%,#1d2a5e,#0a0f24 60%);padding:16px;border-radius:14px;min-height:640px}',
    '.fd-title{font-size:28px;font-weight:800;letter-spacing:.02em;margin:0 0 4px}',
    '.fd-sub{opacity:.85;margin:0 0 12px;max-width:900px;line-height:1.5}',
    '.fd-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 14px}',
    '.fd-tab{background:#1a2450;color:#dbe4ff;border:1px solid #3a4a96;border-radius:999px;padding:7px 14px;cursor:pointer;font-weight:600}',
    '.fd-tab.fd-on{background:#6d5cff;border-color:#6d5cff;color:#fff}',
    '.fd-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;align-items:start}',
    '@media(max-width:900px){.fd-grid{grid-template-columns:1fr}}',
    '.fd-card{background:rgba(16,24,58,.82);border:1px solid #2c3a7a;border-radius:12px;padding:12px;margin-bottom:12px}',
    '.fd-card h3{margin:2px 0 8px;font-size:16px}',
    '.fd-canvas{width:100%;height:auto;background:#070b1d;border:1px solid #2c3a7a;border-radius:12px;display:block}',
    '.fd-btn{background:#2a3a8f;color:#fff;border:1px solid #4658b8;border-radius:8px;padding:7px 12px;cursor:pointer;margin:3px 3px 3px 0;font-weight:600}',
    '.fd-btn:hover{background:#3a4ec0}',
    '.fd-btn:disabled{opacity:.45;cursor:default}',
    '.fd-select,.fd-input{background:#0d1533;color:#e8ecf8;border:1px solid #3a4a96;border-radius:8px;padding:7px;margin:3px 3px 3px 0;max-width:100%}',
    '.fd-slider{display:grid;grid-template-columns:64px 1fr 44px;align-items:center;gap:8px;margin:5px 0;font-size:13px}',
    '.fd-range{width:100%}',
    '.fd-stats{font-size:13px;line-height:1.65;white-space:pre-wrap;word-break:break-word}',
    '.fd-table{width:100%;border-collapse:collapse;font-size:12.5px}',
    '.fd-table th,.fd-table td{border-bottom:1px solid #2c3a7a;padding:5px 6px;text-align:left;vertical-align:top}',
    '.fd-choice{display:block;width:100%;text-align:left;margin:6px 0}',
    '.fd-good{background:#14663c!important;border-color:#1f9d5c!important}',
    '.fd-bad{background:#7a1f2b!important;border-color:#c0394d!important}',
    '.fd-muted{opacity:.78;font-size:13px;line-height:1.55}',
    '.fd-lesson-body p{line-height:1.65;margin:8px 0}',
    '.fd-key{font-family:ui-monospace,monospace;background:#0d1533;border:1px solid #3a4a96;border-radius:6px;padding:1px 6px}',
    '.fd-badge{display:inline-block;background:#24337a;border-radius:999px;padding:2px 9px;margin:2px;font-size:12px}',
    '.fd-maze-grid{display:grid;gap:3px;margin:8px 0}',
    '.fd-cell{aspect-ratio:1;border-radius:5px;background:#141d47;border:1px solid #2c3a7a;display:flex;align-items:center;justify-content:center;font-size:15px;min-height:26px}',
    '.fd-cell.fd-wall{background:#05081a;opacity:.55}',
    '.fd-cell.fd-player{background:#6d5cff;color:#fff;font-weight:800}',
    '.fd-cell.fd-goal{background:#14663c;color:#fff}',
    '.fd-cell.fd-open{background:#1d2a63}',
    '.fd-scroll{max-height:420px;overflow:auto}',
    '.fd-flash{font-size:18px;line-height:1.6;padding:18px;text-align:center;cursor:pointer}'
  ].join('\n');
  document.head.appendChild(style);
}
function ctx2d(canvas) {
  try {
    return canvas.getContext ? canvas.getContext('2d') : null;
  } catch (e) {
    return null;
  }
}
function colorForW(w, alpha) {
  var t = Math.max(0, Math.min(1, (w + 1.2) / 2.4));
  var hue = 230 - t * 190;
  return 'hsla(' + hue + ',90%,' + (55 + t * 18) + '%,' + (alpha == null ? 0.9 : alpha) + ')';
}

function open(el, ctx) {
  injectStyle();
  var logic = L();
  var data = D();
  el.innerHTML = '';
  var rootEl = h('div', 'fd-root', null, el);
  h('h2', 'fd-title', '4D Explorer · 四維探索', rootEl);
  h('p', 'fd-sub',
    'Rotate tesseracts, 120-cells and duoprisms in the six coordinate planes, slice them with our hyperplane, ' +
    'walk ana/kata through their cross-sections, fold tesseract nets and escape a 4D maze. ' +
    'Renderings are projections and sampled sections (示意); coordinates, counts and formulas are exact. ' +
    'Copyright © WhiskyBoss, All Rights Reserved.', rootEl);
  var counts = logic.catalogCounts();
  var badges = h('div', null, null, rootEl);
  [
    counts.geometryObjects + ' explicit objects',
    (counts.duoprisms + counts.duopyramids + counts.polytopes + counts.families) + ' catalog entries',
    counts.exercises + ' quiz questions',
    counts.lessons + ' lessons',
    counts.mazeLevels + ' maze levels',
    counts.nets + ' tesseract nets',
    counts.sliceSamples + ' slice samples'
  ].forEach(function (t) { h('span', 'fd-badge', t, badges); });

  var state = {
    mode: 'explorer',
    objectId: soulGet('fourd:object', 'tesseract'),
    anglesDeg: { xy: 18, xz: 0, xw: 32, yz: 0, yw: 14, zw: 0 },
    auto: true,
    dist4: 3,
    dist3: 4.5,
    projMode: 'perspective',
    sliceW: 0,
    showFaces: true,
    showVertices: true,
    destroyed: false,
    raf: null,
    lastT: 0
  };
  if (!logic.geometryById(state.objectId)) state.objectId = 'tesseract';
  remember('Opened the 4D Explorer');

  var tabsEl = h('div', 'fd-tabs', null, rootEl);
  var panels = {};
  var tabButtons = {};
  var MODES = [
    ['explorer', 'Explorer 探索'], ['slice', 'Slice Lab 截面'], ['walk', 'Walk 走進四維'],
    ['maze', '4D Maze 迷宮'], ['lessons', 'Lessons 課程'], ['quiz', 'Quiz 測驗'],
    ['nets', 'Nets 展開圖'], ['catalog', 'Catalog 目錄'], ['atlas', 'Atlas 圖譜']
  ];
  MODES.forEach(function (m) {
    var b = button(m[1], tabsEl, function () { setMode(m[0]); }, 'fd-tab');
    tabButtons[m[0]] = b;
  });
  MODES.forEach(function (m) {
    panels[m[0]] = h('section', 'fd-panel', null, rootEl);
    panels[m[0]].style.display = 'none';
  });
  function setMode(mode) {
    state.mode = mode;
    MODES.forEach(function (m) {
      panels[m[0]].style.display = m[0] === mode ? '' : 'none';
      tabButtons[m[0]].className = 'fd-tab' + (m[0] === mode ? ' fd-on' : '');
    });
    if (mode === 'explorer' || mode === 'slice' || mode === 'walk') drawMain();
    if (mode === 'atlas') drawAtlasChart();
    if (mode === 'nets') drawNet();
  }

  /* ---------- shared explorer controls ---------- */
  var grid = h('div', 'fd-grid', null, panels.explorer);
  var left = h('div', null, null, grid);
  var right = h('div', null, null, grid);
  var canvas = h('canvas', 'fd-canvas', null, left);
  canvas.width = 760; canvas.height = 560;
  var statusEl = h('p', 'fd-muted', '', left);
  var objCard = h('div', 'fd-card', null, right);
  h('h3', null, 'Object 物體', objCard);
  var objectOptions = (data.geometryList || []).map(function (g) {
    return { value: g.id, label: g.name + ' (' + g.v + 'v/' + g.e + 'e)' };
  });
  var objectSelect = selectEl(objCard, objectOptions, state.objectId, function (v) {
    state.objectId = v;
    soulSet('fourd:object', v);
    remember('Explored ' + v);
    refreshInfo();
    drawMain();
    drawSlice();
    drawAtlasChart();
  });
  var infoEl = h('div', 'fd-stats', '', objCard);
  var rotCard = h('div', 'fd-card', null, right);
  h('h3', null, 'Rotation planes 旋轉平面 (degrees)', rotCard);
  var sliders = {};
  logic.PLANES.forEach(function (plane) {
    sliders[plane] = slider(rotCard, plane.toUpperCase(), -180, 180, 1, state.anglesDeg[plane], function (v) {
      state.anglesDeg[plane] = v;
      drawMain();
    });
  });
  var autoLabel = h('label', 'fd-muted', null, rotCard);
  var autoBox = h('input', null, null, autoLabel);
  autoBox.type = 'checkbox'; autoBox.checked = true;
  h('span', null, ' Auto-rotate (XW + YW + XY)', autoLabel);
  autoBox.addEventListener('change', function () { state.auto = autoBox.checked; });
  button('Reset angles', rotCard, function () {
    logic.PLANES.forEach(function (p) { state.anglesDeg[p] = 0; sliders[p].set(0); });
    drawMain();
  });
  button('Random preset', rotCard, function () {
    var presets = data.rotationPresets || [];
    if (!presets.length) return;
    var preset = presets[Math.floor(Math.random() * presets.length)];
    applyPreset(preset);
  });
  button('Isoclinic spin', rotCard, function () {
    applyAnglesDeg({ xy: 35, xz: 0, xw: 0, yz: 0, yw: 0, zw: 35 });
  });
  button('Cell-first', rotCard, function () {
    applyAnglesDeg({ xy: 0, xz: 0, xw: 0, yz: 0, yw: 0, zw: 0 });
  });
  button('Vertex-first-ish', rotCard, function () {
    applyAnglesDeg({ xy: 45, xz: 35, xw: 45, yz: 0, yw: 0, zw: 0 });
  });
  function applyAnglesDeg(angles) {
    logic.PLANES.forEach(function (p) {
      state.anglesDeg[p] = angles[p] || 0;
      sliders[p].set(state.anglesDeg[p]);
    });
    drawMain();
  }
  function applyPreset(preset) {
    applyAnglesDeg(preset.angles);
    statusEl.textContent = 'Preset: ' + preset.name + ' (' + preset.kind + ')';
  }
  var camCard = h('div', 'fd-card', null, right);
  h('h3', null, '4D camera 相機', camCard);
  slider(camCard, 'dist4', 1.6, 8, 0.1, state.dist4, function (v) { state.dist4 = v; drawMain(); });
  slider(camCard, 'dist3', 2.5, 9, 0.1, state.dist3, function (v) { state.dist3 = v; drawMain(); });
  selectEl(camCard, [
    { value: 'perspective', label: 'Perspective 透視' },
    { value: 'ortho', label: 'Orthographic 正投影' },
    { value: 'stereo', label: 'Stereographic 球極 (示意)' }
  ], state.projMode, function (v) { state.projMode = v; drawMain(); });
  var faceLabel = h('label', 'fd-muted', null, camCard);
  var faceBox = h('input', null, null, faceLabel);
  faceBox.type = 'checkbox'; faceBox.checked = true;
  h('span', null, ' Translucent faces', faceLabel);
  faceBox.addEventListener('change', function () { state.showFaces = faceBox.checked; drawMain(); });
  var vertLabel = h('label', 'fd-muted', null, camCard);
  var vertBox = h('input', null, null, vertLabel);
  vertBox.type = 'checkbox'; vertBox.checked = true;
  h('span', null, ' Vertices', vertLabel);
  vertBox.addEventListener('change', function () { state.showVertices = vertBox.checked; drawMain(); });
  var challengeCard = h('div', 'fd-card', null, right);
  h('h3', null, 'Challenge 挑戰', challengeCard);
  var challengeEl = h('p', 'fd-muted', 'Draw a challenge card from the atlas bank.', challengeCard);
  button('New challenge', challengeCard, function () {
    var list = data.challenges || [];
    if (!list.length) return;
    var c = list[Math.floor(Math.random() * list.length)];
    challengeEl.textContent = c.text + ' (' + c.points + ' pts, plane ' + c.plane.toUpperCase() +
      ', angle ' + c.angleDeg + '°, target w=' + c.targetW + ')';
    if (logic.geometryById(c.object)) {
      state.objectId = c.object;
      objectSelect.value = c.object;
      refreshInfo();
    }
    remember('Drew 4D challenge: ' + c.text);
  });

  function currentGeom() { return logic.geometryById(state.objectId); }
  function refreshInfo() {
    var geom = currentGeom();
    if (!geom) { infoEl.textContent = 'No geometry loaded.'; return; }
    var stats = logic.objectStats(geom);
    var reg = logic.REGULAR[geom.id];
    var lines = [
      geom.name + ' · ' + (geom.zh || ''),
      'Family: ' + geom.family,
      'V=' + stats.vertices + '  E=' + stats.edges + '  F=' + stats.faces + '  C=' + stats.cells,
      'Vertex degree: ' + stats.degreeMin + '–' + stats.degreeMax,
      'Edge length: ' + stats.minEdge.toFixed(3) + '–' + stats.maxEdge.toFixed(3),
      'Components: ' + stats.components
    ];
    if (reg) {
      lines.push('Schläfli ' + reg.schlafli + ' · dual ' + reg.dual + ' · cells: ' + reg.cell);
      lines.push('Symmetry group order: ' + reg.symmetry);
      lines.push('Euler V−E+F−C = ' + logic.eulerCharacteristic(reg));
    }
    if (geom.notes) lines.push(geom.notes);
    infoEl.textContent = lines.join('\n');
  }
  function anglesRad() {
    var out = {};
    logic.PLANES.forEach(function (p) { out[p] = logic.deg2rad(state.anglesDeg[p] || 0); });
    return out;
  }
  function drawObject(cnv, geom, opts) {
    opts = opts || {};
    var c = ctx2d(cnv);
    if (!c || !geom) return;
    var W = cnv.width, H = cnv.height;
    c.clearRect(0, 0, W, H);
    var grad = c.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.7);
    grad.addColorStop(0, '#101a44');
    grad.addColorStop(1, '#070b1d');
    c.fillStyle = grad;
    c.fillRect(0, 0, W, H);
    var rotated = logic.transformPoints(geom.vertices, anglesRad(), opts.scale || 1);
    var projected = rotated.map(function (p) {
      return logic.project4to2(p, { dist4: state.dist4, dist3: state.dist3, mode: state.projMode });
    });
    var maxR = 0.001;
    projected.forEach(function (p) { maxR = Math.max(maxR, Math.abs(p.x), Math.abs(p.y)); });
    var fit = Math.min(W, H) * 0.42 / maxR;
    function sx(p) { return W / 2 + p.x * fit; }
    function sy(p) { return H / 2 - p.y * fit; }
    if (state.showFaces && geom.faces && geom.faces.length && geom.faces.length <= 1400) {
      var faces = geom.faces.map(function (face) {
        var wSum = 0;
        face.forEach(function (i) { wSum += rotated[i][3]; });
        return { face: face, w: wSum / face.length };
      }).sort(function (a, b) { return a.w - b.w; });
      faces.forEach(function (row) {
        c.beginPath();
        row.face.forEach(function (vi, i) {
          var p = projected[vi];
          if (i === 0) c.moveTo(sx(p), sy(p)); else c.lineTo(sx(p), sy(p));
        });
        c.closePath();
        c.fillStyle = colorForW(row.w, 0.10);
        c.fill();
      });
    }
    var edges = (geom.edges || []).map(function (e) {
      return { e: e, w: (rotated[e[0]][3] + rotated[e[1]][3]) / 2 };
    }).sort(function (a, b) { return a.w - b.w; });
    c.lineWidth = geom.edges.length > 1500 ? 0.6 : 1.4;
    edges.forEach(function (row) {
      var a = projected[row.e[0]], b = projected[row.e[1]];
      c.strokeStyle = colorForW(row.w, 0.85);
      c.beginPath();
      c.moveTo(sx(a), sy(a));
      c.lineTo(sx(b), sy(b));
      c.stroke();
    });
    if (state.showVertices && projected.length <= 1600) {
      projected.forEach(function (p, i) {
        c.fillStyle = colorForW(rotated[i][3], 0.95);
        c.beginPath();
        c.arc(sx(p), sy(p), Math.max(1.2, 2.6 * p.scale / 1.5), 0, Math.PI * 2);
        c.fill();
      });
    }
    c.fillStyle = 'rgba(232,236,248,.85)';
    c.font = '13px system-ui, sans-serif';
    c.fillText(geom.name + '  ·  ' + logic.describeAngles(state.anglesDeg), 14, 22);
    c.fillText('colour = w (ana warm / kata cool) · 示意 projection', 14, H - 14);
    return { rotated: rotated, projected: projected };
  }
  function drawMain() {
    var geom = currentGeom();
    var result = drawObject(canvas, geom, {});
    if (result && geom) {
      var shadow = logic.shadowInfo(geom.vertices, anglesRad(), state.dist4);
      statusEl.textContent = geom.name + ': w range after rotation ' +
        shadow.wMin.toFixed(2) + ' … ' + shadow.wMax.toFixed(2) +
        ' · near scale ×' + shadow.nearestScale.toFixed(2) +
        ' · far scale ×' + shadow.farthestScale.toFixed(2) +
        ' · ' + logic.anaKataLabel(shadow.wMax);
    }
  }

  /* ---------- Slice Lab + Walk ---------- */
  var sliceGrid = h('div', 'fd-grid', null, panels.slice);
  var sliceLeft = h('div', null, null, sliceGrid);
  var sliceRight = h('div', null, null, sliceGrid);
  var sliceCanvas = h('canvas', 'fd-canvas', null, sliceLeft);
  sliceCanvas.width = 760; sliceCanvas.height = 560;
  var sliceStatus = h('p', 'fd-muted', '', sliceLeft);
  var sliceCard = h('div', 'fd-card', null, sliceRight);
  h('h3', null, 'Hyperplane w = const 截面高度', sliceCard);
  h('p', 'fd-muted', 'The section is the intersection of the (rotated) object with our hyperplane. ' +
    'Section vertices lie where edges cross w = const; they are joined here by proximity for display (示意), ' +
    'while counts and radii are exact from the edge data.', sliceCard);
  var sliceSlider = slider(sliceCard, 'w', -1.3, 1.3, 0.01, 0, function (v) {
    state.sliceW = v;
    drawSlice();
  });
  button('Animate sweep', sliceCard, function () { state.sweep = !state.sweep; });
  button('Section at centre (w=0)', sliceCard, function () {
    state.sliceW = 0; sliceSlider.set(0); drawSlice();
  });
  var sliceInfo = h('div', 'fd-stats', '', sliceCard);
  var sliceTableCard = h('div', 'fd-card', null, sliceRight);
  h('h3', null, 'Section series (atlas)', sliceTableCard);
  var sliceSeriesEl = h('div', 'fd-stats fd-scroll', '', sliceTableCard);

  function drawSlice() {
    var geom = currentGeom();
    if (!geom) return;
    var rotated = logic.transformPoints(geom.vertices, anglesRad(), 1);
    var stats = logic.sliceStats(rotated, geom.edges, state.sliceW);
    var c = ctx2d(sliceCanvas);
    if (c) {
      var W = sliceCanvas.width, H = sliceCanvas.height;
      c.clearRect(0, 0, W, H);
      c.fillStyle = '#070b1d';
      c.fillRect(0, 0, W, H);
      /* faint full shadow */
      var ghost = { id: geom.id, name: geom.name, vertices: geom.vertices, edges: geom.edges, faces: [] };
      var savedFaces = state.showFaces;
      state.showFaces = false;
      drawObject(sliceCanvas, ghost, {});
      state.showFaces = savedFaces;
      /* section points projected 3D -> 2D */
      var pts3 = stats.points.map(function (p) { return [p[0], p[1], p[2]]; });
      var proj = pts3.map(function (p) { return logic.project3to2(p, state.dist3); });
      var maxR = 0.001;
      proj.forEach(function (p) { maxR = Math.max(maxR, Math.abs(p[0]), Math.abs(p[1])); });
      var fit = Math.min(W, H) * 0.40 / maxR;
      function sx(p) { return W / 2 + p[0] * fit; }
      function sy(p) { return H / 2 - p[1] * fit; }
      /* join near neighbours in 3D (display only) */
      if (pts3.length > 1 && pts3.length <= 400) {
        var dists = [];
        for (var i = 0; i < pts3.length; i++) {
          for (var j = i + 1; j < pts3.length; j++) {
            var d = Math.hypot(pts3[i][0] - pts3[j][0], pts3[i][1] - pts3[j][1], pts3[i][2] - pts3[j][2]);
            dists.push(d);
          }
        }
        dists.sort(function (a, b) { return a - b; });
        var threshold = dists[Math.min(dists.length - 1, pts3.length * 2)] * 1.15;
        c.strokeStyle = 'rgba(255,209,102,.9)';
        c.lineWidth = 1.6;
        for (var a = 0; a < pts3.length; a++) {
          for (var b = a + 1; b < pts3.length; b++) {
            var dd = Math.hypot(pts3[a][0] - pts3[b][0], pts3[a][1] - pts3[b][1], pts3[a][2] - pts3[b][2]);
            if (dd <= threshold) {
              c.beginPath();
              c.moveTo(sx(proj[a]), sy(proj[a]));
              c.lineTo(sx(proj[b]), sy(proj[b]));
              c.stroke();
            }
          }
        }
      }
      c.fillStyle = '#ffd166';
      proj.forEach(function (p) {
        c.beginPath();
        c.arc(sx(p), sy(p), 3.4, 0, Math.PI * 2);
        c.fill();
      });
      c.fillStyle = 'rgba(232,236,248,.9)';
      c.font = '14px system-ui, sans-serif';
      c.fillText('Section of ' + geom.name + ' at w=' + state.sliceW.toFixed(2) +
        ' · ' + stats.count + ' section vertices', 14, 24);
    }
    sliceInfo.textContent = [
      'w = ' + state.sliceW.toFixed(2) + ' (' + logic.anaKataLabel(state.sliceW) + ')',
      'Section vertices: ' + stats.count,
      'Section radius: ' + stats.radius.toFixed(3),
      'Centroid: ' + logic.vToString(stats.centroid, 3),
      stats.bbox ? 'Section bbox size: ' + stats.bbox.max.map(function (v, i) {
        return (v - stats.bbox.min[i]).toFixed(2);
      }).join(' × ') : 'Empty section — the hyperplane misses the object.'
    ].join('\n');
    sliceStatus.textContent = stats.count
      ? 'Gold: cross-section in our hyperplane. Faint: full 4D shadow.'
      : 'No section here — sweep w toward the object.';
    var rows = logic.sliceAtlasFor(geom.id);
    if (rows.length) {
      var sampled = rows.filter(function (_, i) { return i % 13 === 0; });
      sliceSeriesEl.textContent = sampled.map(function (r) {
        return 'w=' + r.w.toFixed(2) + '  count=' + r.count + '  radius=' + r.radius.toFixed(3);
      }).join('\n');
    } else {
      sliceSeriesEl.textContent = 'No precomputed atlas rows for this object; live slicing above still works.';
    }
  }

  var walkGrid = h('div', 'fd-grid', null, panels.walk);
  var walkLeft = h('div', null, null, walkGrid);
  var walkRight = h('div', null, null, walkGrid);
  var walkCanvas = h('canvas', 'fd-canvas', null, walkLeft);
  walkCanvas.width = 760; walkCanvas.height = 560;
  var walkStatus = h('p', 'fd-muted', '', walkLeft);
  var walkCard = h('div', 'fd-card', null, walkRight);
  h('h3', null, 'Walk ana / kata 行走', walkCard);
  h('p', 'fd-muted', 'You stay in the hyperplane w=0; the object drifts through you. ' +
    'Use Q/E or the buttons to move kata/ana. What you see is only the cross-section — ' +
    'the rest of the object is outside our space, exactly as a Flatlander sees a sphere as a circle.', walkCard);
  var walk = { w: -1.2, speed: 0.25, playing: false };
  var walkSlider = slider(walkCard, 'offset', -1.3, 1.3, 0.01, walk.w, function (v) {
    walk.w = v; drawWalk();
  });
  button('◀ Kata (−w)', walkCard, function () { walk.w = Math.max(-1.3, walk.w - 0.1); walkSlider.set(walk.w); drawWalk(); });
  button('Ana (+w) ▶', walkCard, function () { walk.w = Math.min(1.3, walk.w + 0.1); walkSlider.set(walk.w); drawWalk(); });
  button('Play / pause passage', walkCard, function () { walk.playing = !walk.playing; });
  button('Restart passage', walkCard, function () { walk.w = -1.3; walkSlider.set(walk.w); drawWalk(); });
  slider(walkCard, 'speed', 0.05, 1, 0.05, walk.speed, function (v) { walk.speed = v; });
  var walkInfo = h('div', 'fd-stats', '', walkCard);
  h('p', 'fd-muted', 'Keys: Q kata · E ana · A/D rotate XY · W/S rotate XW (in Explorer/Slice/Walk).', walkCard);
  function drawWalk() {
    var geom = currentGeom();
    if (!geom) return;
    var savedW = state.sliceW;
    state.sliceW = walk.w;
    /* reuse slice drawing on walk canvas by temporarily swapping */
    var rotated = logic.transformPoints(geom.vertices, anglesRad(), 1);
    var stats = logic.sliceStats(rotated, geom.edges, walk.w);
    var c = ctx2d(walkCanvas);
    if (c) {
      var W = walkCanvas.width, H = walkCanvas.height;
      c.clearRect(0, 0, W, H);
      var grad = c.createRadialGradient(W / 2, H / 2, 30, W / 2, H / 2, W * 0.65);
      grad.addColorStop(0, '#16235c');
      grad.addColorStop(1, '#05081a');
      c.fillStyle = grad;
      c.fillRect(0, 0, W, H);
      var pts3 = stats.points.map(function (p) { return [p[0], p[1], p[2]]; });
      var proj = pts3.map(function (p) { return logic.project3to2(p, state.dist3); });
      var maxR = 0.001;
      proj.forEach(function (p) { maxR = Math.max(maxR, Math.abs(p[0]), Math.abs(p[1])); });
      var fit = Math.min(W, H) * 0.42 / maxR;
      function sx(p) { return W / 2 + p[0] * fit; }
      function sy(p) { return H / 2 - p[1] * fit; }
      if (proj.length >= 3) {
        var hull = logic.convexHull2D(proj.map(function (p) { return [p[0], p[1], 0, 0]; }));
        c.beginPath();
        hull.forEach(function (p, i) {
          var pp = [p[0], p[1]];
          if (i === 0) c.moveTo(sx(pp), sy(pp)); else c.lineTo(sx(pp), sy(pp));
        });
        c.closePath();
        c.fillStyle = 'rgba(109,92,255,.25)';
        c.fill();
        c.strokeStyle = 'rgba(255,209,102,.95)';
        c.lineWidth = 2;
        c.stroke();
      }
      c.fillStyle = '#ffd166';
      proj.forEach(function (p) {
        c.beginPath();
        c.arc(sx(p), sy(p), 4, 0, Math.PI * 2);
        c.fill();
      });
      /* w progress bar */
      c.fillStyle = 'rgba(255,255,255,.18)';
      c.fillRect(40, H - 36, W - 80, 8);
      c.fillStyle = '#ffd166';
      var frac = (walk.w + 1.3) / 2.6;
      c.fillRect(40, H - 36, (W - 80) * frac, 8);
      c.fillStyle = 'rgba(232,236,248,.92)';
      c.font = '14px system-ui, sans-serif';
      c.fillText('Passage of ' + geom.name + ' · offset w=' + walk.w.toFixed(2), 14, 24);
    }
    walkInfo.textContent = [
      'Offset w = ' + walk.w.toFixed(2) + ' (' + logic.anaKataLabel(walk.w) + ')',
      'Section vertices in our space: ' + stats.count,
      'Section radius: ' + stats.radius.toFixed(3),
      stats.count === 0 ? 'Nothing here yet — the object has not reached us, or has passed.' :
        'This gold shape is all of the object that exists in our hyperplane right now.'
    ].join('\n');
    walkStatus.textContent = stats.count
      ? 'You are inside the passage: the section morphs as w changes.'
      : 'Empty space. Keep walking ana.';
    state.sliceW = savedW;
  }

  /* ---------- 4D Maze ---------- */
  var mazeGrid = h('div', 'fd-grid', null, panels.maze);
  var mazeLeft = h('div', null, null, mazeGrid);
  var mazeRight = h('div', null, null, mazeGrid);
  var mazeCard = h('div', 'fd-card', null, mazeLeft);
  h('h3', null, '4D Maze 迷宮', mazeCard);
  h('p', 'fd-muted', 'Each cell has up to 8 neighbours: ±x, ±y, ±z and ana/kata ±w. ' +
    'The grid shows your current w-layer (x across, y down) for your z-slice; ' +
    'use the direction buttons to move through all four dimensions.', mazeCard);
  var mazeLevels = data.mazeLevels || [];
  var mazeState = { level: mazeLevels[0] || null, maze: null, pos: 0, moves: 0, visited: {}, hint: null };
  var mazeSelect = selectEl(mazeCard, mazeLevels.map(function (lv) {
    return { value: lv.id, label: lv.name + ' · ' + lv.dims.join('×') + ' · diff ' + lv.difficulty };
  }), mazeState.level && mazeState.level.id, function (v) {
    var lv = mazeLevels.filter(function (x) { return x.id === v; })[0];
    startMaze(lv);
  });
  var mazeBoard = h('div', null, null, mazeCard);
  var mazeStatus = h('p', 'fd-muted', '', mazeCard);
  var mazeControls = h('div', 'fd-card', null, mazeRight);
  h('h3', null, 'Move 移動', mazeControls);
  logic.MAZE_DIR_NAMES.forEach(function (name, dir) {
    button(name, mazeControls, function () { mazeMove(dir); });
  });
  button('Hint (BFS next step)', mazeControls, function () {
    if (!mazeState.maze) return;
    var sol = logic.mazeSolve({
      dims: mazeState.maze.dims, open: mazeState.maze.open,
      start: mazeState.pos, goal: mazeState.maze.goal
    });
    if (sol && sol.path.length > 1) {
      var next = sol.path[1];
      var a = logic.mazePos(mazeState.maze.dims, mazeState.pos);
      var b = logic.mazePos(mazeState.maze.dims, next);
      var dirName = 'unknown';
      logic.MAZE_DIRS.forEach(function (d, di) {
        if (a[0] + d[0] === b[0] && a[1] + d[1] === b[1] && a[2] + d[2] === b[2] && a[3] + d[3] === b[3]) {
          dirName = logic.MAZE_DIR_NAMES[di];
        }
      });
      mazeState.hint = next;
      mazeStatus.textContent = 'Hint: move ' + dirName + ' · shortest route from here: ' + sol.length + ' steps.';
      drawMaze();
    }
  });
  button('Restart level', mazeControls, function () { startMaze(mazeState.level); });
  button('Random level', mazeControls, function () {
    if (!mazeLevels.length) return;
    var lv = mazeLevels[Math.floor(Math.random() * mazeLevels.length)];
    mazeSelect.value = lv.id;
    startMaze(lv);
  });
  var mazeInfo = h('div', 'fd-stats', '', mazeControls);
  function startMaze(level) {
    if (!level) return;
    mazeState.level = level;
    mazeState.maze = logic.mazeFromLevel(level);
    mazeState.pos = mazeState.maze.start;
    mazeState.moves = 0;
    mazeState.visited = {};
    mazeState.visited[mazeState.pos] = true;
    mazeState.hint = null;
    soulSet('fourd:mazeLevel', level.id);
    drawMaze();
  }
  function mazeMove(dir) {
    if (!mazeState.maze) return;
    var next = logic.mazeCanMove(mazeState.maze, mazeState.pos, dir);
    if (next < 0) {
      mazeStatus.textContent = 'Wall — no passage ' + logic.MAZE_DIR_NAMES[dir] + ' from here.';
      return;
    }
    mazeState.pos = next;
    mazeState.moves++;
    mazeState.visited[next] = true;
    mazeState.hint = null;
    if (next === mazeState.maze.goal) {
      var stats = logic.mazeStats(mazeState.maze);
      mazeStatus.textContent = '🎉 Escaped in ' + mazeState.moves + ' moves (optimal ' +
        stats.solutionLength + ')!';
      remember('Escaped 4D maze ' + mazeState.level.name + ' in ' + mazeState.moves + ' moves');
      var done = soulGet('fourd:mazeDone', []);
      if (done.indexOf(mazeState.level.id) < 0) {
        done.push(mazeState.level.id);
        soulSet('fourd:mazeDone', done);
      }
    } else {
      mazeStatus.textContent = 'Moved ' + logic.MAZE_DIR_NAMES[dir] + '.';
    }
    drawMaze();
  }
  function drawMaze() {
    mazeBoard.innerHTML = '';
    if (!mazeState.maze) {
      mazeStatus.textContent = 'No maze levels loaded.';
      return;
    }
    var maze = mazeState.maze;
    var dims = maze.dims;
    var pos = logic.mazePos(dims, mazeState.pos);
    var goalPos = logic.mazePos(dims, maze.goal);
    h('p', 'fd-muted',
      'You are at (x,y,z,w) = (' + pos.join(', ') + ') · goal (' + goalPos.join(', ') + ')' +
      ' · showing z=' + pos[2] + ', w=' + pos[3] + ' layer', mazeBoard);
    var board = h('div', 'fd-maze-grid', null, mazeBoard);
    board.style.gridTemplateColumns = 'repeat(' + dims[0] + ', 1fr)';
    for (var y = 0; y < dims[1]; y++) {
      for (var x = 0; x < dims[0]; x++) {
        var idx = logic.mazeIndex(dims, [x, y, pos[2], pos[3]]);
        var cell = h('div', 'fd-cell', '', board);
        var openHere = maze.open[idx].length;
        if (idx === mazeState.pos) {
          cell.className += ' fd-player';
          cell.textContent = '◆';
        } else if (idx === maze.goal) {
          cell.className += ' fd-goal';
          cell.textContent = '★';
        } else if (idx === mazeState.hint) {
          cell.className += ' fd-open';
          cell.textContent = '?';
        } else if (mazeState.visited[idx]) {
          cell.className += ' fd-open';
          cell.textContent = '·';
        } else {
          cell.textContent = openHere >= 3 ? '+' : '';
        }
        cell.title = 'cell (' + x + ',' + y + ',' + pos[2] + ',' + pos[3] + ') passages=' + openHere;
      }
    }
    var exits = logic.MAZE_DIR_NAMES.filter(function (_, dir) {
      return logic.mazeCanMove(maze, mazeState.pos, dir) >= 0;
    });
    var lv = mazeState.level;
    mazeInfo.textContent = [
      lv.name + ' · ' + dims.join('×') + ' · seed ' + lv.seed,
      'Cells: ' + lv.cells + ' · passages: ' + lv.passages + ' · dead ends: ' + lv.deadEnds,
      'Optimal solution: ' + lv.solutionLength + ' steps (Manhattan ' + lv.manhattan + ')',
      'Your moves: ' + mazeState.moves + ' · visited: ' + Object.keys(mazeState.visited).length,
      'Open exits here: ' + (exits.join(', ') || 'none')
    ].join('\n');
  }

  /* ---------- Lessons ---------- */
  var lessonGrid = h('div', 'fd-grid', null, panels.lessons);
  var lessonLeft = h('div', null, null, lessonGrid);
  var lessonRight = h('div', null, null, lessonGrid);
  var lessonListCard = h('div', 'fd-card fd-scroll', null, lessonLeft);
  h('h3', null, 'Chapters 章節', lessonListCard);
  var lessonProgressEl = h('p', 'fd-muted', '', lessonListCard);
  var lessonReader = h('div', 'fd-card fd-lesson-body', null, lessonRight);
  var doneLessons = soulGet('fourd:lessonsDone', []);
  function refreshLessonProgress() {
    var prog = logic.lessonProgress(doneLessons);
    lessonProgressEl.textContent = 'Completed ' + prog.done + ' / ' + prog.total +
      ' lessons (' + Math.round(prog.fraction * 100) + '%)';
  }
  function openLesson(lesson) {
    lessonReader.innerHTML = '';
    h('p', 'fd-muted', lesson.chapter + ' · ' + lesson.minutes + ' min', lessonReader);
    h('h3', null, lesson.title, lessonReader);
    h('p', null, 'Key idea: ' + lesson.idea, lessonReader);
    var formulaP = h('p', null, null, lessonReader);
    h('span', 'fd-key', lesson.formula, formulaP);
    h('h4', null, 'Objectives', lessonReader);
    var ul = h('ul', null, null, lessonReader);
    lesson.objectives.forEach(function (o) { h('li', null, o, ul); });
    lesson.body.forEach(function (para) { h('p', null, para, lessonReader); });
    h('h4', null, 'Key points', lessonReader);
    var kp = h('ul', null, null, lessonReader);
    lesson.keyPoints.forEach(function (k) { h('li', null, k, kp); });
    h('h4', null, 'Checkpoint', lessonReader);
    h('p', null, lesson.checkpoint.question, lessonReader);
    var feedback = h('p', 'fd-muted', '', lessonReader);
    lesson.checkpoint.choices.forEach(function (choice, i) {
      var b = button(choice, lessonReader, function () {
        var correct = i === lesson.checkpoint.answer;
        b.className = 'fd-btn fd-choice ' + (correct ? 'fd-good' : 'fd-bad');
        feedback.textContent = (correct ? 'Correct. ' : 'Not quite. ') + lesson.checkpoint.explanation;
        if (correct) remember('Answered checkpoint: ' + lesson.title);
      }, 'fd-btn fd-choice');
    });
    var doneBtn = button(
      doneLessons.indexOf(lesson.id) >= 0 ? '✓ Completed (click to undo)' : 'Mark lesson complete',
      lessonReader, function () {
        var idx = doneLessons.indexOf(lesson.id);
        if (idx >= 0) doneLessons.splice(idx, 1);
        else {
          doneLessons.push(lesson.id);
          remember('Completed lesson: ' + lesson.title);
        }
        soulSet('fourd:lessonsDone', doneLessons);
        refreshLessonProgress();
        openLesson(lesson);
      });
    doneBtn.style.marginTop = '10px';
    soulSet('fourd:lastLesson', lesson.id);
  }
  logic.lessonsByChapter().forEach(function (group) {
    h('h4', null, group.chapter, lessonListCard);
    group.lessons.forEach(function (lesson) {
      var label = (doneLessons.indexOf(lesson.id) >= 0 ? '✓ ' : '') + lesson.title;
      button(label, lessonListCard, function () { openLesson(lesson); }, 'fd-btn fd-choice');
    });
  });
  var flashCard = h('div', 'fd-card', null, lessonLeft);
  h('h3', null, 'Flashcards 閃卡', flashCard);
  var flashEl = h('div', 'fd-flash', 'Click for a flashcard', flashCard);
  var flashState = { card: null, flipped: false };
  function nextFlash() {
    var cards = data.flashcards || [];
    if (!cards.length) return;
    flashState.card = cards[Math.floor(Math.random() * cards.length)];
    flashState.flipped = false;
    flashEl.textContent = flashState.card.front + '  (click to flip)';
  }
  flashEl.addEventListener('click', function () {
    if (!flashState.card) { nextFlash(); return; }
    flashState.flipped = !flashState.flipped;
    flashEl.textContent = flashState.flipped
      ? flashState.card.back + '  (click for next)'
      : flashState.card.front + '  (click to flip)';
    if (!flashState.flipped) nextFlash();
  });
  button('New flashcard', flashCard, nextFlash);
  var workedCard = h('div', 'fd-card', null, lessonLeft);
  h('h3', null, 'Worked example 例題', workedCard);
  var workedEl = h('div', 'fd-stats', '', workedCard);
  button('New worked example', workedCard, function () {
    var list = data.workedExamples || [];
    if (!list.length) return;
    var we = list[Math.floor(Math.random() * list.length)];
    workedEl.textContent = we.title + '\n' + we.steps.join('\n') + '\nAnswer: ' + we.answer;
  });
  var formulaCard = h('div', 'fd-card', null, lessonLeft);
  h('h3', null, 'Formula sheet 公式', formulaCard);
  var formulaInput = h('input', 'fd-input', null, formulaCard);
  formulaInput.placeholder = 'Search formulas…';
  var formulaEl = h('div', 'fd-stats fd-scroll', '', formulaCard);
  function renderFormulas() {
    var q = formulaInput.value.trim().toLowerCase();
    var rows = (data.formulas || []).filter(function (f) {
      return !q || (f.label + ' ' + f.expression + ' ' + f.topic).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 30);
    formulaEl.textContent = rows.map(function (f) {
      return f.label + '\n  ' + f.expression;
    }).join('\n') || 'No formulas match.';
  }
  formulaInput.addEventListener('input', renderFormulas);
  renderFormulas();
  refreshLessonProgress();
  if ((data.lessons || []).length) {
    var lastId = soulGet('fourd:lastLesson', null);
    var initial = data.lessons.filter(function (l) { return l.id === lastId; })[0] || data.lessons[0];
    openLesson(initial);
  }

  /* ---------- Quiz ---------- */
  var quizGrid = h('div', 'fd-grid', null, panels.quiz);
  var quizLeft = h('div', null, null, quizGrid);
  var quizRight = h('div', null, null, quizGrid);
  var quizCard = h('div', 'fd-card', null, quizLeft);
  h('h3', null, 'Quiz 測驗', quizCard);
  var topicOptions = [{ value: '', label: 'All topics' }].concat(
    logic.exerciseTopics().map(function (t) {
      return { value: t.topic, label: t.topic + ' (' + t.count + ')' };
    }));
  var quizTopic = '';
  var quizDifficulty = '';
  selectEl(quizCard, topicOptions, '', function (v) { quizTopic = v; });
  selectEl(quizCard, [
    { value: '', label: 'All difficulties' },
    { value: '1', label: 'Difficulty 1' }, { value: '2', label: 'Difficulty 2' },
    { value: '3', label: 'Difficulty 3' }, { value: '4', label: 'Difficulty 4' }
  ], '', function (v) { quizDifficulty = v; });
  var quizBody = h('div', null, null, quizCard);
  var quizScoreEl = h('p', 'fd-muted', '', quizCard);
  var session = null;
  function startQuiz() {
    session = logic.quizSession({
      topic: quizTopic || undefined,
      difficulty: quizDifficulty ? Number(quizDifficulty) : undefined,
      seed: Math.floor(Math.random() * 1000000000),
      count: 10
    });
    renderQuestion();
  }
  function renderQuestion() {
    quizBody.innerHTML = '';
    if (!session || !session.current()) {
      var summary = session ? session.summary() : null;
      h('p', null, summary
        ? 'Quiz complete: ' + summary.correct + '/' + summary.answered +
          ' correct · score ' + summary.score + ' · best streak ' + summary.bestStreak
        : 'Start a quiz to test your 4D intuition.', quizBody);
      if (summary && summary.answered) {
        remember('Finished 4D quiz: ' + summary.correct + '/' + summary.answered + ', score ' + summary.score);
        var best = soulGet('fourd:quizBest', 0);
        if (summary.score > best) soulSet('fourd:quizBest', summary.score);
      }
      button('Start 10-question quiz', quizBody, startQuiz);
      quizScoreEl.textContent = 'Best score so far: ' + soulGet('fourd:quizBest', 0);
      return;
    }
    var ex = session.current();
    h('p', 'fd-muted', 'Question ' + (session.index + 1) + ' / ' + session.questions.length +
      ' · topic ' + ex.topic + ' · difficulty ' + ex.difficulty, quizBody);
    h('p', null, ex.prompt, quizBody);
    var feedback = h('p', 'fd-muted', '', quizBody);
    var answered = false;
    ex.choices.forEach(function (choice, i) {
      var b = button(choice, quizBody, function () {
        if (answered) return;
        answered = true;
        var res = session.answer(i);
        b.className = 'fd-btn fd-choice ' + (res.correct ? 'fd-good' : 'fd-bad');
        feedback.textContent = (res.correct ? 'Correct! +' + res.points + ' pts. ' :
          'Not quite — correct answer: ' + res.correctChoice + '. ') + res.explanation;
        quizScoreEl.textContent = 'Score ' + session.score + ' · streak ' + session.streak +
          ' · correct ' + session.correctCount + '/' + session.answered;
        button(res.done ? 'See results' : 'Next question', quizBody, renderQuestion);
      }, 'fd-btn fd-choice');
    });
    quizScoreEl.textContent = 'Score ' + session.score + ' · streak ' + session.streak;
  }
  button('Start / restart quiz', quizCard, startQuiz);
  renderQuestion();
  var glossaryCard = h('div', 'fd-card', null, quizRight);
  h('h3', null, 'Glossary 詞彙', glossaryCard);
  var glossaryInput = h('input', 'fd-input', null, glossaryCard);
  glossaryInput.placeholder = 'Search terms, e.g. ana, duoprism, 超立方體…';
  var glossaryEl = h('div', 'fd-scroll', null, glossaryCard);
  function renderGlossary() {
    glossaryEl.innerHTML = '';
    logic.searchGlossary(glossaryInput.value, 30).forEach(function (g) {
      var p = h('p', 'fd-muted', null, glossaryEl);
      h('strong', null, g.term + ' · ' + g.zh + ' — ', p);
      h('span', null, g.definition, p);
    });
    if (!glossaryEl.children.length) h('p', 'fd-muted', 'No terms match.', glossaryEl);
  }
  glossaryInput.addEventListener('input', renderGlossary);
  renderGlossary();
  var historyCard = h('div', 'fd-card fd-scroll', null, quizRight);
  h('h3', null, 'Timeline 歷史', historyCard);
  (data.history || []).forEach(function (row) {
    h('p', 'fd-muted', row.year + ' — ' + row.event, historyCard);
  });

  /* ---------- Nets ---------- */
  var netGrid = h('div', 'fd-grid', null, panels.nets);
  var netLeft = h('div', null, null, netGrid);
  var netRight = h('div', null, null, netGrid);
  var netCanvas = h('canvas', 'fd-canvas', null, netLeft);
  netCanvas.width = 760; netCanvas.height = 560;
  var netStatus = h('p', 'fd-muted', '', netLeft);
  var netCard = h('div', 'fd-card', null, netRight);
  h('h3', null, 'Tesseract nets 超立方體展開圖', netCard);
  h('p', 'fd-muted', 'Each net is 8 cubes joined face to face. Folded through the fourth dimension ' +
    'they close into a tesseract; each cube becomes one cell (±x, ±y, ±z, ±w). ' +
    'The catalog holds 261 nets, distinct up to rotation — the known count.', netCard);
  var nets = data.nets || [];
  var netState = { net: nets[0] || null, fold: 0 };
  var netSelect = selectEl(netCard, nets.map(function (n) {
    return { value: n.id, label: n.name + ' · bbox ' + n.bbox.join('×') };
  }), netState.net && netState.net.id, function (v) {
    netState.net = nets.filter(function (n) { return n.id === v; })[0];
    drawNet();
  });
  button('Random net', netCard, function () {
    if (!nets.length) return;
    netState.net = nets[Math.floor(Math.random() * nets.length)];
    netSelect.value = netState.net.id;
    drawNet();
  });
  button('Find cross-like net (Dalí)', netCard, function () {
    var cross = nets.filter(function (n) { return n.shape === 'cross-like'; })[0];
    if (cross) {
      netState.net = cross;
      netSelect.value = cross.id;
      drawNet();
    }
  });
  slider(netCard, 'fold 示意', 0, 1, 0.01, 0, function (v) { netState.fold = v; drawNet(); });
  var netInfo = h('div', 'fd-stats', '', netCard);
  function drawNet() {
    var net = netState.net;
    var c = ctx2d(netCanvas);
    if (!net) { netStatus.textContent = 'No nets loaded.'; return; }
    var validation = logic.netValidate(net.cubes);
    netInfo.textContent = [
      net.name,
      'Bounding box: ' + net.bbox.join(' × ') + ' cubes',
      'Face joins: ' + net.adjacencies + ' (tree on 8 cubes needs 7)',
      'Valid net: ' + (validation.ok ? 'yes' : 'no — ' + validation.reason),
      'Fold directions (cell per cube): ' + net.foldNormals.join(', '),
      'Fold slider is a 示意 squash toward the centre; true folding rotates cubes through w.'
    ].join('\n');
    netStatus.textContent = 'Cube colours match their folded cell direction.';
    if (!c) return;
    var W = netCanvas.width, H = netCanvas.height;
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#070b1d';
    c.fillRect(0, 0, W, H);
    var centre = [0, 0, 0];
    net.cubes.forEach(function (p) {
      centre[0] += p[0]; centre[1] += p[1]; centre[2] += p[2];
    });
    centre = centre.map(function (v) { return v / net.cubes.length; });
    var s = 74 * (1 - netState.fold * 0.35);
    function iso(p) {
      var q = [
        centre[0] + (p[0] - centre[0]) * (1 - netState.fold * 0.45),
        centre[1] + (p[1] - centre[1]) * (1 - netState.fold * 0.45),
        centre[2] + (p[2] - centre[2]) * (1 - netState.fold * 0.45)
      ];
      return [
        W / 2 + (q[0] - q[1]) * s * 0.86,
        H / 2 + (q[0] + q[1]) * s * 0.42 - q[2] * s * 0.9
      ];
    }
    var order = net.cubes.map(function (p, i) { return { p: p, i: i, depth: p[0] + p[1] - p[2] }; })
      .sort(function (a, b) { return a.depth - b.depth; });
    var palette = ['#6d5cff', '#2ea8ff', '#2ee6a8', '#ffd166', '#ff7a59', '#ff59b0', '#9dff57', '#f2f2f2'];
    order.forEach(function (row) {
      var p = row.p;
      var corners = [];
      for (var dx = 0; dx <= 1; dx++) for (var dy = 0; dy <= 1; dy++) for (var dz = 0; dz <= 1; dz++) {
        corners.push(iso([p[0] + dx - 0.5, p[1] + dy - 0.5, p[2] + dz - 0.5]));
      }
      function face(idxs, alpha) {
        c.beginPath();
        idxs.forEach(function (ci, i) {
          if (i === 0) c.moveTo(corners[ci][0], corners[ci][1]);
          else c.lineTo(corners[ci][0], corners[ci][1]);
        });
        c.closePath();
        c.globalAlpha = alpha;
        c.fillStyle = palette[row.i % palette.length];
        c.fill();
        c.globalAlpha = 1;
        c.strokeStyle = 'rgba(5,8,26,.85)';
        c.stroke();
      }
      /* corners index = dx*4+dy*2+dz */
      face([0, 2, 3, 1], 0.55);
      face([0, 4, 5, 1], 0.75);
      face([1, 5, 7, 3], 0.95);
      var mid = iso(p);
      c.fillStyle = '#0a0f24';
      c.font = 'bold 13px system-ui, sans-serif';
      c.textAlign = 'center';
      c.fillText(net.foldNormals[row.i], mid[0], mid[1] + 4);
      c.textAlign = 'left';
    });
    c.fillStyle = 'rgba(232,236,248,.9)';
    c.font = '14px system-ui, sans-serif';
    c.fillText(net.name + ' · fold ' + Math.round(netState.fold * 100) + '% (示意)', 14, 24);
  }

  /* ---------- Catalog ---------- */
  var catalogCard = h('div', 'fd-card', null, panels.catalog);
  h('h3', null, 'Polytope catalog 多胞體目錄', catalogCard);
  h('p', 'fd-muted', 'Search regular, star, uniform, duoprism, duopyramid, parametric prism and explicit ' +
    'geometry entries. Try “120-cell”, “duoprism 7”, “omnitruncated”, “hypersphere”.', catalogCard);
  var catalogInput = h('input', 'fd-input', null, catalogCard);
  catalogInput.placeholder = 'Search catalog…';
  catalogInput.style.width = 'min(520px, 90%)';
  var catalogSummary = h('p', 'fd-muted', '', catalogCard);
  var catalogTableWrap = h('div', 'fd-scroll', null, catalogCard);
  function renderCatalog() {
    var rows = logic.searchCatalog(catalogInput.value, 60);
    catalogTableWrap.innerHTML = '';
    var table = h('table', 'fd-table', null, catalogTableWrap);
    var thead = h('thead', null, null, table);
    var hrow = h('tr', null, null, thead);
    ['Kind', 'Name', 'Family', 'V', 'E', 'F', 'C', 'Notes'].forEach(function (t) {
      h('th', null, t, hrow);
    });
    var tbody = h('tbody', null, null, table);
    rows.forEach(function (row) {
      var it = row.item;
      var tr = h('tr', null, null, tbody);
      h('td', null, row.kind, tr);
      var nameCell = h('td', null, null, tr);
      if (row.kind === 'geometry') {
        var b = button(it.name, nameCell, function () {
          state.objectId = it.id;
          objectSelect.value = it.id;
          refreshInfo();
          setMode('explorer');
          drawMain();
        });
        b.style.padding = '2px 8px';
      } else {
        nameCell.textContent = it.name + (it.zh && it.zh !== it.name ? ' · ' + it.zh : '');
      }
      h('td', null, it.family || '', tr);
      h('td', null, it.v == null ? '—' : String(it.v), tr);
      h('td', null, it.e == null ? '—' : String(it.e), tr);
      h('td', null, it.f == null ? '—' : String(it.f), tr);
      h('td', null, it.c == null ? '—' : String(it.c), tr);
      h('td', null, it.notes || it.cell || '', tr);
    });
    var countsNow = logic.catalogCounts();
    catalogSummary.textContent = 'Showing ' + rows.length + ' rows · catalog totals: ' +
      countsNow.polytopes + ' polytopes, ' + countsNow.duoprisms + ' duoprisms, ' +
      (countsNow.duopyramids || 0) + ' duopyramids, ' + countsNow.families + ' family entries, ' +
      countsNow.geometryObjects + ' explicit geometry objects.';
  }
  catalogInput.addEventListener('input', renderCatalog);
  renderCatalog();

  /* ---------- Atlas ---------- */
  var atlasGrid = h('div', 'fd-grid', null, panels.atlas);
  var atlasLeft = h('div', null, null, atlasGrid);
  var atlasRight = h('div', null, null, atlasGrid);
  var atlasCanvas = h('canvas', 'fd-canvas', null, atlasLeft);
  atlasCanvas.width = 760; atlasCanvas.height = 460;
  var atlasStatus = h('p', 'fd-muted', '', atlasLeft);
  var presetCard = h('div', 'fd-card', null, atlasRight);
  h('h3', null, 'Rotation presets 旋轉預設', presetCard);
  var presetInput = h('input', 'fd-input', null, presetCard);
  presetInput.placeholder = 'Filter presets, e.g. isoclinic, XW…';
  var presetList = h('div', 'fd-scroll', null, presetCard);
  function renderPresets() {
    presetList.innerHTML = '';
    var q = presetInput.value.trim().toLowerCase();
    var rows = (data.rotationPresets || []).filter(function (p) {
      return !q || (p.name + ' ' + p.kind).toLowerCase().indexOf(q) >= 0;
    }).slice(0, 40);
    rows.forEach(function (preset) {
      button(preset.name + ' · ' + preset.kind, presetList, function () {
        applyPreset(preset);
        setMode('explorer');
      }, 'fd-btn fd-choice');
    });
    if (!rows.length) h('p', 'fd-muted', 'No presets match.', presetList);
  }
  presetInput.addEventListener('input', renderPresets);
  renderPresets();
  var cameraCard = h('div', 'fd-card', null, atlasRight);
  h('h3', null, 'Camera presets 相機預設', cameraCard);
  var cameraSelect = selectEl(cameraCard, (data.cameraAtlas || []).map(function (cam) {
    return { value: cam.id, label: cam.name };
  }), null, function (v) {
    var cam = (data.cameraAtlas || []).filter(function (x) { return x.id === v; })[0];
    if (!cam) return;
    state.dist4 = cam.dist4;
    state.dist3 = cam.dist3;
    state.projMode = cam.mode;
    atlasStatus.textContent = cam.name + ' · ' + cam.notes;
    drawMain();
  });
  if (cameraSelect.options.length) cameraSelect.selectedIndex = 40 % cameraSelect.options.length;
  var hopfCard = h('div', 'fd-card', null, atlasRight);
  h('h3', null, 'Hopf atlas 霍普夫圖譜', hopfCard);
  var hopfEl = h('div', 'fd-stats fd-scroll', '', hopfCard);
  hopfEl.textContent = (data.hopfAtlas || []).filter(function (_, i) { return i % 36 === 0; })
    .map(function (row) {
      return 'θ=' + row.thetaDeg + '° φ=' + row.phiDeg + '° baseZ=' + row.baseZ.toFixed(3) +
        ' linking=' + row.linking;
    }).join('\n');
  button('Open Hopf fibers object', hopfCard, function () {
    state.objectId = 'hopf-fibers';
    objectSelect.value = 'hopf-fibers';
    refreshInfo();
    setMode('explorer');
    drawMain();
  });
  button('Open Clifford torus', hopfCard, function () {
    state.objectId = 'clifford-torus';
    objectSelect.value = 'clifford-torus';
    refreshInfo();
    setMode('explorer');
    drawMain();
  });
  function drawAtlasChart() {
    var c = ctx2d(atlasCanvas);
    if (!c) return;
    var geom = currentGeom();
    var rows = geom ? logic.sliceAtlasFor(geom.id) : [];
    var W = atlasCanvas.width, H = atlasCanvas.height;
    c.clearRect(0, 0, W, H);
    c.fillStyle = '#070b1d';
    c.fillRect(0, 0, W, H);
    c.strokeStyle = 'rgba(255,255,255,.25)';
    c.strokeRect(50, 30, W - 80, H - 80);
    c.fillStyle = 'rgba(232,236,248,.92)';
    c.font = '14px system-ui, sans-serif';
    c.fillText('Slice atlas: section vertices & radius vs w — ' + (geom ? geom.name : ''), 14, 22);
    if (!rows.length) {
      c.fillText('No precomputed slice rows for this object (live slicing still works).', 60, H / 2);
      atlasStatus.textContent = 'Pick a regular polytope, duoprism or prism for atlas curves.';
      return;
    }
    var maxCount = Math.max.apply(null, rows.map(function (r) { return r.count; }).concat([1]));
    var maxRadius = Math.max.apply(null, rows.map(function (r) { return r.radius; }).concat([0.001]));
    function px(w) { return 50 + (w + 1.3) / 2.6 * (W - 80); }
    function pyCount(n) { return H - 50 - n / maxCount * (H - 90); }
    function pyRadius(r) { return H - 50 - r / maxRadius * (H - 90); }
    c.strokeStyle = '#2ea8ff';
    c.lineWidth = 2;
    c.beginPath();
    rows.forEach(function (r, i) {
      if (i === 0) c.moveTo(px(r.w), pyCount(r.count));
      else c.lineTo(px(r.w), pyCount(r.count));
    });
    c.stroke();
    c.strokeStyle = '#ffd166';
    c.beginPath();
    rows.forEach(function (r, i) {
      if (i === 0) c.moveTo(px(r.w), pyRadius(r.radius));
      else c.lineTo(px(r.w), pyRadius(r.radius));
    });
    c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.5)';
    c.beginPath();
    c.moveTo(px(state.sliceW), 30);
    c.lineTo(px(state.sliceW), H - 50);
    c.stroke();
    c.fillStyle = '#2ea8ff';
    c.fillText('section vertex count (max ' + maxCount + ')', 60, 48);
    c.fillStyle = '#ffd166';
    c.fillText('section radius (max ' + maxRadius.toFixed(2) + ')', 60, 68);
    c.fillStyle = 'rgba(232,236,248,.85)';
    c.fillText('w = −1.3 (kata)', 50, H - 24);
    c.fillText('w = +1.3 (ana)', W - 150, H - 24);
    atlasStatus.textContent = rows.length + ' precomputed sections for ' + geom.name +
      '; white line marks current slice w=' + state.sliceW.toFixed(2) + '.';
  }

  /* ---------- animation, keys, lifecycle ---------- */
  function tick(t) {
    if (state.destroyed) return;
    var dt = Math.min(0.05, (t - state.lastT) / 1000 || 0.016);
    state.lastT = t;
    var needsDraw = false;
    if (state.auto && (state.mode === 'explorer' || state.mode === 'slice' || state.mode === 'walk')) {
      state.anglesDeg.xw = logic.wrapAngle(logic.deg2rad(state.anglesDeg.xw) + dt * 0.35) * 180 / Math.PI;
      state.anglesDeg.yw = logic.wrapAngle(logic.deg2rad(state.anglesDeg.yw) + dt * 0.22) * 180 / Math.PI;
      state.anglesDeg.xy = logic.wrapAngle(logic.deg2rad(state.anglesDeg.xy) + dt * 0.12) * 180 / Math.PI;
      sliders.xw.set(state.anglesDeg.xw);
      sliders.yw.set(state.anglesDeg.yw);
      sliders.xy.set(state.anglesDeg.xy);
      needsDraw = true;
    }
    if (state.sweep && state.mode === 'slice') {
      state.sliceW += dt * 0.35;
      if (state.sliceW > 1.3) state.sliceW = -1.3;
      sliceSlider.set(state.sliceW);
      needsDraw = true;
    }
    if (walk.playing && state.mode === 'walk') {
      walk.w += dt * walk.speed;
      if (walk.w > 1.3) walk.w = -1.3;
      walkSlider.set(walk.w);
      needsDraw = true;
    }
    if (needsDraw) {
      if (state.mode === 'explorer') drawMain();
      else if (state.mode === 'slice') drawSlice();
      else if (state.mode === 'walk') drawWalk();
    }
    if (typeof requestAnimationFrame !== 'undefined') {
      state.raf = requestAnimationFrame(tick);
    }
  }
  function onKey(ev) {
    if (state.destroyed) return;
    var key = String(ev.key || '').toLowerCase();
    if (state.mode === 'maze') {
      var mazeKeys = { a: 1, d: 0, s: 3, w: 2, q: 5, e: 4, z: 7, c: 6 };
      if (key in mazeKeys) { mazeMove(mazeKeys[key]); ev.preventDefault(); }
      return;
    }
    if (key === 'q' || key === 'e') {
      var delta = key === 'e' ? 0.08 : -0.08;
      walk.w = Math.max(-1.3, Math.min(1.3, walk.w + delta));
      walkSlider.set(walk.w);
      state.sliceW = Math.max(-1.3, Math.min(1.3, state.sliceW + delta));
      sliceSlider.set(state.sliceW);
      if (state.mode === 'walk') drawWalk();
      if (state.mode === 'slice') drawSlice();
    } else if (key === 'a' || key === 'd') {
      state.anglesDeg.xy += key === 'd' ? 5 : -5;
      sliders.xy.set(state.anglesDeg.xy);
      drawMain();
    } else if (key === 'w' || key === 's') {
      state.anglesDeg.xw += key === 'w' ? 5 : -5;
      sliders.xw.set(state.anglesDeg.xw);
      drawMain();
    }
  }
  if (typeof document !== 'undefined' && document.addEventListener) {
    document.addEventListener('keydown', onKey);
  }
  refreshInfo();
  if (mazeState.level) startMaze(mazeState.level);
  setMode('explorer');
  drawMain();
  drawSlice();
  drawWalk();
  drawNet();
  drawAtlasChart();
  if (typeof requestAnimationFrame !== 'undefined') {
    state.raf = requestAnimationFrame(tick);
  }
  return function destroy() {
    state.destroyed = true;
    if (state.raf && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(state.raf);
    }
    if (typeof document !== 'undefined' && document.removeEventListener) {
      document.removeEventListener('keydown', onKey);
    }
    el.innerHTML = '';
  };
}

var world = {
  id: 'fourd',
  name: '4D Explorer',
  icon: '🧊',
  zh: '四維探索',
  desc: 'Tesseracts, 120-cells, duoprisms: rotate in six planes, slice hyperplanes, walk ana/kata, fold nets, escape a 4D maze.',
  color: '#6d5cff',
  open: open
};
if (WB.registerWorld) WB.registerWorld(world);
WB.fourdWorld = world;
})();
