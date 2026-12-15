/* Copyright © WhiskyBoss, All Rights Reserved.
   WhiskyBoss Beyond #1004 — The Forgetting Machine (fictional 示意/虛構).
   UI only; all decay/myth logic lives in forget-core.js (WB.logic.forgetting).
   Canvas degrades gracefully when no 2d context exists (jsdom boot smoke). */
(function () {
  'use strict';
  var WB = globalThis.WB = globalThis.WB || { logic: {} };
  WB.logic = WB.logic || {};
  function L() { return WB.logic.forgetting; }
  function el(tag, cls, text) {
    var node;
    if (WB.el) { try { node = WB.el(tag, cls, text); } catch (e) { node = null; } }
    if (!node) {
      node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text != null) node.textContent = text;
    }
    return node;
  }
  function style(node, obj) { if (node && node.style) for (var k in obj) node.style[k] = obj[k]; return node; }
  function clear(node) {
    if (!node) return;
    while (node.firstChild) node.removeChild(node.firstChild);
    node.textContent = '';
  }
  function btn(label, onClick, title) {
    var b = el('button', 'forget-btn', label);
    b.type = 'button'; if (title) b.title = title;
    style(b, { cursor: 'pointer', padding: '6px 12px', margin: '2px', borderRadius: '8px',
      border: '1px solid rgba(128,128,128,.45)', background: 'rgba(128,128,128,.12)', color: 'inherit', font: 'inherit' });
    if (b.addEventListener) b.addEventListener('click', onClick);
    return b;
  }
  function panel(title) {
    var p = el('section', 'forget-panel');
    style(p, { border: '1px solid rgba(128,128,128,.35)', borderRadius: '14px', padding: '14px', margin: '12px 0' });
    if (title) { var h = el('h3', null, title); style(h, { margin: '0 0 10px' }); p.appendChild(h); }
    return p;
  }
  function para(text, dim) {
    var p = el('p', null, text);
    style(p, { margin: '6px 0', lineHeight: '1.55', opacity: dim ? '0.75' : '1', whiteSpace: 'pre-wrap' });
    return p;
  }
  function soulGet(key, def) {
    try { if (WB.soul && WB.soul.get) { var v = WB.soul.get(key, def); return v == null ? def : v; } } catch (e) { /* ignore */ }
    return def;
  }
  function soulSet(key, val) { try { if (WB.soul && WB.soul.set) WB.soul.set(key, val); } catch (e) { /* ignore */ } }
  function soulRemember(text) {
    /* core soul.remember already emits memory:add */
    try { if (WB.soul && WB.soul.remember) WB.soul.remember('forgetting', text); } catch (e) { /* ignore */ }
  }
  function soulMutate(amount) {
    try { if (WB.soul && WB.soul.mutate) WB.soul.mutate(amount, 'forgetting'); } catch (e) { /* ignore */ }
  }

  function open(root, ctx) {
    var logic = L();
    var state = {
      memories: [], tokens: soulGet('forgetting:tokens', 12),
      accel: soulGet('forgetting:accel', 3600), running: true,
      selectedId: null, mergeId: null, timelineIdx: 4, book: null,
      search: '', sort: 'newest', confirmClear: false, lastTick: Date.now(),
      layout: []
    };
    var stored = soulGet('forgetting:memories', []);
    if (Array.isArray(stored)) {
      state.memories = stored.map(function (m) { return logic.validateMemory(m); }).filter(Boolean);
    }
    if (!state.memories.length) {
      state.memories = logic.seedMemoryTexts(3, 'welcome-garden').map(function (t, i) {
        var m = logic.createMemory(t, { title: 'Seed memory ' + (i + 1) + ' (fictional)' });
        return logic.ageMemory(m, [24 * 30, 24 * 365 * 3, 24 * 365 * 40][i]);
      });
    }
    state.selectedId = state.memories[0] ? state.memories[0].id : null;

    clear(root);
    var wrap = el('div', 'forget-world');
    style(wrap, { maxWidth: '980px', margin: '0 auto', padding: '16px', fontFamily: 'Georgia, "Noto Serif TC", serif' });
    root.appendChild(wrap);

    var title = el('h2', null, '◐ The Forgetting Machine 遺忘機器');
    style(title, { margin: '4px 0' }); wrap.appendChild(title);
    wrap.appendChild(para('Write a memory and plant it in the garden. Time — real elapsed time, multiplied by the ' +
      'accelerated clock — will soften, fade, fragment and misremember it. Old memories merge with their neighbours, ' +
      'then turn into mythology: people become gods and heroes, kitchens become shrines. Rescue what you love; ' +
      'let the rest become legend.'));
    wrap.appendChild(para('Fictional / 示意 / 虛構: every decay, god and garden plant here is a simulated model of forgetting, ' +
      'not a claim about your real memory. Your texts stay in this browser (soul storage) unless you export them.', true));

    /* ---- clock controls ---- */
    var clockPanel = panel('⏳ The accelerated clock');
    var clockLine = para(''); clockPanel.appendChild(clockLine);
    var accelSel = el('select', 'forget-accel');
    [[1, '1× (real time)'], [60, '60× (a minute per second)'], [3600, '3,600× (an hour per second)'],
     [86400, '86,400× (a day per second)'], [31557600, 'a year per second'], [3155760000, 'a century per second']]
      .forEach(function (pair) {
        var o = el('option', null, pair[1]); o.value = String(pair[0]);
        if (+pair[0] === +state.accel) o.selected = true;
        accelSel.appendChild(o);
      });
    if (accelSel.addEventListener) accelSel.addEventListener('change', function () {
      state.accel = +accelSel.value || 1; soulSet('forgetting:accel', state.accel); renderClock();
    });
    clockPanel.appendChild(accelSel);
    var pauseBtn = btn('Pause time', function () {
      state.running = !state.running; state.lastTick = Date.now();
      pauseBtn.textContent = state.running ? 'Pause time' : 'Resume time'; renderClock();
    });
    clockPanel.appendChild(pauseBtn);
    [['+1 hour', 1], ['+1 day', 24], ['+1 year', 24 * 365.25], ['+100 years', 24 * 365.25 * 100],
     ['+10,000 years', 24 * 365.25 * 10000]].forEach(function (pair) {
      clockPanel.appendChild(btn(pair[0], function () { advanceAll(pair[1]); }));
    });
    var tokenLine = para(''); clockPanel.appendChild(tokenLine);
    wrap.appendChild(clockPanel);

    /* ---- plant a memory ---- */
    var plantPanel = panel('🌱 Plant a memory');
    var titleInput = el('input', 'forget-title-input');
    titleInput.type = 'text'; titleInput.placeholder = 'Title (optional)';
    style(titleInput, { width: '100%', padding: '8px', margin: '4px 0', boxSizing: 'border-box', font: 'inherit' });
    plantPanel.appendChild(titleInput);
    var textArea = el('textarea', 'forget-text-input');
    textArea.rows = 5;
    textArea.placeholder = 'Write it as exactly as you can: who, where, the small details. ' +
      'The machine will take it from there…';
    style(textArea, { width: '100%', padding: '8px', margin: '4px 0', boxSizing: 'border-box', font: 'inherit' });
    plantPanel.appendChild(textArea);
    var plantMsg = para('', true);
    plantPanel.appendChild(btn('Plant memory (+2 rescue tokens)', function () {
      var text = (textArea.value || '').trim();
      if (!text) { plantMsg.textContent = 'Write something first — even one true sentence.'; return; }
      var mem = logic.createMemory(text, { title: (titleInput.value || '').trim() || undefined });
      state.memories.unshift(mem); state.selectedId = mem.id;
      state.tokens += 2; textArea.value = ''; titleInput.value = '';
      soulRemember(text.slice(0, 280)); soulMutate(2);
      plantMsg.textContent = 'Planted. Its archetype is the ' + (mem.archetypeName || 'Unnamed') +
        '; in the garden it grows as ' + (mem.speciesLatin || 'an unnamed species') + '.';
      persist(); renderAll();
    }));
    plantPanel.appendChild(btn('Plant 3 fictional seed memories', function () {
      logic.seedMemoryTexts(3, 'seeds:' + Date.now()).forEach(function (t, i) {
        state.memories.unshift(logic.createMemory(t, { title: 'Seed memory (fictional)' }));
        void i;
      });
      state.selectedId = state.memories[0].id; persist(); renderAll();
    }));
    plantPanel.appendChild(plantMsg);
    wrap.appendChild(plantPanel);

    /* ---- garden ---- */
    var gardenPanel = panel('🌿 The memory garden');
    var canvas = el('canvas', 'forget-garden');
    canvas.width = 920; canvas.height = 430;
    style(canvas, { width: '100%', height: 'auto', borderRadius: '12px', background: 'rgba(90,120,80,.14)' });
    gardenPanel.appendChild(canvas);
    var gardenStats = para('', true); gardenPanel.appendChild(gardenStats);
    var legend = el('div', 'forget-legend');
    logic.STAGES.forEach(function (s) {
      var chip = el('span', null, '● ' + s.name + ' ' + s.zh + '  ');
      style(chip, { color: s.color, fontSize: '0.85em' });
      legend.appendChild(chip);
    });
    gardenPanel.appendChild(legend);
    gardenPanel.appendChild(para('Click a plant to inspect it. Vivid memories bloom; fossils are stones with almost-names.', true));
    wrap.appendChild(gardenPanel);
    if (canvas.addEventListener) canvas.addEventListener('click', function (ev) {
      try {
        var rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: canvas.width, height: canvas.height };
        var x = (ev.clientX - rect.left) * (canvas.width / (rect.width || canvas.width));
        var y = (ev.clientY - rect.top) * (canvas.height / (rect.height || canvas.height));
        var best = null, bestD = 1e18;
        state.layout.forEach(function (p) {
          var d = (p.x - x) * (p.x - x) + (p.y - y) * (p.y - y);
          if (d < bestD) { bestD = d; best = p; }
        });
        if (best) { state.selectedId = best.id; renderList(); renderDetail(); }
      } catch (e) { /* canvas is decorative */ }
    });

    /* ---- list ---- */
    var listPanel = panel('🗂 Memories');
    var searchInput = el('input', 'forget-search');
    searchInput.type = 'search'; searchInput.placeholder = 'Search memories…';
    style(searchInput, { padding: '6px', margin: '2px', font: 'inherit' });
    if (searchInput.addEventListener) searchInput.addEventListener('input', function () {
      state.search = searchInput.value || ''; renderList();
    });
    listPanel.appendChild(searchInput);
    var sortSel = el('select', 'forget-sort');
    [['newest', 'Newest'], ['oldest', 'Oldest'], ['frailest', 'Frailest first'], ['vividest', 'Most vivid'],
     ['longest', 'Longest'], ['title', 'Title']].forEach(function (pair) {
      var o = el('option', null, pair[1]); o.value = pair[0]; sortSel.appendChild(o);
    });
    if (sortSel.addEventListener) sortSel.addEventListener('change', function () {
      state.sort = sortSel.value; renderList();
    });
    listPanel.appendChild(sortSel);
    var listBox = el('div', 'forget-list'); listPanel.appendChild(listBox);
    wrap.appendChild(listPanel);

    /* ---- detail ---- */
    var detailPanel = panel('🔍 One memory, decaying');
    var detailBox = el('div', 'forget-detail'); detailPanel.appendChild(detailBox);
    wrap.appendChild(detailPanel);

    /* ---- myth output ---- */
    var mythPanel = panel('🏛 Myth, dream & letter');
    var mythBox = el('div', 'forget-myth');
    mythBox.appendChild(para('Select a memory and choose “Mythify”, “Dreamify” or “Letterify” above. ' +
      'The gods are generated from the memory’s own vocabulary.', true));
    mythPanel.appendChild(mythBox);
    wrap.appendChild(mythPanel);

    /* ---- collective book ---- */
    var bookPanel = panel('📖 The collective myth book');
    bookPanel.appendChild(para('Generated from your planted memories plus everything in WB.soul.memory ' +
      '(memories other worlds remembered about you). Fictional mythology, honestly labelled.', true));
    var bookBox = el('div', 'forget-book');
    bookPanel.appendChild(btn('Generate / regenerate the myth book', function () {
      var soulMem = [];
      try { if (WB.soul && Array.isArray(WB.soul.memory)) soulMem = WB.soul.memory; } catch (e) { /* ignore */ }
      state.book = logic.collectiveMythBook(state.memories, soulMem, 'book:' + state.memories.length + ':' + soulMem.length);
      soulRemember('Generated the collective myth book: ' + state.book.title);
      renderBook();
    }));
    bookPanel.appendChild(bookBox);
    wrap.appendChild(bookPanel);

    /* ---- export / import ---- */
    var ioPanel = panel('💾 Export / import / clear');
    var ioArea = el('textarea', 'forget-io');
    ioArea.rows = 4; ioArea.placeholder = 'Exported JSON appears here; paste JSON here to import.';
    style(ioArea, { width: '100%', padding: '8px', boxSizing: 'border-box', font: 'inherit' });
    ioPanel.appendChild(ioArea);
    var ioMsg = para('', true);
    ioPanel.appendChild(btn('Export memories', function () {
      ioArea.value = logic.exportMemories(state.memories);
      ioMsg.textContent = 'Exported ' + state.memories.length + ' memories.';
    }));
    ioPanel.appendChild(btn('Import memories', function () {
      var res = logic.importMemories(ioArea.value || '');
      if (res.error && !res.memories.length) { ioMsg.textContent = 'Import failed: ' + res.error; return; }
      state.memories = res.memories.concat(state.memories);
      state.selectedId = state.memories[0] ? state.memories[0].id : null;
      ioMsg.textContent = 'Imported ' + res.memories.length + ' memories' +
        (res.skipped ? ' (' + res.skipped + ' skipped as invalid)' : '') + '.';
      persist(); renderAll();
    }));
    var clearBtn = btn('Clear all memories', function () {
      if (!state.confirmClear) {
        state.confirmClear = true; clearBtn.textContent = 'Really clear everything? Click again.';
        return;
      }
      state.memories = []; state.selectedId = null; state.confirmClear = false;
      clearBtn.textContent = 'Clear all memories';
      persist(); renderAll();
    });
    ioPanel.appendChild(clearBtn);
    ioPanel.appendChild(ioMsg);
    var stats = logic.corpusStats();
    ioPanel.appendChild(para('Corpora genuinely consumed by the logic: ' +
      Object.keys(stats).map(function (k) { return k + ' ' + stats[k]; }).join(' · ') + '.', true));
    wrap.appendChild(ioPanel);

    /* ---------------- rendering ---------------- */
    function persist() {
      soulSet('forgetting:memories', state.memories.slice(0, 300));
      soulSet('forgetting:tokens', state.tokens);
    }
    function selected() {
      for (var i = 0; i < state.memories.length; i++) {
        if (state.memories[i].id === state.selectedId) return logic.refreshMemory(state.memories[i]);
      }
      return state.memories[0] ? logic.refreshMemory(state.memories[0]) : null;
    }
    function replaceMemory(mem) {
      state.memories = state.memories.map(function (m) { return m.id === mem.id ? mem : m; });
    }
    function otherTexts(exceptId) {
      return state.memories.filter(function (m) { return m.id !== exceptId; })
        .map(function (m) { return m.original; });
    }
    function renderClock() {
      clockLine.textContent = state.running
        ? 'Time is flowing at ' + state.accel.toLocaleString() + '× — real elapsed time ages every memory.'
        : 'Time is paused. The garden holds its breath.';
      tokenLine.textContent = '🪙 Rescue tokens: ' + state.tokens +
        ' (earn by planting and rehearsing; spend to rescue or restore).';
    }
    function drawGarden() {
      state.layout = logic.gardenLayout(state.memories, canvas.width, canvas.height);
      var gs = logic.gardenStats(state.memories);
      var erosion = logic.vocabularyErosion(state.memories, []);
      gardenStats.textContent = gs.count + ' memories · average integrity ' +
        Math.round(gs.avgIntegrity * 100) + '% · ' + gs.totalWords + ' words planted · ' +
        Math.round(erosion.survivalRatio * 100) + '% of words still survive verbatim' +
        (gs.frailest ? ' · frailest: “' + gs.frailest.title + '”' : '') +
        (erosion.topLost.length ? ' · most-lost words: ' + erosion.topLost.slice(0, 6).map(function (w) { return w.word; }).join(', ') : '');
      var g = null;
      try { g = canvas.getContext ? canvas.getContext('2d') : null; } catch (e) { g = null; }
      if (!g) return;
      try {
        g.clearRect(0, 0, canvas.width, canvas.height);
        g.fillStyle = 'rgba(70,95,60,0.35)';
        g.beginPath(); g.ellipse(canvas.width / 2, canvas.height * 0.86, canvas.width * 0.46, 46, 0, 0, Math.PI * 2); g.fill();
        state.layout.forEach(function (p) {
          var groundY = p.y + 60, topY = groundY - 26 - p.height * 52;
          var droop = p.wilt * 26;
          g.strokeStyle = p.color; g.lineWidth = 2.5;
          g.beginPath(); g.moveTo(p.x, groundY);
          g.quadraticCurveTo(p.x + droop * 0.4, (groundY + topY) / 2, p.x + droop, topY); g.stroke();
          g.fillStyle = p.fieldColor || p.color;
          for (var i = 0; i < p.blooms; i++) {
            var a = i * 2.399963, rr = 5 + (i % 3) * 5;
            g.beginPath();
            g.arc(p.x + droop + Math.cos(a) * rr, topY + Math.sin(a) * rr * 0.7, 4.5, 0, Math.PI * 2);
            g.fill();
          }
          g.beginPath(); g.arc(p.x + droop, topY, Math.max(4, p.radius * 0.32), 0, Math.PI * 2);
          g.fillStyle = p.color; g.fill();
          if (p.id === state.selectedId) {
            g.strokeStyle = '#f4d35e'; g.lineWidth = 2;
            g.beginPath(); g.arc(p.x + droop, topY, Math.max(10, p.radius * 0.55), 0, Math.PI * 2); g.stroke();
          }
          g.fillStyle = 'rgba(40,40,40,0.85)';
          g.font = '11px Georgia, serif'; g.textAlign = 'center';
          g.fillText(String(p.title || '').slice(0, 22), p.x + droop, groundY + 16);
        });
      } catch (e) { /* decorative canvas */ }
    }
    function renderList() {
      clear(listBox);
      var list = logic.sortMemories(logic.searchMemories(state.memories, state.search), state.sort);
      if (!list.length) { listBox.appendChild(para('No memories match. Plant one above.', true)); return; }
      list.forEach(function (m) {
        var info = logic.stageInfo(m.stage);
        var card = btn('', function () { state.selectedId = m.id; renderList(); renderDetail(); drawGarden(); });
        style(card, { display: 'block', width: '100%', textAlign: 'left', margin: '6px 0',
          borderLeft: '6px solid ' + info.color,
          outline: m.id === state.selectedId ? '2px solid #f4d35e' : 'none' });
        card.textContent = (m.id === state.mergeId ? '⚭ ' : '') + m.title + ' — ' + info.name + ' ' + info.zh +
          ' · integrity ' + Math.round(m.integrity * 100) + '% · age ' + logic.formatAge(m.simHours) +
          ' · ' + m.field + ' · ' + (m.speciesCommon || '') + ' (' + (m.speciesLatin || '') + ')';
        listBox.appendChild(card);
      });
    }
    function renderDetail() {
      clear(detailBox);
      var mem = selected();
      if (!mem) { detailBox.appendChild(para('No memory selected. Plant one, or generate seed memories.', true)); return; }
      state.selectedId = mem.id;
      var info = logic.stageInfo(mem.stage);
      var h = el('h4', null, mem.title); style(h, { margin: '2px 0' }); detailBox.appendChild(h);
      detailBox.appendChild(para('Stage ' + mem.stage + ' · ' + info.name + ' ' + info.zh + ' — ' + info.desc, true));
      detailBox.appendChild(para('Integrity ' + Math.round(mem.integrity * 100) + '% · simulated age ' +
        logic.formatAge(mem.simHours) + ' · field: ' + mem.field + ' · archetype: ' + (mem.archetypeName || '—') +
        ' · plant: ' + (mem.speciesCommon || '—') + ' (' + (mem.speciesLatin || '—') + ')' +
        ' · decay model: ' + mem.modelName + ' · rehearsals ' + mem.rehearsals + ' · rescues ' + mem.rescues +
        (mem.mergedFrom && mem.mergedFrom.length ? ' · merged from ' + mem.mergedFrom.length + ' memories' : ''), true));
      var barOuter = el('div', 'forget-bar');
      style(barOuter, { height: '12px', borderRadius: '6px', background: 'rgba(128,128,128,.25)', overflow: 'hidden' });
      var bar = el('div', 'forget-bar-fill');
      style(bar, { height: '100%', width: Math.round(mem.integrity * 100) + '%', background: info.color });
      barOuter.appendChild(bar); detailBox.appendChild(barOuter);
      var nxt = logic.nextStageIn(mem);
      detailBox.appendChild(para(mem.stage >= 7 ? 'It is a fossil now. Rescue can still warm it.'
        : 'Next stage (' + logic.stageInfo(nxt.stage).name + ') in about ' + nxt.label + ' of simulated time.', true));

      detailBox.appendChild(el('h5', null, 'As written (the original)'));
      detailBox.appendChild(para(mem.original));
      detailBox.appendChild(el('h5', null, 'As remembered now'));
      var cur = logic.currentText(mem, otherTexts(mem.id));
      var curP = el('p', 'forget-current');
      style(curP, { lineHeight: '1.7', margin: '6px 0' });
      if (cur.tokens && cur.tokens.length && mem.stage > 0) {
        cur.tokens.forEach(function (t, i) {
          var span = el('span', t.mutated ? 'forget-mutated' : null, (i ? ' ' : '') + t.output);
          if (t.mutated) {
            span.title = t.original + ' → ' + t.output + ' (' + t.operator + ')';
            style(span, { color: info.color, borderBottom: '1px dotted ' + info.color });
          }
          curP.appendChild(span);
        });
        var tail = el('span', null, ''); curP.appendChild(tail);
      } else {
        curP.textContent = cur.text;
      }
      detailBox.appendChild(curP);
      var cmp = logic.compareTexts(mem.original, cur.text);
      detailBox.appendChild(para(cmp.surviving + '/' + cmp.originalWords + ' original words survive verbatim (' +
        Math.round(cmp.survivalRatio * 100) + '%). ' +
        (cur.mutations.length ? 'Mutations: ' + cur.mutations.slice(0, 10).map(function (mu) {
          return mu.operator + (mu.from ? ' “' + mu.from + '→' + mu.to + '”' : '');
        }).join('; ') + (cur.mutations.length > 10 ? '; …' : '') : 'No mutations yet.'), true));

      /* timeline scrubber */
      detailBox.appendChild(el('h5', null, 'Timeline of this text’s decay'));
      var snaps = logic.timeline(mem, null, otherTexts(mem.id));
      var slider = el('input', 'forget-timeline');
      slider.type = 'range'; slider.min = '0'; slider.max = String(snaps.length - 1); slider.step = '1';
      slider.value = String(Math.min(state.timelineIdx, snaps.length - 1));
      style(slider, { width: '100%' });
      var snapBox = el('div', 'forget-snapshot');
      function showSnap() {
        var s = snaps[+slider.value] || snaps[0];
        state.timelineIdx = +slider.value;
        clear(snapBox);
        snapBox.appendChild(para('After ' + s.ageLabel + ' · ' + s.stageName + ' · integrity ' +
          Math.round(s.integrity * 100) + '% · ' + s.mutations + ' mutations', true));
        snapBox.appendChild(para(s.text));
      }
      if (slider.addEventListener) slider.addEventListener('input', showSnap);
      detailBox.appendChild(slider); detailBox.appendChild(snapBox); showSnap();

      /* actions */
      var actions = el('div', 'forget-actions');
      actions.appendChild(btn('Rehearse (tell it again)', function () {
        var out = logic.rehearse(mem); replaceMemory(out);
        if (out.rehearsals % 3 === 0) state.tokens += 1;
        persist(); renderAll();
      }, 'Rehearsal slows decay and restores a little integrity'));
      var cost = logic.rescueCost(mem);
      actions.appendChild(btn('Rescue (' + cost + ' tokens)', function () {
        if (state.tokens < cost) { showMyth('Not enough rescue tokens. Plant or rehearse memories to earn more.'); return; }
        var res = logic.rescue(mem); state.tokens -= res.cost; replaceMemory(res.memory);
        showMyth('Rescue rite performed: ' + res.rite + '\nIntegrity restored to ' +
          Math.round(res.memory.integrity * 100) + '%.');
        soulMutate(1); persist(); renderAll();
      }));
      actions.appendChild(btn('Restore original (3 tokens)', function () {
        if (state.tokens < 3) { showMyth('Not enough rescue tokens to restore.'); return; }
        state.tokens -= 3; replaceMemory(logic.restore(mem)); persist(); renderAll();
      }));
      actions.appendChild(btn(state.mergeId === mem.id ? 'Unmark merge partner' : 'Mark for merge ⚭', function () {
        if (state.mergeId && state.mergeId !== mem.id) {
          var partner = null;
          state.memories.forEach(function (m) { if (m.id === state.mergeId) partner = m; });
          if (partner) {
            var merged = logic.mergeMemories(partner, mem);
            state.memories = state.memories.filter(function (m) { return m.id !== partner.id && m.id !== mem.id; });
            state.memories.unshift(merged); state.selectedId = merged.id; state.mergeId = null;
            soulRemember('Two memories merged: ' + merged.title);
            showMyth('Merged. The two texts now misremember each other, sentence by sentence.');
            persist(); renderAll(); return;
          }
        }
        state.mergeId = state.mergeId === mem.id ? null : mem.id;
        renderList(); renderDetail();
      }, 'Mark one memory, then open another and mark it to merge the two'));
      actions.appendChild(btn('Mythify 🏛', function () {
        var myth = logic.mythify(mem, mem.id);
        mem.mythTitle = myth.title; replaceMemory(mem);
        soulRemember('Mythified a memory into “' + myth.title + '”');
        showMyth(myth.title + '\n\n' + myth.story);
        persist();
      }));
      actions.appendChild(btn('Dreamify', function () {
        showMyth(logic.dreamify(mem.original, mem.id).text);
      }));
      actions.appendChild(btn('Letterify', function () {
        showMyth(logic.letterify(mem.original, mem.id).text);
      }));
      actions.appendChild(btn('Delete', function () {
        state.memories = state.memories.filter(function (m) { return m.id !== mem.id; });
        state.selectedId = state.memories[0] ? state.memories[0].id : null;
        persist(); renderAll();
      }));
      detailBox.appendChild(actions);
      if (mem.history && mem.history.length > 1) {
        detailBox.appendChild(para('History: ' + mem.history.slice(-6).map(function (hh) {
          return hh.event + ' @ ' + logic.formatAge(hh.simHours);
        }).join(' → '), true));
      }
    }
    function showMyth(text) {
      clear(mythBox);
      String(text).split('\n\n').forEach(function (chunk) { mythBox.appendChild(para(chunk)); });
    }
    function renderBook() {
      clear(bookBox);
      var book = state.book;
      if (!book) return;
      var h = el('h4', null, '📖 ' + book.title); bookBox.appendChild(h);
      bookBox.appendChild(para(book.subtitle, true));
      book.chapters.forEach(function (ch) {
        var sec = panel('Chapter ' + ch.index + ' · ' + ch.field + ' — ' + ch.title);
        if (ch.deity) sec.appendChild(para('God: ' + ch.deity.name + ' (' + ch.deity.meaning + '), ' + ch.deity.title +
          ' · Hero: ' + (ch.hero ? ch.hero.name : '—') + ' · Place: ' + (ch.place ? ch.place.name : '—') +
          ' · Archetype: ' + (ch.archetype ? ch.archetype.name : '—'), true));
        ch.paragraphs.forEach(function (p) { sec.appendChild(para(p)); });
        ch.quotes.forEach(function (q) {
          sec.appendChild(para('“' + q.decayed + '” — ' + q.source + ' (' + q.world + ')', true));
        });
        bookBox.appendChild(sec);
      });
      var idx = panel('Index of gods, heroes and places');
      [['Gods', book.index.gods], ['Heroes', book.index.heroes], ['Places', book.index.places]].forEach(function (pair) {
        idx.appendChild(el('h5', null, pair[0]));
        Object.keys(pair[1]).forEach(function (name) {
          idx.appendChild(para(name + ' — ' + pair[1][name], true));
        });
      });
      bookBox.appendChild(idx);
      if (book.closingMoral) bookBox.appendChild(para('Closing moral: ' + book.closingMoral));
    }
    function renderAll() { renderClock(); drawGarden(); renderList(); renderDetail(); }
    function advanceAll(deltaHours) {
      if (!deltaHours) return;
      var others = state.memories.map(function (m) { return m.original; });
      void others;
      state.memories = state.memories.map(function (m) {
        return logic.ageMemory(m, deltaHours, { record: deltaHours >= 24 * 365 });
      });
      persist(); renderAll();
    }

    renderAll();
    var timer = null;
    if (typeof setInterval === 'function') {
      timer = setInterval(function () {
        var now = Date.now();
        var realMs = now - state.lastTick; state.lastTick = now;
        if (!state.running || !state.memories.length) return;
        var deltaHours = (realMs / 3600000) * state.accel;
        if (deltaHours <= 0) return;
        var before = selected();
        state.memories = state.memories.map(function (m) { return logic.ageMemory(m, deltaHours); });
        var after = selected();
        drawGarden(); renderList();
        if (before && after && before.stage !== after.stage) renderDetail();
        if (Math.random() < 0.05) persist();
      }, 1000);
    }
    void ctx;
    return function destroy() {
      if (timer && typeof clearInterval === 'function') clearInterval(timer);
      persist();
    };
  }

  var world = {
    id: 'forgetting', name: 'The Forgetting Machine', icon: '◐', zh: '遺忘機器',
    desc: 'Plant memories in a garden and watch time soften, fragment, merge and mythify them into gods and heroes.',
    color: '#7209b7', open: open
  };
  if (WB.registerWorld) WB.registerWorld(world);
  else (WB.__pendingWorlds = WB.__pendingWorlds || []).push(world);
  WB.logic.forgettingUI = { open: open, world: world };
})();
