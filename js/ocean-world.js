// WhiskyBoss Beyond — Ocean of Data (site #1004)
// Copyright © WhiskyBoss, All Rights Reserved.
// ocean-world.js — sail a canvas ocean where each of the 1,003 real
// WhiskyBoss sites is an island (sized by category) guarded by a creature;
// currents connect the category seas. Search/filter, storms, treasure
// hunts, logbook of visited islands, minimap, day/night cycle.
// Island flavour is fictional (虛構/示意); site names/URLs are real.
// Click an island to inspect it; double-click (or the Visit button) sails
// to https://whiskyboss.github.io/<repo>/ in a new tab.
'use strict';
(function () {
  var root = (typeof window !== 'undefined' ? window : globalThis);
  var WB = root.WB || {};
  root.WB = WB;

  function logic() { return WB.logic && WB.logic.ocean; }
  function audio() { return WB.oceanAudio || null; }
  function el(tag, cls, text) {
    if (typeof WB.el === 'function') {
      try { return WB.el(tag, cls, text); } catch (e) { /* fall through */ }
    }
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }
  function soulGet(key, def) {
    try { if (WB.soul && WB.soul.get) return WB.soul.get(key, def); } catch (e) {}
    return def;
  }
  function soulSet(key, val) {
    try { if (WB.soul && WB.soul.set) WB.soul.set(key, val); } catch (e) {}
  }
  function remember(text) {
    try { if (WB.soul && WB.soul.remember) WB.soul.remember('ocean', text); } catch (e) {}
  }
  function mutate(amount, source) {
    try { if (WB.soul && WB.soul.mutate) WB.soul.mutate(amount, source || 'ocean'); } catch (e) {}
  }
  function emit(evt, data) {
    try { if (WB.bus && WB.bus.emit) WB.bus.emit(evt, data); } catch (e) {}
  }
  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var CSS = [
    '.oc-wrap{display:flex;flex-direction:column;gap:8px;height:100%;min-height:560px;color:#eaf6ff;font-family:system-ui,"Noto Sans TC",sans-serif}',
    '.oc-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.oc-title{font-size:22px;font-weight:800;margin:0}',
    '.oc-sub{opacity:.75;font-size:13px}',
    '.oc-bar{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
    '.oc-bar input[type=search]{flex:1 1 200px;padding:9px 12px;border-radius:10px;border:1px solid #2b5f7a;background:#0a2a3d;color:#eaf6ff;font-size:15px}',
    '.oc-bar select{padding:9px;border-radius:10px;border:1px solid #2b5f7a;background:#0a2a3d;color:#eaf6ff;max-width:190px}',
    '.oc-btn{padding:9px 14px;border-radius:10px;border:1px solid #2b5f7a;background:#11425e;color:#eaf6ff;cursor:pointer;font-size:14px}',
    '.oc-btn:hover{background:#17597d}.oc-btn.on{background:#f5b942;color:#3a2402;font-weight:700}',
    '.oc-main{display:flex;gap:8px;flex:1;min-height:0}',
    '.oc-stage{position:relative;flex:1;min-width:0;border-radius:14px;overflow:hidden;background:#06283d;border:1px solid #1d4e68}',
    '.oc-canvas{display:block;width:100%;height:100%;min-height:420px;cursor:grab;touch-action:none}',
    '.oc-hud{position:absolute;left:10px;top:10px;background:rgba(4,32,48,.78);border:1px solid #2b5f7a;border-radius:10px;padding:8px 12px;font-size:13px;line-height:1.65;pointer-events:none;max-width:78%}',
    '.oc-minimap{position:absolute;right:10px;bottom:10px;border:1px solid #2b5f7a;border-radius:10px;background:rgba(4,32,48,.85);cursor:pointer}',
    '.oc-side{width:340px;max-width:42vw;overflow:auto;border:1px solid #1d4e68;border-radius:14px;background:#082f45;padding:12px;font-size:14px;line-height:1.65}',
    '.oc-side h3{margin:4px 0 2px;font-size:19px}.oc-side h4{margin:14px 0 4px;color:#ffd166;font-size:14px}',
    '.oc-repo{font-family:ui-monospace,monospace;color:#8fd3f4;font-size:13px;word-break:break-all}',
    '.oc-tag{display:inline-block;border:1px solid #2b5f7a;border-radius:999px;padding:1px 10px;margin:2px 4px 2px 0;font-size:12px;background:#0a3a54}',
    '.oc-visit{display:block;text-align:center;margin:12px 0;padding:12px;border-radius:12px;background:#f5b942;color:#3a2402;font-weight:800;text-decoration:none;font-size:16px}',
    '.oc-results{max-height:240px;overflow:auto;margin-top:6px}',
    '.oc-result{display:block;width:100%;text-align:left;padding:8px 10px;margin:4px 0;border-radius:10px;border:1px solid #1d4e68;background:#0a3a54;color:#eaf6ff;cursor:pointer;font-size:14px}',
    '.oc-result:hover{border-color:#f5b942}',
    '.oc-kv{display:flex;justify-content:space-between;gap:12px;border-bottom:1px dashed rgba(143,211,244,.25);padding:3px 0}',
    '.oc-kv b{font-weight:600;text-align:right}',
    '.oc-clue{background:#0a3a54;border-left:3px solid #f5b942;border-radius:6px;padding:8px 10px;margin:6px 0}',
    '.oc-note{opacity:.72;font-size:12px;line-height:1.6}',
    '.oc-ach{font-size:13px;padding:3px 0}.oc-ach.locked{opacity:.45}',
    '@media(max-width:820px){.oc-main{flex-direction:column}.oc-side{width:auto;max-width:none;max-height:46vh}}'
  ].join('\n');

  function open(container, ctx) {
    var L = logic();
    container.innerHTML = '';
    var style = el('style', null, CSS);
    container.appendChild(style);
    var wrap = el('div', 'oc-wrap');
    container.appendChild(wrap);
    if (!L || !WB.oceanData || !WB.oceanData.sites) {
      wrap.appendChild(el('p', null, '🌊 Ocean of Data 資料載入中… (data files not loaded yet)'));
      return function () {};
    }
    var ix = L.buildIndex();
    var destroyed = false, raf = 0, lastTs = 0;

    // ---- persistent state via soul (wb: prefix handled by core) ----
    var visited = soulGet('ocean:visited', {}) || {};
    if (typeof visited !== 'object') visited = {};
    var huntsDone = soulGet('ocean:huntsDone', 0) || 0;
    var gold = soulGet('ocean:gold', 0) || 0;
    function persist() {
      soulSet('ocean:visited', visited);
      soulSet('ocean:huntsDone', huntsDone);
      soulSet('ocean:gold', gold);
    }

    // ---- header / toolbar ----
    var head = el('div', 'oc-head');
    head.appendChild(el('h2', 'oc-title', '🌊 Ocean of Data 資料之海'));
    head.appendChild(el('span', 'oc-sub',
      ix.entries.length + ' 個真實網站 = ' + ix.entries.length + ' 座島 · ' +
      ix.cats.length + ' 片分類海域 · 島嶼風味為虛構/示意，網站與連結為真實'));
    wrap.appendChild(head);

    var bar = el('div', 'oc-bar');
    var searchInput = el('input'); searchInput.type = 'search';
    searchInput.placeholder = '🔍 搜尋島嶼 / 網站 / 守護獸 / 設施…';
    searchInput.setAttribute('aria-label', '搜尋島嶼');
    var catSelect = el('select'); catSelect.setAttribute('aria-label', '分類海域');
    var allOpt = el('option', null, '全部海域'); allOpt.value = '全部';
    catSelect.appendChild(allOpt);
    L.categories().forEach(function (c) {
      var o = el('option', null, c.cat + '（' + c.count + '）');
      o.value = c.cat; catSelect.appendChild(o);
    });
    var huntBtn = el('button', 'oc-btn', '🗺️ 尋寶');
    var dailyBtn = el('button', 'oc-btn', '📅 每日尋寶');
    var logBtn = el('button', 'oc-btn', '📖 航海日誌');
    var randomBtn = el('button', 'oc-btn', '🎲 隨機島');
    var soundBtn = el('button', 'oc-btn', '🔊 海浪聲');
    var timeBtn = el('button', 'oc-btn', '🌗 晝夜');
    [searchInput, catSelect, huntBtn, dailyBtn, logBtn, randomBtn, timeBtn, soundBtn]
      .forEach(function (n) { bar.appendChild(n); });
    wrap.appendChild(bar);
    var resultsBox = el('div', 'oc-results');
    wrap.appendChild(resultsBox);

    var main = el('div', 'oc-main');
    var stage = el('div', 'oc-stage');
    var canvas = el('canvas', 'oc-canvas');
    var hud = el('div', 'oc-hud');
    var minimap = el('canvas', 'oc-minimap');
    minimap.width = 168; minimap.height = 168;
    stage.appendChild(canvas); stage.appendChild(hud); stage.appendChild(minimap);
    var side = el('aside', 'oc-side');
    main.appendChild(stage); main.appendChild(side);
    wrap.appendChild(main);
    wrap.appendChild(el('p', 'oc-note',
      '操作：WASD/方向鍵航行 · 拖曳平移 · 滾輪縮放 · 點島查看 · 雙擊島或按「造訪網站」開啟真實網站 · ' +
      '靠近島嶼減速即可靠港並記入日誌 · 洋流連接各分類海域，會推動你的船 · 風暴會損傷船體。'));

    var g = null, mg = null;
    try { g = canvas.getContext && canvas.getContext('2d'); } catch (e) { g = null; }
    try { mg = minimap.getContext && minimap.getContext('2d'); } catch (e) { mg = null; }

    // ---- world state ----
    var flagship = L.get('whiskybosspad') || ix.entries[0];
    var ship = L.newShip(flagship.x + 260, flagship.y + 180);
    var cam = { x: ship.x, y: ship.y, zoom: 0.55 };
    var keys = {}, drag = null, sailTarget = null;
    var selected = flagship, hunt = null, routePlan = null;
    var hour = 10.5, autoTime = true, month = new Date().getMonth() + 1;
    var storms = L.generateStorms('ocean-' + new Date().toDateString(), 7, month);
    var particles = [];
    for (var pi = 0; pi < 220; pi++) {
      particles.push({ x: Math.random() * ix.worldSize, y: Math.random() * ix.worldSize,
                       life: Math.random() * 8 });
    }
    var dockedRepo = null, soundOn = false, stormWarned = 0;

    function viewSize() {
      var w = canvas.clientWidth || 900, h = canvas.clientHeight || 560;
      return { w: w, h: h };
    }
    function resize() {
      var vs = viewSize(), dpr = Math.min(2, root.devicePixelRatio || 1);
      canvas.width = Math.max(300, Math.floor(vs.w * dpr));
      canvas.height = Math.max(300, Math.floor(vs.h * dpr));
    }
    resize();
    if (root.addEventListener) root.addEventListener('resize', resize);

    function worldToScreen(x, y) {
      var vs = viewSize();
      return { x: (x - cam.x) * cam.zoom + vs.w / 2, y: (y - cam.y) * cam.zoom + vs.h / 2 };
    }
    function screenToWorld(sx, sy) {
      var vs = viewSize();
      return { x: (sx - vs.w / 2) / cam.zoom + cam.x, y: (sy - vs.h / 2) / cam.zoom + cam.y };
    }
    function flyTo(entry, zoom) {
      if (!entry) return;
      cam.x = entry.x; cam.y = entry.y;
      if (zoom) cam.zoom = zoom;
      sailTarget = { x: entry.x + entry.r + 70, y: entry.y + entry.r + 40, repo: entry.repo };
    }

    // ---- side panel renderers ----
    function kv(label, value) {
      return '<div class="oc-kv"><span>' + esc(label) + '</span><b>' + esc(value) + '</b></div>';
    }
    function showIsland(entry) {
      selected = entry;
      if (!entry) { side.innerHTML = '<p>點一座島查看詳情。</p>'; return; }
      var i = entry.island, c = entry.creature, lo = entry.lore, r = entry.region;
      var fc = L.forecast(entry.cat, month);
      var html = '';
      html += '<div style="font-size:44px;line-height:1">' + esc(entry.emoji) + '</div>';
      html += '<h3>' + esc(entry.title) + (visited[entry.repo] ? ' ✅' : '') + '</h3>';
      html += '<div class="oc-repo">' + esc(entry.repo) + '</div>';
      html += '<p>' + esc(entry.desc) + '</p>';
      html += '<span class="oc-tag">' + esc(r ? r.sea : entry.cat) + '</span>';
      html += '<span class="oc-tag">' + esc(entry.cat) + '海域 ' + ix.catCount[entry.cat] + ' 島</span>';
      html += '<a class="oc-visit" target="_blank" rel="noopener" href="' + esc(entry.url) +
              '">⛵ 造訪網站 Visit</a>';
      html += '<div class="oc-bar">' +
        '<button class="oc-btn" data-act="sail">🧭 航向此島</button>' +
        '<button class="oc-btn" data-act="route">🗺️ 規劃航線</button>' +
        '<button class="oc-btn" data-act="call">🐚 聽守護獸叫聲</button>' +
        '<button class="oc-btn" data-act="anthem">🎵 海域之歌</button></div>';
      if (routePlan && routePlan.to === entry.repo) {
        html += '<h4>航線（示意）</h4>' + kv('停靠島嶼', routePlan.plan.path.length + ' 座') +
          kv('總距離', routePlan.plan.totalDist + ' 海里（示意）') +
          kv('預估天數', routePlan.plan.totalDays + ' 天') +
          kv('最高危險度', routePlan.plan.maxDanger + ' / 100') +
          '<p class="oc-note">' + routePlan.plan.path.map(esc).join(' → ') + '</p>';
      }
      html += '<h4>🏝️ 島嶼（虛構/示意）</h4>';
      html += kv('地形', i.terrain) + kv('海灘', i.beach) + kv('氣候', i.climate) +
        kv('最高點', i.elev + ' m') + kv('土壤', i.soil) + kv('淡水', i.freshwater) +
        kv('特產資源', i.resource) + kv('地標', i.landmark) + kv('建島年代', i.era) +
        kv('人口（虛構）', i.population) + kv('座右銘', i.motto) +
        kv('港口', i.harbor + ' · 水深 ' + i.harborDepth + ' m · ' + i.docks + ' 個泊位') +
        kv('錨泊', i.anchorage) + kv('靠港費/晚', L.harborFee(entry, 1) + ' 金幣（示意）') +
        kv('燈塔', '週期 ' + i.beaconPeriod + ' 秒') + kv('礁石覆蓋', i.reef + '%') +
        kv('目前潮高', L.tideHeight(entry, hour) + ' m') + kv('危險', i.hazard);
      html += '<p>🌿 ' + i.flora.map(esc).join('、') + '<br>🦀 ' + i.fauna.map(esc).join('、') + '</p>';
      html += '<h4>🐙 守護獸（虛構）</h4>';
      html += kv('名字', c.name) + kv('物種', c.species) + kv('稀有度', c.rarity) +
        kv('體長', c.size + ' m') + kv('性情', c.temper) + kv('泳速', c.speed + ' km/h') +
        kv('棲息', c.habitat + ' · 水深 ' + c.depth + ' m') + kv('食性', c.diet) +
        kv('弱點', c.weakness) + kv('贈禮', c.gift) +
        kv('相遇機率（現在）', Math.round(L.encounterChance(entry, hour, 0) * 100) + '%');
      html += '<h4>🏪 港口設施（虛構）</h4>';
      entry.facilities.list.forEach(function (f) {
        html += kv(f.type + '「' + f.name + '」',
          '★'.repeat(f.level) + ' ' + f.open + ':00–' + f.close + ':00 · ' + f.price + ' 金幣');
      });
      html += '<h4>📜 島嶼誌（虛構）</h4>';
      html += '<p>' + esc(lo.arrival) + '</p>';
      html += kv('習俗', lo.custom) + kv('節慶', lo.festival) + kv('出口', lo.export) +
        kv('問候語', lo.greeting) + kv('警告', lo.warning) + kv('島歌', lo.song);
      if (fc) {
        html += '<h4>🌦️ 本月海況（示意）</h4>';
        html += kv('海域', fc.sea) + kv('氣溫', fc.temp + ' °C') + kv('雨量', fc.rain + ' mm') +
          kv('風', fc.windCompass + '風 ' + fc.windSpeed + ' km/h') +
          kv('海況', fc.seaState) + kv('風暴機率', Math.round(fc.stormChance * 100) + '%');
      }
      if (hunt && !hunt.solved) {
        html += '<h4>🗺️ 尋寶進行中</h4><p class="oc-note">用下方按鈕猜這座島是不是寶藏島。</p>' +
          '<button class="oc-btn" data-act="guess">⛏️ 猜這座島</button>';
      }
      side.innerHTML = html;
      Array.prototype.forEach.call(side.querySelectorAll('[data-act]'), function (btn) {
        btn.addEventListener('click', function () { islandAction(btn.getAttribute('data-act'), entry); });
      });
    }
    function islandAction(act, entry) {
      var A = audio();
      if (act === 'sail') { flyTo(entry); }
      else if (act === 'route') {
        var from = L.nearest(ship.x, ship.y, 1)[0];
        var plan = from ? L.planRoute(from.entry.repo, entry.repo, { avoidDanger: true }) : null;
        routePlan = plan ? { to: entry.repo, plan: plan } : null;
        showIsland(entry);
      } else if (act === 'call') { if (A) A.creatureCall(entry.creature); }
      else if (act === 'anthem') { if (A) A.regionAnthem(entry.region); }
      else if (act === 'guess') { guessIsland(entry); }
    }
    function showLogbook() {
      var stats = L.logbookStats(visited, huntsDone);
      var achs = L.evaluateAchievements(visited, huntsDone);
      var unlocked = achs.filter(function (a) { return a.unlocked; });
      var html = '<h3>📖 航海日誌 Logbook</h3>';
      html += kv('已造訪島嶼', stats.seen + ' / ' + stats.total + '（' + stats.percent + '%）') +
        kv('完成尋寶', huntsDone + ' 次') + kv('金幣（示意）', gold) +
        kv('成就點數', L.achievementPoints(visited, huntsDone)) +
        kv('已征服海域', stats.seasComplete.length + ' / ' + ix.cats.length);
      html += '<h4>各海域進度</h4>';
      ix.cats.forEach(function (c) {
        var s = stats.byCat[c];
        if (s.seen > 0) html += kv(c, s.seen + ' / ' + s.total);
      });
      if (!stats.seen) html += '<p class="oc-note">尚未靠港任何島嶼。航向一座島、減速靠港即可記錄。</p>';
      html += '<h4>🏆 成就（' + unlocked.length + ' / ' + achs.length + '）</h4>';
      achs.slice().sort(function (a, b) {
        return (b.unlocked - a.unlocked) || (b.progress / b.target - a.progress / a.target);
      }).slice(0, 40).forEach(function (a) {
        html += '<div class="oc-ach' + (a.unlocked ? '' : ' locked') + '">' +
          (a.unlocked ? '🏆' : '🔒') + ' ' + esc(a.name) + ' · ' + a.progress + '/' + a.target +
          ' · ' + a.points + ' 點</div>';
      });
      html += '<h4>最近造訪</h4>';
      var recent = Object.keys(visited).sort(function (a, b) { return visited[b] - visited[a]; }).slice(0, 15);
      if (!recent.length) html += '<p class="oc-note">（尚無）</p>';
      recent.forEach(function (repo) {
        var e = L.get(repo);
        if (e) html += '<button class="oc-result" data-repo="' + esc(repo) + '">' +
          esc(e.emoji) + ' ' + esc(e.title) + ' · ' + esc(e.cat) + '</button>';
      });
      side.innerHTML = html;
      Array.prototype.forEach.call(side.querySelectorAll('[data-repo]'), function (btn) {
        btn.addEventListener('click', function () {
          var e = L.get(btn.getAttribute('data-repo'));
          if (e) { flyTo(e, 0.8); showIsland(e); }
        });
      });
    }
    function showHunt() {
      if (!hunt) { showIsland(selected); return; }
      var html = '<h3>🗺️ 尋寶 Treasure Hunt</h3>';
      html += kv('難度', '★'.repeat(hunt.difficulty)) + kv('獎賞', hunt.reward + ' 金幣（示意）') +
        kv('已猜', hunt.guesses + ' 次') + kv('寶箱', hunt.chest);
      hunt.clues.slice(0, hunt.revealed).forEach(function (clue, i) {
        html += '<div class="oc-clue">線索 ' + (i + 1) + '：' + esc(clue) + '</div>';
      });
      if (hunt.revealed >= 3) html += '<div class="oc-clue">挖掘提示：' + esc(hunt.digHint) + '</div>';
      if (hunt.solved) {
        var t = L.get(hunt.target);
        html += '<p>🎉 找到寶藏！得分 ' + hunt.score + '，寶藏島是「' + esc(t.title) + '」。</p>' +
          '<a class="oc-visit" target="_blank" rel="noopener" href="' + esc(t.url) + '">⛵ 造訪寶藏島網站</a>';
      } else {
        html += '<p class="oc-note">搜尋或點選你認為的島，在島嶼面板按「猜這座島」；或直接航行到島上挖掘點附近。</p>' +
          '<div class="oc-bar"><button class="oc-btn" data-h="reveal">🔎 更多線索</button>' +
          '<button class="oc-btn" data-h="giveup">🏳️ 放棄並揭曉</button></div>' +
          '<p class="oc-note" id="oc-hunt-msg"></p>';
      }
      side.innerHTML = html;
      Array.prototype.forEach.call(side.querySelectorAll('[data-h]'), function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.getAttribute('data-h');
          if (act === 'reveal') { L.revealClue(hunt); showHunt(); }
          else if (act === 'giveup') {
            hunt.solved = true; hunt.score = 0;
            var t = L.get(hunt.target); if (t) flyTo(t, 0.8);
            showHunt();
          }
        });
      });
    }
    function startHunt(daily) {
      var today = new Date().toISOString().slice(0, 10);
      hunt = daily ? L.dailyHunt(today)
                   : L.generateHunt('hunt-' + Date.now() + '-' + Math.random());
      remember('開始' + (daily ? '每日' : '') + '尋寶（難度 ' + hunt.difficulty + '）');
      showHunt();
    }
    function guessIsland(entry) {
      if (!hunt || hunt.solved) return;
      var res = L.guessHunt(hunt, entry.repo);
      if (res.correct) {
        huntsDone++; gold += res.score; persist();
        mutate(3, 'ocean-hunt');
        remember('尋寶成功：' + entry.title + '（+' + res.score + '）');
        emit('ocean:hunt-solved', { repo: entry.repo, score: res.score });
        var A = audio(); if (A) A.treasureFanfare();
        showHunt();
      } else {
        showHunt();
        var msg = side.querySelector('#oc-hunt-msg');
        if (msg) msg.textContent = '❌ 不是「' + entry.title + '」。' + res.hint +
          '（距離約 ' + res.distance + ' 海里，方位 ' + res.bearing + '°）';
      }
    }

    // ---- search UI ----
    function runSearch() {
      var q = searchInput.value, cat = catSelect.value;
      if (!q.trim() && cat === '全部') { resultsBox.innerHTML = ''; return; }
      var found = L.search(q, { cat: cat, limit: 30 });
      resultsBox.innerHTML = '';
      var label = el('div', 'oc-note', '找到 ' + found.length + ' 座島（點選航向該島）：');
      resultsBox.appendChild(label);
      found.forEach(function (e) {
        var b = el('button', 'oc-result',
          e.emoji + ' ' + e.title + ' · ' + e.cat + ' · ' + e.repo +
          (visited[e.repo] ? ' ✅' : ''));
        b.addEventListener('click', function () { flyTo(e, 0.85); showIsland(e); });
        resultsBox.appendChild(b);
      });
      if (hunt && !hunt.solved && found.length) {
        var note = el('div', 'oc-note', '尋寶中：點島後在面板按「猜這座島」。');
        resultsBox.appendChild(note);
      }
    }
    searchInput.addEventListener('input', runSearch);
    catSelect.addEventListener('change', function () {
      runSearch();
      var region = ix.regions[catSelect.value];
      if (region) { cam.x = region.cx; cam.y = region.cy; cam.zoom = 0.32; }
    });
    huntBtn.addEventListener('click', function () { startHunt(false); });
    dailyBtn.addEventListener('click', function () { startHunt(true); });
    logBtn.addEventListener('click', showLogbook);
    randomBtn.addEventListener('click', function () {
      var e = L.randomSite(Date.now() + Math.random());
      flyTo(e, 0.85); showIsland(e);
    });
    timeBtn.addEventListener('click', function () {
      hour = (hour + 3) % 24;
      timeBtn.textContent = '🌗 ' + L.dayNight(hour).phase;
    });
    soundBtn.addEventListener('click', function () {
      var A = audio(); if (!A) return;
      soundOn = !soundOn;
      if (soundOn) { A.startWaves(); soundBtn.classList.add('on'); }
      else { A.stopWaves(); soundBtn.classList.remove('on'); }
    });

    // ---- input: keys, drag, wheel, click/double-click, minimap ----
    function onKey(down) {
      return function (ev) {
        var k = String(ev.key || '').toLowerCase();
        if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].indexOf(k) >= 0 &&
            document.activeElement === canvas) ev.preventDefault();
        keys[k] = down;
        if (down && k === 'enter' && selected) {
          try { root.open(selected.url, '_blank', 'noopener'); } catch (e) {}
        }
      };
    }
    var keyDown = onKey(true), keyUp = onKey(false);
    if (document.addEventListener) {
      document.addEventListener('keydown', keyDown);
      document.addEventListener('keyup', keyUp);
    }
    canvas.tabIndex = 0;
    function canvasPos(ev) {
      var rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect()
                                              : { left: 0, top: 0 };
      return { x: (ev.clientX || 0) - rect.left, y: (ev.clientY || 0) - rect.top };
    }
    canvas.addEventListener('pointerdown', function (ev) {
      var p = canvasPos(ev);
      drag = { sx: p.x, sy: p.y, camX: cam.x, camY: cam.y, moved: false };
      sailTarget = null;
      if (canvas.setPointerCapture && ev.pointerId !== undefined) {
        try { canvas.setPointerCapture(ev.pointerId); } catch (e) {}
      }
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (!drag) return;
      var p = canvasPos(ev);
      var dx = p.x - drag.sx, dy = p.y - drag.sy;
      if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
      cam.x = drag.camX - dx / cam.zoom;
      cam.y = drag.camY - dy / cam.zoom;
    });
    canvas.addEventListener('pointerup', function (ev) {
      var wasDrag = drag && drag.moved;
      drag = null;
      if (wasDrag) return;
      var p = canvasPos(ev), w = screenToWorld(p.x, p.y);
      var hit = L.islandAt(w.x, w.y, 26 / cam.zoom);
      if (hit) showIsland(hit);
      else sailTarget = { x: w.x, y: w.y, repo: null };
    });
    canvas.addEventListener('dblclick', function (ev) {
      var p = canvasPos(ev), w = screenToWorld(p.x, p.y);
      var hit = L.islandAt(w.x, w.y, 26 / cam.zoom);
      if (hit) {
        showIsland(hit);
        try { root.open(hit.url, '_blank', 'noopener'); } catch (e) {}
      }
    });
    canvas.addEventListener('wheel', function (ev) {
      if (ev.preventDefault) ev.preventDefault();
      var factor = ev.deltaY < 0 ? 1.14 : 0.88;
      cam.zoom = L.clamp(cam.zoom * factor, 0.05, 2.4);
    }, { passive: false });
    minimap.addEventListener('click', function (ev) {
      var rect = minimap.getBoundingClientRect ? minimap.getBoundingClientRect()
                                                : { left: 0, top: 0 };
      var w = L.mapToWorld((ev.clientX || 0) - rect.left,
                           (ev.clientY || 0) - rect.top, minimap.width, minimap.height);
      cam.x = w.x; cam.y = w.y;
      sailTarget = { x: w.x, y: w.y, repo: null };
    });

    // ---- docking / logbook writes ----
    function onDock(entry) {
      var first = !visited[entry.repo];
      visited[entry.repo] = Date.now();
      persist();
      if (first) {
        mutate(1, 'ocean-dock');
        remember('靠港 ' + entry.title + '（' + entry.cat + '海域）：' +
                 (entry.lore ? entry.lore.greeting : ''));
        emit('ocean:dock', { repo: entry.repo, first: true });
        var A = audio(); if (A) A.beaconChime(entry);
        if (WB.soul && WB.soul.profile && WB.soul.profile.tastes) {
          var tastes = WB.soul.profile.tastes;
          tastes['ocean:' + entry.cat] = (tastes['ocean:' + entry.cat] || 0) + 1;
        }
      }
      if (hunt && !hunt.solved && L.digCheck(hunt, ship.x, ship.y, 130)) {
        guessIsland(L.get(hunt.target));
      }
      showIsland(entry);
    }

    // ---- drawing ----
    var TERRAIN_COLORS = {
      '火山島': '#8a5a44', '珊瑚環礁': '#e8d8a8', '石灰岩台地': '#cfc7a8',
      '花崗岩丘陵': '#9aa38f', '沙洲平原': '#ecd9a0', '玄武岩峭壁': '#5d5d66',
      '潟湖島': '#a8d8b8', '森林山丘': '#5d8a4f', '梯田斜坡': '#86b364',
      '熔岩平原': '#6e4a3a', '貝殼沙島': '#f0e2c4', '霧林高地': '#6f9a7d'
    };
    function draw(now) {
      if (!g) return;
      var vs = viewSize();
      var dpr = canvas.width / Math.max(1, vs.w);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var dn = L.dayNight(hour);
      var grad = g.createLinearGradient(0, 0, 0, vs.h);
      var deep = dn.isNight ? '#041e30' : '#0a4a6e';
      var shallow = dn.isNight ? '#07304a' : '#12719e';
      grad.addColorStop(0, shallow); grad.addColorStop(1, deep);
      g.fillStyle = grad; g.fillRect(0, 0, vs.w, vs.h);
      var view = { x: cam.x, y: cam.y, w: vs.w / cam.zoom + 300, h: vs.h / cam.zoom + 300 };

      // region sea labels + current links between category seas
      g.save();
      L.currentLinks().forEach(function (link) {
        var a = worldToScreen(link.from.cx, link.from.cy);
        var b = worldToScreen(link.to.cx, link.to.cy);
        if ((a.x < -80 || a.x > vs.w + 80 || a.y < -80 || a.y > vs.h + 80) &&
            (b.x < -80 || b.x > vs.w + 80 || b.y < -80 || b.y > vs.h + 80)) return;
        g.strokeStyle = 'rgba(143,211,244,0.20)';
        g.lineWidth = 1 + link.speed;
        g.setLineDash([7, 9]);
        g.lineDashOffset = -now / 90;
        g.beginPath(); g.moveTo(a.x, a.y);
        var mx = (a.x + b.x) / 2 + (b.y - a.y) * 0.12;
        var my = (a.y + b.y) / 2 - (b.x - a.x) * 0.12;
        g.quadraticCurveTo(mx, my, b.x, b.y); g.stroke();
      });
      g.setLineDash([]);
      if (cam.zoom < 0.75) {
        g.font = '600 13px system-ui,"Noto Sans TC",sans-serif';
        g.textAlign = 'center';
        Object.keys(ix.regions).forEach(function (c) {
          var r = ix.regions[c], p = worldToScreen(r.cx, r.cy);
          if (p.x < -120 || p.x > vs.w + 120 || p.y < -40 || p.y > vs.h + 40) return;
          g.fillStyle = 'rgba(234,246,255,0.55)';
          g.fillText(r.sea + '（' + r.count + '）', p.x, p.y - 66 * cam.zoom - 8);
        });
      }
      g.restore();

      // current particles drift with the vector field
      g.fillStyle = 'rgba(190,235,255,0.5)';
      particles.forEach(function (pt) {
        var cur = L.currentAt(pt.x, pt.y, now);
        pt.x += cur.vx * 1.6; pt.y += cur.vy * 1.6; pt.life -= 0.016;
        if (pt.life <= 0 || pt.x < 0 || pt.y < 0 ||
            pt.x > ix.worldSize || pt.y > ix.worldSize) {
          pt.x = cam.x + (Math.random() - 0.5) * view.w;
          pt.y = cam.y + (Math.random() - 0.5) * view.h;
          pt.life = 4 + Math.random() * 6;
        }
        var p = worldToScreen(pt.x, pt.y);
        if (p.x < 0 || p.x > vs.w || p.y < 0 || p.y > vs.h) return;
        g.fillRect(p.x, p.y, 2.4, 2.4);
      });

      // route plan polyline
      if (routePlan && routePlan.plan) {
        g.strokeStyle = 'rgba(245,185,66,0.85)'; g.lineWidth = 2.4;
        g.setLineDash([10, 7]); g.beginPath();
        routePlan.plan.path.forEach(function (repo, i) {
          var e = L.get(repo); if (!e) return;
          var p = worldToScreen(e.x, e.y);
          if (i === 0) g.moveTo(p.x, p.y); else g.lineTo(p.x, p.y);
        });
        g.stroke(); g.setLineDash([]);
      }

      // islands + guardian creatures
      var visible = L.inViewport(view);
      visible.forEach(function (e) {
        var p = worldToScreen(e.x, e.y);
        var rPx = Math.max(3, e.r * cam.zoom);
        // reef / shallows ring
        g.beginPath();
        g.fillStyle = 'rgba(120,220,230,' + (0.10 + e.island.reef / 500) + ')';
        g.arc(p.x, p.y, rPx * 1.45, 0, Math.PI * 2); g.fill();
        // landmass with a wobbled coastline seeded by repo
        var seed = L.hash(e.repo);
        g.beginPath();
        for (var a = 0; a <= 14; a++) {
          var ang = a / 14 * Math.PI * 2;
          var wob = 0.82 + ((seed >> (a % 12)) & 7) / 22;
          var px = p.x + Math.cos(ang) * rPx * wob;
          var py = p.y + Math.sin(ang) * rPx * wob * 0.86;
          if (a === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.closePath();
        g.fillStyle = TERRAIN_COLORS[e.island.terrain] || '#7fae6d';
        g.fill();
        g.strokeStyle = e.region ? e.region.color : '#ffffff';
        g.lineWidth = selected && selected.repo === e.repo ? 3 : 1.4;
        g.stroke();
        // peak
        g.beginPath();
        g.fillStyle = 'rgba(255,255,255,0.35)';
        g.arc(p.x - rPx * 0.18, p.y - rPx * 0.2,
              Math.max(1.5, rPx * Math.min(0.4, e.island.elev / 2600)), 0, Math.PI * 2);
        g.fill();
        // beacon flash at dusk/night
        if (dn.beaconVisible && L.beaconOn(e, now / 1000)) {
          g.beginPath();
          g.fillStyle = e.island.beaconColor;
          g.globalAlpha = 0.85;
          g.arc(p.x, p.y - rPx * 0.55, Math.max(2, rPx * 0.14), 0, Math.PI * 2);
          g.fill(); g.globalAlpha = 1;
        }
        if (rPx > 13) {
          g.font = Math.min(30, rPx * 0.95) + 'px system-ui';
          g.textAlign = 'center'; g.textBaseline = 'middle';
          g.fillText(e.emoji, p.x, p.y);
        }
        if (visited[e.repo]) {
          g.font = '11px system-ui'; g.fillStyle = '#a7f3c9';
          g.fillText('✅', p.x + rPx * 0.8, p.y - rPx * 0.8);
        }
        if (cam.zoom > 0.42 && rPx > 16) {
          g.font = '12px system-ui,"Noto Sans TC",sans-serif';
          g.fillStyle = 'rgba(234,246,255,0.92)';
          g.fillText(e.title, p.x, p.y + rPx + 13);
        }
        // guardian creature orbiting its island
        if (cam.zoom > 0.3 && e.creature) {
          var orb = L.creatureOrbit(e, now / 1000);
          var cp = worldToScreen(orb.x, orb.y);
          g.beginPath();
          g.fillStyle = e.creature.rarity === '傳說' ? 'rgba(255,209,102,0.95)'
                      : e.creature.rarity === '稀有' ? 'rgba(190,160,255,0.9)'
                      : 'rgba(160,225,255,0.75)';
          g.arc(cp.x, cp.y, Math.max(2, Math.min(9, e.creature.size * cam.zoom * 0.5)),
                0, Math.PI * 2);
          g.fill();
        }
        // treasure dig marker once hunt is solved / revealed fully near target
        if (hunt && hunt.solved && hunt.target === e.repo) {
          g.font = '20px system-ui'; g.fillText('💰', p.x, p.y - rPx - 12);
        }
      });

      // storms
      storms.forEach(function (s) {
        var p = worldToScreen(s.x, s.y), rPx = s.radius * cam.zoom;
        if (p.x + rPx < 0 || p.x - rPx > vs.w || p.y + rPx < 0 || p.y - rPx > vs.h) return;
        var sg = g.createRadialGradient(p.x, p.y, rPx * 0.1, p.x, p.y, rPx);
        sg.addColorStop(0, 'rgba(30,36,60,' + (0.35 + s.intensity * 0.4) + ')');
        sg.addColorStop(1, 'rgba(30,36,60,0)');
        g.fillStyle = sg;
        g.beginPath(); g.arc(p.x, p.y, rPx, 0, Math.PI * 2); g.fill();
        g.font = Math.max(16, rPx * 0.3) + 'px system-ui';
        g.textAlign = 'center';
        g.fillText('⛈️', p.x, p.y);
        // rain streaks inside the storm
        g.strokeStyle = 'rgba(190,225,255,0.45)'; g.lineWidth = 1;
        g.beginPath();
        for (var ri = 0; ri < 26; ri++) {
          var rx = p.x + Math.sin(now / 130 + ri * 2.7) * rPx * 0.7;
          var ry = p.y + ((now / 7 + ri * 53) % Math.max(20, rPx * 1.2)) - rPx * 0.6;
          g.moveTo(rx, ry); g.lineTo(rx - 4, ry + 11);
        }
        g.stroke();
      });

      // ship
      var sp = worldToScreen(ship.x, ship.y);
      g.save();
      g.translate(sp.x, sp.y);
      g.rotate(ship.heading * Math.PI / 180);
      g.font = '30px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('⛵', 0, 0);
      g.restore();
      if (sailTarget) {
        var tp = worldToScreen(sailTarget.x, sailTarget.y);
        g.strokeStyle = 'rgba(245,185,66,0.8)'; g.lineWidth = 1.6;
        g.beginPath(); g.arc(tp.x, tp.y, 12 + Math.sin(now / 240) * 3, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.moveTo(sp.x, sp.y); g.lineTo(tp.x, tp.y);
        g.strokeStyle = 'rgba(245,185,66,0.35)'; g.stroke();
      }

      // night overlay + stars
      if (dn.darkness > 0.02) {
        g.fillStyle = 'rgba(2,10,34,' + (dn.darkness * 0.72) + ')';
        g.fillRect(0, 0, vs.w, vs.h);
        g.fillStyle = 'rgba(255,255,255,' + Math.min(0.9, dn.darkness) + ')';
        for (var si = 0; si < 90; si++) {
          var sx = (L.hash('star' + si) % 1000) / 1000 * vs.w;
          var sy = (L.hash('starY' + si) % 1000) / 1000 * vs.h * 0.7;
          g.fillRect(sx, sy, 1.6, 1.6);
        }
        g.font = '30px system-ui'; g.textAlign = 'right';
        g.fillText(dn.isNight ? '🌙' : '🌅', vs.w - 14, 36);
      } else {
        g.font = '30px system-ui'; g.textAlign = 'right';
        g.fillText('☀️', vs.w - 14, 36);
      }
      drawMinimap();
    }
    function drawMinimap() {
      if (!mg) return;
      var w = minimap.width, h = minimap.height;
      mg.fillStyle = '#06283d'; mg.fillRect(0, 0, w, h);
      ix.entries.forEach(function (e) {
        var p = L.worldToMap(e.x, e.y, w, h);
        mg.fillStyle = visited[e.repo] ? '#a7f3c9'
                     : (e.region ? e.region.color : '#8fd3f4');
        mg.fillRect(p.x, p.y, e.cat === '旗艦' ? 3 : 1.6, e.cat === '旗艦' ? 3 : 1.6);
      });
      storms.forEach(function (s) {
        var p = L.worldToMap(s.x, s.y, w, h);
        mg.fillStyle = 'rgba(255,120,120,0.8)';
        mg.beginPath(); mg.arc(p.x, p.y, 3 + s.intensity * 4, 0, Math.PI * 2); mg.fill();
      });
      var sp = L.worldToMap(ship.x, ship.y, w, h);
      mg.fillStyle = '#ffffff';
      mg.beginPath(); mg.arc(sp.x, sp.y, 3.4, 0, Math.PI * 2); mg.fill();
      mg.strokeStyle = '#f5b942'; mg.stroke();
      var vs = viewSize();
      var tl = L.worldToMap(cam.x - vs.w / cam.zoom / 2, cam.y - vs.h / cam.zoom / 2, w, h);
      var br = L.worldToMap(cam.x + vs.w / cam.zoom / 2, cam.y + vs.h / cam.zoom / 2, w, h);
      mg.strokeStyle = 'rgba(255,255,255,0.55)'; mg.lineWidth = 1;
      mg.strokeRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y);
    }
    function updateHud() {
      var region = L.regionAt(ship.x, ship.y);
      var dn = L.dayNight(hour);
      var stormHit = L.stormAt(storms, ship.x, ship.y);
      var stats = L.logbookStats(visited, huntsDone);
      var fc = region ? L.forecast(region.cat, month) : null;
      hud.innerHTML =
        '🧭 ' + esc(region ? region.sea : '') + ' · ' + dn.phase + ' ' +
        String(Math.floor(hour)).padStart(2, '0') + ':' +
        String(Math.floor((hour % 1) * 60)).padStart(2, '0') + '<br>' +
        '⛵ 航向 ' + Math.round(ship.heading) + '°（' + L.compassName(ship.heading) + '）· 速度 ' +
        Math.round(Math.abs(ship.speed)) + ' · 船體 ' + Math.round(ship.hull) + '%<br>' +
        '📖 已造訪 ' + stats.seen + '/' + stats.total + ' 島 · 💰 ' + gold +
        (fc ? '<br>🌦️ ' + esc(fc.seaState) + ' · ' + esc(fc.windCompass) + '風 ' + fc.windSpeed + ' km/h' : '') +
        (stormHit ? '<br>⛈️ 風暴中！強度 ' + Math.round(stormHit.intensity * 100) + '%，船體受損' : '') +
        (ship.dockedAt ? '<br>⚓ 已靠港：' + esc((L.get(ship.dockedAt) || {}).title || '') : '');
    }

    // ---- main loop ----
    function frame(ts) {
      if (destroyed) return;
      var dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
      lastTs = ts;
      if (autoTime) hour = (hour + dt * 0.55) % 24; // full day ≈ 44 s
      var input = { turn: 0, throttle: 0 };
      if (keys['a'] || keys['arrowleft']) input.turn -= 1;
      if (keys['d'] || keys['arrowright']) input.turn += 1;
      if (keys['w'] || keys['arrowup']) input.throttle += 1;
      if (keys['s'] || keys['arrowdown']) input.throttle -= 0.6;
      if (sailTarget && !input.throttle && !input.turn) {
        var steer = L.sailTowards(ship, sailTarget.x, sailTarget.y);
        input.turn = steer.turn;
        input.throttle = steer.distance < 90 ? Math.max(0.12, steer.distance / 300)
                                             : steer.throttle;
        if (steer.distance < 46) sailTarget = null;
      }
      var region = L.regionAt(ship.x, ship.y);
      var fc = region ? L.forecast(region.cat, month) : null;
      var stormHit = L.stormAt(storms, ship.x, ship.y);
      L.stepShip(ship, input, dt, {
        t: ts,
        stormIntensity: stormHit ? stormHit.intensity : 0,
        wind: fc ? { dir: fc.windDir, speed: fc.windSpeed } : null
      });
      L.stepStorms(storms, dt);
      if (ship.collided && ship.collided !== dockedRepo) {
        var hitEntry = L.get(ship.collided);
        if (hitEntry) showIsland(hitEntry);
      }
      if (ship.dockedAt && ship.dockedAt !== dockedRepo) {
        dockedRepo = ship.dockedAt;
        var dockEntry = L.get(dockedRepo);
        if (dockEntry) onDock(dockEntry);
      } else if (!ship.dockedAt) {
        dockedRepo = null;
      }
      if (stormHit && stormHit.intensity > 0.5 && ts - stormWarned > 9000) {
        stormWarned = ts;
        var A = audio(); if (A && soundOn) A.stormRumble(stormHit.intensity);
      }
      if (soundOn) {
        var A2 = audio();
        if (A2) A2.setWaveIntensity(stormHit ? stormHit.intensity : 0.25);
      }
      // camera gently follows the ship while sailing
      if (Math.abs(ship.speed) > 12 && !drag) {
        cam.x += (ship.x - cam.x) * Math.min(1, dt * 1.6);
        cam.y += (ship.y - cam.y) * Math.min(1, dt * 1.6);
      }
      draw(ts);
      updateHud();
      raf = root.requestAnimationFrame ? root.requestAnimationFrame(frame)
                                       : setTimeout(function () { frame(Date.now()); }, 50);
    }

    showIsland(flagship);
    emit('world:open', { id: 'ocean' });
    remember('進入資料之海（' + ix.entries.length + ' 座島）');
    raf = root.requestAnimationFrame ? root.requestAnimationFrame(frame)
                                     : setTimeout(function () { frame(Date.now()); }, 50);

    return function destroy() {
      destroyed = true;
      if (root.cancelAnimationFrame && raf) root.cancelAnimationFrame(raf);
      if (root.removeEventListener) root.removeEventListener('resize', resize);
      if (document.removeEventListener) {
        document.removeEventListener('keydown', keyDown);
        document.removeEventListener('keyup', keyUp);
      }
      var A = audio(); if (A) A.stopWaves();
      container.innerHTML = '';
    };
  }

  var worldDef = {
    id: 'ocean',
    name: 'Ocean of Data',
    icon: '🌊',
    zh: '資料之海',
    desc: '1,003 個真實網站化作島嶼：航行、洋流、風暴、尋寶與航海日誌。',
    color: '#12719e',
    open: open
  };
  if (typeof WB.registerWorld === 'function') WB.registerWorld(worldDef);
  else {
    WB._pendingWorlds = WB._pendingWorlds || [];
    WB._pendingWorlds.push(worldDef);
  }
  WB.oceanWorld = worldDef;
})();
