/* WhiskyBoss Beyond — Non-Euclidean World UI. Copyright © WhiskyBoss, All Rights Reserved.
   First-person raycast explorer + level/catalog browsers + editor-lite.
   Keyboard and touch. Fictional 示意/虛構 impossible architecture. */
(function () {
'use strict';
var WB = (typeof window !== 'undefined' && window.WB) || globalThis.WB ||
  (globalThis.WB = { logic: {}, _worlds: [], registerWorld: function (w) { this._worlds.push(w); } });
WB.logic = WB.logic || {};
WB.noneuclid = WB.noneuclid || {};
function L() { return WB.logic.noneuclid; }
function R() { return WB.noneuclid.render || {}; }

function h(tag, cls, text, style) {
  var el;
  if (typeof document === 'undefined') return null;
  el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined && text !== null) el.textContent = text;
  if (style) el.style.cssText = style;
  return el;
}
function button(label, title, onClick, style) {
  var b = h('button', 'ne-btn', label,
    'background:#241b3d;color:#f3eaff;border:1px solid #6d4fc2;border-radius:9px;' +
    'padding:7px 12px;cursor:pointer;font:600 13px system-ui,sans-serif;' + (style || ''));
  if (title) b.title = title;
  if (onClick) b.addEventListener('click', onClick);
  return b;
}
function selectEl(options, value, onChange, style) {
  var s = h('select', 'ne-select', null,
    'background:#1b1430;color:#f3eaff;border:1px solid #6d4fc2;border-radius:9px;' +
    'padding:7px 9px;font:600 13px system-ui,sans-serif;max-width:100%;' + (style || ''));
  options.forEach(function (o) {
    var opt = h('option', null, o.label);
    opt.value = o.value;
    s.appendChild(opt);
  });
  if (value !== undefined) s.value = value;
  if (onChange) s.addEventListener('change', function () { onChange(s.value); });
  return s;
}
function panel(title, style) {
  var p = h('section', 'ne-panel', null,
    'background:linear-gradient(160deg,rgba(36,27,61,.96),rgba(18,13,36,.96));' +
    'border:1px solid #4b367f;border-radius:14px;padding:14px;color:#f3eaff;' + (style || ''));
  if (title) {
    p.appendChild(h('h3', null, title,
      'margin:0 0 10px;font:800 16px system-ui,sans-serif;letter-spacing:.02em;'));
  }
  return p;
}
function soulGet(key, def) {
  try {
    if (WB.soul && typeof WB.soul.get === 'function') return WB.soul.get(key, def);
  } catch (e) { /* ignore */ }
  try {
    if (typeof localStorage !== 'undefined') {
      var raw = localStorage.getItem('wb:' + key);
      if (raw) return JSON.parse(raw);
    }
  } catch (e2) { /* ignore */ }
  return def;
}
function soulSet(key, val) {
  try {
    if (WB.soul && typeof WB.soul.set === 'function') { WB.soul.set(key, val); return; }
  } catch (e) { /* ignore */ }
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('wb:' + key, JSON.stringify(val));
    }
  } catch (e2) { /* ignore */ }
}
function soulRemember(text) {
  try {
    if (WB.soul && typeof WB.soul.remember === 'function') {
      WB.soul.remember('noneuclid', text);
    }
    if (WB.soul && typeof WB.soul.mutate === 'function') {
      WB.soul.mutate(3, 'noneuclid');
    }
    if (WB.bus && typeof WB.bus.emit === 'function') {
      WB.bus.emit('world:open', { world: 'noneuclid', text: text });
    }
  } catch (e) { /* ignore */ }
}

