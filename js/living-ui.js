/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   World UI: one organism, fed / played with / taught by the visitor.
   DNA comes from WB.soul.dna and mutates via soul:mutate from every world.
   Fictional organism 示意/虛構. Canvas and storage degrade gracefully. */
(function (g) {
  'use strict';
  var WB = g.WB = g.WB || {};
  var L = WB.logic && WB.logic.living;
  var D = WB.dataLiving || {};
  if (!L) return;

  var state = null;
  var particles = [];
  var pointer = null;
  var activeTab = 'care';
  var message = '';
  var mates = [];
  var catalogKind = 'species';
  var catalogQuery = '';
  var shopQuery = '';
  var quizLessonId = null;
  var confirmReset = false;
  var busRegistered = false;
  var mutateEcho = false;
  var rootEl = null;
  var activeDestroy = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return WB.fmt ? WB.fmt(Math.round(n)) : String(Math.round(n)); }
  function species() { return L.byId(state.speciesId); }
  function form() { return L.formFor(state); }
  function pheno() { return L.derivePhenotype(state.dna, species(), form(), state); }

  /* ---------------- persistence via WB.soul ---------------- */
  function soulGet(key) {
    try { return WB.soul && WB.soul.get ? WB.soul.get(key) : null; } catch (e) { return null; }
  }
  function soulSet(key, val) {
    try { if (WB.soul && WB.soul.set) WB.soul.set(key, val); } catch (e) { /* storage unavailable */ }
  }
  function save() {
    if (!state) return;
    state.lastVisitAt = Date.now();
    soulSet('living:state', L.serialize(state));
  }
  function loadState() {
    var raw = soulGet('living:state');
    var dna = (WB.soul && Array.isArray(WB.soul.dna) && WB.soul.dna.length) ? WB.soul.dna : null;
    if (typeof raw === 'string' && raw) state = L.deserialize(raw, { dna: dna });
    else if (raw && typeof raw === 'object') state = L.normalizeState(raw, { dna: dna });
    else state = L.defaultState({ dna: dna, seed: 'living:' + ((WB.soul && WB.soul.profile && WB.soul.profile.name) || 'visitor') });
    L.refreshTraits(state);
    /* Neglect: real time away becomes accelerated organism time. */
    var awayHours = (Date.now() - (state.lastVisitAt || Date.now())) / 3600000;
    if (awayHours > 0.75) {
      var report = L.applyNeglect(state, awayHours * 4, Math.random);
      message = 'While you were away (' + awayHours.toFixed(1) + 'h), ' + state.name + ' lived on without you' +
        (state.dormant ? ' and withered into dormancy. Feed and revive it.' :
          state.wither > 0.35 ? ' and withered noticeably.' : '.') +
        (report.events.length ? ' ' + report.events[0] : '');
    }
    save();
    return state;
  }
  /* DNA mutated by actions across ALL worlds: listen once, forever. When the
     world is closed we still mutate the persisted organism. */
  function ensureBusListener() {
    if (busRegistered || !WB.bus || !WB.bus.on) return;
    busRegistered = true;
    WB.bus.on('soul:mutate', function (data) {
      mutateEcho = true;
      try {
        var amount = data && data.amount ? Math.abs(data.amount) : 1;
        var source = data && data.source ? String(data.source) : 'another world';
        if (!state) loadState();
        var result = L.applyMutation(state, Math.min(12, amount), source, Math.random);
        if (rootEl) {
          message = result.message;
          particles = WB.livingRender ? WB.livingRender.spawnParticles(particles, 'sparkle', 320, 190, 16) : particles;
          renderAll();
        }
        save();
      } catch (e) { /* never break another world */ }
    });
  }
  function mutateSoul(amount, source) {
    mutateEcho = false;
    try { if (WB.soul && WB.soul.mutate) WB.soul.mutate(amount, source); } catch (e) { /* ignore */ }
    if (!mutateEcho) {
      /* Core did not echo soul:mutate synchronously; apply directly. */
      L.applyMutation(state, amount, source, Math.random);
    }
  }
  function remember(text) {
    try { if (WB.soul && WB.soul.remember) WB.soul.remember('living', text); } catch (e) { /* ignore */ }
  }

  /* ---------------- styles (scoped, injected once per open) ---------------- */
  var CSS = [
    '.lv-wrap{font-family:system-ui,sans-serif;color:inherit;max-width:1060px;margin:0 auto;padding:10px}',
    '.lv-head{display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;justify-content:space-between}',
    '.lv-title{font-size:26px;font-weight:800}.lv-sub{opacity:.78;font-size:13px}',
    '.lv-canvas{width:100%;height:auto;border-radius:16px;display:block;background:#16241c;cursor:pointer;touch-action:manipulation}',
    '.lv-msg{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(127,180,120,.16);border:1px solid rgba(127,180,120,.4);min-height:20px}',
    '.lv-tabs{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}',
    '.lv-tab,.lv-btn{border:1px solid rgba(140,160,140,.55);background:rgba(127,150,127,.14);color:inherit;border-radius:999px;padding:7px 13px;cursor:pointer;font-size:14px}',
    '.lv-tab.lv-on{background:rgba(90,170,100,.45);font-weight:700}',
    '.lv-btn:hover,.lv-tab:hover{filter:brightness(1.18)}.lv-btn:disabled{opacity:.45;cursor:default}',
    '.lv-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}',
    '.lv-card{border:1px solid rgba(140,160,140,.4);border-radius:14px;padding:12px;background:rgba(127,150,127,.08)}',
    '.lv-card h3{margin:2px 0 8px;font-size:16px}.lv-small{font-size:12.5px;opacity:.82;line-height:1.5}',
    '.lv-bar{height:10px;border-radius:6px;background:rgba(127,127,127,.28);overflow:hidden;margin:3px 0 8px}',
    '.lv-fill{height:100%;border-radius:6px;transition:width .5s}',
    '.lv-row{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:5px 0;border-bottom:1px dashed rgba(140,160,140,.25)}',
    '.lv-chip{display:inline-block;margin:2px;padding:3px 9px;border-radius:999px;background:rgba(120,170,120,.2);font-size:12px}',
    '.lv-warn{padding:7px 10px;border-radius:10px;margin:5px 0;background:rgba(220,160,60,.18)}',
    '.lv-crit{background:rgba(220,80,60,.22)}',
    '.lv-input,.lv-select{padding:8px 10px;border-radius:10px;border:1px solid rgba(140,160,140,.55);background:rgba(127,150,127,.1);color:inherit;font-size:14px;max-width:100%}',
    '.lv-journal{max-height:420px;overflow:auto}.lv-journal div{padding:6px 0;border-bottom:1px dashed rgba(140,160,140,.25);font-size:13.5px;line-height:1.5}',
    '.lv-swatch{display:inline-block;width:16px;height:16px;border-radius:50%;vertical-align:-3px;margin-right:6px;border:1px solid rgba(0,0,0,.25)}'
  ].join('\n');

  function statBar(label, value, hue) {
    var v = Math.round(value);
    return '<div class="lv-row"><span>' + esc(label) + '</span><b>' + v + '</b></div>' +
      '<div class="lv-bar"><div class="lv-fill" style="width:' + v + '%;background:hsl(' + hue + ',62%,' +
      (v < 25 ? 46 : 54) + '%)"></div></div>';
  }
  function headerHtml() {
    var sp = species(), fm = form(), needs = L.needsReport(state);
    var weather = L.weatherForDay(state.ageDays, state.biomeId);
    var hour = Math.floor(state.hour), mins = Math.floor((state.hour - hour) * 60);
    return '<div class="lv-head"><div><div class="lv-title">🌱 ' + esc(state.name) +
      ' <span class="lv-sub">the ' + esc(sp.name) + ' · <i>' + esc(sp.latin) + '</i></span></div>' +
      '<div class="lv-sub">' + esc(fm ? fm.name : state.stage) + ' · generation ' + state.generation +
      ' · age ' + Math.floor(state.ageDays) + 'd · level ' + state.level + ' (' + fmt(state.xp) + ' XP)' +
      ' · 🪙 ' + fmt(state.coins) + ' · care ' + needs.careScore + ' · happiness ' + needs.happiness + '</div></div>' +
      '<div class="lv-sub">' + esc(state.biomeId.replace(/-/g, ' ')) + ' · ' + L.seasonForDay(state.ageDays) +
      ' · ' + esc(weather.name) + ' · ' + (hour < 10 ? '0' : '') + hour + ':' + (mins < 10 ? '0' : '') + mins +
      (state.asleep ? ' · 💤 asleep' : '') + (state.dormant ? ' · 🥀 dormant' : '') +
      '<br>DNA ' + L.dnaFingerprint(state.dna) + ' · mutations ' + state.mutations +
      ' · wither ' + Math.round(state.wither * 100) + '%</div></div>';
  }
  function tabsHtml() {
    var tabs = [['care', '💚 Care'], ['feed', '🍽 Feed'], ['play', '🎲 Play & Teach'],
      ['evolve', '🦋 Evolve'], ['breed', '🥚 Breed'], ['eco', '🌿 Ecosystem'],
      ['journal', '📖 Journal'], ['guide', '🧭 Guide'], ['catalog', '🔎 Catalog']];
    return '<div class="lv-tabs">' + tabs.map(function (t) {
      return '<button class="lv-tab' + (activeTab === t[0] ? ' lv-on' : '') + '" data-action="tab" data-id="' + t[0] + '">' + t[1] + '</button>';
    }).join('') + '</div>';
  }

  function careHtml() {
    var needs = L.needsReport(state), sp = species(), p = pheno();
    var bars = L.STAT_KEYS.map(function (k, i) {
      var label = k === 'satiety' ? 'satiety (hunger ' + Math.round(100 - state.stats.satiety) + ')' : k;
      return statBar(label, state.stats[k], 8 + i * 29);
    }).join('');
    var warnings = needs.warnings.length ? needs.warnings.map(function (w) {
      return '<div class="lv-warn' + (w.level === 'critical' ? ' lv-crit' : '') + '">' + esc(w.text) + '</div>';
    }).join('') : '<div class="lv-small">All needs are met. ' + esc(state.name) + ' is thriving.</div>';
    var quests = L.dailyQuests(state).map(function (q) {
      return '<div class="lv-row"><span>' + esc(q.text) + '</span><span class="lv-small">+' + q.reward + '🪙</span></div>';
    }).join('');
    var traits = L.activeTraits(state).slice(0, 24).map(function (t) {
      return '<span class="lv-chip" title="' + esc(t.cat + ' · ' + t.rarity) + '">' + esc(t.name) + '</span>';
    }).join('');
    var meds = Object.keys(state.inventory.medicines).filter(function (id) { return state.inventory.medicines[id] > 0; })
      .map(function (id) {
        var m = L.byId(id);
        return '<div class="lv-row"><span>' + esc(m.name) + ' ×' + state.inventory.medicines[id] +
          ' <span class="lv-small">(cures ' + esc(m.cures) + ')</span></span>' +
          '<button class="lv-btn" data-action="heal" data-id="' + id + '">Give</button></div>';
      }).join('') || '<div class="lv-small">No medicines stocked — buy some in the Feed tab market.</div>';
    var achievements = L.ACHIEVEMENTS.map(function (a) {
      var got = state.achievements.indexOf(a.id) >= 0;
      return '<span class="lv-chip" style="opacity:' + (got ? 1 : 0.42) + '">' + (got ? '🏆 ' : '· ') + esc(a.name) + '</span>';
    }).join('');
    return '<div class="lv-grid">' +
      '<div class="lv-card"><h3>Needs &amp; body</h3>' + warnings + bars +
      '<div class="lv-small">Weight ' + state.weight + ' kg · height ' + state.height + ' cm · lifespan lived ' +
      Math.round(needs.lifespanFraction * 100) + '% · call: ' + esc(sp.call) + ' · diet: ' + esc(sp.diet) +
      ' · favorite taste: ' + esc(L.tastePreference(state)) + '</div></div>' +
      '<div class="lv-card"><h3>Care actions</h3>' +
      '<p><button class="lv-btn" data-action="pet">🤲 Pet</button> ' +
      '<button class="lv-btn" data-action="clean">🛁 Wash</button> ' +
      '<button class="lv-btn" data-action="sleep">' + (state.asleep ? '☀ Wake' : '💤 Sleep') + '</button> ' +
      '<button class="lv-btn" data-action="explore">🧭 Explore</button> ' +
      (state.dormant ? '<button class="lv-btn" data-action="revive">✨ Revive</button>' : '') + '</p>' +
      '<p class="lv-small">Click the creature to pet it. Actions here mutate the shared soul DNA — ' +
      'and mutations from every other world reshape ' + esc(state.name) + ' too.</p>' +
      '<h3>Today\'s quests</h3>' + quests +
      '<h3>Forecast (14 days)</h3><p><button class="lv-btn" data-action="forecast" data-id="cared">If cared for</button> ' +
      '<button class="lv-btn" data-action="forecast" data-id="neglected">If neglected</button></p>' +
      '<div id="lv-forecast" class="lv-small"></div></div>' +
      '<div class="lv-card"><h3>DNA phenotype</h3><div class="lv-small">' +
      '<span class="lv-swatch" style="background:hsl(' + p.hue + ',' + p.sat + '%,' + p.light + '%)"></span>' +
      esc(p.pattern) + ' pattern · ' + esc(p.appendage) + ' · ' + p.eyes + ' eyes · ' + p.legs + ' legs · glow ' +
      Math.round(p.glow * 100) + '%<br>' + esc(sp.desc) + '<br>Expressed traits: ' +
      (state._traitCache ? state._traitCache.totalExpressed : '?') + ' of ' + (D.traits || []).length +
      ' (strongest 48 active)</div><div>' + traits + '</div>' +
      '<h3>Medicines</h3>' + meds + '</div>' +
      '<div class="lv-card"><h3>Achievements</h3>' + achievements +
      '<h3>Rename / new egg</h3><p><input class="lv-input" id="lv-rename" value="' + esc(state.name) + '" maxlength="24"> ' +
      '<button class="lv-btn" data-action="rename">Rename</button></p>' +
      '<p><button class="lv-btn" data-action="reset">' + (confirmReset ? '⚠ Click again: hatch a brand-new organism' : '🥚 New egg (reset)') + '</button></p>' +
      '<p class="lv-small">The Living Site is a fictional organism 示意/虛構. Neglect withers it; care, ' +
      'teaching, and evolution across generations keep the line alive.</p></div></div>';
  }

  function foodRow(food, owned) {
    return '<div class="lv-row"><span><b>' + esc(food.name) + '</b> <span class="lv-small">' + esc(food.diet) +
      ' · ' + esc(food.taste) + ' · satiety +' + food.effects.satiety + ' · ' + food.price + '🪙' +
      (owned ? ' · owned ×' + owned : '') + '</span></span><span>' +
      (owned ? '<button class="lv-btn" data-action="feed" data-id="' + food.id + '">Feed</button> ' : '') +
      '<button class="lv-btn" data-action="buy" data-kind="foods" data-id="' + food.id + '">Buy</button></span></div>';
  }
  function feedHtml() {
    var pantry = Object.keys(state.inventory.foods).filter(function (id) { return state.inventory.foods[id] > 0; })
      .map(function (id) { return foodRow(L.byId(id), state.inventory.foods[id]); }).join('') ||
      '<div class="lv-small">Pantry empty — buy below or explore to forage.</div>';
    var favorites = L.favoriteFoods(state, 10).map(function (x) {
      return foodRow(x.food, state.inventory.foods[x.food.id] || 0);
    }).join('');
    var shop = L.searchCatalog('foods', shopQuery, {}, 24).map(function (f) {
      return foodRow(f, state.inventory.foods[f.id] || 0);
    }).join('');
    var medShop = L.searchCatalog('medicines', shopQuery, {}, 8).map(function (m) {
      return '<div class="lv-row"><span><b>' + esc(m.name) + '</b> <span class="lv-small">cures ' + esc(m.cures) +
        ' · potency ' + m.potency + ' · ' + m.price + '🪙</span></span>' +
        '<button class="lv-btn" data-action="buy" data-kind="medicines" data-id="' + m.id + '">Buy</button></div>';
    }).join('');
    return '<div class="lv-grid"><div class="lv-card"><h3>🍽 Pantry</h3>' + pantry +
      '<h3>Favorite foods for ' + esc(state.name) + '</h3>' + favorites + '</div>' +
      '<div class="lv-card"><h3>Market (' + (D.foods || []).length + ' foods, ' + (D.medicines || []).length + ' medicines)</h3>' +
      '<p><input class="lv-input" id="lv-shop-q" placeholder="Search food / medicine…" value="' + esc(shopQuery) + '"> ' +
      '<button class="lv-btn" data-action="shop-search">Search</button></p>' + shop +
      '<h3>Medicines</h3>' + medShop + '</div></div>';
  }

  function playHtml() {
    var toys = state.inventory.toys.map(function (id) {
      var t = L.byId(id); if (!t) return '';
      return '<div class="lv-row"><span><b>' + esc(t.name) + '</b> <span class="lv-small">mood +' + t.effects.mood +
        ' · bond +' + t.effects.bond + '</span></span><button class="lv-btn" data-action="play" data-id="' + id + '">Play</button></div>';
    }).join('') || '<div class="lv-small">No toys owned.</div>';
    var toyShop = L.searchCatalog('toys', shopQuery, {}, 10).map(function (t) {
      return '<div class="lv-row"><span><b>' + esc(t.name) + '</b> <span class="lv-small">' + t.price + '🪙</span></span>' +
        '<button class="lv-btn" data-action="buy" data-kind="toys" data-id="' + t.id + '">Buy</button></div>';
    }).join('');
    var games = L.searchCatalog('games', '', {}, 400)
      .filter(function (_, i) { return (i + Math.floor(state.ageDays)) % 37 === 0; }).slice(0, 10)
      .map(function (gm) {
        return '<div class="lv-row"><span><b>' + esc(gm.name) + '</b> <span class="lv-small">trains ' + esc(gm.trains) +
          ' · difficulty ' + gm.difficulty + ' · up to ' + gm.rewardCoins + '🪙</span></span>' +
          '<button class="lv-btn" data-action="game" data-id="' + gm.id + '">Play</button></div>';
      }).join('');
    var lessons = L.recommendedLessons(state, 10).map(function (x) {
      var l = x.lesson, done = state.lessonsDone.indexOf(l.id) >= 0;
      return '<div class="lv-row"><span><b>' + esc(l.name) + '</b> <span class="lv-small">' + esc(l.skill) +
        ' · difficulty ' + l.difficulty + ' · ' + l.xp + ' XP' + (done ? ' · ✓ done' : '') + '</span></span>' +
        '<button class="lv-btn" data-action="quiz" data-id="' + l.id + '">Teach</button></div>';
    }).join('');
    var quiz = '';
    if (quizLessonId) {
      var lesson = L.byId(quizLessonId);
      if (lesson) {
        quiz = '<div class="lv-card"><h3>📚 ' + esc(lesson.name) + '</h3><p class="lv-small">' + esc(lesson.fact) +
          '</p><p><b>' + esc(lesson.question) + '</b></p>' + lesson.choices.map(function (c, i) {
            return '<p><button class="lv-btn" data-action="teach" data-id="' + lesson.id + '" data-answer="' + i + '">' + esc(c) + '</button></p>';
          }).join('') + '</div>';
      }
    }
    return quiz + '<div class="lv-grid"><div class="lv-card"><h3>🧸 Toys</h3>' + toys +
      '<h3>Toy shop</h3>' + toyShop + '</div>' +
      '<div class="lv-card"><h3>🎲 Games (' + (D.games || []).length + ' known)</h3>' + games +
      '<p><button class="lv-btn" data-action="game-random">🎲 Random game</button></p></div>' +
      '<div class="lv-card"><h3>📚 Recommended lessons (' + (D.lessons || []).length + ' in curriculum)</h3>' + lessons + '</div></div>';
  }

  function evolveHtml() {
    var fm = form(), readiness = L.evolutionReadiness(state);
    var cards = readiness.length ? readiness.map(function (r) {
      var checks = r.checks.map(function (c) {
        return '<div class="lv-row"><span>' + (c.ok ? '✅' : '⬜') + ' ' + esc(c.label) + '</span><span class="lv-small">' +
          c.have + ' / ' + c.need + '</span></div>';
      }).join('');
      return '<div class="lv-card"><h3>' + esc(r.form.name) + ' <span class="lv-small">' + Math.round(r.score * 100) + '% ready</span></h3>' +
        '<p class="lv-small">' + esc(r.form.desc) + '</p>' + checks +
        '<p><button class="lv-btn" data-action="evolve" data-id="' + r.form.id + '"' + (r.ready ? '' : ' disabled') +
        '>🦋 Evolve into ' + esc(r.form.branch) + ' ' + esc(r.form.stage) + '</button></p></div>';
    }).join('') : '<div class="lv-card"><h3>Final form</h3><p class="lv-small">' + esc(state.name) +
      ' has reached the transcendent stage — beyond species, a living constellation of every choice made.</p></div>';
    var sp = species();
    var familyForms = (L.index().formsByFamily[sp.family] || []);
    var tree = L.STAGE_ORDER.map(function (stage) {
      var forms = familyForms.filter(function (f) { return f.stage === stage; });
      return '<div class="lv-row"><span><b>' + esc(stage) + '</b></span><span class="lv-small">' +
        forms.map(function (f) {
          return (fm && f.id === fm.id ? '⭐' : '') + esc(f.branch);
        }).join(' · ') + '</span></div>';
    }).join('');
    return '<div class="lv-card" style="margin-bottom:12px"><h3>Current form: ' + esc(fm ? fm.name : state.stage) +
      '</h3><p class="lv-small">' + esc(fm ? fm.desc : '') + ' Evolution is branching: age, XP, bond, and a key stat ' +
      'decide which of four paths (verdant / ember / tidal / lunar) ' + esc(state.name) + ' can take. ' +
      (D.forms || []).length + ' forms exist across all families.</p></div>' +
      '<div class="lv-grid">' + cards + '</div>' +
      '<div class="lv-card" style="margin-top:12px"><h3>' + esc(sp.family) + ' evolution tree</h3>' + tree + '</div>';
  }

  function breedHtml() {
    var matesHtml = mates.length ? mates.map(function (m, i) {
      var msp = L.byId(m.speciesId);
      var mp = L.derivePhenotype(m.dna, msp, null, null);
      return '<div class="lv-row"><span><span class="lv-swatch" style="background:hsl(' + mp.hue + ',' + mp.sat + '%,' + mp.light + '%)"></span>' +
        '<b>' + esc(m.name) + '</b> the ' + esc(m.speciesName) + ' <span class="lv-small">' + esc(m.family) +
        ' · compatibility ' + Math.round(m.compatibility * 100) + '% · traits: ' +
        m.traits.slice(0, 3).map(function (t) { return esc(t.name); }).join(', ') + '</span></span>' +
        '<button class="lv-btn" data-action="breed" data-index="' + i + '">🥚 Breed</button></div>';
    }).join('') : '<div class="lv-small">No visitors yet — invite mates to meet ' + esc(state.name) + '.</div>';
    var offspring = state.offspring.length ? state.offspring.map(function (o, i) {
      var op = o.phenotype || {};
      return '<div class="lv-row"><span><span class="lv-swatch" style="background:hsl(' + (op.hue || 120) + ',' +
        (op.sat || 55) + '%,' + (op.light || 55) + '%)"></span><b>' + esc(o.name) + '</b> the ' + esc(o.speciesName) +
        ' <span class="lv-small">gen ' + o.generation + ' · parents ' + esc((o.parents || []).join(' × ')) +
        ' · DNA ' + esc(o.fingerprint) + ' · inherited A' + o.inheritance.fromA + '/B' + o.inheritance.fromB +
        '/both ' + o.inheritance.fromBoth + '/novel ' + o.inheritance.novel + '</span></span>' +
        '<button class="lv-btn" data-action="adopt" data-index="' + i + '">Raise</button></div>';
    }).join('') : '<div class="lv-small">No offspring yet. Breeding needs adolescent stage or beyond, rest, and health.</div>';
    var lineage = state.lineage.length ? state.lineage.map(function (a) {
      return '<div class="lv-row"><span>' + esc(a.name) + ' <span class="lv-small">gen ' + a.generation +
        ' · lived ' + a.ageDays + 'd · DNA ' + esc(a.fingerprint) + '</span></span></div>';
    }).join('') : '<div class="lv-small">First generation of the line.</div>';
    return '<div class="lv-grid"><div class="lv-card"><h3>💞 Visiting mates</h3>' +
      '<p><button class="lv-btn" data-action="mates">Invite mates</button></p>' + matesHtml +
      '<p class="lv-small">Offspring DNA is a segment crossover of both parents with mutation; ' +
      'traits are re-derived from the child genome, so inheritance is real, not scripted.</p></div>' +
      '<div class="lv-card"><h3>🥚 Offspring (' + state.offspring.length + ')</h3>' + offspring +
      '<h3>Lineage</h3>' + lineage + '</div></div>';
  }

  function ecoHtml() {
    var summary = L.ecosystemSummary(state);
    var weather = L.weatherForDay(state.ageDays, state.biomeId);
    var biomeOptions = (D.biomes || []).map(function (b) {
      return '<option value="' + b.id + '"' + (b.id === state.biomeId ? ' selected' : '') + '>' + esc(b.name) + '</option>';
    }).join('');
    var pops = Object.keys(state.eco.pops).filter(function (id) { return state.eco.pops[id] > 0; })
      .sort(function (a, b) { return state.eco.pops[b] - state.eco.pops[a]; }).slice(0, 30)
      .map(function (id) {
        var e = L.byId(id); if (!e) return '';
        return '<div class="lv-row"><span><b>' + esc(e.name) + '</b> <span class="lv-small">' + esc(e.role) +
          ' · eats ' + esc(e.eats) + ' · peaks ' + esc(e.pop.seasonPeak) + '</span></span><b>' +
          fmt(state.eco.pops[id]) + '</b></div>';
      }).join('');
    return '<div class="lv-grid"><div class="lv-card"><h3>🌿 ' + esc(state.biomeId.replace(/-/g, ' ')) + ' ecosystem</h3>' +
      '<p class="lv-small">' + summary.speciesCount + ' species living here of ' + (D.eco || []).length +
      ' known · total population ' + fmt(summary.total) + ' · diversity (Shannon) ' + summary.diversity +
      ' · stability ' + Math.round(summary.stability * 100) + '% · ' + L.seasonForDay(state.ageDays) +
      ' · ' + esc(weather.name) + ' (' + (weather.tempDelta >= 0 ? '+' : '') + weather.tempDelta + '°)</p>' +
      '<canvas id="lv-eco-chart" width="460" height="240" style="width:100%;height:auto"></canvas>' +
      '<p><select class="lv-select" id="lv-biome">' + biomeOptions + '</select> ' +
      '<button class="lv-btn" data-action="move-biome">🧭 Travel / explore there</button></p>' +
      '<p class="lv-small">Plants feed herbivores, predators cull them, pollinators boost blooms, ' +
      'decomposers recycle the fallen. A diverse web forages food and lifts ' + esc(state.name) + '\'s mood and health daily.</p></div>' +
      '<div class="lv-card"><h3>Living populations</h3>' + pops + '</div></div>';
  }

  function journalHtml() {
    var entries = state.journal.slice().reverse().slice(0, 160).map(function (j) {
      return '<div><span class="lv-small">Day ' + j.day + ' · ' + esc(j.kind) + '</span><br>' + esc(j.text) + '</div>';
    }).join('') || '<div class="lv-small">The journal is empty.</div>';
    return '<div class="lv-card"><h3>📖 Life journal of ' + esc(state.name) + ' (' + state.journal.length + ' entries)</h3>' +
      '<div class="lv-journal">' + entries + '</div></div>';
  }

  function catalogHtml() {
    var stats = L.catalogStats();
    var kinds = Object.keys(stats).filter(function (k) { return k !== 'total'; });
    var options = kinds.map(function (k) {
      return '<option value="' + k + '"' + (k === catalogKind ? ' selected' : '') + '>' + k + ' (' + stats[k] + ')</option>';
    }).join('');
    var results = L.searchCatalog(catalogKind, catalogQuery, {}, 40).map(function (it) {
      var detail = [it.latin, it.family, it.cat, it.diet, it.habitat, it.role, it.subject, it.type, it.rarity, it.stage]
        .filter(Boolean).join(' · ');
      return '<div class="lv-row"><span><b>' + esc(it.name || it.id) + '</b> <span class="lv-small">' + esc(detail) +
        (it.desc ? ' — ' + esc(it.desc) : '') + (it.text ? ' — ' + esc(it.text) : '') + '</span></span>' +
        (it.price != null && ['foods', 'toys', 'medicines'].indexOf(catalogKind) >= 0
          ? '<button class="lv-btn" data-action="buy" data-kind="' + catalogKind + '" data-id="' + it.id + '">Buy ' + it.price + '🪙</button>' : '') +
        '</div>';
    }).join('') || '<div class="lv-small">Nothing matches.</div>';
    return '<div class="lv-card"><h3>🔎 Living catalogs — ' + fmt(stats.total) + ' entries, all consumed by the simulation</h3>' +
      '<p><select class="lv-select" id="lv-cat-kind">' + options + '</select> ' +
      '<input class="lv-input" id="lv-cat-q" placeholder="Search…" value="' + esc(catalogQuery) + '"> ' +
      '<button class="lv-btn" data-action="catalog-search">Search</button></p>' + results + '</div>';
  }


  function guideHtml() {
    var plan = L.carePlan(state);
    var priorities = plan.priorities.map(function (p) { return '<div class="lv-warn">' + esc(p) + '</div>'; }).join('');
    var menu = plan.menu.map(function (d) {
      return '<div class="lv-row"><span><b>Day ' + d.day + '</b> <span class="lv-small">' +
        d.meals.map(function (m) { return esc(m.slot + ': ' + m.food.name); }).join(' · ') +
        '</span></span><span class="lv-small">' + d.cost + '🪙</span></div>';
    }).join('');
    var curriculum = plan.curriculum.map(function (w) {
      return '<div class="lv-row"><span><b>Week ' + w.week + '</b> <span class="lv-small">' +
        w.lessons.map(function (l) { return esc(l.name); }).join(' · ') + '</span></span>' +
        '<span class="lv-small">' + w.xpTotal + ' XP</span></div>';
    }).join('');
    var roadmap = plan.roadmap.map(function (r) {
      return '<div class="lv-row"><span>' + (r.current ? '⭐ ' : r.reached ? '✅ ' : '⬜ ') + '<b>' + esc(r.stage) +
        '</b> <span class="lv-small">easiest path: ' + esc(r.easiest ? r.easiest.name : '—') +
        (r.easiest ? ' (age ' + r.easiest.req.ageDays + 'd, ' + r.easiest.req.xp + ' XP, bond ' + r.easiest.req.bond + ')' : '') +
        '</span></span></div>';
    }).join('');
    var synergies = plan.synergies.synergies.slice(0, 8).map(function (s) {
      return '<div class="lv-row"><span><b>' + esc(s.cat) + '</b> ×' + s.count + ' <span class="lv-small">' +
        s.traits.map(esc).join(', ') + '</span></span><b>' + s.strength + '</b></div>';
    }).join('') || '<div class="lv-small">No trait synergies yet — mutations may create some.</div>';
    var relatives = plan.profile ? plan.profile.relatives.map(function (r) {
      return '<span class="lv-chip">' + esc(r.name) + '</span>';
    }).join('') : '';
    return '<div class="lv-grid"><div class="lv-card"><h3>🧭 Care plan for ' + esc(state.name) + '</h3>' + priorities +
      '<p class="lv-small"><b>' + esc(plan.stageGuide.stage) + ':</b> ' + esc(plan.stageGuide.guide) + '</p>' +
      '<h3>Evolution roadmap</h3>' + roadmap + '<h3>Trait synergies</h3>' + synergies + '</div>' +
      '<div class="lv-card"><h3>🍽 Weekly menu (favorites)</h3>' + menu +
      '<h3>📚 4-week curriculum</h3>' + curriculum +
      '<h3>Relatives in the ' + esc(species().family) + ' family</h3><div>' + relatives + '</div>' +
      '<p class="lv-small">' + (plan.profile ? plan.profile.familySize + ' species in family · ' +
        plan.profile.habitatSpecies + ' ecosystem species share its habitat · ' +
        plan.profile.dietFoodCount + ' foods suit its diet.' : '') + '</p></div></div>';
  }
  function panelHtml() {
    if (activeTab === 'feed') return feedHtml();
    if (activeTab === 'play') return playHtml();
    if (activeTab === 'evolve') return evolveHtml();
    if (activeTab === 'breed') return breedHtml();
    if (activeTab === 'eco') return ecoHtml();
    if (activeTab === 'journal') return journalHtml();
    if (activeTab === 'guide') return guideHtml();
    if (activeTab === 'catalog') return catalogHtml();
    return careHtml();
  }
  function renderAll() {
    if (!rootEl || !state) return;
    var head = rootEl.querySelector ? rootEl.querySelector('#lv-head') : null;
    var msg = rootEl.querySelector ? rootEl.querySelector('#lv-msg') : null;
    var tabs = rootEl.querySelector ? rootEl.querySelector('#lv-tabs') : null;
    var panel = rootEl.querySelector ? rootEl.querySelector('#lv-panel') : null;
    if (head) head.innerHTML = headerHtml();
    if (msg) msg.innerHTML = esc(message || (state.name + ' is waiting for you.'));
    if (tabs) tabs.innerHTML = tabsHtml();
    if (panel) panel.innerHTML = panelHtml();
    var chart = rootEl.querySelector ? rootEl.querySelector('#lv-eco-chart') : null;
    if (chart && chart.getContext && WB.livingRender) {
      try {
        var cctx = chart.getContext('2d');
        if (cctx) WB.livingRender.drawEcosystemChart(cctx, chart.width, chart.height, L.ecosystemSummary(state));
      } catch (e) { /* canvas unavailable */ }
    }
  }
  function afterAction(result, particleKind) {
    if (result && result.message) message = result.message;
    if (result && result.ok) {
      mutateSoul(1, 'living');
      if (particleKind && WB.livingRender) {
        particles = WB.livingRender.spawnParticles(particles, particleKind, 320, 200, 12);
      }
      L.checkAchievements(state, Math.random);
      remember(state.name + ': ' + (result.message || ''));
    }
    save();
    renderAll();
  }

  function onClick(ev) {
    var target = ev && ev.target;
    if (!target) return;
    if (target.id === 'lv-canvas') { afterAction(L.pet(state, Math.random), 'heart'); return; }
    var btn = target.closest ? target.closest('[data-action]') : null;
    if (!btn) return;
    var action = btn.getAttribute('data-action'), id = btn.getAttribute('data-id');
    try {
      if (action === 'tab') { activeTab = id; renderAll(); }
      else if (action === 'pet') afterAction(L.pet(state, Math.random), 'heart');
      else if (action === 'clean') afterAction(L.clean(state, Math.random), 'sparkle');
      else if (action === 'sleep') afterAction(L.toggleSleep(state, Math.random));
      else if (action === 'explore') afterAction(L.explore(state, null, Math.random), 'sparkle');
      else if (action === 'revive') afterAction(L.revive(state, Math.random), 'sparkle');
      else if (action === 'heal') afterAction(L.heal(state, id, Math.random), 'sparkle');
      else if (action === 'feed') afterAction(L.feed(state, id, Math.random), 'heart');
      else if (action === 'play') afterAction(L.play(state, id, Math.random), 'heart');
      else if (action === 'game') afterAction(L.playGame(state, id, Math.random), 'sparkle');
      else if (action === 'game-random') afterAction(L.playGame(state, null, Math.random), 'sparkle');
      else if (action === 'quiz') { quizLessonId = id; renderAll(); }
      else if (action === 'teach') {
        afterAction(L.teach(state, id, parseInt(btn.getAttribute('data-answer'), 10), Math.random), 'sparkle');
        quizLessonId = null; renderAll();
      } else if (action === 'buy') afterAction(L.buy(state, btn.getAttribute('data-kind'), id));
      else if (action === 'shop-search') {
        var q = rootEl.querySelector('#lv-shop-q');
        shopQuery = q ? q.value : ''; renderAll();
      } else if (action === 'catalog-search') {
        var kindSel = rootEl.querySelector('#lv-cat-kind');
        var catQ = rootEl.querySelector('#lv-cat-q');
        catalogKind = kindSel ? kindSel.value : catalogKind;
        catalogQuery = catQ ? catQ.value : ''; renderAll();
      } else if (action === 'evolve') {
        var evResult = L.evolve(state, id, Math.random);
        afterAction(evResult, 'sparkle');
        if (evResult.ok) mutateSoul(3, 'living:evolve');
      } else if (action === 'mates') {
        mates = L.mateCandidates(state, Math.random, 6);
        message = mates.length + ' visitors arrived to meet ' + state.name + '.';
        renderAll();
      } else if (action === 'breed') {
        var mate = mates[parseInt(btn.getAttribute('data-index'), 10)];
        afterAction(L.breed(state, mate, Math.random), 'heart');
      } else if (action === 'adopt') {
        var adopted = L.adoptOffspring(state, parseInt(btn.getAttribute('data-index'), 10), Math.random);
        if (adopted.ok) { state = adopted.state; L.refreshTraits(state); mates = []; }
        afterAction(adopted, 'heart');
      } else if (action === 'move-biome') {
        var sel = rootEl.querySelector('#lv-biome');
        afterAction(L.explore(state, sel ? sel.value : null, Math.random), 'sparkle');
      } else if (action === 'forecast') {
        var fc = L.forecast(state, 14, id, 777);
        var box = rootEl.querySelector('#lv-forecast');
        if (box) box.innerHTML = '14 days ' + esc(id) + ': stage ' + esc(fc.stage) + ', care ' + fc.careScore +
          ', wither ' + Math.round(fc.wither * 100) + '%' + (fc.dormant ? ', DORMANT' : '') +
          ', ecosystem diversity ' + fc.ecoDiversity + '.';
      } else if (action === 'rename') {
        var input = rootEl.querySelector('#lv-rename');
        var newName = input ? String(input.value || '').trim().slice(0, 24) : '';
        if (newName) {
          L.addJournal(state, 'rename', Math.random, state.name + ' is now called ' + newName + '.');
          state.name = newName;
          message = 'Renamed to ' + newName + '.';
        }
        save(); renderAll();
      } else if (action === 'reset') {
        if (!confirmReset) { confirmReset = true; renderAll(); return; }
        confirmReset = false;
        var dna = (WB.soul && WB.soul.dna) || null;
        state = L.defaultState({ dna: dna, seed: 'living:' + Date.now() });
        L.refreshTraits(state); mates = [];
        message = 'A new egg hatched: ' + state.name + ' the ' + species().name + '.';
        mutateSoul(2, 'living:new-egg');
        save(); renderAll();
      }
    } catch (err) {
      message = 'Something startled the organism (' + (err && err.message ? err.message : 'error') + ').';
      renderAll();
    }
  }

  function open(el, ctx) {
    if (!el) return function () {};
    if (activeDestroy) { try { activeDestroy(); } catch (e) { /* ignore */ } }
    ensureBusListener();
    loadState();
    rootEl = el;
    var doc = el.ownerDocument || (typeof document !== 'undefined' ? document : null);
    el.innerHTML = '';
    var wrap = doc ? doc.createElement('div') : null;
    if (!wrap) return function () {};
    wrap.className = 'lv-wrap';
    wrap.innerHTML = '<style>' + CSS + '</style>' +
      '<div id="lv-head"></div>' +
      '<canvas id="lv-canvas" class="lv-canvas" width="960" height="430" title="Click to pet"></canvas>' +
      '<div id="lv-msg" class="lv-msg"></div><div id="lv-tabs"></div><div id="lv-panel"></div>' +
      '<p class="lv-small">The Living Site · one organism, one soul DNA · fictional 示意/虛構 · ' +
      'Copyright © WhiskyBoss, All Rights Reserved.</p>';
    el.appendChild(wrap);
    rootEl = wrap;
    if (wrap.addEventListener) wrap.addEventListener('click', onClick);
    var canvas = wrap.querySelector ? wrap.querySelector('#lv-canvas') : null;
    var cctx = null;
    if (canvas && canvas.getContext) { try { cctx = canvas.getContext('2d'); } catch (e) { cctx = null; } }
    if (canvas && canvas.addEventListener) {
      canvas.addEventListener('pointermove', function (ev) {
        var rect = canvas.getBoundingClientRect ? canvas.getBoundingClientRect() : { left: 0, top: 0, width: canvas.width, height: canvas.height };
        pointer = { x: (ev.clientX - rect.left) * (canvas.width / Math.max(1, rect.width)),
          y: (ev.clientY - rect.top) * (canvas.height / Math.max(1, rect.height)) };
      });
      canvas.addEventListener('pointerleave', function () { pointer = null; });
    }
    renderAll();
    remember('Visited ' + state.name + ' the ' + species().name + ' in The Living Site.');

    var destroyed = false, rafId = null, tickCount = 0;
    function frame(t) {
      if (destroyed) return;
      if (cctx && WB.livingRender) {
        try {
          var drawn = WB.livingRender.drawCreature(cctx, canvas.width, canvas.height, state, pheno(), t || 0,
            { particles: particles, pointer: pointer });
          if (drawn) particles = drawn.particles;
        } catch (e) { /* keep the world alive even if a frame fails */ }
      }
      if (typeof requestAnimationFrame !== 'undefined') rafId = requestAnimationFrame(frame);
    }
    if (typeof requestAnimationFrame !== 'undefined') rafId = requestAnimationFrame(frame);
    /* Simulation clock: 0.5 organism-hours per real second while visiting. */
    var interval = setInterval(function () {
      if (destroyed) return;
      tickCount++;
      var report = L.tick(state, 0.5, { attended: true, activity: state.asleep ? 0.05 : 0.42, rng: Math.random });
      if (report.evolved) message = state.name + ' is ready to evolve into ' + report.evolved.name + '! Open the Evolve tab.';
      else if (report.events.length) message = report.events[0];
      else if (report.becameDormant) message = state.name + ' withered into dormancy. Feed and revive it.';
      if (tickCount % 4 === 0) renderAll();
      if (tickCount % 10 === 0) save();
    }, 1000);
    var destroy = function () {
      destroyed = true;
      if (activeDestroy === destroy) activeDestroy = null;
      clearInterval(interval);
      if (rafId != null && typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(rafId);
      if (wrap.removeEventListener) wrap.removeEventListener('click', onClick);
      save();
      if (rootEl === wrap) rootEl = null;
    };
    activeDestroy = destroy;
    return destroy;
  }

  var world = { id: 'living', name: 'The Living Site', icon: '🌱', zh: '活體站點',
    desc: 'One living organism: feed it, teach it, watch it evolve and breed — neglect withers it. Its form derives from your soul DNA.',
    color: '#5aa469', open: open };
  ensureBusListener(); /* cross-world DNA mutation applies even before first open */
  if (WB.registerWorld) WB.registerWorld(world);
  else { WB._pendingWorlds = WB._pendingWorlds || []; WB._pendingWorlds.push(world); }
  WB.livingWorld = world;
})(typeof window !== 'undefined' ? window : globalThis);
