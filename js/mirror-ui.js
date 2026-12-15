/* WhiskyBoss Beyond #1004 - The Mirror UI. Copyright (c) WhiskyBoss, All Rights Reserved.
   Registers world id "mirror". Simulated/fictional digital twin (示意/虛構).
   Degrades gracefully without canvas/localStorage (jsdom boot smoke). */
(function () {
  "use strict";
  var root = (typeof window !== "undefined") ? window : globalThis;
  var WB = root.WB || (root.WB = {});
  WB.logic = WB.logic || {};
  var M = WB.logic.mirror = WB.logic.mirror || {};

  function el(tag, cls, text) {
    var node;
    if (WB.el) { try { node = WB.el(tag, cls, text); if (node) return node; } catch (e) { /* fallback */ } }
    node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }
  function on(node, evt, fn) { if (node && node.addEventListener) node.addEventListener(evt, fn); return node; }
  function clear(node) {
    if (!node) return;
    while (node.firstChild) node.removeChild(node.firstChild);
    if ("textContent" in node && !node.firstChild) node.textContent = "";
  }
  function btn(label, cls, fn) {
    var b = el("button", "mirror-btn " + (cls || ""), label);
    b.type = "button";
    on(b, "click", fn);
    return b;
  }
  function fmt(n) { return WB.fmt ? WB.fmt(n) : String(Math.round(n * 10) / 10); }

  var CSS = [
    ".mirror-wrap{font-family:system-ui,-apple-system,'Segoe UI',sans-serif;color:#e8e6f5;background:radial-gradient(1200px 600px at 20% -10%,#2a2350 0%,#141126 55%,#0c0a1a 100%);border-radius:18px;padding:22px;box-sizing:border-box;max-width:1080px;margin:0 auto}",
    ".mirror-wrap *{box-sizing:border-box}",
    ".mirror-head{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}",
    ".mirror-title{font-size:34px;font-weight:800;letter-spacing:.02em;margin:0;background:linear-gradient(90deg,#cfc6ff,#8be9fd,#ffb3d9);-webkit-background-clip:text;background-clip:text;color:transparent}",
    ".mirror-sub{opacity:.82;margin:6px 0 0;max-width:620px;line-height:1.5;font-size:14px}",
    ".mirror-badge{display:inline-block;padding:3px 10px;border:1px solid #6f63b8;border-radius:999px;font-size:12px;margin-right:6px;color:#cfc6ff}",
    ".mirror-maturity{min-width:250px;flex:0 1 320px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:14px;padding:14px}",
    ".mirror-maturity h3{margin:0 0 4px;font-size:15px}",
    ".mirror-meter{height:14px;background:rgba(255,255,255,.12);border-radius:999px;overflow:hidden;margin:8px 0}",
    ".mirror-meter-fill{height:100%;background:linear-gradient(90deg,#7c6cff,#38d6f5,#ff8ac2);border-radius:999px;transition:width .5s ease}",
    ".mirror-part{display:flex;justify-content:space-between;font-size:12px;opacity:.9;padding:2px 0}",
    ".mirror-part-bar{height:5px;background:rgba(255,255,255,.1);border-radius:99px;margin:1px 0 5px}",
    ".mirror-part-fill{height:100%;background:#8be9fd;border-radius:99px}",
    ".mirror-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 14px}",
    ".mirror-tab{padding:9px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.05);color:#e8e6f5;cursor:pointer;font-size:14px}",
    ".mirror-tab.active{background:linear-gradient(90deg,#7c6cff,#b45cff);border-color:transparent;font-weight:700}",
    ".mirror-panel{background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.12);border-radius:16px;padding:18px}",
    ".mirror-panel h2{margin:0 0 6px;font-size:21px}",
    ".mirror-panel h3{margin:18px 0 8px;font-size:16px}",
    ".mirror-hint{opacity:.78;font-size:13px;line-height:1.55;margin:4px 0 12px}",
    ".mirror-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center}",
    ".mirror-btn{padding:10px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;cursor:pointer;font-size:14px}",
    ".mirror-btn:hover{background:rgba(255,255,255,.16)}",
    ".mirror-btn.primary{background:linear-gradient(90deg,#7c6cff,#b45cff);border-color:transparent;font-weight:700}",
    ".mirror-btn.danger{border-color:#ff7a90;color:#ffb3c0}",
    ".mirror-btn:disabled{opacity:.45;cursor:default}",
    ".mirror-input,.mirror-textarea,.mirror-select{width:100%;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.28);color:#fff;font-size:15px;font-family:inherit}",
    ".mirror-textarea{min-height:110px;resize:vertical;line-height:1.55}",
    ".mirror-chatlog{display:flex;flex-direction:column;gap:10px;max-height:420px;overflow-y:auto;padding:6px 2px;margin-bottom:12px}",
    ".mirror-msg{max-width:82%;padding:11px 15px;border-radius:16px;line-height:1.55;font-size:15px;white-space:pre-wrap;word-break:break-word}",
    ".mirror-msg.you{align-self:flex-end;background:linear-gradient(135deg,#4a3fa3,#6d4fc2);border-bottom-right-radius:4px}",
    ".mirror-msg.twin{align-self:flex-start;background:rgba(255,255,255,.1);border:1px solid rgba(139,233,253,.35);border-bottom-left-radius:4px}",
    ".mirror-msg .mirror-who{display:block;font-size:11px;opacity:.75;margin-bottom:3px;letter-spacing:.06em;text-transform:uppercase}",
    ".mirror-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;margin:12px 0}",
    ".mirror-card{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:16px;padding:20px;cursor:pointer;text-align:left;color:#fff;font-size:17px;line-height:1.45;width:100%}",
    ".mirror-card:hover{border-color:#8be9fd;background:rgba(139,233,253,.1)}",
    ".mirror-card small{display:block;opacity:.7;font-size:12px;margin-top:8px}",
    ".mirror-scenario{font-size:18px;line-height:1.6;background:rgba(0,0,0,.25);border-radius:14px;padding:18px;margin:12px 0}",
    ".mirror-statgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:12px 0}",
    ".mirror-stat{background:rgba(255,255,255,.06);border-radius:12px;padding:12px}",
    ".mirror-stat b{display:block;font-size:21px}",
    ".mirror-stat span{font-size:12px;opacity:.75}",
    ".mirror-trait{display:grid;grid-template-columns:150px 1fr 52px;gap:10px;align-items:center;font-size:13px;padding:4px 0}",
    ".mirror-trait-track{height:10px;background:rgba(255,255,255,.1);border-radius:99px;position:relative}",
    ".mirror-trait-fill{position:absolute;top:0;height:100%;background:linear-gradient(90deg,#38d6f5,#ff8ac2);border-radius:99px}",
    ".mirror-chips{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}",
    ".mirror-chip{padding:5px 12px;border-radius:999px;background:rgba(139,233,253,.14);border:1px solid rgba(139,233,253,.4);font-size:13px}",
    ".mirror-table{width:100%;border-collapse:collapse;font-size:14px;margin:10px 0}",
    ".mirror-table th,.mirror-table td{padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.12);text-align:left}",
    ".mirror-table th{opacity:.75;font-size:12px;text-transform:uppercase;letter-spacing:.05em}",
    ".mirror-canvas{width:100%;max-width:720px;border-radius:16px;border:1px solid rgba(255,255,255,.2);display:block;margin:12px auto;background:#141126}",
    ".mirror-swatches{display:flex;gap:8px;margin:10px 0;flex-wrap:wrap}",
    ".mirror-swatch{width:52px;height:52px;border-radius:12px;border:1px solid rgba(255,255,255,.3)}",
    ".mirror-clickpad{height:220px;border:2px dashed rgba(139,233,253,.5);border-radius:16px;position:relative;cursor:crosshair;background:radial-gradient(circle at 50% 50%,rgba(124,108,255,.16),transparent 70%);margin:12px 0;overflow:hidden}",
    ".mirror-clickdot{position:absolute;width:12px;height:12px;border-radius:50%;background:#8be9fd;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 0 12px #38d6f5}",
    ".mirror-prompt{font-size:19px;line-height:1.65;background:rgba(0,0,0,.25);padding:16px;border-radius:14px;margin:12px 0}",
    ".mirror-toast{background:linear-gradient(90deg,rgba(124,108,255,.35),rgba(255,138,194,.3));border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:11px 15px;margin:10px 0;font-size:14px}",
    ".mirror-foot{margin-top:18px;font-size:12px;opacity:.65;line-height:1.6}",
    ".mirror-hourbars{display:flex;align-items:flex-end;gap:3px;height:90px;margin:10px 0}",
    ".mirror-hourbar{flex:1;background:linear-gradient(180deg,#8be9fd,#7c6cff);border-radius:4px 4px 0 0;min-height:3px}",
    "@media(max-width:640px){.mirror-title{font-size:26px}.mirror-msg{max-width:94%}.mirror-trait{grid-template-columns:105px 1fr 44px}}"
  ].join("\n");

  function openMirror(container, ctx) {
    var twin = M.twin ? M.twin() : M.createTwin();
    var destroyed = false;
    var keyTimes = [];        // keystroke timestamps for rhythm capture
    var clickPoints = [];
    var state = { tab: "chat", taste: null, decision: null, question: null,
      typing: null, typingStart: 0, art: null, compare: null, impersonation: null };

    clear(container);
    var styleNode = el("style", null, CSS);
    container.appendChild(styleNode);
    var wrap = el("div", "mirror-wrap");
    container.appendChild(wrap);

    /* header */
    var head = el("div", "mirror-head");
    var headLeft = el("div");
    headLeft.appendChild(el("h1", "mirror-title", "🪞 The Mirror"));
    var badges = el("div");
    badges.appendChild(el("span", "mirror-badge", "World #1004"));
    badges.appendChild(el("span", "mirror-badge", "Simulated twin 示意/虛構"));
    badges.appendChild(el("span", "mirror-badge", "Learns only from you, in-browser"));
    headLeft.appendChild(badges);
    headLeft.appendChild(el("p", "mirror-sub",
      "A digital twin that learns your vocabulary, typing rhythm, click patterns and tastes — " +
      "then talks, paints and decides like you. The more you feed it, the uncannier the reflection. " +
      "Nothing leaves this browser; the twin lives in the shared soul (WB.soul)."));
    head.appendChild(headLeft);
    var maturityBox = el("div", "mirror-maturity");
    head.appendChild(maturityBox);
    wrap.appendChild(head);
    var toastBox = el("div");
    wrap.appendChild(toastBox);

    function toast(text) {
      clear(toastBox);
      var t = el("div", "mirror-toast", text);
      toastBox.appendChild(t);
      if (typeof setTimeout === "function") { var timer = setTimeout(function () { if (!destroyed && t.parentNode) t.parentNode.removeChild(t); }, 6000); if (timer && timer.unref) timer.unref(); }
    }
    function celebrate(milestones) {
      (milestones || []).forEach(function (ms) {
        toast("✨ Milestone: " + ms.label + " — twin DNA mutated (+" + ms.dna + ").");
        if (M.remember) M.remember("Mirror milestone reached: " + ms.label);
      });
    }
    function persist() { if (M.syncToSoul) M.syncToSoul(twin); renderMaturity(); }
    function renderMaturity() {
      clear(maturityBox);
      var mat = M.maturity(twin);
      maturityBox.appendChild(el("h3", null, "Twin maturity — " + mat.stage));
      var meter = el("div", "mirror-meter");
      var fill = el("div", "mirror-meter-fill");
      fill.style.width = Math.max(1, mat.score) + "%";
      meter.appendChild(fill);
      maturityBox.appendChild(meter);
      maturityBox.appendChild(el("div", null, fmt(mat.score) + "% · mood: " + twin.mood +
        " · vocab " + fmt(twin.stats.vocabSize) + " words"));
      mat.parts.forEach(function (p) {
        var row = el("div", "mirror-part");
        row.appendChild(el("span", null, p.label));
        row.appendChild(el("span", null, p.score + "%"));
        maturityBox.appendChild(row);
        var bar = el("div", "mirror-part-bar");
        var f = el("div", "mirror-part-fill");
        f.style.width = Math.max(1, p.score) + "%";
        bar.appendChild(f);
        maturityBox.appendChild(bar);
      });
      maturityBox.appendChild(el("p", "mirror-hint", mat.nextStep));
    }

    /* tabs */
    var tabsDef = [
      ["chat", "💬 Chat"], ["train", "✍️ Train"], ["taste", "🎲 Taste games"],
      ["decide", "⚖️ Decisions"], ["art", "🎨 Twin art"], ["compare", "🔍 Compare"], ["profile", "🧬 Profile"]
    ];
    var tabBar = el("div", "mirror-tabs");
    var panel = el("div", "mirror-panel");
    var tabButtons = {};
    tabsDef.forEach(function (def) {
      var b = el("button", "mirror-tab", def[1]);
      b.type = "button";
      on(b, "click", function () { state.tab = def[0]; render(); });
      tabButtons[def[0]] = b;
      tabBar.appendChild(b);
    });
    wrap.appendChild(tabBar);
    wrap.appendChild(panel);
    wrap.appendChild(el("p", "mirror-foot",
      "Copyright © WhiskyBoss, All Rights Reserved. The Mirror is a simulated/fictional twin (示意/虛構): " +
      "a Markov/style/taste model trained only on what you type and choose here. It is not you, " +
      "and its guesses are entertainment, not advice."));

    function captureKeys(node) {
      on(node, "keydown", function () {
        var now = Date.now();
        if (keyTimes.length && now - keyTimes[keyTimes.length - 1] > 4000) flushKeys();
        keyTimes.push(now);
        if (keyTimes.length >= 60) flushKeys();
      });
    }
    function flushKeys() {
      if (keyTimes.length < 3) { keyTimes = []; return; }
      var intervals = [], i;
      for (i = 1; i < keyTimes.length; i++) intervals.push(keyTimes[i] - keyTimes[i - 1]);
      keyTimes = [];
      var res = M.ingestRhythm(twin, intervals);
      celebrate(res.newMilestones);
    }

    /* ---------- CHAT ---------- */
    function renderChat() {
      panel.appendChild(el("h2", null, "Talk to your twin"));
      panel.appendChild(el("p", "mirror-hint",
        "Every message teaches the twin your words, sentence length, punctuation and mood. " +
        "It replies in your style — at first borrowed from a seed corpus, increasingly your own voice."));
      var log = el("div", "mirror-chatlog");
      panel.appendChild(log);
      function addMsg(who, text, cls) {
        var m = el("div", "mirror-msg " + cls);
        m.appendChild(el("span", "mirror-who", who));
        m.appendChild(document.createTextNode ? document.createTextNode(text) : el("span", null, text));
        log.appendChild(m);
        if (log.scrollTop !== undefined) log.scrollTop = 999999;
        return m;
      }
      if (!twin.stats.chats) {
        addMsg("Your twin", "Hi. I am your reflection, still blank. Tell me about your day, " +
          "your favorite places, what you ate, what you are avoiding — in your own words. " +
          "The more honestly you type, the more I will sound like you.", "twin");
      } else {
        addMsg("Your twin", M.generateInStyle(twin, { sentences: 2 }) || "Welcome back. I kept your voice warm.", "twin");
      }
      var input = el("textarea", "mirror-textarea");
      input.placeholder = "Type like yourself — slang, fragments, emoji, all of it counts…";
      input.rows = 3;
      captureKeys(input);
      panel.appendChild(input);
      var row = el("div", "mirror-row");
      var send = btn("Send to twin", "primary", function () {
        var text = (input.value || "").trim();
        if (!text) return;
        flushKeys();
        addMsg("You", text, "you");
        input.value = "";
        var res = M.reply(twin, text);
        addMsg("Your twin · " + res.strategy + " · mood " + res.mood, res.text, "twin");
        celebrate(res.newMilestones);
        persist();
      });
      row.appendChild(send);
      row.appendChild(btn("Twin, ask me something", "", function () {
        var q = M.nextQuestion(twin, {});
        state.question = q;
        addMsg("Your twin asks", q.text, "twin");
        input.focus && input.focus();
      }));
      row.appendChild(btn("Twin monologue", "", function () {
        addMsg("Your twin, unprompted", M.generateInStyle(twin, { sentences: 4 }), "twin");
        persist();
      }));
      panel.appendChild(row);
      on(input, "keydown", function (ev) {
        if (ev && ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) send.click && send.click();
      });
      panel.appendChild(el("p", "mirror-hint", "Ctrl/Cmd+Enter to send. Your keystroke rhythm is learned too (timings only, stored locally)."));
    }

    /* ---------- TRAIN ---------- */
    function renderTrain() {
      panel.appendChild(el("h2", null, "Train the reflection"));
      panel.appendChild(el("p", "mirror-hint", "Three feeds: free writing (vocabulary + style), a typing test (rhythm), and a click pad (pointing pattern)."));
      panel.appendChild(el("h3", null, "1 · Free writing"));
      var q = state.question || M.nextQuestion(twin, {});
      state.question = q;
      panel.appendChild(el("div", "mirror-prompt", "Twin asks: " + q.text));
      var write = el("textarea", "mirror-textarea");
      write.placeholder = "Answer in your real voice. Paragraphs beat fragments for style learning…";
      captureKeys(write);
      panel.appendChild(write);
      var row = el("div", "mirror-row");
      row.appendChild(btn("Feed this to the twin", "primary", function () {
        var text = (write.value || "").trim();
        if (!text) { toast("Write something first — even two honest sentences."); return; }
        flushKeys();
        var res = M.ingestText(twin, text, "train");
        celebrate(res.newMilestones);
        toast("Learned " + res.learned + " tokens. Vocabulary now " + twin.stats.vocabSize +
          " words; mood read as " + res.mood + ".");
        write.value = "";
        state.question = M.nextQuestion(twin, {});
        persist(); render();
      }));
      row.appendChild(btn("New question", "", function () { state.question = M.nextQuestion(twin, {}); render(); }));
      panel.appendChild(row);

      panel.appendChild(el("h3", null, "2 · Typing rhythm lab"));
      var prompt = state.typing || M.nextTypingPrompt(twin, {});
      state.typing = prompt;
      panel.appendChild(el("div", "mirror-prompt", prompt.text));
      var typeInput = el("input", "mirror-input");
      typeInput.placeholder = "Type the sentence above exactly…";
      var typeTimes = [];
      on(typeInput, "keydown", function () {
        if (!state.typingStart) state.typingStart = Date.now();
        typeTimes.push(Date.now());
      });
      panel.appendChild(typeInput);
      var resultBox = el("div");
      var trow = el("div", "mirror-row");
      trow.appendChild(btn("Score my typing", "primary", function () {
        var elapsed = state.typingStart ? Date.now() - state.typingStart : 0;
        var intervals = [], i;
        for (i = 1; i < typeTimes.length; i++) intervals.push(typeTimes[i] - typeTimes[i - 1]);
        var score = M.typingScore(prompt.text, typeInput.value || "", elapsed, intervals);
        twin.stats.typingTests++;
        var res = M.ingestRhythm(twin, intervals, score.netWpm);
        celebrate(res.newMilestones);
        clear(resultBox);
        resultBox.appendChild(el("div", "mirror-toast",
          "Grade " + score.grade + " · " + score.netWpm + " net wpm · accuracy " +
          Math.round(score.accuracy * 100) + "% · rhythm: " + score.rhythm.rhythmLabel));
        state.typingStart = 0;
        persist();
      }));
      trow.appendChild(btn("New prompt", "", function () {
        state.typing = M.nextTypingPrompt(twin, {}); state.typingStart = 0; render();
      }));
      panel.appendChild(trow);
      panel.appendChild(resultBox);
      if (twin.rhythm.samples) {
        var a = M.analyzeIntervals(twin.rhythm.intervals);
        panel.appendChild(el("p", "mirror-hint", "Learned rhythm so far: " + a.rhythmLabel +
          " · ~" + a.estimatedWpm + " wpm · median key interval " + a.medianInterval +
          " ms · burstiness " + a.burstiness + " (" + a.samples + " keystrokes)."));
      }

      panel.appendChild(el("h3", null, "3 · Click pattern pad"));
      panel.appendChild(el("p", "mirror-hint", "Click around the pad like you normally would — fast, slow, clustered, scattered. The twin learns where your attention lands."));
      var pad = el("div", "mirror-clickpad");
      on(pad, "click", function (ev) {
        var rect = pad.getBoundingClientRect ? pad.getBoundingClientRect() : { left: 0, top: 0, width: 600, height: 220 };
        var x = rect.width ? ((ev.clientX || 0) - rect.left) / rect.width : 0.5;
        var y = rect.height ? ((ev.clientY || 0) - rect.top) / rect.height : 0.5;
        x = Math.max(0, Math.min(1, x)); y = Math.max(0, Math.min(1, y));
        clickPoints.push({ x: x, y: y, t: Date.now() });
        var dot = el("div", "mirror-clickdot");
        dot.style.left = (x * 100) + "%"; dot.style.top = (y * 100) + "%";
        pad.appendChild(dot);
        if (clickPoints.length >= 5) {
          var res = M.ingestClicks(twin, clickPoints.splice(0, clickPoints.length));
          celebrate(res.newMilestones);
          clickLabel.textContent = "Click pattern: " + M.clickPatternLabel(twin) +
            " (" + twin.clicks.samples + " clicks learned).";
          persist();
        }
      });
      panel.appendChild(pad);
      var clickLabel = el("p", "mirror-hint", twin.clicks.samples
        ? "Click pattern: " + M.clickPatternLabel(twin) + " (" + twin.clicks.samples + " clicks learned)."
        : "No clicks learned yet.");
      panel.appendChild(clickLabel);
    }

    /* ---------- TASTE ---------- */
    function traitBars(container) {
      M.TRAITS.forEach(function (k) {
        var v = twin.traits[k] || 0;
        var row = el("div", "mirror-trait");
        row.appendChild(el("span", null, M.TRAIT_LABELS[k]));
        var track = el("div", "mirror-trait-track");
        var fill = el("div", "mirror-trait-fill");
        // bar from center: negative extends left, positive right
        if (v >= 0) { fill.style.left = "50%"; fill.style.width = (v * 50) + "%"; }
        else { fill.style.left = (50 + v * 50) + "%"; fill.style.width = (-v * 50) + "%"; }
        track.appendChild(fill);
        row.appendChild(track);
        row.appendChild(el("span", null, (v > 0 ? "+" : "") + v.toFixed(2)));
        container.appendChild(row);
      });
    }
    function renderTaste() {
      panel.appendChild(el("h2", null, "Preference games"));
      panel.appendChild(el("p", "mirror-hint",
        "Pick what you'd actually choose. Each pick updates an Elo ranking of things you love " +
        "and an 8-trait taste vector. The twin picks maximally informative pairs (active learning), " +
        "and quietly predicts your answer before you click."));
      var next = state.taste || M.nextTastePair(twin, {});
      state.taste = next;
      if (!next) { panel.appendChild(el("p", null, "Taste bank unavailable.")); return; }
      var pair = next.pair, pred = next.prediction;
      panel.appendChild(el("div", "mirror-scenario",
        "Which do you prefer " + pair[3] + "?  (" + pair[2] + ")"));
      var cards = el("div", "mirror-cards");
      [0, 1].forEach(function (side) {
        var card = el("button", "mirror-card", pair[side]);
        card.type = "button";
        card.appendChild(el("small", null, "Twin predicts " +
          Math.round((side === 0 ? pred.probabilityA : pred.probabilityB) * 100) + "% you pick this"));
        on(card, "click", function () {
          var guessed = pred.side === side;
          var res = M.ingestChoice(twin, pair, side);
          celebrate(res.newMilestones);
          toast((guessed ? "🎯 Twin guessed right. " : "😲 Twin was surprised — learning. ") +
            "You chose “" + res.chosen + "” over “" + res.rejected + "”.");
          state.taste = null;
          persist(); render();
        });
        cards.appendChild(card);
      });
      panel.appendChild(cards);
      var row = el("div", "mirror-row");
      row.appendChild(btn("Skip this pair", "", function () { state.taste = M.nextTastePair(twin, {}); render(); }));
      ["food", "travel", "music", "home", "activity", "work", "color", "season"].forEach(function (dim) {
        row.appendChild(btn(dim, "", function () { state.taste = M.nextTastePair(twin, { dimension: dim }); render(); }));
      });
      panel.appendChild(row);
      panel.appendChild(el("h3", null, "Learned taste traits (" + twin.traitEvidence + " pieces of evidence)"));
      traitBars(panel);
      var summary = M.tasteSummary(twin);
      if (summary.topItems.length) {
        panel.appendChild(el("h3", null, "Your Elo favorites"));
        var chips = el("div", "mirror-chips");
        summary.topItems.forEach(function (it) {
          chips.appendChild(el("span", "mirror-chip", it[0] + " · " + Math.round(it[1])));
        });
        panel.appendChild(chips);
      }
      panel.appendChild(el("p", "mirror-hint", "Choices made: " + twin.stats.choices +
        ". Prediction confidence grows with evidence; early guesses are honest coin flips."));
    }

    /* ---------- DECISIONS ---------- */
    function renderDecide() {
      panel.appendChild(el("h2", null, "Decision arena"));
      panel.appendChild(el("p", "mirror-hint",
        "Rehearse life in miniature. Choose as yourself; the twin first predicts your choice from its " +
        "trait model, then learns from the reveal. Or let the twin decide as you, and judge it."));
      var next = state.decision || M.nextDecision(twin, {});
      state.decision = next;
      if (!next) { panel.appendChild(el("p", null, "Decision bank unavailable.")); return; }
      var sc = next.scenario, pred = next.prediction;
      panel.appendChild(el("div", "mirror-scenario", sc[0]));
      panel.appendChild(el("p", "mirror-hint", "Category: " + sc[3] + " · stakes " + "★".repeat(sc[6]) +
        " · twin leans " + (pred.side === 0 ? "left" : "right") + " (" +
        Math.round(Math.max(pred.probabilityA, pred.probabilityB) * 100) + "%, confidence " +
        Math.round(pred.confidence * 100) + "%)"));
      var cards = el("div", "mirror-cards");
      [0, 1].forEach(function (side) {
        var card = el("button", "mirror-card", side === 0 ? sc[1] : sc[2]);
        card.type = "button";
        card.appendChild(el("small", null, M.explainTraits(twin, side === 0 ? sc[4] : sc[5])));
        on(card, "click", function () {
          var res = M.ingestDecision(twin, sc, side);
          celebrate(res.newMilestones);
          toast(res.twinWasRight ? "🎯 The twin knew. It is becoming you."
            : "😲 The twin misread you — trait model updated.");
          if (M.remember && twin.stats.decisions % 10 === 0) {
            M.remember("Mirror twin rehearsed " + twin.stats.decisions + " decisions; maturity " + M.maturity(twin).score + "%.");
          }
          state.decision = null;
          persist(); render();
        });
        cards.appendChild(card);
      });
      panel.appendChild(cards);
      var row = el("div", "mirror-row");
      row.appendChild(btn("🤖 Let the twin decide as me", "primary", function () {
        var d = M.decideAsTwin(twin, sc, {});
        toast("Twin decides: “" + d.option + "”" + (d.explored ? " (exploring, against its model)" : "") +
          " — " + d.reasoning);
      }));
      row.appendChild(btn("Skip scenario", "", function () { state.decision = M.nextDecision(twin, {}); render(); }));
      panel.appendChild(row);
      panel.appendChild(el("h3", null, "Trait model behind the predictions"));
      traitBars(panel);
      panel.appendChild(el("p", "mirror-hint", "Decisions rehearsed: " + twin.stats.decisions + "."));
    }

    /* ---------- ART ---------- */
    function drawArt(canvas, spec) {
      var ctx2d = null;
      try { ctx2d = canvas.getContext && canvas.getContext("2d"); } catch (e) { ctx2d = null; }
      if (!ctx2d) return false;
      canvas.width = spec.width; canvas.height = spec.height;
      ctx2d.fillStyle = spec.background;
      ctx2d.fillRect(0, 0, spec.width, spec.height);
      // soft radial glow from palette
      try {
        var grad = ctx2d.createRadialGradient(spec.width / 2, spec.height / 2, 40, spec.width / 2, spec.height / 2, spec.width * 0.7);
        grad.addColorStop(0, spec.palette.colors[2] + "55");
        grad.addColorStop(1, "transparent");
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(0, 0, spec.width, spec.height);
      } catch (e) { /* gradient optional */ }
      spec.shapes.forEach(function (s) {
        ctx2d.save();
        ctx2d.translate(s.x, s.y);
        ctx2d.rotate(s.rotation);
        ctx2d.globalAlpha = s.alpha;
        ctx2d.fillStyle = s.color;
        ctx2d.strokeStyle = s.color;
        ctx2d.lineWidth = s.stroke === "bold" ? 4 : s.stroke === "thin" ? 1 : 2;
        if (s.stroke === "dashed" && ctx2d.setLineDash) ctx2d.setLineDash([6, 5]);
        var r = s.size;
        ctx2d.beginPath();
        switch (s.shape) {
          case "circle": case "dot": ctx2d.arc(0, 0, r, 0, Math.PI * 2); ctx2d.fill(); break;
          case "ring": ctx2d.arc(0, 0, r, 0, Math.PI * 2); ctx2d.stroke(); break;
          case "arc": ctx2d.arc(0, 0, r, 0, Math.PI * 1.3); ctx2d.stroke(); break;
          case "wave": case "ripple": case "curve":
            ctx2d.moveTo(-r, 0); ctx2d.quadraticCurveTo(0, -r, r, 0); ctx2d.stroke(); break;
          case "spiral":
            for (var a = 0; a < Math.PI * 5; a += 0.35) {
              var rr = r * a / (Math.PI * 5);
              var px = Math.cos(a) * rr, py = Math.sin(a) * rr;
              if (a === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke(); break;
          case "triangle": case "peak":
            ctx2d.moveTo(0, -r); ctx2d.lineTo(r, r); ctx2d.lineTo(-r, r); ctx2d.closePath(); ctx2d.fill(); break;
          case "line": case "thread":
            ctx2d.moveTo(-r, 0); ctx2d.lineTo(r, 0); ctx2d.stroke(); break;
          case "petal": case "leaf":
            ctx2d.moveTo(0, -r); ctx2d.quadraticCurveTo(r, 0, 0, r);
            ctx2d.quadraticCurveTo(-r, 0, 0, -r); ctx2d.fill(); break;
          case "star": case "burst":
            for (var i = 0; i < 10; i++) {
              var ang = i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
              var sx = Math.cos(ang) * rad, sy = Math.sin(ang) * rad;
              if (i === 0) ctx2d.moveTo(sx, sy); else ctx2d.lineTo(sx, sy);
            }
            ctx2d.closePath(); ctx2d.fill(); break;
          case "grid":
            for (var gx = -1; gx <= 1; gx++) for (var gy = -1; gy <= 1; gy++) {
              ctx2d.fillRect(gx * r * 0.7 - 2, gy * r * 0.7 - 2, 4, 4);
            }
            break;
          case "moon":
            ctx2d.arc(0, 0, r, Math.PI * 0.35, Math.PI * 1.65); ctx2d.stroke(); break;
          case "cross":
            ctx2d.moveTo(-r, 0); ctx2d.lineTo(r, 0); ctx2d.moveTo(0, -r); ctx2d.lineTo(0, r); ctx2d.stroke(); break;
          case "diamond":
            ctx2d.moveTo(0, -r); ctx2d.lineTo(r * 0.7, 0); ctx2d.lineTo(0, r); ctx2d.lineTo(-r * 0.7, 0);
            ctx2d.closePath(); ctx2d.fill(); break;
          default: ctx2d.arc(0, 0, r * 0.7, 0, Math.PI * 2); ctx2d.fill();
        }
        ctx2d.restore();
      });
      ctx2d.globalAlpha = 1;
      return true;
    }
    function renderArt() {
      panel.appendChild(el("h2", null, "Art in your palette"));
      panel.appendChild(el("p", "mirror-hint",
        "The twin chooses a palette from your mood, topics and color taste, a motif from your " +
        "dominant topic, and bends density/symmetry with soul DNA, typing burstiness and click gravity."));
      if (!state.art) state.art = M.artSpec(twin, {});
      var spec = state.art;
      celebrate(spec.newMilestones); spec.newMilestones = [];
      panel.appendChild(el("h3", null, "“" + spec.title + "”"));
      var canvas = el("canvas", "mirror-canvas");
      canvas.width = spec.width; canvas.height = spec.height;
      panel.appendChild(canvas);
      var drew = drawArt(canvas, spec);
      if (!drew) panel.appendChild(el("p", "mirror-hint", "(Canvas unavailable here — palette and motif below still describe the piece.)"));
      var sw = el("div", "mirror-swatches");
      spec.palette.colors.forEach(function (c) {
        var s = el("div", "mirror-swatch");
        s.style.background = c;
        s.title = c;
        sw.appendChild(s);
      });
      panel.appendChild(sw);
      panel.appendChild(el("p", "mirror-hint", spec.caption + " Colors: " + spec.palette.colors.join(" ") +
        " · " + spec.shapes.length + " shapes · seed " + spec.seed));
      var row = el("div", "mirror-row");
      row.appendChild(btn("🎨 Paint another", "primary", function () {
        state.art = M.artSpec(twin, { seed: Date.now() % 100000000 });
        persist(); render();
      }));
      M.MOODS.forEach(function (mood) {
        row.appendChild(btn(mood, "", function () {
          twin.mood = mood;
          state.art = M.artSpec(twin, { seed: Date.now() % 100000000, mood: mood });
          persist(); render();
        }));
      });
      panel.appendChild(row);
      panel.appendChild(el("p", "mirror-hint", "Artworks generated: " + twin.stats.artworks + "."));
    }

    /* ---------- COMPARE ---------- */
    function renderCompare() {
      panel.appendChild(el("h2", null, "Compare mode"));
      panel.appendChild(el("p", "mirror-hint",
        "Paste two texts to compare voices, or paste your own writing and let the twin answer " +
        "in kind — then measure how close the reflection really is."));
      var a = el("textarea", "mirror-textarea");
      a.placeholder = "Text A — paste anything written by a human (maybe you)…";
      var b = el("textarea", "mirror-textarea");
      b.placeholder = "Text B — another voice, or leave empty and use the twin button…";
      panel.appendChild(el("h3", null, "Text A")); panel.appendChild(a);
      panel.appendChild(el("h3", null, "Text B")); panel.appendChild(b);
      var out = el("div");
      function showComparison(cmp, labelA, labelB) {
        clear(out);
        out.appendChild(el("div", "mirror-toast",
          "Similarity " + Math.round(cmp.similarity.score * 100) + "% — " + cmp.verdict +
          " Shared words: " + cmp.similarity.sharedWords +
          (cmp.sharedTopics.length ? " · shared topics: " + cmp.sharedTopics.join(", ") : "")));
        var table = el("table", "mirror-table");
        var headRow = el("tr");
        [ "Measure", labelA, labelB ].forEach(function (h) { headRow.appendChild(el("th", null, h)); });
        table.appendChild(headRow);
        cmp.rows.forEach(function (r) {
          var tr = el("tr");
          tr.appendChild(el("td", null, r.label));
          tr.appendChild(el("td", null, String(r.a)));
          tr.appendChild(el("td", null, String(r.b)));
          table.appendChild(tr);
        });
        out.appendChild(table);
      }
      var row = el("div", "mirror-row");
      row.appendChild(btn("Compare A vs B", "primary", function () {
        if (!(a.value || "").trim() || !(b.value || "").trim()) { toast("Both texts need some words."); return; }
        showComparison(M.compareTexts(a.value, b.value), "Text A", "Text B");
      }));
      row.appendChild(btn("Compare A vs my twin", "", function () {
        if (!(a.value || "").trim()) { toast("Paste your writing as Text A first."); return; }
        var cmp = M.compareToTwin(twin, a.value, {});
        b.value = cmp.twinText;
        showComparison(cmp, "You (Text A)", "Your twin");
        toast("Twin maturity " + cmp.maturity.score + "% (" + cmp.maturity.stage + ").");
      }));
      row.appendChild(btn("🎭 Impersonation test", "", function () {
        var test = M.twinImpersonationTest(twin, {});
        state.impersonation = test;
        clear(out);
        out.appendChild(el("p", "mirror-hint", "One of these was generated by your twin; the other is a seed-corpus decoy. Which sounds like you?"));
        var cards = el("div", "mirror-cards");
        test.options.forEach(function (text, idx) {
          var card = el("button", "mirror-card", text);
          card.type = "button";
          card.appendChild(el("small", null, "Option " + (idx + 1) + " — tap if this is your twin"));
          on(card, "click", function () {
            toast(idx === test.twinIndex
              ? "🎯 Correct — that was your twin. The reflection is recognizable."
              : "😲 That was the decoy. Feed the twin more of your words and retry.");
            if (M.remember) M.remember("Mirror impersonation test: visitor " + (idx === test.twinIndex ? "recognized" : "missed") + " the twin.");
          });
          cards.appendChild(card);
        });
        out.appendChild(cards);
      }));
      panel.appendChild(row);
      panel.appendChild(out);
    }

    /* ---------- PROFILE ---------- */
    function statGrid(items) {
      var grid = el("div", "mirror-statgrid");
      items.forEach(function (it) {
        var s = el("div", "mirror-stat");
        s.appendChild(el("b", null, String(it[1])));
        s.appendChild(el("span", null, it[0]));
        grid.appendChild(s);
      });
      return grid;
    }
    function renderProfile() {
      panel.appendChild(el("h2", null, "Twin profile"));
      var summary = M.summary(twin);
      panel.appendChild(el("div", "mirror-scenario", summary.narrative));
      panel.appendChild(statGrid([
        ["Maturity", summary.maturity.score + "%"], ["Stage", summary.maturity.stage],
        ["Vocabulary", twin.stats.vocabSize], ["Tokens learned", twin.stats.tokens],
        ["Texts fed", twin.stats.texts], ["Chats", twin.stats.chats],
        ["Taste choices", twin.stats.choices], ["Decisions", twin.stats.decisions],
        ["Typing tests", twin.stats.typingTests], ["Artworks", twin.stats.artworks],
        ["Sessions", twin.stats.sessions], ["Mood", twin.mood]
      ]));
      panel.appendChild(el("h3", null, "Your most-used words (twin's core vocabulary)"));
      var chips = el("div", "mirror-chips");
      M.twinVocabTop(twin, 24, true).forEach(function (w) {
        chips.appendChild(el("span", "mirror-chip", w[0] + " ×" + w[1]));
      });
      if (!chips.firstChild) chips.appendChild(el("span", "mirror-chip", "no words yet — go chat"));
      panel.appendChild(chips);
      panel.appendChild(el("h3", null, "Dominant topics"));
      var tchips = el("div", "mirror-chips");
      M.twinTopics(twin, 8).forEach(function (t) {
        tchips.appendChild(el("span", "mirror-chip", t[0] + " " + Math.round(t[1] * 100) + "%"));
      });
      if (!tchips.firstChild) tchips.appendChild(el("span", "mirror-chip", "unknown yet"));
      panel.appendChild(tchips);
      panel.appendChild(el("h3", null, "Traits"));
      traitBars(panel);
      panel.appendChild(el("h3", null, "Session rhythm — " + summary.sessions.label));
      var bars = el("div", "mirror-hourbars");
      var maxHour = Math.max.apply(null, summary.sessions.histogram.concat([1]));
      summary.sessions.histogram.forEach(function (count, hour) {
        var bar = el("div", "mirror-hourbar");
        bar.style.height = Math.max(4, count / maxHour * 100) + "%";
        bar.title = hour + ":00 — " + count + " session(s)";
        bars.appendChild(bar);
      });
      panel.appendChild(bars);
      panel.appendChild(el("p", "mirror-hint", "Hours 0–23. Peak: " +
        (summary.sessions.peakHour === null ? "—" : summary.sessions.peakHour + ":00") +
        " · click pattern: " + M.clickPatternLabel(twin) + "."));
      panel.appendChild(el("h3", null, "Milestones"));
      var mchips = el("div", "mirror-chips");
      M.MILESTONES.forEach(function (ms) {
        var done = !!twin.milestonesReached[ms.id];
        mchips.appendChild(el("span", "mirror-chip", (done ? "✨ " : "○ ") + ms.label));
      });
      panel.appendChild(mchips);

      panel.appendChild(el("h3", null, "Name your twin"));
      var nameInput = el("input", "mirror-input");
      nameInput.placeholder = "e.g. Mirror-Bozo, Echo, Mini-Me…";
      nameInput.value = twin.name || "";
      panel.appendChild(nameInput);
      var nrow = el("div", "mirror-row");
      nrow.appendChild(btn("Save name", "", function () {
        twin.name = (nameInput.value || "").trim().slice(0, 60);
        persist();
        toast(twin.name ? "Your twin is now “" + twin.name + "”." : "Name cleared.");
        if (twin.name && M.remember) M.remember("Mirror twin named “" + twin.name + "”.");
      }));
      panel.appendChild(nrow);

      panel.appendChild(el("h3", null, "Export / import twin profile"));
      panel.appendChild(el("p", "mirror-hint",
        "The export is plain JSON: vocabulary, style, traits, tastes, rhythm, sessions. " +
        "It contains only what you fed the twin here. Keep it, move it, or delete it."));
      var exportBox = el("textarea", "mirror-textarea");
      exportBox.placeholder = "Exported twin JSON appears here; paste a previous export here to import.";
      panel.appendChild(exportBox);
      var erow = el("div", "mirror-row");
      erow.appendChild(btn("Export twin JSON", "primary", function () {
        exportBox.value = M.exportTwinJSON(twin);
        toast("Twin exported (" + exportBox.value.length + " chars). Copy it somewhere safe.");
        if (M.remember) M.remember("Mirror twin profile exported at " + M.maturity(twin).score + "% maturity.");
      }));
      erow.appendChild(btn("Download .json", "", function () {
        var json = M.exportTwinJSON(twin);
        exportBox.value = json;
        try {
          var blob = new Blob([json], { type: "application/json" });
          var url = URL.createObjectURL(blob);
          var a = el("a");
          a.href = url; a.download = "mirror-twin.json";
          document.body && document.body.appendChild(a);
          a.click && a.click();
          if (a.parentNode) a.parentNode.removeChild(a);
          if (URL.revokeObjectURL) URL.revokeObjectURL(url);
        } catch (e) { toast("Download unavailable here — copy the JSON from the box instead."); }
      }));
      erow.appendChild(btn("Import from box", "", function () {
        try {
          var imported = M.importTwin(exportBox.value);
          twin = imported;
          if (M.setTwin) M.setTwin(twin);
          state.taste = null; state.decision = null; state.art = null;
          persist();
          toast("Twin imported. Maturity " + M.maturity(twin).score + "% — welcome back, reflection.");
          render();
        } catch (e) { toast("Import failed: " + (e && e.message ? e.message : "invalid JSON")); }
      }));
      erow.appendChild(btn("Reset twin", "danger", function () {
        twin = M.resetTwin ? M.resetTwin() : M.createTwin();
        state.taste = null; state.decision = null; state.art = null; state.question = null;
        persist();
        toast("The mirror is blank again. A fresh reflection awaits.");
        render();
      }));
      panel.appendChild(erow);
      var stats = M.dataStats ? M.dataStats() : {};
      panel.appendChild(el("p", "mirror-hint",
        "Under the glass: " + fmt(stats.lexicon || 0) + " lexicon entries, " + fmt(stats.corpus || 0) +
        " seed sentences, " + fmt(stats.phrases || 0) + " phrases, " + fmt(stats.decisions || 0) +
        " decision scenarios, " + fmt(stats.tastePairs || 0) + " taste pairs, " + fmt(stats.palettes || 0) +
        " palettes — all consumed by the twin's logic."));
    }

    function render() {
      if (destroyed) return;
      Object.keys(tabButtons).forEach(function (k) {
        tabButtons[k].className = "mirror-tab" + (k === state.tab ? " active" : "");
      });
      clear(panel);
      try {
        if (state.tab === "chat") renderChat();
        else if (state.tab === "train") renderTrain();
        else if (state.tab === "taste") renderTaste();
        else if (state.tab === "decide") renderDecide();
        else if (state.tab === "art") renderArt();
        else if (state.tab === "compare") renderCompare();
        else renderProfile();
      } catch (e) {
        clear(panel);
        panel.appendChild(el("p", null, "The mirror fogged up (" + (e && e.message) + "). Try another tab."));
      }
      renderMaturity();
    }
    render();
    persist();
    /* core emits world:open itself */
    return function destroy() {
      destroyed = true;
      flushKeys();
      if (clickPoints.length) M.ingestClicks(twin, clickPoints.splice(0, clickPoints.length));
      persist();
      clear(container);
    };
  }

  var worldDef = {
    id: "mirror", name: "The Mirror", icon: "🪞", zh: "鏡像分身",
    desc: "A digital twin learns your vocabulary, rhythms and tastes, then talks, paints and decides like you.",
    color: "#7c6cff", open: openMirror
  };
  M.worldDef = worldDef;
  M.open = openMirror;
  if (WB.registerWorld) WB.registerWorld(worldDef);
  else (WB._pendingWorlds = WB._pendingWorlds || []).push(worldDef);
})();
