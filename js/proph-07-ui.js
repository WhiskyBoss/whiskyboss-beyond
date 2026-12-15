/* Copyright © WhiskyBoss, All Rights Reserved.
   WhiskyBoss Beyond #1004 — Prophecy Engine UI.
   WHISKYBOSS-BEYOND-1004-PROPHECY
   Fictional / entertainment only. 虛構 / 僅供娛樂。
   Renders the year-by-year life sim, fork choices, butterfly effects,
   branching life-tree (SVG), timeline comparison, fate stats,
   biography / obituary / epilogue, and saved timelines. */
(function (root) {
  'use strict';
  var WB = root.WB || (root.WB = {});
  var P = function () { return WB.logic && WB.logic.prophecy; };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function el(tag, cls, text) {
    if (WB.el) {
      var n = WB.el(tag, cls, text);
      if (n) return n;
    }
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (text != null) d.textContent = text;
    return d;
  }
  function storageGet(key) {
    try {
      var v = root.localStorage && root.localStorage.getItem(key);
      return v ? JSON.parse(v) : null;
    } catch (e) { return null; }
  }
  function storageSet(key, val) {
    try {
      if (root.localStorage) root.localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (e) { return false; }
  }
  var SAVE_KEY = 'wb:prophecy:saved';

  var CSS = [
    '.proph-wrap{font-family:Georgia,"Noto Serif TC",serif;color:#f3e9d2;',
    'background:radial-gradient(1200px 600px at 20% -10%,#3b2a5e 0,#17122b 55%,#0d0a1a 100%);',
    'min-height:100%;padding:20px;box-sizing:border-box}',
    '.proph-wrap *{box-sizing:border-box}',
    '.proph-title{font-size:34px;margin:0 0 4px;letter-spacing:.04em}',
    '.proph-sub{opacity:.85;margin:0 0 6px;font-size:15px}',
    '.proph-disclaimer{border:1px solid #c9a44a;background:rgba(201,164,74,.12);',
    'border-radius:10px;padding:10px 14px;margin:12px 0;font-size:14px;line-height:1.55}',
    '.proph-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:end;margin:14px 0}',
    '.proph-field{display:flex;flex-direction:column;gap:4px;font-size:12px;opacity:.95}',
    '.proph-field input{background:#221a3f;color:#f3e9d2;border:1px solid #5a4a8a;',
    'border-radius:8px;padding:8px 10px;font-size:15px;min-width:150px}',
    '.proph-btn{background:#c9a44a;color:#1c1430;border:0;border-radius:999px;',
    'padding:9px 18px;font-size:15px;cursor:pointer;font-weight:700}',
    '.proph-btn:hover{background:#e0bc5e}',
    '.proph-btn.alt{background:#2c2150;color:#f3e9d2;border:1px solid #5a4a8a}',
    '.proph-btn.small{padding:5px 12px;font-size:13px}',
    '.proph-btn:disabled{opacity:.45;cursor:default}',
    '.proph-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}',
    '.proph-tab{background:#221a3f;border:1px solid #5a4a8a;color:#f3e9d2;',
    'border-radius:999px;padding:6px 14px;cursor:pointer;font-size:14px}',
    '.proph-tab.on{background:#c9a44a;color:#1c1430;font-weight:700}',
    '.proph-grid{display:grid;grid-template-columns:minmax(320px,1.25fr) minmax(300px,1fr);gap:16px}',
    '@media(max-width:900px){.proph-grid{grid-template-columns:1fr}}',
    '.proph-card{background:rgba(34,26,63,.72);border:1px solid #463a75;',
    'border-radius:14px;padding:16px;margin-bottom:16px}',
    '.proph-card h3{margin:0 0 10px;font-size:19px;color:#e8cf8f}',
    '.proph-years{max-height:72vh;overflow:auto;padding-right:6px}',
    '.proph-year{border-left:3px solid #5a4a8a;padding:8px 0 8px 14px;margin:0 0 10px}',
    '.proph-year.fork{border-left-color:#c9a44a}',
    '.proph-year-head{font-weight:700;color:#e8cf8f}',
    '.proph-year p{margin:4px 0;line-height:1.55;font-size:15px}',
    '.proph-note{opacity:.88;font-style:italic}',
    '.proph-butterfly{color:#b7e3c0}',
    '.proph-choices{display:flex;flex-direction:column;gap:6px;margin:8px 0}',
    '.proph-choice{text-align:left;background:#2c2150;color:#f3e9d2;',
    'border:1px solid #5a4a8a;border-radius:10px;padding:8px 12px;cursor:pointer;font-size:14px}',
    '.proph-choice.chosen{border-color:#c9a44a;background:rgba(201,164,74,.18)}',
    '.proph-choice:hover{border-color:#e0bc5e}',
    '.proph-stat{display:grid;grid-template-columns:96px 1fr 52px;gap:8px;',
    'align-items:center;margin:6px 0;font-size:14px}',
    '.proph-bar{height:10px;background:#17122b;border-radius:999px;overflow:hidden}',
    '.proph-bar i{display:block;height:100%;background:linear-gradient(90deg,#7a5fd0,#c9a44a)}',
    '.proph-big{font-size:30px;font-weight:700;color:#e8cf8f}',
    '.proph-table{width:100%;border-collapse:collapse;font-size:14px}',
    '.proph-table th,.proph-table td{padding:5px 8px;border-bottom:1px solid #463a75;text-align:right}',
    '.proph-table th:first-child,.proph-table td:first-child{text-align:left}',
    '.proph-pre{white-space:pre-wrap;line-height:1.65;font-size:15px;margin:0}',
    '.proph-muted{opacity:.75;font-size:13px;line-height:1.5}',
    '.proph-saved{display:flex;flex-direction:column;gap:8px}',
    '.proph-saved-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}',
    '.proph-tree{width:100%;height:auto;background:rgba(13,10,26,.55);border-radius:10px}',
    '.proph-export{width:100%;min-height:140px;background:#17122b;color:#f3e9d2;',
    'border:1px solid #463a75;border-radius:10px;padding:10px;font-size:13px}'
  ].join('');
  function injectCss() {
    try {
      if (document.getElementById('proph-style')) return;
      var s = document.createElement('style');
      s.id = 'proph-style';
      s.textContent = CSS;
      (document.head || document.documentElement).appendChild(s);
    } catch (e) { /* headless: styles are optional */ }
  }

  function open(host, ctx) {
    injectCss();
    var logic = P();
    host.innerHTML = '';
    var wrap = el('div', 'proph-wrap');
    host.appendChild(wrap);
    if (!logic) {
      wrap.appendChild(el('p', null,
        'Prophecy Engine logic failed to load. 預言引擎載入失敗。'));
      return function () { host.innerHTML = ''; };
    }
    var profile = (WB.soul && WB.soul.profile) || {};
    var state = {
      timelines: [], active: 0, revealed: Infinity,
      playing: false, seed: 'whiskyboss-' + Math.floor(Math.random() * 1e6)
    };

    var title = el('h2', 'proph-title', '🔮 Prophecy Engine 預言引擎');
    var sub = el('p', 'proph-sub',
      'A fictional future biography, year by year — with forks, butterfly ' +
      'effects, and branching timelines. 虛構的未來傳記，逐年展開。');
    var disclaimer = el('div', 'proph-disclaimer',
      '⚠️ Fictional / entertainment only. This oracle invents a life; it ' +
      'does not predict yours. No real person is described. ' +
      '虛構 / 僅供娛樂：本引擎純屬虛構創作，不預測任何人的真實未來，' +
      '文中人物皆為虛構。');
    wrap.appendChild(title);
    wrap.appendChild(sub);
    wrap.appendChild(disclaimer);

    var controls = el('div', 'proph-controls');
    function field(label, value, size) {
      var f = el('label', 'proph-field', label);
      var input = document.createElement('input');
      input.value = value == null ? '' : value;
      if (size) input.size = size;
      f.appendChild(input);
      controls.appendChild(f);
      return input;
    }
    var nameInput = field('Name 姓名 (fictional 虛構)', profile.name || '', 16);
    var seedInput = field('Seed 種子', state.seed, 20);
    var birthInput = field('Birth year 出生年', 2026, 8);
    birthInput.type = 'number';
    var genBtn = el('button', 'proph-btn', '✦ Generate life 生成人生');
    var randBtn = el('button', 'proph-btn alt', '🎲 Random seed');
    var playBtn = el('button', 'proph-btn alt', '▶ Play year by year 逐年播放');
    var nextBtn = el('button', 'proph-btn alt', 'Next year 下一年');
    nextBtn.disabled = true;
    var saveBtn = el('button', 'proph-btn alt', '💾 Save timeline 儲存');
    var exportBtn = el('button', 'proph-btn alt', '⬇ Export text 匯出');
    [genBtn, randBtn, playBtn, nextBtn, saveBtn, exportBtn].forEach(function (b) {
      controls.appendChild(b);
    });
    wrap.appendChild(controls);

    var soulNote = el('p', 'proph-muted');
    var tastes = Object.keys(profile.tastes || {});
    var vocab = Object.keys(profile.vocab || {});
    soulNote.textContent = (tastes.length || vocab.length)
      ? 'The oracle borrows from your soul profile — tastes: ' +
        (tastes.slice(0, 5).join(', ') || '—') + '; vocabulary: ' +
        (vocab.slice(0, 5).join(', ') || '—') + '.'
      : 'Tip: explore other Beyond worlds first; the oracle borrows your ' +
        'tastes and vocabulary from the shared soul profile.';
    wrap.appendChild(soulNote);

    var tabs = el('div', 'proph-tabs');
    wrap.appendChild(tabs);
    var grid = el('div', 'proph-grid');
    var left = el('div');
    var right = el('div');
    grid.appendChild(left);
    grid.appendChild(right);
    wrap.appendChild(grid);
    var savedCard = el('div', 'proph-card');
    wrap.appendChild(savedCard);
    var exportCard = el('div', 'proph-card');
    exportCard.style.display = 'none';
    wrap.appendChild(exportCard);

    function active() { return state.timelines[state.active] || null; }
    function remember(text) {
      try {
        if (WB.soul && WB.soul.remember) WB.soul.remember('prophecy', text);
        if (WB.soul && WB.soul.mutate) WB.soul.mutate(3, 'prophecy');
        if (WB.bus && WB.bus.emit) WB.bus.emit('memory:add', { world: 'prophecy', text: text });
      } catch (e) { /* soul is optional */ }
    }
    function generate(choices, keepTimelines) {
      var seed = seedInput.value.trim() || 'whiskyboss';
      var birthYear = parseInt(birthInput.value, 10) || 2026;
      var tl = logic.generateLife(seed, {
        name: nameInput.value.trim() || undefined,
        birthYear: birthYear,
        choices: choices || {},
        profile: profile
      });
      if (keepTimelines) {
        state.timelines.push(tl);
        state.active = state.timelines.length - 1;
      } else {
        state.timelines = [tl];
        state.active = 0;
      }
      render();
      return tl;
    }
    function branchAt(age, choiceIdx) {
      var tl = active();
      if (!tl) return;
      var branched = logic.branchTimeline(tl, age, choiceIdx, { profile: profile });
      state.timelines.push(branched);
      state.active = state.timelines.length - 1;
      state.revealed = Infinity;
      state.playing = false;
      nextBtn.disabled = true;
      remember('Branched a fictional life at age ' + age +
        ' (seed ' + tl.seed + '); new score ' + branched.fate.score + '.');
      render();
    }
    function renderTabs() {
      tabs.innerHTML = '';
      state.timelines.forEach(function (tl, i) {
        var b = el('button', 'proph-tab' + (i === state.active ? ' on' : ''),
          'Timeline ' + (i + 1) + ' 時間線 · score ' + tl.fate.score +
          ' (' + tl.fate.grade + ') · to age ' + tl.deathAge);
        b.addEventListener('click', function () {
          state.active = i;
          render();
        });
        tabs.appendChild(b);
      });
    }
    function statBars(tl) {
      var card = el('div', 'proph-card');
      card.appendChild(el('h3', null, 'Fate stats 命運數值 (fictional 虛構)'));
      var big = el('div');
      big.innerHTML = '<span class="proph-big">' + esc(tl.fate.score) +
        '</span> life score · grade ' + esc(tl.fate.grade) +
        ' · percentile ' + esc(tl.fate.percentile) + '%';
      card.appendChild(big);
      card.appendChild(el('p', 'proph-muted',
        'Lifespan in this telling: ' + tl.deathAge + ' years (' +
        tl.birthYear + '–' + tl.deathYear + '). Strongest: ' +
        tl.fate.strongest + '; weakest: ' + tl.fate.weakest +
        '; luck index ' + tl.fate.luckIndex + '; forks ' + tl.fate.forks +
        '; butterfly effects fired ' + tl.fate.butterfliesFired + '/' +
        tl.fate.butterfliesTotal + '.'));
      tl.fate.perStat.forEach(function (s) {
        var row = el('div', 'proph-stat');
        row.appendChild(el('span', null, s.stat + ' ' + s.zh));
        var bar = el('div', 'proph-bar');
        var fill = document.createElement('i');
        fill.style.width = Math.max(0, Math.min(100, s.final)) + '%';
        bar.appendChild(fill);
        row.appendChild(bar);
        row.appendChild(el('span', null, s.final + ' · p' + s.percentile));
        card.appendChild(row);
      });
      if (tl.fate.reading) {
        card.appendChild(el('h3', null, 'Fate reading 命運判詞'));
        card.appendChild(el('p', 'proph-pre',
          tl.fate.reading.title + ' — ' + tl.fate.reading.text));
      }
      var p = tl.person;
      card.appendChild(el('h3', null, 'The person 人物 (fictional 虛構)'));
      card.appendChild(el('p', 'proph-pre',
        p.name + ', ' + p.epithet + '\nCareer 職業: ' + p.careerTitle +
        '\nArc 弧線: ' + p.arcType + ' (peak ~' + p.arcPeak + ')' +
        '\nSkills: ' + p.skill + ', ' + p.skill2 +
        '\nTraits 特質: ' + p.traits.map(function (t) { return t.name; }).join('; ') +
        '\nHobbies 興趣: ' + p.hobbies.map(function (t) { return t.name; }).join('; ') +
        '\nKeepsake 信物: ' + p.keepsake +
        '\nFinal home: ' + (tl.finalPlace || '—') +
        ' · Final partner: ' + (tl.finalPartner || '—')));
      return card;
    }
    function yearsCard(tl) {
      var card = el('div', 'proph-card');
      card.appendChild(el('h3', null,
        'Year by year 逐年人生 — ' + tl.name + ' (fictional 虛構)'));
      if (state.playing) {
        card.appendChild(el('p', 'proph-muted',
          'Playing: revealed to age ' + Math.min(state.revealed, tl.deathAge) +
          '. At a fork, choose — the rest of the life re-branches.'));
      } else {
        card.appendChild(el('p', 'proph-muted',
          'At any fork 抉擇, pick a different small choice to branch a new ' +
          'timeline and compare butterfly effects 蝴蝶效應.'));
      }
      var box = el('div', 'proph-years');
      tl.years.forEach(function (y) {
        if (y.age > state.revealed) return;
        var div = el('div', 'proph-year' + (y.fork ? ' fork' : ''));
        div.appendChild(el('div', 'proph-year-head',
          y.year + ' · age ' + y.age + ' · ' +
          (y.event ? y.event.title : 'A quiet year')));
        if (y.event) div.appendChild(el('p', null, y.event.text));
        y.notes.forEach(function (n) {
          div.appendChild(el('p', 'proph-note', n));
        });
        y.butterflies.forEach(function (b) {
          div.appendChild(el('p', 'proph-butterfly',
            (b.fired ? '🦋 Butterfly effect 蝴蝶效應 (chosen at ' +
              b.chosenAtAge + '): ' + b.consequence +
              ' [' + b.stat + ' ' + (b.delta >= 0 ? '+' : '') + b.delta + ']'
              : '🦋 A butterfly that never landed: ' + b.trigger)));
        });
        if (y.fork) {
          div.appendChild(el('p', null,
            '⛓ Fork 抉擇 at ' + y.age + ' — a small choice, compounding:'));
          var choices = el('div', 'proph-choices');
          y.fork.options.forEach(function (opt, oi) {
            var label = (oi === y.fork.chosen ? '● ' : '○ ') + opt.trigger +
              '  [delay ' + opt.delay + 'y · ' + opt.stat + ' ' +
              (opt.delta >= 0 ? '+' : '') + opt.delta + ' · ' +
              opt.probability + '%]';
            var b = el('button',
              'proph-choice' + (oi === y.fork.chosen ? ' chosen' : ''), label);
            b.addEventListener('click', function () {
              if (oi === y.fork.chosen && !state.playing) return;
              if (state.playing) {
                var ch = {};
                Object.keys(tl.choices || {}).forEach(function (k) { ch[k] = tl.choices[k]; });
                ch[y.age] = oi;
                var next = logic.generateLife(tl.seed, {
                  name: tl.name, birthYear: tl.birthYear,
                  choices: ch, profile: profile
                });
                state.timelines[state.active] = next;
                render();
              } else {
                branchAt(y.age, oi);
              }
            });
            choices.appendChild(b);
          });
          div.appendChild(choices);
        }
        box.appendChild(div);
      });
      card.appendChild(box);
      return card;
    }
    function treeCard() {
      var card = el('div', 'proph-card');
      card.appendChild(el('h3', null, 'Branching life-tree 人生樹'));
      var tree = logic.lifeTree(state.timelines);
      var width = 640, height = 520;
      var maxX = Math.max(1, state.timelines.length - 1);
      function X(x) { return 70 + (maxX ? (x / maxX) * (width - 180) : (width - 180) / 2); }
      function Y(age) { return 26 + (age / 110) * (height - 52); }
      var byId = {};
      tree.nodes.forEach(function (n) { byId[n.id] = n; });
      var svg = ['<svg class="proph-tree" viewBox="0 0 ' + width + ' ' + height +
        '" role="img" aria-label="Branching life tree">'];
      tree.edges.forEach(function (e) {
        var a = byId[e.from], b = byId[e.to];
        if (!a || !b) return;
        svg.push('<line x1="' + X(a.x) + '" y1="' + Y(a.y) + '" x2="' + X(b.x) +
          '" y2="' + Y(b.y) + '" stroke="' + (e.ghost ? '#5a4a8a' : '#c9a44a') +
          '" stroke-width="' + (e.ghost ? 1 : 2.4) + '"' +
          (e.ghost ? ' stroke-dasharray="4 4"' : '') + '/>');
      });
      tree.nodes.forEach(function (n) {
        var fill = n.kind === 'leaf' ? '#c9a44a'
          : n.kind === 'ghost' ? '#5a4a8a' : '#e8cf8f';
        svg.push('<circle cx="' + X(n.x) + '" cy="' + Y(n.y) + '" r="' +
          (n.kind === 'ghost' ? 3.5 : 6) + '" fill="' + fill + '"><title>' +
          esc(n.label) + '</title></circle>');
        if (n.kind !== 'ghost') {
          svg.push('<text x="' + (X(n.x) + 10) + '" y="' + (Y(n.y) + 4) +
            '" fill="#f3e9d2" font-size="11">' +
            esc(n.kind === 'fork' ? 'age ' + n.age : n.label) + '</text>');
        }
      });
      svg.push('</svg>');
      var holder = el('div');
      holder.innerHTML = svg.join('');
      card.appendChild(holder);
      card.appendChild(el('p', 'proph-muted',
        'Gold threads are lived timelines; dashed ghosts are the small ' +
        'choices not taken. Hover a node for its fork.'));
      return card;
    }
    function compareCard() {
      if (state.timelines.length < 2) return null;
      var a = state.timelines[0];
      var b = active() === a ? state.timelines[state.timelines.length - 1] : active();
      var cmp = logic.compareTimelines(a, b);
      var card = el('div', 'proph-card');
      card.appendChild(el('h3', null, 'Timeline comparison 時間線比較'));
      card.appendChild(el('p', 'proph-pre', cmp.verdict));
      card.appendChild(el('p', 'proph-muted',
        'Similarity ' + cmp.similarity + '% · score Δ ' + cmp.scoreDelta +
        ' · lifespan Δ ' + cmp.lifespanDelta + 'y · divergence age ' +
        (cmp.divergenceAge == null ? '—' : cmp.divergenceAge)));
      var table = el('table', 'proph-table');
      var html = '<tr><th>Stat</th><th>Timeline 1</th><th>Active</th><th>Δ</th></tr>';
      cmp.diffs.forEach(function (d) {
        html += '<tr><td>' + esc(d.stat) + ' ' + esc(d.zh) + '</td><td>' +
          d.a + '</td><td>' + d.b + '</td><td>' +
          (d.delta >= 0 ? '+' : '') + d.delta + '</td></tr>';
      });
      table.innerHTML = html;
      card.appendChild(table);
      return card;
    }
    function textCard(heading, text) {
      var card = el('div', 'proph-card');
      card.appendChild(el('h3', null, heading));
      card.appendChild(el('p', 'proph-pre', text));
      return card;
    }

    function renderSaved() {
      savedCard.innerHTML = '';
      savedCard.appendChild(el('h3', null, 'Saved timelines 已儲存時間線'));
      var saved = storageGet(SAVE_KEY) || [];
      if (!saved.length) {
        savedCard.appendChild(el('p', 'proph-muted',
          'None yet. Generate a life, branch it, then Save timeline. ' +
          'Saved timelines store only seed + choices and regenerate exactly.'));
        return;
      }
      var list = el('div', 'proph-saved');
      saved.forEach(function (entry, i) {
        var row = el('div', 'proph-saved-row');
        var meta = {};
        try { meta = JSON.parse(entry); } catch (e) { meta = {}; }
        row.appendChild(el('span', null,
          (meta.name || 'Unnamed') + ' · seed ' + (meta.seed || '?') +
          ' · score ' + (meta.score != null ? meta.score : '?') +
          ' · to age ' + (meta.deathAge != null ? meta.deathAge : '?')));
        var load = el('button', 'proph-btn alt small', 'Load 載入');
        load.addEventListener('click', function () {
          try {
            var tl = logic.deserializeTimeline(entry, { profile: profile });
            state.timelines.push(tl);
            state.active = state.timelines.length - 1;
            state.revealed = Infinity;
            state.playing = false;
            nextBtn.disabled = true;
            seedInput.value = tl.seed;
            nameInput.value = tl.name;
            render();
          } catch (e) {
            row.appendChild(el('span', 'proph-muted', 'Could not load: ' + e.message));
          }
        });
        var del = el('button', 'proph-btn alt small', 'Delete 刪除');
        del.addEventListener('click', function () {
          var cur = storageGet(SAVE_KEY) || [];
          cur.splice(i, 1);
          storageSet(SAVE_KEY, cur);
          renderSaved();
        });
        row.appendChild(load);
        row.appendChild(del);
        list.appendChild(row);
      });
      savedCard.appendChild(list);
    }
    function render() {
      renderTabs();
      left.innerHTML = '';
      right.innerHTML = '';
      var tl = active();
      if (!tl) {
        left.appendChild(textCard('The oracle waits 神諭待命',
          'Press Generate life to invent a fictional future biography. ' +
          '虛構 / 僅供娛樂。'));
        renderSaved();
        return;
      }
      left.appendChild(yearsCard(tl));
      right.appendChild(statBars(tl));
      right.appendChild(treeCard());
      var cmp = compareCard();
      if (cmp) right.appendChild(cmp);
      right.appendChild(textCard('Biography 傳記 (fictional 虛構)', tl.biography));
      right.appendChild(textCard('Obituary 訃聞 (fictional 虛構)', tl.obituary));
      right.appendChild(textCard('Epilogue 尾聲', tl.epilogue));
      renderSaved();
    }

    genBtn.addEventListener('click', function () {
      state.playing = false;
      state.revealed = Infinity;
      nextBtn.disabled = true;
      var tl = generate(null, false);
      remember('Generated a fictional life for ' + tl.name + ' (seed ' +
        tl.seed + '), score ' + tl.fate.score + ', to age ' + tl.deathAge + '.');
    });
    randBtn.addEventListener('click', function () {
      seedInput.value = 'oracle-' + Math.floor(Math.random() * 1e9).toString(36);
      state.playing = false;
      state.revealed = Infinity;
      nextBtn.disabled = true;
      generate(null, false);
    });
    playBtn.addEventListener('click', function () {
      if (!active()) generate(null, false);
      state.playing = true;
      state.revealed = 0;
      nextBtn.disabled = false;
      render();
    });
    nextBtn.addEventListener('click', function () {
      var tl = active();
      if (!tl) return;
      state.revealed = Math.min(tl.deathAge, state.revealed + 1);
      if (state.revealed >= tl.deathAge) {
        state.playing = false;
        nextBtn.disabled = true;
      }
      render();
      try {
        var box = left.querySelector('.proph-years');
        if (box) box.scrollTop = box.scrollHeight;
      } catch (e) { /* scrolling is cosmetic */ }
    });
    saveBtn.addEventListener('click', function () {
      var tl = active();
      if (!tl) return;
      var saved = storageGet(SAVE_KEY) || [];
      saved.push(logic.serializeTimeline(tl));
      var ok = storageSet(SAVE_KEY, saved.slice(-24));
      remember('Saved a fictional timeline (seed ' + tl.seed + ').');
      renderSaved();
      if (!ok) {
        savedCard.appendChild(el('p', 'proph-muted',
          'Storage unavailable in this browser context; timeline not saved.'));
      }
    });
    exportBtn.addEventListener('click', function () {
      var tl = active();
      if (!tl) return;
      var text = logic.exportText(tl);
      exportCard.innerHTML = '';
      exportCard.style.display = '';
      exportCard.appendChild(el('h3', null, 'Export 匯出 (fictional 虛構)'));
      var area = document.createElement('textarea');
      area.className = 'proph-export';
      area.value = text;
      area.readOnly = true;
      exportCard.appendChild(area);
      try {
        if (root.Blob && root.URL && root.URL.createObjectURL) {
          var blob = new root.Blob([text], { type: 'text/plain;charset=utf-8' });
          var a = document.createElement('a');
          a.href = root.URL.createObjectURL(blob);
          a.download = 'prophecy-' + tl.seed + '.txt';
          a.textContent = 'Download .txt 下載';
          a.className = 'proph-btn alt small';
          exportCard.appendChild(a);
        }
      } catch (e) { /* textarea export still works */ }
    });

    generate(null, false);
    if (ctx && ctx.seed) {
      seedInput.value = String(ctx.seed);
      generate(null, false);
    }
    return function destroy() {
      host.innerHTML = '';
    };
  }

  if (WB.registerWorld) {
    WB.registerWorld({
      id: 'prophecy',
      name: 'Prophecy Engine',
      icon: '🔮',
      zh: '預言引擎',
      desc: 'A fictional future biography, year by year: forks, butterfly ' +
        'effects, branching timelines, fate stats and an obituary. ' +
        '虛構未來傳記，僅供娛樂。',
      color: '#c9a44a',
      open: open
    });
  }
  WB.logic = WB.logic || {};
  if (WB.logic.prophecy) WB.logic.prophecy.open = open;
})(typeof window !== 'undefined' ? window : globalThis);
