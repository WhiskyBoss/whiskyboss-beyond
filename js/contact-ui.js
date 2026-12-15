/* Copyright (c) WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond #1004.
   First Contact UI. Simulated / fictional alien language. 示意/虛構。 */
(function () {
'use strict';
var WB = globalThis.WB || (globalThis.WB = {});
WB.logic = WB.logic || {};
function L() { return WB.logic.contact; }
function el(tag, cls, text) {
  var n;
  if (WB.el) { try { n = WB.el(tag, cls, text); if (n) return n; } catch (e) {} }
  n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function esc(s) { return String(s == null ? '' : s); }

var CSS = [
'.ctc{font-family:system-ui,sans-serif;color:#e8f6ff;background:linear-gradient(160deg,#071224,#0d2138 55%,#123);',
'border-radius:16px;padding:18px;max-width:1080px;margin:0 auto;box-sizing:border-box}',
'.ctc *{box-sizing:border-box}.ctc h2{margin:0 0 4px;font-size:28px}.ctc h3{margin:14px 0 8px}',
'.ctc .sub{opacity:.85;margin:0 0 12px}.ctc .row{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start}',
'.ctc .card{background:rgba(255,255,255,.06);border:1px solid rgba(160,220,255,.25);border-radius:12px;padding:14px;flex:1;min-width:260px}',
'.ctc button{background:#14507e;color:#fff;border:1px solid #4db2ff;border-radius:9px;padding:8px 14px;cursor:pointer;font-size:15px}',
'.ctc button:hover{background:#1a6aa8}.ctc button:disabled{opacity:.5;cursor:default}',
'.ctc button.ghost{background:transparent}.ctc button.sel{background:#2e9e6b;border-color:#7be0ae}',
'.ctc button.bad{background:#8e2f3c;border-color:#ff8a96}',
'.ctc input,.ctc select,.ctc textarea{background:#0a1a2e;color:#e8f6ff;border:1px solid #3a6b94;border-radius:8px;padding:8px;font-size:15px}',
'.ctc .tabs{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}.ctc .tabs button{border-radius:999px}',
'.ctc .tabs button.on{background:#e8b13c;color:#20160a;border-color:#ffe08a;font-weight:700}',
'.ctc .bar{height:10px;background:rgba(255,255,255,.12);border-radius:99px;overflow:hidden;margin:3px 0 9px}',
'.ctc .bar i{display:block;height:100%;background:linear-gradient(90deg,#37c8a3,#ffd166)}',
'.ctc .alien{font-size:26px;font-weight:700;letter-spacing:.5px}.ctc .gloss{opacity:.75;font-style:italic}',
'.ctc .choices{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:10px;margin-top:12px}',
'.ctc .choices button{padding:16px;font-size:17px;text-align:left}',
'.ctc table{border-collapse:collapse;width:100%}.ctc td,.ctc th{border-bottom:1px solid rgba(255,255,255,.12);padding:6px 8px;text-align:left}',
'.ctc .chat{max-height:380px;overflow:auto;display:flex;flex-direction:column;gap:8px;margin-bottom:10px}',
'.ctc .msg{padding:10px 12px;border-radius:12px;max-width:88%}.ctc .msg.you{align-self:flex-end;background:#14507e}',
'.ctc .msg.alien2{align-self:flex-start;background:rgba(55,200,163,.18);border:1px solid rgba(55,200,163,.4)}',
'.ctc .pill{display:inline-block;padding:2px 10px;border:1px solid #4db2ff;border-radius:999px;margin:2px;font-size:13px}',
'.ctc canvas{background:rgba(0,0,0,.25);border-radius:12px}.ctc .small{font-size:13px;opacity:.85}',
'.ctc .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:10px}',
'.ctc .glyphcell{text-align:center;cursor:pointer}.ctc .ok{color:#7be0ae}.ctc .err{color:#ff9aa4}'
].join('\n');

function open(root, ctx) {
  var logic = L();
  if (!logic) { root.textContent = 'First Contact logic failed to load.'; return; }
  var soul = WB.soul || {};
  var state = null;
  try { state = soul.get ? soul.get('contact:state', null) : null; } catch (e) {}
  if (!state || typeof state !== 'object' || !state.known) state = logic.newState(1004);
  var lang = logic.generateLanguage(state.seed);
  if (!state.alienName) state.alienName = logic.alienName(lang, 1);
  var tab = 'learn', destroyed = false;
  var dictQuery = '', dictCat = 'all', dictPage = 0, glyphPage = 0, detailId = 'star';

  function save() {
    try { if (soul.set) soul.set('contact:state', state); } catch (e) {}
    try {
      if (soul.profile) {
        soul.profile.vocab = soul.profile.vocab || {};
        Object.keys(state.known).forEach(function (id) {
          if (logic.masteryOf(state, id) >= 0.5) {
            var c = logic.concept(id), w = logic.wordFor(lang, id);
            if (c && w) soul.profile.vocab[c.en] = w.form;
          }
        });
        Object.keys(state.visitorVocab).forEach(function (w) {
          soul.profile.vocab['visitor:' + w] = state.visitorVocab[w].meaning;
        });
      }
    } catch (e) {}
  }
  function remember(text) {
    try { if (soul.remember) soul.remember('contact', text); } catch (e) {}
    try { if (WB.bus && WB.bus.emit) WB.bus.emit('memory:add', { world: 'contact', text: text }); } catch (e) {}
  }

  root.innerHTML = '';
  var style = el('style', null, CSS); root.appendChild(style);
  var wrap = el('div', 'ctc'); root.appendChild(wrap);

  function header() {
    var h = el('div');
    h.appendChild(el('h2', null, 'First Contact · 首次接觸'));
    h.appendChild(el('p', 'sub',
      'An alien intelligence, a language generated from a seed, and you — learning from zero by pointing, ' +
      'guessing, and talking. The alien learns your words too. Simulated / fictional. 示意/虛構。'));
    var row = el('div', 'row');
    var left = el('div', 'card');
    var cv = el('canvas'); cv.width = 300; cv.height = 210; left.appendChild(cv);
    drawAlien(cv);
    left.appendChild(el('div', 'alien', state.alienName + ' · ' + lang.name));
    left.appendChild(el('p', 'small', logic.describeLanguage(lang)));
    var seedRow = el('div', 'row');
    var seedInput = el('input'); seedInput.type = 'number'; seedInput.value = state.seed;
    seedInput.title = 'Language seed'; seedInput.style.width = '110px';
    var seedBtn = el('button', null, 'New language from seed');
    seedBtn.onclick = function () {
      var s = parseInt(seedInput.value, 10);
      if (isNaN(s)) return;
      state = logic.newState(s >>> 0);
      lang = logic.generateLanguage(state.seed);
      state.alienName = logic.alienName(lang, 1);
      save(); remember('Met a new alien speaking ' + lang.name + ' (seed ' + state.seed + ').');
      render();
    };
    var randBtn = el('button', 'ghost', 'Random alien');
    randBtn.onclick = function () {
      seedInput.value = Math.floor(Math.random() * 1000000); seedBtn.onclick();
    };
    seedRow.appendChild(seedInput); seedRow.appendChild(seedBtn); seedRow.appendChild(randBtn);
    left.appendChild(seedRow);
    row.appendChild(left);

    var right = el('div', 'card');
    var tl = logic.trustLevel(state), ch = logic.currentChapter(state);
    right.appendChild(el('h3', null, 'Relationship · 關係: ' + tl.level));
    ['curiosity', 'safety', 'reciprocity', 'comprehension'].forEach(function (k) {
      right.appendChild(el('div', 'small', k + ' ' + Math.round(state.trust[k] * 100) + '%'));
      var bar = el('div', 'bar'), fill = el('i');
      fill.style.width = Math.round(state.trust[k] * 100) + '%';
      bar.appendChild(fill); right.appendChild(bar);
    });
    right.appendChild(el('p', null,
      'Score ' + state.score + ' · words known ' + logic.knownCount(state) +
      ' · streak ' + state.streak + ' (best ' + state.bestStreak + ')' +
      ' · accuracy ' + (state.answers ? Math.round(100 * state.correct / state.answers) : 0) + '%'));
    if (ch) right.appendChild(el('p', 'small',
      'Chapter ' + ch.chapter.n + ': ' + ch.chapter.title + ' — ' + ch.chapter.desc));
    right.appendChild(el('p', 'small',
      'Your words the alien knows: ' + Object.keys(state.visitorVocab).length +
      (Object.keys(state.visitorVocab).length
        ? ' (' + Object.keys(state.visitorVocab).slice(0, 8).join(', ') + ')' : ' — teach one in Talk.')));
    var stats = logic.stats();
    right.appendChild(el('p', 'small',
      stats.concepts + ' concepts · ' + stats.glyphs + ' glyphs · ' + stats.scenes +
      ' ostension scenes · ' + stats.scenarios + ' dialogue scenarios · ' +
      stats.affixes + ' affixes · ' + stats.dialects + ' dialects'));
    row.appendChild(right);
    h.appendChild(row);
    return h;
  }
  function drawAlien(cv) {
    var ctx2 = null;
    try { ctx2 = cv.getContext && cv.getContext('2d'); } catch (e) {}
    if (!ctx2) return;
    try {
      ctx2.clearRect(0, 0, cv.width, cv.height);
      var r = logic.rng(logic.hash('face:' + lang.seed));
      var hue = Math.floor(r() * 360);
      ctx2.fillStyle = 'hsl(' + hue + ',55%,62%)';
      ctx2.beginPath(); ctx2.ellipse(150, 100, 62, 78, 0, 0, Math.PI * 2); ctx2.fill();
      ctx2.fillStyle = '#10233a';
      var eyes = 2 + (lang.seed % 3);
      for (var i = 0; i < eyes; i++) {
        var ex = 150 + (i - (eyes - 1) / 2) * 42;
        ctx2.beginPath(); ctx2.ellipse(ex, 88, 11, 17, 0, 0, Math.PI * 2); ctx2.fill();
        ctx2.fillStyle = '#fff';
        ctx2.beginPath(); ctx2.arc(ex + 3, 82, 3.5, 0, Math.PI * 2); ctx2.fill();
        ctx2.fillStyle = '#10233a';
      }
      ctx2.strokeStyle = '#10233a'; ctx2.lineWidth = 3;
      ctx2.beginPath(); ctx2.arc(150, 128, 26, 0.15 * Math.PI, 0.85 * Math.PI); ctx2.stroke();
      ctx2.beginPath(); ctx2.moveTo(118, 34); ctx2.quadraticCurveTo(104, 6, 88, 12); ctx2.stroke();
      ctx2.beginPath(); ctx2.moveTo(182, 34); ctx2.quadraticCurveTo(196, 6, 212, 12); ctx2.stroke();
      logic.drawWordGlyphs(ctx2, lang, 'friend', 96, 186, 20, '#ffd166');
    } catch (e) {}
  }

  /* ---------- tabs ---------- */
  var TABS = [['learn', '👉 Ostension 指物'], ['quiz', '✦ Quiz 測驗'],
    ['dict', '📖 Dictionary 字典'], ['talk', '💬 Talk 對話'],
    ['grammar', '⚙ Grammar 文法'], ['glyphs', '✒ Glyphs 字形'], ['story', '✧ Story & Log 故事']];
  function tabsBar() {
    var bar = el('div', 'tabs');
    TABS.forEach(function (t) {
      var b = el('button', tab === t[0] ? 'on' : '', t[1]);
      b.onclick = function () { tab = t[0]; render(); };
      bar.appendChild(b);
    });
    return bar;
  }
  function feedbackBox() { return el('p'); }

  function viewLearn() {
    var box = el('div', 'card');
    box.appendChild(el('h3', null, 'Learn by pointing · 指物學習'));
    box.appendChild(el('p', 'small',
      'No shared language yet. The alien points at something and speaks one word. Guess what it means.'));
    var round = logic.ostensionRound(lang, state);
    if (!round) { box.appendChild(el('p', null, 'No scenes loaded.')); return box; }
    box.appendChild(el('p', null, '📍 ' + round.setting + ' — the alien ' + round.gesture + '.'));
    var cv = el('canvas'); cv.width = 320; cv.height = 84; box.appendChild(cv);
    try {
      var c2 = cv.getContext && cv.getContext('2d');
      if (c2) logic.drawWordGlyphs(c2, lang, round.target.id, 8, 8, 64, '#7be0ae');
    } catch (e) {}
    box.appendChild(el('div', 'alien', '“' + round.word.form + '”'));
    box.appendChild(el('p', 'gloss', '/' + round.word.ipa + '/ · ' +
      logic.pronounce(lang, round.target.id).respell));
    var fb = feedbackBox();
    var choices = el('div', 'choices');
    round.choices.forEach(function (ch) {
      var b = el('button', null, ch.label);
      b.onclick = function () {
        var ok = ch.correct;
        logic.recordAnswer(state, round.target.id, ok);
        logic.applyTrustEvent(state, ok ? 'correctAnswer' : 'wrongAnswer');
        b.className = ok ? 'sel' : 'bad';
        fb.className = ok ? 'ok' : 'err';
        fb.textContent = ok
          ? '✓ Yes! ' + round.word.form + ' = ' + round.target.en + ' (' + round.target.zh + '). ' + round.target.hint
          : '✗ Not quite. ' + round.word.form + ' means ' + round.target.en + ' (' + round.target.zh + '). ' + round.target.hint;
        Array.prototype.forEach.call(choices.children, function (x) { x.disabled = true; });
        save();
      };
      choices.appendChild(b);
    });
    box.appendChild(choices); box.appendChild(fb);
    var next = el('button', null, 'Next scene →');
    next.onclick = render; box.appendChild(next);
    return box;
  }

  function viewQuiz() {
    var box = el('div', 'card');
    box.appendChild(el('h3', null, 'Quiz · 測驗 (spaced repetition)'));
    var q = logic.makeQuiz(lang, state);
    box.appendChild(el('p', 'small', q.template.desc + ' · ' + q.points + ' pts · type: ' + q.type));
    box.appendChild(el('div', 'alien', q.prompt));
    if (q.type === 'read') {
      var cv = el('canvas'); cv.width = 320; cv.height = 84; box.appendChild(cv);
      try { var c2 = cv.getContext && cv.getContext('2d');
        if (c2) logic.drawWordGlyphs(c2, lang, q.target.id, 8, 8, 64, '#ffd166'); } catch (e) {}
    }
    var fb = feedbackBox(), choices = el('div', 'choices'), hintUsed = false;
    q.choices.forEach(function (ch) {
      var b = el('button', null, ch.label);
      b.onclick = function () {
        logic.recordAnswer(state, q.target.id, ch.correct);
        logic.applyTrustEvent(state, ch.correct ? 'correctAnswer' : 'wrongAnswer');
        if (ch.correct && !hintUsed) state.score += Math.max(0, q.points - 10);
        b.className = ch.correct ? 'sel' : 'bad';
        fb.className = ch.correct ? 'ok' : 'err';
        fb.textContent = ch.correct
          ? '✓ Correct. ' + q.word.form + ' = ' + q.target.en + ' (' + q.target.zh + '), mastery ' +
            Math.round(logic.masteryOf(state, q.target.id) * 100) + '%.'
          : '✗ The answer was ' + q.word.form + ' = ' + q.target.en + ' (' + q.target.zh + ').';
        Array.prototype.forEach.call(choices.children, function (x) { x.disabled = true; });
        save();
      };
      choices.appendChild(b);
    });
    box.appendChild(choices); box.appendChild(fb);
    var hint = el('button', 'ghost', 'Hint (-' + q.template.hintCost + ' pts)');
    hint.onclick = function () {
      hintUsed = true; state.score = Math.max(0, state.score - q.template.hintCost);
      fb.textContent = 'Hint: ' + q.hint + ' · category ' + q.target.cat + ' · ' + q.target.icon;
      save();
    };
    var next = el('button', null, 'Next question →'); next.onclick = render;
    var row = el('div', 'row'); row.appendChild(hint); row.appendChild(next);
    box.appendChild(row);
    var due = logic.dueList(state, Date.now(), 12);
    if (due.length) box.appendChild(el('p', 'small', 'Due for review: ' +
      due.map(function (id) { var c = logic.concept(id); return c ? c.en : id; }).join(', ')));
    return box;
  }

  function wordDetail(id) {
    var c = logic.concept(id), box = el('div', 'card');
    if (!c) { box.appendChild(el('p', null, 'Pick a word.')); return box; }
    var w = logic.wordFor(lang, id), p = logic.pronounce(lang, id);
    box.appendChild(el('h3', null, c.icon + ' ' + c.en + ' · ' + c.zh));
    box.appendChild(el('div', 'alien', w.form));
    box.appendChild(el('p', 'gloss', p.ipa + ' · say: ' + p.respell + ' · ' + c.pos + ' · ' + c.cat +
      ' · mastery ' + Math.round(logic.masteryOf(state, id) * 100) + '%'));
    var cv = el('canvas'); cv.width = 340; cv.height = 84; box.appendChild(cv);
    try { var c2 = cv.getContext && cv.getContext('2d');
      if (c2) logic.drawWordGlyphs(c2, lang, id, 8, 8, 64, '#aee2ff'); } catch (e) {}
    var glyph = logic.glyphForConcept(lang, id);
    if (glyph) box.appendChild(el('p', 'small', 'Glyph: ' + glyph.name + ' (' + glyph.radical +
      ' radical, ' + glyph.meaning + '), read “' + glyph.sound + '”.'));
    box.appendChild(el('p', 'small', 'Ostension: ' + c.hint));
    var par = logic.paradigm(lang, id);
    var table = el('table');
    par.rows.forEach(function (row) {
      var tr = el('tr');
      tr.appendChild(el('td', null, row.label)); tr.appendChild(el('td', null, row.form));
      table.appendChild(tr);
    });
    box.appendChild(el('h3', null, 'Paradigm')); box.appendChild(table);
    var nb = logic.neighbors(id, 6);
    box.appendChild(el('p', 'small', 'Semantic neighbours: ' +
      nb.map(function (x) { return x.concept.en; }).join(', ')));
    var learn = el('button', null, 'Mark as studied');
    learn.onclick = function () {
      logic.recordAnswer(state, id, true); save(); render();
    };
    box.appendChild(learn);
    return box;
  }

  function viewDict() {
    var box = el('div');
    var card = el('div', 'card');
    card.appendChild(el('h3', null, 'Your personal dictionary · 個人字典'));
    var row = el('div', 'row');
    var search = el('input'); search.placeholder = 'Search English / 中文 / alien word…';
    search.value = dictQuery;
    var cats = ['all'].concat(Object.keys(logic.conceptIndex().byCat).sort());
    var sel = el('select');
    cats.forEach(function (c) {
      var o = el('option', null, c); o.value = c; if (c === dictCat) o.selected = true; sel.appendChild(o);
    });
    var go = el('button', null, 'Search');
    go.onclick = function () { dictQuery = search.value; dictCat = sel.value; dictPage = 0; render(); };
    search.onkeydown = function (e) { if (e.key === 'Enter') go.onclick(); };
    row.appendChild(search); row.appendChild(sel); row.appendChild(go);
    card.appendChild(row);
    var q = dictQuery.toLowerCase();
    var list = logic.conceptIndex().list.filter(function (c) {
      if (dictCat !== 'all' && c.cat !== dictCat) return false;
      if (!q) return true;
      var w = logic.wordFor(lang, c.id);
      return c.en.toLowerCase().indexOf(q) >= 0 || c.zh.indexOf(q) >= 0 ||
        (w && w.form.indexOf(q) >= 0);
    });
    var per = 30, pages = Math.max(1, Math.ceil(list.length / per));
    dictPage = Math.max(0, Math.min(dictPage, pages - 1));
    card.appendChild(el('p', 'small', list.length + ' entries · page ' + (dictPage + 1) + '/' + pages +
      ' · known (≥50% mastery): ' + logic.knownCount(state)));
    var table = el('table');
    var head = el('tr');
    ['Alien', 'English', '中文', 'Type', 'Mastery'].forEach(function (h) { head.appendChild(el('th', null, h)); });
    table.appendChild(head);
    list.slice(dictPage * per, dictPage * per + per).forEach(function (c) {
      var tr = el('tr'); tr.style.cursor = 'pointer';
      tr.appendChild(el('td', null, logic.wordFor(lang, c.id).form));
      tr.appendChild(el('td', null, c.icon + ' ' + c.en));
      tr.appendChild(el('td', null, c.zh));
      tr.appendChild(el('td', null, c.pos + '/' + c.cat));
      tr.appendChild(el('td', null, Math.round(logic.masteryOf(state, c.id) * 100) + '%'));
      tr.onclick = function () { detailId = c.id; render(); };
      table.appendChild(tr);
    });
    card.appendChild(table);
    var pager = el('div', 'row');
    var prev = el('button', 'ghost', '← Prev'), next = el('button', 'ghost', 'Next →');
    prev.disabled = dictPage === 0; next.disabled = dictPage >= pages - 1;
    prev.onclick = function () { dictPage--; render(); };
    next.onclick = function () { dictPage++; render(); };
    pager.appendChild(prev); pager.appendChild(next); card.appendChild(pager);
    box.appendChild(card);
    box.appendChild(wordDetail(detailId));
    return box;
  }

  var chatLog = [];
  function viewTalk() {
    var box = el('div', 'card');
    box.appendChild(el('h3', null, 'Conversation · 對話 with ' + state.alienName));
    box.appendChild(el('p', 'small',
      'Try: “hello”, “what is that?”, “my name is …”, “earth means my home world”, ' +
      '“I bring a gift”, “sorry”, “I promise”, “sing with me”. The alien learns your words ' +
      'and starts using them back.'));
    var chat = el('div', 'chat');
    if (!chatLog.length) {
      var s = logic.sentence(lang, { agent: 'i', verb: 'greet', patient: 'friend' });
      chatLog.push({ who: 'alien2', alien: s.alien, gloss: s.gloss,
        english: 'Greetings, visitor. Point at things, and we shall build a language.' });
    }
    chatLog.forEach(function (m) {
      var d = el('div', 'msg ' + m.who);
      if (m.who === 'you') d.textContent = m.text;
      else {
        d.appendChild(el('div', 'alien', m.alien));
        d.appendChild(el('div', 'gloss', m.gloss));
        d.appendChild(el('div', null, m.english));
        if (m.note) d.appendChild(el('div', 'small ok', m.note));
      }
      chat.appendChild(d);
    });
    box.appendChild(chat);
    var row = el('div', 'row');
    var input = el('input'); input.placeholder = 'Say something… 說點什麼…'; input.style.flex = '1';
    var send = el('button', null, 'Send');
    function doSend() {
      var text = input.value.trim(); if (!text) return;
      chatLog.push({ who: 'you', text: text });
      var reply = logic.dialogue(lang, state, text);
      var note = '';
      if (reply.learned) note += '✦ ' + state.alienName + ' learned your word “' + reply.learned.word + '”. ';
      if (reply.visitorUse) note += '✦ They used your word “' + reply.visitorUse.visitorWord +
        '” (as «' + reply.visitorUse.alienForm + '»).';
      chatLog.push({ who: 'alien2', alien: reply.alien, gloss: reply.gloss,
        english: reply.english, note: note });
      if (reply.learned) remember(state.alienName + ' learned the visitor word "' + reply.learned.word + '".');
      save(); render();
    }
    send.onclick = doSend;
    input.onkeydown = function (e) { if (e.key === 'Enter') doSend(); };
    row.appendChild(input); row.appendChild(send); box.appendChild(row);
    var quick = el('div');
    ['hello', 'what is that?', 'where is the water?', 'I bring a gift', 'sorry',
     'I promise', 'sing with me', 'thank you', 'goodbye'].forEach(function (q) {
      var b = el('button', 'ghost', q);
      b.onclick = function () { input.value = q; doSend(); };
      quick.appendChild(b);
    });
    box.appendChild(quick);
    var vocab = Object.keys(state.visitorVocab);
    if (vocab.length) {
      box.appendChild(el('h3', null, 'Words you taught ' + state.alienName));
      vocab.forEach(function (w) {
        var e = state.visitorVocab[w];
        box.appendChild(el('span', 'pill', w + ' = ' + e.meaning + ' · ' +
          Math.round(e.confidence * 100) + '% · used ' + e.uses + '×'));
      });
    }
    return box;
  }

  function viewGrammar() {
    var box = el('div');
    var card = el('div', 'card');
    card.appendChild(el('h3', null, 'Grammar of ' + lang.name + ' · 文法'));
    card.appendChild(el('p', null, logic.describeLanguage(lang)));
    var inv = logic.phonemeInventory(lang);
    card.appendChild(el('p', null, 'Consonants: ' + inv.consonants.join(' ')));
    card.appendChild(el('p', null, 'Vowels: ' + inv.vowels.join(' ')));
    card.appendChild(el('p', 'small', 'Syllable templates: ' +
      lang.templates.map(function (t) { return t.tpl; }).join(', ') +
      ' · stress: ' + lang.stress + ' · question particle: ' + lang.questionParticle));
    var ex = logic.sentence(lang, { agent: 'i', verb: 'see', patient: 'star', location: 'mountain' });
    card.appendChild(el('div', 'alien', ex.alien));
    card.appendChild(el('p', 'gloss', ex.gloss + ' — “' + ex.english + '”'));
    var ex2 = logic.sentence(lang, { agent: 'you', verb: 'know', patient: 'truth', question: true, negation: true });
    card.appendChild(el('div', 'alien', ex2.alien));
    card.appendChild(el('p', 'gloss', ex2.gloss + ' — “' + ex2.english + '”'));
    box.appendChild(card);

    var trans = el('div', 'card');
    trans.appendChild(el('h3', null, 'Translator · 翻譯'));
    var tIn = el('input'); tIn.placeholder = 'English → alien, e.g. I see the star'; tIn.style.width = '70%';
    var tBtn = el('button', null, 'Translate');
    var tOut = el('p');
    tBtn.onclick = function () {
      var res = logic.translateToAlien(lang, tIn.value);
      tOut.textContent = res.alien + (res.unknown.length
        ? '  (unknown, borrowed: ' + res.unknown.join(', ') + ')' : '');
      tOut.className = 'alien';
    };
    var r1 = el('div', 'row'); r1.appendChild(tIn); r1.appendChild(tBtn);
    trans.appendChild(r1); trans.appendChild(tOut);
    var aIn = el('input'); aIn.placeholder = 'Alien → English, paste alien words'; aIn.style.width = '70%';
    var aBtn = el('button', null, 'Parse');
    var aOut = el('p');
    aBtn.onclick = function () {
      var res = logic.translateToEnglish(lang, aIn.value);
      aOut.textContent = res.english + '  (' + res.understood + '/' + res.total + ' understood)';
    };
    var r2 = el('div', 'row'); r2.appendChild(aIn); r2.appendChild(aBtn);
    trans.appendChild(r2); trans.appendChild(aOut);
    var nIn = el('input'); nIn.type = 'number'; nIn.value = 42; nIn.style.width = '110px';
    var nBtn = el('button', null, 'Say this number');
    var nOut = el('p');
    nBtn.onclick = function () {
      var num = logic.numeral(lang, parseInt(nIn.value, 10) || 0);
      nOut.textContent = num.value + ' in base ' + num.base + ': ' + num.form + ' (digits ' + num.gloss + ')';
    };
    var r3 = el('div', 'row'); r3.appendChild(nIn); r3.appendChild(nBtn);
    trans.appendChild(r3); trans.appendChild(nOut);
    box.appendChild(trans);

    var rules = el('div', 'card');
    rules.appendChild(el('h3', null, 'Grammar rules & affixes'));
    var ruleList = (logic.data().grammarRules || []).slice(0, 14);
    var table = el('table');
    ruleList.forEach(function (rule) {
      var tr = el('tr');
      tr.appendChild(el('td', null, rule.type));
      tr.appendChild(el('td', null, rule.condition));
      tr.appendChild(el('td', null, rule.explanation));
      table.appendChild(tr);
    });
    rules.appendChild(table);
    var aff = ['plural', 'dual', 'acc', 'dat', 'loc', 'past', 'future', 'negation', 'interrogative', 'diminutive'];
    rules.appendChild(el('p', 'small', 'Key affixes in this dialect: ' + aff.map(function (fn) {
      var a = logic.affixFor(lang, fn, 0);
      return fn + ' = ' + (a.position === 'prefix' ? a.form + '-' : '-' + a.form);
    }).join(' · ')));
    var dialects = logic.data().dialects || [];
    rules.appendChild(el('p', 'small', 'Related dialects: ' + dialects.slice(0, 10).map(function (d) {
      return d.name + ' (' + d.region + ', ' + d.wordOrder + ')';
    }).join(' · ') + ' … ' + dialects.length + ' total.'));
    box.appendChild(rules);
    return box;
  }

  function viewGlyphs() {
    var box = el('div', 'card');
    var glyphs = logic.data().glyphs || [];
    box.appendChild(el('h3', null, 'Writing system · 字形 (' + glyphs.length + ' glyphs)'));
    box.appendChild(el('p', 'small',
      'Each syllable is written with a canvas-drawn glyph built from radicals. Click a glyph for detail.'));
    var per = 48, pages = Math.max(1, Math.ceil(glyphs.length / per));
    glyphPage = Math.max(0, Math.min(glyphPage, pages - 1));
    var grid = el('div', 'grid');
    glyphs.slice(glyphPage * per, glyphPage * per + per).forEach(function (g) {
      var cell = el('div', 'glyphcell');
      var cv = el('canvas'); cv.width = 72; cv.height = 72; cell.appendChild(cv);
      try { var c2 = cv.getContext && cv.getContext('2d');
        if (c2) logic.drawGlyph(c2, g, 4, 4, 64, '#aee2ff'); } catch (e) {}
      cell.appendChild(el('div', 'small', g.sound));
      cell.title = g.name + ' — ' + g.meaning;
      cell.onclick = function () {
        detailId = detailId; tab = 'glyphs';
        var info = box.querySelector('.glyphinfo');
        if (info) info.textContent = g.name + ' · radical ' + g.radical + ' (' + g.meaning +
          ') · read “' + g.sound + '” · ' + g.strokes.length + ' strokes · tags ' + g.tags.join(', ');
      };
      grid.appendChild(cell);
    });
    box.appendChild(grid);
    box.appendChild(el('p', 'glyphinfo small', ''));
    var pager = el('div', 'row');
    var prev = el('button', 'ghost', '← Prev'), next = el('button', 'ghost', 'Next →');
    prev.disabled = glyphPage === 0; next.disabled = glyphPage >= pages - 1;
    prev.onclick = function () { glyphPage--; render(); };
    next.onclick = function () { glyphPage++; render(); };
    pager.appendChild(prev); pager.appendChild(next);
    pager.appendChild(el('span', 'small', 'page ' + (glyphPage + 1) + '/' + pages));
    box.appendChild(pager);
    return box;
  }

  function viewStory() {
    var box = el('div');
    var card = el('div', 'card');
    card.appendChild(el('h3', null, 'Story chapters · 故事章節'));
    logic.chapterStatus(state).forEach(function (s) {
      var row = el('div');
      row.appendChild(el('div', null, (s.unlocked ? '✦ ' : '🔒 ') + 'Chapter ' + s.chapter.n +
        ': ' + s.chapter.title));
      row.appendChild(el('div', 'small', s.chapter.desc + ' · ' + s.chapter.unlock));
      var bar = el('div', 'bar'), fill = el('i');
      fill.style.width = Math.round(s.progress * 100) + '%';
      bar.appendChild(fill); row.appendChild(bar);
      card.appendChild(row);
    });
    box.appendChild(card);
    var scen = el('div', 'card');
    scen.appendChild(el('h3', null, 'Next encounter'));
    var sc = logic.scenarioFor(state);
    if (sc) {
      scen.appendChild(el('p', null, sc.opening));
      scen.appendChild(el('p', 'small', 'Goal: ' + sc.goal + ' · mood: ' + sc.mood +
        ' · concepts: ' + sc.concepts.map(function (id) {
          var c = logic.concept(id); return c ? c.en + ' (' + logic.wordFor(lang, id).form + ')' : id;
        }).join(', ')));
      scen.appendChild(el('p', 'small', sc.success));
      var go = el('button', null, 'Go talk →');
      go.onclick = function () { tab = 'talk'; render(); };
      scen.appendChild(go);
    }
    box.appendChild(scen);
    var log = el('div', 'card');
    log.appendChild(el('h3', null, 'First-contact log · 接觸日誌'));
    if (!state.log.length) log.appendChild(el('p', 'small', 'No entries yet — learn and talk to make history.'));
    state.log.slice(-30).reverse().forEach(function (entry) {
      log.appendChild(el('p', 'small', '✧ [' + entry.kind + '] ' + entry.text));
    });
    var add = el('button', 'ghost', 'Write today’s entry');
    add.onclick = function () {
      var entry = logic.logEntry(state);
      if (entry) remember(entry.text);
      save(); render();
    };
    log.appendChild(add);
    box.appendChild(log);
    return box;
  }

  function render() {
    if (destroyed) return;
    wrap.innerHTML = '';
    wrap.appendChild(header());
    wrap.appendChild(tabsBar());
    var view = { learn: viewLearn, quiz: viewQuiz, dict: viewDict, talk: viewTalk,
      grammar: viewGrammar, glyphs: viewGlyphs, story: viewStory }[tab] || viewLearn;
    wrap.appendChild(view());
    wrap.appendChild(el('p', 'small',
      '© WhiskyBoss · First Contact is a simulated, fictional language. 示意/虛構。'));
  }
  render(); save();
  return function destroy() { destroyed = true; root.innerHTML = ''; };
}

if (WB.registerWorld) {
  WB.registerWorld({
    id: 'contact', name: 'First Contact', icon: '👽', zh: '首次接觸',
    desc: 'Learn an alien language from zero: ostension, dictionary, quizzes, conversation, glyphs, trust and story.',
    color: '#37c8a3', open: open
  });
}
WB.contactUI = { open: open };
})();