function open(el, ctx) {
  var logic = L();
  if (!el || typeof document === 'undefined') return function () {};
  el.innerHTML = '';
  var root = h('div', 'ne-root', null,
    'font-family:system-ui,sans-serif;color:#f3eaff;background:' +
    'radial-gradient(1100px 600px at 20% -10%,#3a2566 0%,#150f2b 55%,#0d0920 100%);' +
    'border-radius:18px;padding:18px;box-sizing:border-box;max-width:1180px;margin:0 auto;');
  el.appendChild(root);

  var S = {
    level: logic.dailyLevel() || logic.levels()[0] || logic.generateLevel(1004, 5),
    player: null,
    keysDown: {},
    touch: { forward: 0, strafe: 0, turn: 0, run: false },
    paused: false,
    raf: 0,
    lastTs: 0,
    frame: 0,
    hintIndex: 0,
    progress: soulGet('noneuclid-progress', {}) || {},
    levelPage: 0,
    catalogPage: 0,
    catalogCategory: 'materials',
    catalogQuery: '',
    levelQuery: '',
    levelChapter: '',
    levelDifficulty: '',
    editorLevel: logic.blankLevel('My Impossible Place'),
    editorRoom: 'r0',
    editorTool: '#',
    destroyed: false,
    finishRecorded: false
  };
  S.player = logic.createPlayer(S.level);

  /* ---------- header ---------- */
  var header = h('header', null, null,
    'display:flex;flex-wrap:wrap;gap:12px;align-items:flex-end;justify-content:space-between;');
  var titleBox = h('div', null, null, 'min-width:260px;flex:1;');
  titleBox.appendChild(h('div', null, '🌀 NON-EUCLIDEAN WORLD · 非歐幾里得世界',
    'font:900 26px system-ui,sans-serif;letter-spacing:.01em;'));
  titleBox.appendChild(h('p', null,
    'Impossible architecture you can walk through: see-through portals that twist and ' +
    'rescale you, rooms bigger inside than outside, per-room gravity, Escher stairs, ' +
    'keys across impossible space — and a minimap that lies. Fictional 示意/虛構.',
    'margin:6px 0 0;color:#cdbcf5;line-height:1.45;max-width:760px;'));
  header.appendChild(titleBox);
  var progressBadge = h('div', null, '',
    'background:rgba(20,14,42,.85);border:1px solid #6d4fc2;border-radius:12px;' +
    'padding:10px 14px;font:700 13px system-ui,sans-serif;text-align:right;');
  header.appendChild(progressBadge);
  root.appendChild(header);

  function refreshProgressBadge() {
    var stats = logic.completionStats(S.progress);
    progressBadge.textContent = '🏆 ' + stats.completed + '/' + stats.total +
      ' levels · ★ ' + stats.stars + '/' + stats.maxStars +
      ' · ' + stats.percent + '% · best ' + stats.bestScore;
  }

  /* ---------- tabs ---------- */
  var tabBar = h('nav', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 12px;');
  var views = {};
  var tabButtons = {};
  ['play', 'levels', 'catalog', 'editor', 'help'].forEach(function (name) {
    var labels = {
      play: '▶ Play 遊玩', levels: '🗺 Levels 關卡 (' + logic.levels().length + ')',
      catalog: '📚 Catalog 圖鑑', editor: '✏️ Editor-lite 編輯器', help: '❓ Help 說明'
    };
    var b = button(labels[name], 'Show ' + name, function () { showView(name); });
    tabButtons[name] = b;
    tabBar.appendChild(b);
  });
  root.appendChild(tabBar);
  function showView(name) {
    Object.keys(views).forEach(function (k) {
      views[k].style.display = k === name ? '' : 'none';
      tabButtons[k].style.background = k === name ? '#6d4fc2' : '#241b3d';
    });
    if (name === 'levels') renderLevelBrowser();
    if (name === 'catalog') renderCatalog();
    if (name === 'editor') renderEditor();
  }

  /* ---------- play view ---------- */
  var playView = h('div', null, null, '');
  views.play = playView;
  root.appendChild(playView);

  var controls = h('div', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;');
  var levelSelect = h('select', 'ne-level-select', null,
    'background:#1b1430;color:#f3eaff;border:1px solid #6d4fc2;border-radius:9px;' +
    'padding:7px 9px;font:600 13px system-ui,sans-serif;max-width:min(520px,100%);flex:1;min-width:240px;');
  (function fillLevelSelect() {
    var byChapter = {};
    logic.levels().forEach(function (lv) {
      byChapter[lv.chapter] = byChapter[lv.chapter] || [];
      byChapter[lv.chapter].push(lv);
    });
    Object.keys(byChapter).sort(function (a, b) { return a - b; }).forEach(function (ch) {
      var group = document.createElement('optgroup');
      group.label = 'Chapter ' + ch + ' — ' + byChapter[ch][0].chapterName;
      byChapter[ch].forEach(function (lv) {
        var opt = h('option', null,
          '#' + lv.num + ' ' + lv.name + ' · ' + lv.zh + ' · diff ' + lv.difficulty);
        opt.value = lv.id;
        group.appendChild(opt);
      });
      levelSelect.appendChild(group);
    });
  })();
  levelSelect.addEventListener('change', function () {
    var lv = logic.levelById(levelSelect.value);
    if (lv) loadLevel(lv);
  });
  controls.appendChild(levelSelect);
  controls.appendChild(button('◀ Prev', 'Previous level', function () {
    var lv = logic.prevLevel(S.level);
    if (lv) loadLevel(lv);
  }));
  controls.appendChild(button('Next ▶', 'Next level', function () {
    var lv = logic.nextLevel(S.level);
    if (lv) loadLevel(lv);
  }));
  controls.appendChild(button('🎲 Random', 'Random level', function () {
    loadLevel(logic.randomLevel(Date.now()));
  }));
  controls.appendChild(button('📅 Daily', 'Daily level', function () {
    loadLevel(logic.dailyLevel());
  }));
  controls.appendChild(button('∞ Endless', 'Procedural endless paradox', function () {
    loadLevel(logic.generateLevel((Date.now() % 100000000) + 7, 6));
  }));
  controls.appendChild(button('↺ Restart', 'Restart level', function () {
    loadLevel(S.level);
  }));
  var pauseBtn = button('⏸ Pause', 'Pause / resume', function () {
    S.paused = !S.paused;
    pauseBtn.textContent = S.paused ? '▶ Resume' : '⏸ Pause';
  });
  controls.appendChild(pauseBtn);
  playView.appendChild(controls);

  var stage = h('div', null, null,
    'display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:14px;align-items:start;');
  if (typeof window !== 'undefined' && window.innerWidth && window.innerWidth < 860) {
    stage.style.gridTemplateColumns = '1fr';
  }
  playView.appendChild(stage);

  var stageMain = h('div', null, null, 'min-width:0;');
  stage.appendChild(stageMain);
  var canvas = h('canvas', 'ne-canvas', null,
    'width:100%;height:auto;display:block;background:#120c28;border:1px solid #6d4fc2;' +
    'border-radius:14px;touch-action:none;cursor:crosshair;');
  canvas.width = 960;
  canvas.height = 540;
  canvas.setAttribute('aria-label', 'First-person view of impossible architecture');
  stageMain.appendChild(canvas);
  var canvasCtx = null;
  try { canvasCtx = canvas.getContext && canvas.getContext('2d'); } catch (e) { canvasCtx = null; }
  if (!canvasCtx) {
    stageMain.appendChild(h('p', null,
      'Canvas 2D unavailable in this environment — logic, browsers and editor still work.',
      'color:#ffb3b3;'));
  }

  var messageBar = h('div', null, '',
    'margin-top:10px;background:rgba(20,14,42,.9);border:1px solid #4b367f;' +
    'border-radius:11px;padding:10px 13px;min-height:22px;line-height:1.45;color:#ffe9a8;');
  stageMain.appendChild(messageBar);

  var touchPad = h('div', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:12px;');
  function touchButton(label, apply) {
    var b = button(label, label, null,
      'min-width:58px;min-height:48px;font-size:17px;user-select:none;-webkit-user-select:none;');
    function on(ev) { ev.preventDefault(); apply(1); }
    function off(ev) { ev.preventDefault(); apply(0); }
    b.addEventListener('pointerdown', on);
    b.addEventListener('pointerup', off);
    b.addEventListener('pointerleave', off);
    b.addEventListener('pointercancel', off);
    return b;
  }
  touchPad.appendChild(touchButton('⟲', function (v) { S.touch.turn = v ? 1 : 0; }));
  touchPad.appendChild(touchButton('▲', function (v) { S.touch.forward = v ? 1 : 0; }));
  touchPad.appendChild(touchButton('⟳', function (v) { S.touch.turn = v ? -1 : 0; }));
  touchPad.appendChild(touchButton('◀', function (v) { S.touch.strafe = v ? -1 : 0; }));
  touchPad.appendChild(touchButton('▼', function (v) { S.touch.forward = v ? -1 : 0; }));
  touchPad.appendChild(touchButton('▶', function (v) { S.touch.strafe = v ? 1 : 0; }));
  touchPad.appendChild(touchButton('⚡', function (v) { S.touch.run = !!v; }));
  touchPad.appendChild(button('✋ Use', 'Press switch (F)', function () { interactOnce(); },
    'min-height:48px;'));
  stageMain.appendChild(touchPad);
  stageMain.appendChild(h('p', null,
    '⌨ WASD move · ←/→ or drag to turn · Q/E strafe · Shift run · F use switch · ' +
    'H hint · T truth lens · R restart. Touch pad works too.',
    'color:#a793d8;font-size:12.5px;text-align:center;margin:8px 0 0;'));

  var side = h('aside', null, null, 'display:flex;flex-direction:column;gap:12px;min-width:0;');
  stage.appendChild(side);
  var minimapCanvas = h('canvas', 'ne-minimap', null,
    'width:100%;height:auto;display:block;border-radius:12px;');
  minimapCanvas.width = 640;
  minimapCanvas.height = 300;
  var minimapPanel = panel('🗺 Minimap (it lies)');
  minimapPanel.appendChild(minimapCanvas);
  var lieText = h('p', null, '', 'margin:8px 0 0;color:#ffb3b3;font-size:13px;line-height:1.45;');
  minimapPanel.appendChild(lieText);
  var truthBtn = button('👁 Truth lens: OFF', 'Toggle honest minimap', function () {
    S.player.mapTruth = !S.player.mapTruth;
    refreshSide();
  }, 'margin-top:9px;');
  minimapPanel.appendChild(truthBtn);
  side.appendChild(minimapPanel);
  var minimapCtx = null;
  try { minimapCtx = minimapCanvas.getContext && minimapCanvas.getContext('2d'); } catch (e2) { minimapCtx = null; }

  var hudPanel = panel('🧭 Traveller HUD');
  var hudBody = h('div', null, '', 'font:600 13.5px/1.65 system-ui,sans-serif;');
  hudPanel.appendChild(hudBody);
  side.appendChild(hudPanel);

  var objectivePanel = panel('🎯 Objectives');
  var objectiveBody = h('div', null, '', 'font-size:13.5px;line-height:1.6;');
  objectivePanel.appendChild(objectiveBody);
  var hintBtn = button('💡 Hint', 'Next hint', function () { nextHint(); },
    'margin-top:9px;');
  objectivePanel.appendChild(hintBtn);
  var hintText = h('p', null, '', 'color:#cdbcf5;font-size:13px;line-height:1.5;margin:9px 0 0;');
  objectivePanel.appendChild(hintText);
  side.appendChild(objectivePanel);

  var roomPanel = panel('🏛 This room');
  var roomBody = h('div', null, '', 'font-size:13.5px;line-height:1.6;color:#e7dcff;');
  roomPanel.appendChild(roomBody);
  side.appendChild(roomPanel);

  var lorePanel = panel('📜 Level lore');
  var loreBody = h('div', null, '', 'font-size:13.5px;line-height:1.6;color:#cdbcf5;');
  lorePanel.appendChild(loreBody);
  side.appendChild(lorePanel);

  /* ---------- levels view ---------- */
  var levelsView = h('div', null, null, 'display:none;');
  views.levels = levelsView;
  root.appendChild(levelsView);
  var levelFilters = h('div', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;');
  var levelSearch = h('input', null, null,
    'background:#1b1430;color:#f3eaff;border:1px solid #6d4fc2;border-radius:9px;' +
    'padding:8px 11px;font:600 13px system-ui,sans-serif;flex:1;min-width:200px;');
  levelSearch.placeholder = 'Search 472 impossible places…';
  levelSearch.addEventListener('input', function () {
    S.levelQuery = levelSearch.value;
    S.levelPage = 0;
    renderLevelBrowser();
  });
  levelFilters.appendChild(levelSearch);
  var chapterOptions = [{ value: '', label: 'All chapters' }];
  logic.catalogList('chapters').forEach(function (c) {
    chapterOptions.push({ value: String(c.num), label: 'Ch ' + c.num + ' ' + c.name });
  });
  levelFilters.appendChild(selectEl(chapterOptions, '', function (v) {
    S.levelChapter = v;
    S.levelPage = 0;
    renderLevelBrowser();
  }));
  var diffOptions = [{ value: '', label: 'Any difficulty' }];
  for (var d = 1; d <= 10; d++) diffOptions.push({ value: String(d), label: 'Difficulty ' + d });
  levelFilters.appendChild(selectEl(diffOptions, '', function (v) {
    S.levelDifficulty = v;
    S.levelPage = 0;
    renderLevelBrowser();
  }));
  levelsView.appendChild(levelFilters);
  var levelGrid = h('div', null, null,
    'display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:11px;');
  levelsView.appendChild(levelGrid);
  var levelPager = h('div', null, null,
    'display:flex;gap:9px;align-items:center;justify-content:center;margin-top:14px;');
  levelsView.appendChild(levelPager);

  function filteredLevels() {
    return logic.filterLevels({
      query: S.levelQuery || undefined,
      chapter: S.levelChapter ? +S.levelChapter : undefined,
      difficulty: S.levelDifficulty ? +S.levelDifficulty : undefined
    });
  }
  function renderLevelBrowser() {
    var list = filteredLevels();
    var perPage = 24;
    var pages = Math.max(1, Math.ceil(list.length / perPage));
    S.levelPage = Math.max(0, Math.min(S.levelPage, pages - 1));
    levelGrid.innerHTML = '';
    list.slice(S.levelPage * perPage, (S.levelPage + 1) * perPage).forEach(function (lv) {
      var stats = logic.levelStats(lv);
      var prog = S.progress[lv.id] || {};
      var card = panel(null, 'cursor:pointer;');
      card.appendChild(h('div', null, '#' + lv.num + ' · Ch ' + lv.chapter + ' · diff ' +
        lv.difficulty + ' · par ' + logic.formatTime(lv.par),
        'color:#a793d8;font:700 11.5px system-ui,sans-serif;'));
      card.appendChild(h('div', null, lv.name,
        'font:800 16px system-ui,sans-serif;margin:4px 0 2px;'));
      card.appendChild(h('div', null, lv.zh + ' · ' + lv.themeName,
        'color:#cdbcf5;font-size:13px;'));
      card.appendChild(h('p', null,
        stats.rooms + ' rooms · ' + stats.portals + ' portals · ' + stats.keys +
        ' keys · inside/outside up to ' + stats.maxRatio.toFixed(1) + 'x · paradox ' +
        stats.paradox + ' · map lie: ' + lv.minimap.mode,
        'color:#a793d8;font-size:12.5px;line-height:1.5;margin:7px 0;'));
      card.appendChild(h('div', null,
        (prog.completed ? '✅ completed' : '○ not completed') +
        ' · ★ ' + (prog.stars || 0) + '/3' +
        (prog.bestTime ? ' · best ' + logic.formatTime(prog.bestTime) : ''),
        'font:700 12.5px system-ui,sans-serif;color:#ffe9a8;'));
      card.addEventListener('click', function () {
        loadLevel(lv);
        showView('play');
      });
      levelGrid.appendChild(card);
    });
    if (!list.length) {
      levelGrid.appendChild(h('p', null, 'No impossible places match that search.',
        'color:#ffb3b3;'));
    }
    levelPager.innerHTML = '';
    levelPager.appendChild(button('◀ Prev page', '', function () {
      S.levelPage--;
      renderLevelBrowser();
    }));
    levelPager.appendChild(h('span', null,
      'Page ' + (S.levelPage + 1) + '/' + pages + ' · ' + list.length + ' levels',
      'font:700 13px system-ui,sans-serif;'));
    levelPager.appendChild(button('Next page ▶', '', function () {
      S.levelPage++;
      renderLevelBrowser();
    }));
  }

  /* ---------- catalog view ---------- */
  var catalogView = h('div', null, null, 'display:none;');
  views.catalog = catalogView;
  root.appendChild(catalogView);
  var catalogCounts = logic.catalogCounts();
  var categoryLabels = {
    materials: 'Materials 材質', portalTypes: 'Portal types 傳送門',
    roomArchetypes: 'Room archetypes 房型', puzzles: 'Puzzles 謎題',
    gravityFields: 'Gravity fields 重力場', escherMotifs: 'Escher motifs 埃舍爾',
    propTypes: 'Props 道具', keyTypes: 'Keys 鑰匙', architects: 'Architects 建築師',
    themes: 'Themes 主題', chapters: 'Chapters 章節',
    objectiveTemplates: 'Objectives 目標'
  };
  var catalogFilters = h('div', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px;align-items:center;');
  catalogFilters.appendChild(selectEl(
    Object.keys(categoryLabels).map(function (k) {
      return { value: k, label: categoryLabels[k] + ' (' + (catalogCounts[k] || 0) + ')' };
    }),
    S.catalogCategory,
    function (v) {
      S.catalogCategory = v;
      S.catalogPage = 0;
      renderCatalog();
    }));
  var catalogSearch = h('input', null, null,
    'background:#1b1430;color:#f3eaff;border:1px solid #6d4fc2;border-radius:9px;' +
    'padding:8px 11px;font:600 13px system-ui,sans-serif;flex:1;min-width:200px;');
  catalogSearch.placeholder = 'Search the catalog…';
  catalogSearch.addEventListener('input', function () {
    S.catalogQuery = catalogSearch.value;
    S.catalogPage = 0;
    renderCatalog();
  });
  catalogFilters.appendChild(catalogSearch);
  catalogView.appendChild(catalogFilters);
  catalogView.appendChild(h('p', null,
    'Every catalog entry is consumed: materials colour the raycaster, portal types set ' +
    'twist/scale/glow, room archetypes size and furnish rooms, gravity fields drive drift, ' +
    'and the rest name, hint and score the 472 levels.',
    'color:#a793d8;font-size:13px;line-height:1.5;margin:0 0 12px;'));
  var catalogGrid = h('div', null, null,
    'display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:11px;');
  catalogView.appendChild(catalogGrid);
  var catalogPager = h('div', null, null,
    'display:flex;gap:9px;align-items:center;justify-content:center;margin-top:14px;');
  catalogView.appendChild(catalogPager);

  function catalogSwatch(entry) {
    var color = entry.base || entry.glow || entry.accent ||
      (entry.hue !== undefined ? 'hsl(' + entry.hue + ',75%,60%)' : null) ||
      (entry.palette ? entry.palette[0] : null);
    if (!color) return null;
    return h('span', null, '',
      'display:inline-block;width:20px;height:20px;border-radius:6px;vertical-align:-4px;' +
      'margin-right:8px;border:1px solid rgba(255,255,255,.4);background:' + color + ';');
  }
  function renderCatalog() {
    var list = logic.searchCatalog(S.catalogCategory, S.catalogQuery);
    var perPage = 18;
    var pages = Math.max(1, Math.ceil(list.length / perPage));
    S.catalogPage = Math.max(0, Math.min(S.catalogPage, pages - 1));
    catalogGrid.innerHTML = '';
    list.slice(S.catalogPage * perPage, (S.catalogPage + 1) * perPage).forEach(function (entry) {
      var card = panel(null, '');
      var head = h('div', null, '', 'font:800 15px system-ui,sans-serif;');
      var swatch = catalogSwatch(entry);
      if (swatch) head.appendChild(swatch);
      head.appendChild(document.createTextNode(
        (entry.name || entry.label || entry.id) + (entry.zh ? ' · ' + entry.zh : '')));
      card.appendChild(head);
      card.appendChild(h('div', null, entry.id,
        'color:#a793d8;font:700 11px ui-monospace,monospace;margin:3px 0;'));
      var facts = [];
      ['family', 'finish', 'pattern', 'shape', 'behaviour', 'twist', 'scale', 'gravity',
        'kind', 'tier', 'dir', 'strength', 'motif', 'steps', 'color', 'era', 'style',
        'mood', 'target'].forEach(function (k) {
        if (entry[k] !== undefined) facts.push(k + ': ' + entry[k]);
      });
      if (facts.length) {
        card.appendChild(h('div', null, facts.join(' · '),
          'color:#ffe9a8;font-size:12px;line-height:1.5;'));
      }
      card.appendChild(h('p', null, entry.desc || entry.hint || '',
        'color:#cdbcf5;font-size:13px;line-height:1.55;margin:7px 0 0;'));
      catalogGrid.appendChild(card);
    });
    if (!list.length) {
      catalogGrid.appendChild(h('p', null, 'Nothing in the catalog matches.',
        'color:#ffb3b3;'));
    }
    catalogPager.innerHTML = '';
    catalogPager.appendChild(button('◀ Prev page', '', function () {
      S.catalogPage--;
      renderCatalog();
    }));
    catalogPager.appendChild(h('span', null,
      'Page ' + (S.catalogPage + 1) + '/' + pages + ' · ' + list.length + ' entries',
      'font:700 13px system-ui,sans-serif;'));
    catalogPager.appendChild(button('Next page ▶', '', function () {
      S.catalogPage++;
      renderCatalog();
    }));
  }

  /* ---------- help view ---------- */
  var helpView = h('div', null, null, 'display:none;');
  views.help = helpView;
  root.appendChild(helpView);
  var helpPanel = panel('❓ How impossible architecture works here');
  logic.tutorialSteps().forEach(function (step, i) {
    var row = h('div', null, '', 'margin:0 0 12px;');
    row.appendChild(h('div', null, (i + 1) + '. ' + step.title,
      'font:800 15px system-ui,sans-serif;'));
    row.appendChild(h('p', null, step.text,
      'margin:3px 0 0;color:#cdbcf5;line-height:1.55;font-size:13.5px;'));
    helpPanel.appendChild(row);
  });
  helpPanel.appendChild(h('p', null,
    'Honesty note: this is a fictional 示意/虛構 simulation. Portals are transform math ' +
    '(rotate + scale + translate between room grids), gravity is a per-room drift vector, ' +
    'and "bigger inside" is a scale ratio — no real non-Euclidean physics is claimed. ' +
    'Copyright © WhiskyBoss, All Rights Reserved.',
    'color:#a793d8;font-size:12.5px;line-height:1.55;'));
  helpView.appendChild(helpPanel);

  /* ---------- editor view ---------- */
  var editorView = h('div', null, null, 'display:none;');
  views.editor = editorView;
  root.appendChild(editorView);
  var editorPanel = panel('✏️ Editor-lite — build your own impossible place');
  editorPanel.appendChild(h('p', null,
    'Paint walls, spawn, goal, Escher stair, keys and switches; add rooms and portal ' +
    'pairs; set per-room gravity and the minimap lie; validate solvability, then playtest. ' +
    'Export/import as JSON.',
    'color:#a793d8;font-size:13px;line-height:1.5;margin:0 0 12px;'));
  var editorControls = h('div', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;');
  var editorRoomSelect = h('select', null, null,
    'background:#1b1430;color:#f3eaff;border:1px solid #6d4fc2;border-radius:9px;padding:7px 9px;');
  editorRoomSelect.addEventListener('change', function () {
    S.editorRoom = editorRoomSelect.value;
    renderEditor();
  });
  editorControls.appendChild(h('label', null, 'Room ', 'font-weight:700;'));
  editorControls.appendChild(editorRoomSelect);
  var toolOptions = [
    { value: '#', label: '🧱 Wall #' }, { value: '.', label: '· Floor .' },
    { value: 'S', label: '🚪 Spawn S' }, { value: 'G', label: '🏁 Goal G' },
    { value: 'E', label: '∞ Escher E' }, { value: 'K', label: '🔑 Key K' },
    { value: '!', label: '🎚 Switch !' }
  ];
  editorControls.appendChild(h('label', null, 'Tool ', 'font-weight:700;'));
  editorControls.appendChild(selectEl(toolOptions, S.editorTool, function (v) {
    S.editorTool = v;
  }));
  var editorGravitySelect = selectEl(
    logic.gravityDirNames().map(function (g) { return { value: g, label: 'gravity: ' + g }; }),
    'down',
    function (v) {
      logic.setRoomGravity(S.editorLevel, S.editorRoom, v);
      renderEditorStatus();
    });
  editorControls.appendChild(editorGravitySelect);
  editorControls.appendChild(selectEl(
    logic.lieModes().map(function (m) { return { value: m, label: 'map lie: ' + m }; }),
    S.editorLevel.minimap.mode,
    function (v) {
      logic.setMinimapLie(S.editorLevel, v);
      renderEditorStatus();
    }));
  editorControls.appendChild(button('➕ Add room', '', function () {
    var room = logic.addRoom(S.editorLevel, 12, 10);
    S.editorRoom = room.id;
    renderEditor();
  }));
  editorControls.appendChild(button('🌀 Portal to next room', 'Link current room east edge to next room west edge', function () {
    var rooms = S.editorLevel.rooms;
    var idx = rooms.findIndex(function (r) { return r.id === S.editorRoom; });
    var from = rooms[idx];
    var to = rooms[(idx + 1) % rooms.length];
    if (!from || !to || from === to) {
      editorStatus.textContent = 'Add a second room before linking portals.';
      return;
    }
    logic.addPortalPair(S.editorLevel,
      { room: from.id, x: from.w - 2, y: Math.floor(from.h / 2), dir: 0 },
      { room: to.id, x: 1, y: Math.floor(to.h / 2), dir: 180 },
      { twist: [0, 90, 180, 270][S.editorLevel.portals.length % 4], scale: 1 });
    renderEditor();
  }));
  editorControls.appendChild(button('↺ New blank', '', function () {
    S.editorLevel = logic.blankLevel('My Impossible Place');
    S.editorRoom = 'r0';
    renderEditor();
  }));
  editorPanel.appendChild(editorControls);
  var editorGrid = h('div', null, null,
    'display:grid;gap:3px;max-width:640px;margin:0 auto;');
  editorPanel.appendChild(editorGrid);
  var editorStatus = h('div', null, '',
    'margin-top:12px;color:#ffe9a8;font-size:13.5px;line-height:1.55;white-space:pre-wrap;');
  editorPanel.appendChild(editorStatus);
  var editorActions = h('div', null, null,
    'display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;');
  editorActions.appendChild(button('✅ Validate', 'Check solvability and structure', function () {
    renderEditorStatus(true);
  }));
  editorActions.appendChild(button('▶ Playtest', 'Play this custom level', function () {
    var v = logic.validateLevel(S.editorLevel, {});
    if (!v.ok) {
      editorStatus.textContent = 'Fix validation errors first:\n• ' + v.errors.join('\n• ');
      return;
    }
    loadLevel(logic.cloneLevel(S.editorLevel));
    showView('play');
  }));
  editorActions.appendChild(button('⤓ Export JSON', '', function () {
    editorText.value = logic.serializeLevel(S.editorLevel);
    editorStatus.textContent = 'Exported ' + editorText.value.length + ' characters of JSON.';
  }));
  editorActions.appendChild(button('⤒ Import JSON', '', function () {
    var result = logic.deserializeLevel(editorText.value);
    if (!result.level) {
      editorStatus.textContent = 'Import failed: ' + result.errors.join('; ');
      return;
    }
    S.editorLevel = result.level;
    S.editorRoom = result.level.rooms[0].id;
    renderEditor();
    editorStatus.textContent = result.ok
      ? 'Imported and validated OK.'
      : 'Imported with errors:\n• ' + result.errors.join('\n• ');
  }));
  editorActions.appendChild(button('🎲 Procedural seed', 'Load a generated level into the editor', function () {
    S.editorLevel = logic.generateLevel((Date.now() % 100000000) + 11, 6);
    S.editorRoom = 'r0';
    renderEditor();
  }));
  editorPanel.appendChild(editorActions);
  var editorText = h('textarea', null, null,
    'width:100%;min-height:130px;margin-top:12px;background:#120c28;color:#cdbcf5;' +
    'border:1px solid #4b367f;border-radius:11px;padding:10px;font:12px ui-monospace,monospace;' +
    'box-sizing:border-box;');
  editorText.placeholder = 'Level JSON appears here on export; paste JSON here to import.';
  editorPanel.appendChild(editorText);
  editorView.appendChild(editorPanel);

  var cellStyles = {
    '#': 'background:#4b367f;color:#d9c9ff;', '.': 'background:#1d1538;color:#6f5ba8;',
    P: 'background:#7b2ff7;color:#fff;', S: 'background:#1f7a4d;color:#fff;',
    G: 'background:#c99700;color:#fff;', K: 'background:#8a6d00;color:#ffe9a8;',
    E: 'background:#5b2a86;color:#f0d9ff;', '!': 'background:#14586e;color:#bdf3ff;'
  };
  function renderEditorStatus(verbose) {
    var v = logic.validateLevel(S.editorLevel, {});
    var solution = logic.solveLevel(S.editorLevel);
    var stats = logic.levelStats(S.editorLevel);
    var text = (v.ok ? '✅ Valid & solvable' : '❌ ' + v.errors.length + ' error(s)') +
      ' · ' + stats.rooms + ' rooms · ' + stats.portals + ' portals · ' + stats.keys +
      ' keys · paradox ' + stats.paradox +
      (solution.solvable
        ? ' · route: ' + solution.route.map(function (s) { return s.room; }).join(' → ')
        : ' · no route to goal');
    if (verbose || !v.ok) {
      if (v.errors.length) text += '\n• ' + v.errors.join('\n• ');
      if (v.warnings.length) text += '\n⚠ ' + v.warnings.join('\n⚠ ');
    }
    editorStatus.textContent = text;
  }
  function renderEditor() {
    var level = S.editorLevel;
    editorRoomSelect.innerHTML = '';
    level.rooms.forEach(function (room) {
      var opt = h('option', null, room.id + ' — ' + room.name + ' (' + room.w + 'x' + room.h + ')');
      opt.value = room.id;
      editorRoomSelect.appendChild(opt);
    });
    if (!logic.roomById(level, S.editorRoom)) S.editorRoom = level.rooms[0].id;
    editorRoomSelect.value = S.editorRoom;
    var room = logic.roomById(level, S.editorRoom);
    editorGravitySelect.value = room.gravity;
    editorGrid.innerHTML = '';
    editorGrid.style.gridTemplateColumns = 'repeat(' + room.w + ',1fr)';
    for (var y = 0; y < room.h; y++) {
      for (var x = 0; x < room.w; x++) {
        (function (cx, cy) {
          var ch = logic.cellAt(room, cx, cy);
          var cell = button(ch, cx + ',' + cy, function () {
            if (S.editorTool === 'K') {
              var lastPortal = level.portals[level.portals.length - 1];
              logic.addKey(level, room.id, cx, cy, lastPortal ? lastPortal.id : null);
            } else if (S.editorTool === '!') {
              level.switches.push({
                id: 's' + level.switches.length, room: room.id,
                x: cx + 0.5, y: cy + 0.5, toggles: 'minimap', label: 'Map-truth switch'
              });
              logic.paintCell(level, room.id, cx, cy, '!');
            } else {
              logic.paintCell(level, room.id, cx, cy, S.editorTool);
            }
            renderEditor();
          }, 'padding:7px 0;font:800 13px ui-monospace,monospace;border-radius:6px;' +
            (cellStyles[ch] || cellStyles['.']));
          editorGrid.appendChild(cell);
        })(x, y);
      }
    }
    renderEditorStatus(false);
  }

  /* ---------- level loading & HUD ---------- */
  function loadLevel(level) {
    if (!level) return;
    S.level = level;
    S.player = logic.createPlayer(level);
    S.hintIndex = 0;
    S.finishRecorded = false;
    S.paused = false;
    pauseBtn.textContent = '⏸ Pause';
    if (logic.levelById(level.id)) levelSelect.value = level.id;
    messageBar.textContent = 'Entered ' + level.name + ' (' + level.zh + '). ' +
      logic.lieDescription(level);
    hintText.textContent = '';
    refreshProgressBadge();
    refreshSide();
    drawFrame(0);
  }
  function nextHint() {
    var hint = logic.hintFor(S.level, S.player, S.hintIndex);
    S.hintIndex++;
    hintText.textContent = '💡 ' + hint;
    messageBar.textContent = '💡 ' + hint;
  }
  function interactOnce() {
    var events = logic.stepPlayer(S.level, S.player, { interact: true }, 0.016);
    handleEvents(events);
    refreshSide();
  }
  function handleEvents(events) {
    (events || []).forEach(function (ev) {
      if (ev.type === 'goal' && !S.finishRecorded) {
        S.finishRecorded = true;
        var score = logic.scoreRun(S.level, S.player);
        if (logic.levelById(S.level.id)) {
          S.progress = logic.mergeProgress(S.progress, S.level.id, {
            completed: true, stars: score.stars, score: score.total,
            time: S.player.time
          });
          soulSet('noneuclid-progress', S.progress);
        }
        soulRemember('Escaped ' + S.level.name + ' in ' +
          logic.formatTime(S.player.time) + ' with ' + score.stars +
          ' stars (' + score.rank + ').');
        messageBar.textContent = '🏁 ' + S.player.message + ' Score ' + score.total +
          ' · ★' + score.stars + '/3 · ' + score.rank +
          '. Press Next ▶ for another impossible place.';
        refreshProgressBadge();
      }
    });
    if (S.player.message && !S.player.finished) {
      messageBar.textContent = S.player.message;
    }
  }
  function refreshSide() {
    var level = S.level, player = S.player;
    var room = logic.roomById(level, player.room);
    var grav = logic.roomGravityOf(level, player, player.room);
    var score = logic.scoreRun(level, player);
    var heading = ((logic.rad2deg(player.angle) % 360) + 360) % 360;
    hudBody.innerHTML = '';
    [
      '📍 ' + (room ? room.name : player.room) + ' (' + player.room + ')',
      '⏱ ' + logic.formatTime(player.time) + ' / par ' + logic.formatTime(level.par) +
        (player.finished ? ' · 🏁 finished' : ''),
      '🧭 heading ' + Math.round(heading) + '° ' +
        logic.compassName((heading + 90) % 360) +
        ' · scale ' + logic.roundTo(player.scale, 2) + 'x · eye ' +
        logic.roundTo(player.eyeHeight, 2) + 'm',
      '🌀 portals ' + player.portalsTraversed + ' · loops ' + player.loopsCompleted +
        ' · rooms ' + player.roomsVisited.length + '/' + level.rooms.length,
      '🔑 keys ' + (player.keys.join(', ') || 'none') +
        ' · switches ' + player.switchesPressed.length,
      '⬇ gravity ' + grav + ' (roll ' + Math.round(logic.gravityRollDeg(grav)) + '°)' +
        ' · Escher height ' + logic.roundTo(player.height, 2) + 'm',
      '⭐ score ' + score.total + ' · ★' + score.stars + '/3 · ' + score.rank
    ].forEach(function (line) {
      hudBody.appendChild(h('div', null, line, ''));
    });
    objectiveBody.innerHTML = '';
    logic.objectiveProgress(level, player).forEach(function (o) {
      objectiveBody.appendChild(h('div', null,
        (o.done ? '✅ ' : '○ ') + o.text + ' (' + o.current + '/' + o.target + ')',
        o.done ? 'color:#9fe8b1;' : ''));
    });
    if (room) {
      var material = logic.materialById(room.material);
      var archetype = logic.roomArchetypeById(room.archetype);
      roomBody.innerHTML = '';
      [
        room.name + ' · ' + room.zh,
        'Outside ' + room.outsideArea + ' paces² → inside ' + room.insideArea +
          ' paces² (' + logic.insideOutsideRatio(room).toFixed(2) + 'x bigger inside)',
        'Gravity ' + grav + ' · ceiling ' + room.ceil + 'm · light ' +
          Math.round(room.light * 100) + '%',
        'Material: ' + (material ? material.name + ' (' + material.pattern + ', ' +
          material.sound + ')' : room.material),
        archetype ? archetype.desc : '',
        'Portals here: ' + logic.portalsInRoom(level, room.id).map(function (p) {
          return p.id + (p.lockedBy ? '🔒' + p.lockedBy : '') +
            ' twist ' + p.twist + '° scale ' + p.scale + 'x';
        }).join(' · ')
      ].forEach(function (line) {
        if (line) roomBody.appendChild(h('div', null, line, 'margin-bottom:4px;'));
      });
    }
    lieText.textContent = player.mapTruth
      ? 'Truth lens ON: the minimap is honest. (The no-map objective is forfeited.)'
      : logic.lieDescription(level);
    truthBtn.textContent = '👁 Truth lens: ' + (player.mapTruth ? 'ON' : 'OFF');
    loreBody.innerHTML = '';
    loreBody.appendChild(h('div', null,
      '#' + level.num + ' ' + level.name + ' · ' + level.zh,
      'font:800 15px system-ui,sans-serif;color:#f3eaff;'));
    loreBody.appendChild(h('div', null,
      'Chapter ' + level.chapter + ' ' + level.chapterName + ' · ' + level.themeName +
      ' · architect ' + level.architectName + ' · puzzle ' + level.puzzleName,
      'margin:4px 0;'));
    loreBody.appendChild(h('p', null, level.lore, 'margin:4px 0;'));
    var stats = logic.levelStats(level);
    loreBody.appendChild(h('div', null,
      'Paradox score ' + stats.paradox + ' · difficulty score ' +
      logic.difficultyScore(level) + ' · total inside ' + stats.totalInside +
      ' vs outside ' + stats.totalOutside + ' paces²',
      'color:#ffe9a8;'));
  }

  /* ---------- input & loop ---------- */
  function currentInput() {
    var k = S.keysDown;
    var forward = S.touch.forward;
    var strafe = S.touch.strafe;
    var turn = S.touch.turn;
    if (k.w || k.arrowup) forward += 1;
    if (k.s || k.arrowdown) forward -= 1;
    if (k.a) strafe -= 1;
    if (k.d) strafe += 1;
    if (k.q) strafe -= 1;
    if (k.e) strafe += 1;
    if (k.arrowleft) turn += 1;
    if (k.arrowright) turn -= 1;
    return {
      forward: logic.clamp(forward, -1, 1),
      strafe: logic.clamp(strafe, -1, 1),
      turn: logic.clamp(turn, -1, 1),
      run: !!(k.shift || S.touch.run),
      interact: !!k.f
    };
  }
  function onKeyDown(ev) {
    var key = String(ev.key || '').toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].indexOf(key) !== -1 &&
        views.play.style.display !== 'none') {
      ev.preventDefault();
    }
    if (key === 'shift') S.keysDown.shift = true;
    else S.keysDown[key] = true;
    if (views.play.style.display === 'none') return;
    if (key === 'h') nextHint();
    if (key === 't') {
      S.player.mapTruth = !S.player.mapTruth;
      refreshSide();
    }
    if (key === 'r') loadLevel(S.level);
    if (key === 'f') interactOnce();
  }
  function onKeyUp(ev) {
    var key = String(ev.key || '').toLowerCase();
    if (key === 'shift') S.keysDown.shift = false;
    else S.keysDown[key] = false;
  }
  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
  }
  var dragging = null;
  canvas.addEventListener('pointerdown', function (ev) {
    dragging = { x: ev.clientX, y: ev.clientY };
    if (canvas.setPointerCapture) {
      try { canvas.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    }
  });
  canvas.addEventListener('pointermove', function (ev) {
    if (!dragging) return;
    var dx = ev.clientX - dragging.x;
    dragging = { x: ev.clientX, y: ev.clientY };
    S.player.angle = logic.normAngleRad(S.player.angle + dx * 0.006);
  });
  function endDrag() { dragging = null; }
  canvas.addEventListener('pointerup', endDrag);
  canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', endDrag);

  function drawFrame(time) {
    var render = R();
    if (canvasCtx && render.drawScene) {
      render.drawScene(canvasCtx, canvas.width, canvas.height, S.level, S.player,
        { time: time });
      if (render.drawCompass) {
        render.drawCompass(canvasCtx, canvas.width, S.player, S.level);
      }
      if (render.drawGravityArrow) {
        render.drawGravityArrow(canvasCtx, canvas.width - 52, 58, 30, S.level, S.player);
      }
      if (S.paused) {
        canvasCtx.save();
        canvasCtx.fillStyle = 'rgba(10,6,26,0.55)';
        canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
        canvasCtx.fillStyle = '#ffe9a8';
        canvasCtx.font = '900 44px system-ui,sans-serif';
        canvasCtx.textAlign = 'center';
        canvasCtx.fillText('⏸ PAUSED', canvas.width / 2, canvas.height / 2);
        canvasCtx.restore();
      }
      if (S.player.finished) {
        canvasCtx.save();
        canvasCtx.fillStyle = 'rgba(10,26,14,0.45)';
        canvasCtx.fillRect(0, 0, canvas.width, canvas.height);
        canvasCtx.fillStyle = '#b6ffc6';
        canvasCtx.font = '900 40px system-ui,sans-serif';
        canvasCtx.textAlign = 'center';
        canvasCtx.fillText('🏁 ESCAPED THE IMPOSSIBLE',
          canvas.width / 2, canvas.height / 2 - 12);
        canvasCtx.font = '700 19px system-ui,sans-serif';
        canvasCtx.fillText(logic.formatTime(S.player.time) + ' · par ' +
          logic.formatTime(S.level.par) + ' · press Next ▶',
          canvas.width / 2, canvas.height / 2 + 26);
        canvasCtx.restore();
      }
    }
    if (minimapCtx && render.drawMinimap) {
      render.drawMinimap(minimapCtx, minimapCanvas.width, minimapCanvas.height,
        S.level, S.player, {});
    }
  }
  function loop(ts) {
    if (S.destroyed) return;
    var dt = S.lastTs ? Math.min(0.05, (ts - S.lastTs) / 1000) : 0.016;
    S.lastTs = ts;
    if (!S.paused && views.play.style.display !== 'none') {
      var events = logic.stepPlayer(S.level, S.player, currentInput(), dt);
      handleEvents(events);
      S.frame++;
      if (S.frame % 8 === 0) refreshSide();
    }
    drawFrame(ts / 1000);
    if (typeof requestAnimationFrame === 'function') {
      S.raf = requestAnimationFrame(loop);
    }
  }

  refreshProgressBadge();
  showView('play');
  loadLevel(S.level);
  if (typeof requestAnimationFrame === 'function') {
    S.raf = requestAnimationFrame(loop);
  } else {
    drawFrame(0);
  }
  soulRemember('Opened the Non-Euclidean World at ' + S.level.name + '.');

  return function destroy() {
    S.destroyed = true;
    if (S.raf && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(S.raf);
    }
    if (typeof window !== 'undefined' && window.removeEventListener) {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
    el.innerHTML = '';
  };
}

var world = {
  id: 'noneuclid',
  name: 'Non-Euclidean World',
  icon: '🌀',
  zh: '非歐幾里得世界',
  desc: 'Walk impossible architecture: see-through twisting portals, rooms bigger ' +
    'inside than outside, per-room gravity, Escher stairs, keys across impossible ' +
    'space, a minimap that lies, 472 levels and an editor-lite.',
  color: '#7b2ff7',
  open: open
};
if (typeof WB.registerWorld === 'function') WB.registerWorld(world);
WB.noneuclid.world = world;
WB.noneuclid.open = open;
})();
