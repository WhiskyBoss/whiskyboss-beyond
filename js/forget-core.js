/* Copyright © WhiskyBoss, All Rights Reserved.
   WhiskyBoss Beyond #1004 — The Forgetting Machine (fictional 示意/虛構).
   Pure logic: decay stages, mutation operators, mythification, garden, rescue.
   Headless-testable; DOM-free. Data banks live in forget-data-*.js and are
   read lazily at call time, so script order among forget-* files is free. */
(function () {
  'use strict';
  var WB = globalThis.WB = globalThis.WB || { logic: {} };
  WB.logic = WB.logic || {};

  /* ---------------- deterministic primitives ---------------- */
  function hash(str) {
    if (WB.hash && WB.__forgetHashGuard !== true) {
      try { var h = WB.hash(String(str)); if (typeof h === 'number' && isFinite(h)) return h >>> 0; } catch (e) { /* fall through */ }
    }
    var s = String(str), x = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
    return x >>> 0;
  }
  function mulberry32(seed) {
    var a = (typeof seed === 'number' ? seed : hash(seed)) >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rng(seed) {
    if (WB.rng && WB.__forgetRngGuard !== true) {
      try { var r = WB.rng(typeof seed === 'number' ? seed : hash(seed)); if (typeof r === 'function') return r; } catch (e) { /* fall through */ }
    }
    return mulberry32(seed);
  }
  function clamp(x, lo, hi) { return x < lo ? lo : (x > hi ? hi : x); }
  function pick(rand, arr) { return arr && arr.length ? arr[Math.floor(rand() * arr.length) % arr.length] : null; }
  function pickSeeded(seed, arr) { return pick(rng(seed), arr); }
  function shuffleSeeded(seed, arr) {
    var rand = rng(seed), out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) { var j = Math.floor(rand() * (i + 1)); var t = out[i]; out[i] = out[j]; out[j] = t; }
    return out;
  }
  function sampleSeeded(seed, arr, n) { return shuffleSeeded(seed, arr).slice(0, Math.min(n, arr.length)); }
  function D() { return WB.forgetData || {}; }
  function bank(name) { var b = D()[name]; return Array.isArray(b) ? b : []; }

  /* ---------------- lazy indexes over the data banks ---------------- */
  var _idx = null;
  function indexes() {
    if (_idx && _idx.lexCount === bank('lexicon').length) return _idx;
    var lexByWord = {}, lexSenses = {}, confByWord = {}, chainByWord = {}, erosionByKey = {}, mutProb = {}, modelByName = {};
    bank('lexicon').forEach(function (e) {
      if (!lexByWord[e.word]) lexByWord[e.word] = e;
      (lexSenses[e.word] = lexSenses[e.word] || []).push(e); /* polysemous senses, chosen by field hint */
    });
    bank('confusables').forEach(function (c) { (confByWord[c.word] = confByWord[c.word] || []).push(c); });
    bank('chains').forEach(function (c) { chainByWord[c.word] = c; });
    bank('erosionRules').forEach(function (r) {
      var k = r.cluster + '|' + r.stage;
      (erosionByKey[k] = erosionByKey[k] || []).push(r);
    });
    bank('mutationRules').forEach(function (r) { mutProb[r.operator + '|' + r.stage + '|' + r.wordClass] = r; });
    bank('decayModels').forEach(function (m) { modelByName[m.name] = m; });
    _idx = { lexByWord: lexByWord, lexSenses: lexSenses, confByWord: confByWord, chainByWord: chainByWord,
             erosionByKey: erosionByKey, mutProb: mutProb, modelByName: modelByName,
             lexCount: bank('lexicon').length };
    return _idx;
  }
  function lexEntry(word, fieldHint) {
    var idx = indexes(), w = String(word).toLowerCase();
    if (fieldHint && idx.lexSenses[w]) {
      for (var i = 0; i < idx.lexSenses[w].length; i++) {
        if (idx.lexSenses[w][i].field === fieldHint) return idx.lexSenses[w][i];
      }
    }
    return idx.lexByWord[w] || null;
  }
  function lexSenses(word) { return indexes().lexSenses[String(word).toLowerCase()] || []; }
  function mutationRule(operator, stage, wordClass) {
    return indexes().mutProb[operator + '|' + clamp(stage | 0, 0, 7) + '|' + wordClass] || null;
  }

  /* ---------------- stages ---------------- */
  var STAGES = [
    { stage: 0, id: 'vivid',        name: 'Vivid',        zh: '鮮明', min: 0.92, color: '#6a994e', desc: 'Every detail stands in morning light.' },
    { stage: 1, id: 'softening',    name: 'Softening',    zh: '柔化', min: 0.78, color: '#84a98c', desc: 'Edges round off; a synonym slips in.' },
    { stage: 2, id: 'fading',       name: 'Fading',       zh: '褪色', min: 0.62, color: '#a7c957', desc: 'Colors thin. Vowels go first.' },
    { stage: 3, id: 'fragmenting',  name: 'Fragmenting',  zh: '碎裂', min: 0.46, color: '#f4d35e', desc: 'Sentences break; hedges grow like moss.' },
    { stage: 4, id: 'misremembered',name: 'Misremembered',zh: '誤記', min: 0.32, color: '#e07a5f', desc: 'Confidently wrong in the details.' },
    { stage: 5, id: 'merged',       name: 'Merged',       zh: '融合', min: 0.20, color: '#bc4749', desc: 'Other memories move in and rearrange the furniture.' },
    { stage: 6, id: 'mythic',       name: 'Mythic',       zh: '神話', min: 0.09, color: '#7209b7', desc: 'People become gods; kitchens become shrines.' },
    { stage: 7, id: 'fossil',       name: 'Fossil',       zh: '化石', min: 0.00, color: '#495057', desc: 'An inscription. A shape in stone. Almost a name.' }
  ];
  function stageForIntegrity(integrity) {
    var x = clamp(+integrity || 0, 0, 1);
    for (var i = 0; i < STAGES.length; i++) if (x >= STAGES[i].min) return STAGES[i].stage;
    return 7;
  }
  function stageInfo(stage) { return STAGES[clamp(stage | 0, 0, 7)]; }

  /* ---------------- decay models ---------------- */
  var DEFAULT_MODEL = { name: 'ordinary-exponential-1', family: 'exponential', temperament: 'ordinary',
    halfLifeHours: 720, floor: 0.04, rehearsalBoost: 0.18, interference: 0.12, seasonalAmp: 0.05, power: 0.6 };
  function modelByName(name) { return indexes().modelByName[name] || DEFAULT_MODEL; }
  function pickDecayModel(seedText) {
    var models = bank('decayModels');
    if (!models.length) return DEFAULT_MODEL;
    return models[hash('model:' + seedText) % models.length];
  }
  function resolveModel(modelOrName, seedText) {
    if (!modelOrName) return seedText != null ? pickDecayModel(seedText) : DEFAULT_MODEL;
    if (typeof modelOrName === 'string') {
      var byName = indexes().modelByName[modelOrName];
      if (byName) return byName;
      var fam = bank('decayModels').filter(function (m) { return m.family === modelOrName; });
      if (fam.length) return fam[hash('fam:' + modelOrName + ':' + (seedText || '')) % fam.length];
      return DEFAULT_MODEL;
    }
    return modelOrName;
  }
  /* Integrity in [floor,1]. Age in simulated hours. Rehearsals and emotional
     charge slow the clock; interference from other memories speeds it. */
  function integrityAt(ageHours, modelOrName, opts) {
    opts = opts || {};
    var m = resolveModel(modelOrName, opts.seedText);
    var age = Math.max(0, +ageHours || 0);
    var rehearsals = Math.max(0, opts.rehearsals || 0);
    var emotional = clamp(Math.abs(opts.emotional || 0), 0, 1);
    var interference = clamp(opts.interference || 0, 0, 3);
    var hl = Math.max(0.5, m.halfLifeHours || 720);
    hl *= (1 + rehearsals * (m.rehearsalBoost || 0.15) * 2);
    hl *= (1 + emotional * 1.6);
    if (opts.lengthWords) hl *= (1 + Math.min(1.2, Math.log(1 + opts.lengthWords) / 8));
    age *= (1 + interference * (m.interference || 0.1) * 2);
    var x;
    switch (m.family) {
      case 'linear': x = 1 - age / (hl * 4); break;
      case 'ebbinghaus': x = 1 / (1 + Math.pow(age / hl, 0.55) * 1.4); break;
      case 'power': x = Math.pow(1 + age / hl, -(m.power || 0.6)); break;
      case 'stepwise': x = Math.pow(0.5, Math.floor(age / hl) + (age % hl) / (hl * 6)); break;
      case 'seasonal':
        x = Math.pow(0.5, age / hl) * (1 + (m.seasonalAmp || 0.05) * Math.sin(age / (24 * 91.3) * Math.PI * 2));
        break;
      case 'exponential':
      default: x = Math.pow(0.5, age / hl); break;
    }
    var floor = clamp(m.floor || 0, 0, 0.4);
    return clamp(floor + (1 - floor) * clamp(x, 0, 1), 0, 1);
  }
  function hoursToIntegrity(target, modelOrName, opts) {
    opts = opts || {};
    if (integrityAt(0, modelOrName, opts) <= target) return 0;
    var lo = 0, hi = 24 * 365 * 5000;
    if (integrityAt(hi, modelOrName, opts) > target) return Infinity;
    for (var i = 0; i < 80; i++) {
      var mid = (lo + hi) / 2;
      if (integrityAt(mid, modelOrName, opts) > target) lo = mid; else hi = mid;
    }
    return (lo + hi) / 2;
  }
  function formatAge(hours) {
    var h = Math.max(0, +hours || 0);
    if (h < 1 / 60) return Math.round(h * 3600) + 's';
    if (h < 1) return Math.round(h * 60) + ' min';
    if (h < 48) return (Math.round(h * 10) / 10) + ' h';
    if (h < 24 * 60) return (Math.round(h / 24 * 10) / 10) + ' days';
    if (h < 24 * 365 * 2) return (Math.round(h / (24 * 30.44) * 10) / 10) + ' months';
    var y = h / (24 * 365.25);
    if (y < 100) return (Math.round(y * 10) / 10) + ' years';
    if (y < 10000) return Math.round(y / 100 * 10) / 10 + ' centuries';
    return Math.round(y / 1000 * 10) / 10 + ' millennia';
  }

  /* ---------------- tokenization & word classes ---------------- */
  var STOP = {};
  ('the a an and or but if then else when while of at by for with about into through after over between out against during without before under around among i you he she it we they me him her us them my your his its our their mine yours this that these those am is are was were be been being have has had do does did will would shall should can could may might must not no yes so as than too very just').split(' ')
    .forEach(function (w) { STOP[w] = 1; });
  var PRONOUNS = {}; 'i you he she it we they me him her us them my your his its our their mine yours myself yourself himself herself itself ourselves themselves someone somebody nobody everybody'.split(' ').forEach(function (w) { PRONOUNS[w] = 1; });
  var INTENSIFIERS = { very: 'quite', really: 'rather', extremely: 'very', absolutely: 'mostly', completely: 'mostly', always: 'usually', never: 'rarely', everyone: 'most people', everything: 'most things', forever: 'for a long time', exactly: 'roughly', certainly: 'probably' };
  var NUMBER_WORDS = { zero:0, one:1, two:2, three:3, four:4, five:5, six:6, seven:7, eight:8, nine:9, ten:10, eleven:11, twelve:12, twenty:20, thirty:30, forty:40, fifty:50, hundred:100, thousand:1000 };
  function tokenize(text) {
    var s = String(text == null ? '' : text), out = [], re = /[A-Za-z][A-Za-z'’-]*/g, m, last = 0;
    var numRe = /\d+(?:[.,]\d+)?/g;
    var pieces = [];
    while ((m = re.exec(s))) pieces.push({ text: m[0], start: m.index, kind: 'word' });
    while ((m = numRe.exec(s))) pieces.push({ text: m[0], start: m.index, kind: 'number' });
    pieces.sort(function (a, b) { return a.start - b.start; });
    var wi = 0;
    pieces.forEach(function (p) {
      out.push({ text: p.text, lower: p.text.toLowerCase(), start: p.start, kind: p.kind, index: wi++ });
    });
    void last;
    return out;
  }
  function classify(tok, position) {
    if (tok.kind === 'number' || NUMBER_WORDS[tok.lower] != null) return 'number';
    if (PRONOUNS[tok.lower]) return 'pronoun';
    var cap = /^[A-Z]/.test(tok.text);
    if (cap && position > 0 && !lexEntry(tok.lower)) return 'proper';
    if (cap && position > 0 && /^[A-Z][a-z]+$/.test(tok.text) && !STOP[tok.lower]) return 'proper';
    if (STOP[tok.lower]) return 'function';
    if (/(ly)$/.test(tok.lower) && tok.lower.length > 4) return 'adverb';
    if (/(ous|ful|less|ive|able|ible|al|ic|ish|est|er)$/.test(tok.lower) && tok.lower.length > 5 && !lexEntry(tok.lower)) return 'adjective';
    if (/(ed|ing|ize|ise|ify)$/.test(tok.lower) && tok.lower.length > 4) return 'verb';
    var e = lexEntry(tok.lower);
    if (e && (e.field === 'emotion' || e.field === 'joy' || e.field === 'fear')) return 'noun';
    return 'noun';
  }
  function detokenize(original, replacements) {
    /* replacements: map token index -> output string (may be ''). Rebuild by
       walking original offsets so punctuation/spacing survive. */
    var toks = tokenize(original), out = '', cursor = 0;
    toks.forEach(function (t) {
      out += original.slice(cursor, t.start);
      var rep = replacements[t.index];
      out += (rep == null ? t.text : rep);
      cursor = t.start + t.text.length;
    });
    out += original.slice(cursor);
    return out.replace(/[ \t]{2,}/g, ' ').replace(/ ([,.;!?…])/g, '$1').trim();
  }
  function splitSentences(text) {
    return String(text || '').replace(/\s+/g, ' ').trim()
      .split(/(?<=[.!?…])\s+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function capitalize(s) { s = String(s || ''); return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  function matchCase(original, replacement) {
    if (!replacement) return replacement;
    if (/^[A-Z]/.test(original)) return capitalize(replacement);
    return replacement;
  }

  /* ---------------- mutation operators ----------------
     Each operator: fn(word, ctx) -> replacement string | null (no change).
     ctx: {rand, stage, entry, wordClass, otherTexts, seedText}            */
  function fadeWord(word, ctx) {
    var stage = ctx.stage, w = word;
    if (w.length <= 2) return stage >= 6 ? '·'.repeat(w.length) : null;
    var keep = stage >= 7 ? 1 : stage >= 5 ? 2 : Math.ceil(w.length / 2);
    var out = '';
    for (var i = 0; i < w.length; i++) {
      if (i < keep || i === w.length - 1 && stage < 7) out += w[i];
      else out += (ctx.rand() < 0.75 ? '·' : w[i]);
    }
    return out === w ? w.slice(0, keep) + '···' : out;
  }
  function vowelDrop(word, ctx) {
    var stage = ctx.stage, seen = 0;
    var out = word.split('').map(function (c, i) {
      if (/[aeiouAEIOU]/.test(c) && i > 0) { seen++; if (stage >= 5 || seen % 2 === 0) return stage >= 7 ? '' : 'ə'; }
      return c;
    }).join('');
    return out === word ? null : out;
  }
  function phoneticErosion(word, ctx) {
    var lower = word.toLowerCase(), idx = indexes(), out = lower, applied = false;
    var clusters = Object.keys(idx.erosionByKey).length ? null : null;
    void clusters;
    /* try longest clusters present in the word at this stage */
    var candidates = [];
    bank('erosionRules').length; /* bank presence keeps rules genuinely loaded */
    [4, 3, 2, 1].forEach(function (len) {
      for (var i = 0; i + len <= lower.length; i++) {
        var cl = lower.slice(i, i + len);
        var rules = idx.erosionByKey[cl + '|' + ctx.stage];
        if (rules) rules.forEach(function (r) {
          var posOk = r.position === 'any' ||
            (r.position === 'initial' && i === 0) ||
            (r.position === 'final' && i + len === lower.length) ||
            (r.position === 'medial' && i > 0 && i + len < lower.length);
          if (posOk) candidates.push({ r: r, at: i, len: len });
        });
      }
    });
    candidates.sort(function (a, b) { return b.len - a.len; });
    for (var k = 0; k < candidates.length && k < 3; k++) {
      var c = candidates[k];
      if (ctx.rand() < c.r.probability * 2.4) {
        out = out.slice(0, c.at) + c.r.replacement + out.slice(c.at + c.len);
        applied = true;
        break;
      }
    }
    return applied && out !== lower ? matchCase(word, out) : null;
  }
  function synonymDrift(word, ctx) {
    var e = ctx.entry; if (!e) return null;
    var chain = indexes().chainByWord[e.word];
    if (chain && ctx.stage >= 2) {
      var step = clamp(1 + Math.floor((ctx.stage - 2) / 2), 1, 3);
      return matchCase(word, chain.stages[step]);
    }
    return matchCase(word, ctx.stage >= 4 ? e.drift2 : e.drift);
  }
  function confusableSwap(word, ctx) {
    var list = indexes().confByWord[word.toLowerCase()];
    if (!list || !list.length) return null;
    var c = pick(ctx.rand, list);
    return matchCase(word, c.confusedWith);
  }
  function registerShift(word, ctx) {
    var e = ctx.entry; if (!e) return null;
    var regs = ctx.stage >= 6 ? ['mythic', 'poetic', 'archaic']
      : ctx.stage >= 4 ? ['poetic', 'bureaucratic', 'archaic', 'child']
      : ['poetic', 'child', 'archaic'];
    var reg = pick(ctx.rand, regs);
    return matchCase(word, e[reg]);
  }
  function archaize(word, ctx) {
    if (ctx.entry) return matchCase(word, ctx.entry.archaic);
    var w = word.toLowerCase();
    if (/y$/.test(w)) return matchCase(word, w.slice(0, -1) + 'ie');
    if (/e$/.test(w)) return word + '-of-old';
    return matchCase(word, w + 'e');
  }
  function childify(word, ctx) {
    if (ctx.entry) return matchCase(word, ctx.entry.child);
    var w = word.toLowerCase().replace(/e$/, '');
    return matchCase(word, w + '-ie');
  }
  function bureaucratize(word, ctx) {
    if (ctx.entry) return matchCase(word, ctx.entry.bureaucratic);
    return 'the aforementioned ' + word.toLowerCase();
  }
  function poeticize(word, ctx) {
    if (ctx.entry) return matchCase(word, ctx.entry.poetic);
    return pick(ctx.rand, ['quiet', 'bright', 'hollow', 'patient', 'distant']) + ' ' + word.toLowerCase();
  }
  function metaphorize(word, ctx) {
    var e = ctx.entry; if (!e) return null;
    return matchCase(word, e.poetic) + ', like a ' + e.symbol;
  }
  function tenseDrift(word, ctx) {
    var w = word.toLowerCase();
    var map = { was: 'is', were: 'are', had: 'has', went: 'goes', came: 'comes', said: 'says', told: 'tells',
      saw: 'sees', took: 'takes', gave: 'gives', left: 'leaves', kept: 'keeps', will: 'would', would: 'might',
      is: 'was', are: 'were', has: 'had', goes: 'went', comes: 'came' };
    if (map[w]) return matchCase(word, map[w]);
    if (/ing$/.test(w)) return matchCase(word, w.slice(0, -3) + 'ed');
    if (/ed$/.test(w)) return matchCase(word, w.slice(0, -2) + (ctx.stage >= 5 ? 'ing' : 's'));
    if (/s$/.test(w) && w.length > 3) return matchCase(word, w.slice(0, -1) + 'ed');
    return null;
  }
  function numberDrift(word, ctx) {
    var n = NUMBER_WORDS[word.toLowerCase()];
    if (n == null) n = parseFloat(String(word).replace(',', '.'));
    if (!isFinite(n)) return null;
    if (ctx.stage >= 6) return pick(ctx.rand, ['several', 'many', 'a handful of', 'countless', 'three, or was it seven']);
    var factor = [1, 1, 1.2, 1.5, 2, 3, 5, 10][ctx.stage] || 1;
    var drifted = Math.max(1, Math.round(n * (ctx.rand() < 0.5 ? factor : 1 / factor)));
    if (drifted === n) drifted = n + (ctx.stage >= 3 ? 2 : 1);
    return String(drifted);
  }
  function intensifierDecay(word, ctx) {
    var w = word.toLowerCase();
    if (INTENSIFIERS[w]) return ctx.stage >= 5 ? '' : matchCase(word, INTENSIFIERS[w]);
    if (/est$/.test(w)) return matchCase(word, w.slice(0, -3) + 'er');
    if (/er$/.test(w) && w.length > 4) return matchCase(word, w.slice(0, -2));
    return null;
  }
  function detailLoss(word, ctx) {
    if (ctx.wordClass === 'function' && ctx.stage < 5) return null;
    return '';
  }
  var INVENTED = ['red', 'wooden', 'borrowed', 'second-hand', 'blue', 'cracked', 'warm', 'small', 'crooked', 'familiar', 'unopened', 'mended'];
  function detailInvention(word, ctx) {
    var e = ctx.entry;
    var detail = e ? e.poetic.split(' ')[0] : pick(ctx.rand, INVENTED);
    return matchCase(word, detail + ' ' + word.toLowerCase());
  }
  function pronounDrift(word, ctx) {
    var w = word.toLowerCase();
    var chains = { i: ['we', 'they', 'someone', 'a person'], me: ['us', 'them', 'someone'],
      my: ['our', 'their', 'someone’s'], we: ['they', 'people', 'someone'], she: ['they', 'someone'],
      he: ['they', 'someone'], you: ['one', 'someone'], her: ['them', 'someone'], him: ['them', 'someone'] };
    var c = chains[w]; if (!c) return null;
    return matchCase(word, c[clamp(ctx.stage - 2, 0, c.length - 1)]);
  }
  function nameMythify(word, ctx) {
    var deities = bank('deities'), heroes = bank('heroes');
    if (!deities.length && !heroes.length) return null;
    if (ctx.stage >= 6 && deities.length) {
      var d = deities[hash('deity:' + word + ':' + (ctx.seedText || '')) % deities.length];
      var ep = pick(ctx.rand, bank('epithets'));
      return d.name + (ep ? ', ' + ep + ',' : '');
    }
    if (heroes.length) {
      var h = heroes[hash('hero:' + word + ':' + (ctx.seedText || '')) % heroes.length];
      return h.name + ' the ' + h.epithetSeed;
    }
    return null;
  }
  function placeMythify(word, ctx) {
    var places = bank('places'); if (!places.length) return null;
    var p = places[hash('place:' + word + ':' + (ctx.seedText || '')) % places.length];
    return p.name + ', the ' + p.type;
  }
  function fossilize(word, ctx) {
    var w = word.toUpperCase();
    if (w.length > 4) w = w.slice(0, Math.ceil(w.length / 2)) + '·' + w.slice(-1);
    return '[' + w + ']';
  }
  function fragmentize(word, ctx) {
    if (word.length <= 3) return word + '…';
    return word.slice(0, Math.ceil(word.length * 0.6)) + '…';
  }
  var OPERATORS = {
    fade: fadeWord, synonymDrift: synonymDrift, registerShift: registerShift,
    confusableSwap: confusableSwap, phoneticErosion: phoneticErosion, tenseDrift: tenseDrift,
    numberDrift: numberDrift, intensifierDecay: intensifierDecay, detailLoss: detailLoss,
    detailInvention: detailInvention, nameMythify: nameMythify, placeMythify: placeMythify,
    pronounDrift: pronounDrift, metaphorize: metaphorize, archaize: archaize,
    childify: childify, bureaucratize: bureaucratize, poeticize: poeticize,
    fragmentize: fragmentize, fossilize: fossilize, vowelDrop: vowelDrop
  };
  var OPERATOR_NAMES = Object.keys(OPERATORS);
  var APPLICABLE = {
    noun: ['synonymDrift', 'confusableSwap', 'registerShift', 'metaphorize', 'detailInvention', 'phoneticErosion', 'fade', 'vowelDrop', 'poeticize', 'archaize'],
    verb: ['tenseDrift', 'synonymDrift', 'archaize', 'phoneticErosion', 'fade', 'vowelDrop'],
    adjective: ['synonymDrift', 'intensifierDecay', 'detailLoss', 'poeticize', 'fade'],
    adverb: ['intensifierDecay', 'detailLoss', 'fade', 'vowelDrop'],
    proper: ['nameMythify', 'placeMythify', 'fade', 'phoneticErosion'],
    number: ['numberDrift'],
    pronoun: ['pronounDrift', 'fade'],
    'function': ['detailLoss', 'fade']
  };
  function applicableOperators(wordClass, stage) {
    var list = (APPLICABLE[wordClass] || APPLICABLE.noun).slice();
    if (stage >= 7) list.push('fossilize', 'fragmentize');
    else if (stage >= 5) list.push('fragmentize');
    if (stage >= 6 && wordClass === 'noun') list.push('nameMythify');
    return list;
  }

  /* ---------------- the decay engine ---------------- */
  function applyDecay(text, opts) {
    opts = opts || {};
    var original = String(text == null ? '' : text);
    var integrity = opts.integrity != null ? clamp(opts.integrity, 0, 1)
      : opts.ageHours != null ? integrityAt(opts.ageHours, opts.model, opts)
      : null;
    var stage = opts.stage != null ? clamp(opts.stage | 0, 0, 7)
      : integrity != null ? stageForIntegrity(integrity) : 0;
    if (integrity == null) integrity = [0.98, 0.85, 0.70, 0.54, 0.39, 0.26, 0.15, 0.04][stage];
    var seedText = String(opts.seed != null ? opts.seed : original);
    var rand = rng(hash('decay:' + seedText + ':' + stage + ':' + original.length));
    var toks = tokenize(original);
    var fieldHint = opts.fieldHint || analyzeText(original).dominantField;
    var replacements = {}, mutations = [], tokenReport = [];
    if (stage === 0 || !toks.length) {
      return { text: original, stage: stage, integrity: integrity, mutations: [],
        tokens: toks.map(function (t) { return { original: t.text, output: t.text, mutated: false, operator: null }; }) };
    }
    toks.forEach(function (tok, pos) {
      var cls = classify(tok, pos);
      var entry = lexEntry(tok.lower, fieldHint);
      var ops = applicableOperators(cls, stage);
      if (opts.preserveProper && cls === 'proper') ops = ['fade'];
      var op = pick(rand, ops);
      var rule = mutationRule(op, stage, cls);
      var p = rule ? rule.probability : 0.05 + stage * 0.05;
      var vulnerability = entry ? entry.vulnerability : 0.45;
      var concreteness = entry ? entry.concreteness : 0.5;
      p *= (0.55 + vulnerability) * (1.25 - concreteness * 0.5);
      if (cls === 'function') p *= 0.5;
      if (INTENSIFIERS[tok.lower]) { op = 'intensifierDecay'; p = Math.max(p, 0.25 + stage * 0.09); }
      if (cls === 'number') p = Math.max(p, 0.2 + stage * 0.1);
      if (cls === 'proper' && stage >= 5) p = Math.max(p, 0.45);
      p = clamp(p * 2.1, 0, 0.93);
      var output = tok.text, mutated = false;
      if (rand() < p) {
        var ctx = { rand: rand, stage: stage, entry: entry, wordClass: cls,
                    otherTexts: opts.otherTexts || [], seedText: seedText };
        var rep = null;
        try { rep = OPERATORS[op](tok.text, ctx); } catch (e) { rep = null; }
        if (rep == null && op !== 'fade') { op = 'fade'; rep = fadeWord(tok.text, ctx); }
        if (rep != null && rep !== tok.text) {
          output = rep; mutated = true;
          replacements[tok.index] = rep;
          mutations.push({ operator: op, from: tok.text, to: rep, index: tok.index, wordClass: cls });
        }
      }
      tokenReport.push({ original: tok.text, output: output, mutated: mutated, operator: mutated ? op : null, wordClass: cls });
    });
    var out = detokenize(original, replacements);
    /* sentence-level operators */
    var sentences = splitSentences(out);
    if (stage >= 3 && sentences.length && rand() < 0.25 + stage * 0.08) {
      var hedge = pick(rand, bank('hedges'));
      if (hedge) {
        var parts = hedge.split(' … ');
        sentences[0] = capitalize(parts[0]) + ' ' + sentences[0].charAt(0).toLowerCase() + sentences[0].slice(1);
        if (parts[1]) sentences[sentences.length - 1] = sentences[sentences.length - 1].replace(/[.!?]*$/, '') + ', ' + parts[1] + '.';
        mutations.push({ operator: 'hedgeInsert', from: '', to: hedge, index: -1, wordClass: 'sentence' });
      }
    }
    if (stage >= 4 && sentences.length > 1 && rand() < 0.4) {
      sentences = shuffleSeeded(hash('reorder:' + seedText + stage), sentences);
      mutations.push({ operator: 'reorder', from: '', to: 'clauses rearranged', index: -1, wordClass: 'sentence' });
    }
    if (stage >= 5 && opts.otherTexts && opts.otherTexts.length && rand() < 0.75) {
      var other = pick(rand, opts.otherTexts);
      var frag = pick(rand, splitSentences(other));
      if (frag) {
        var decayedFrag = applyDecay(frag, { stage: Math.min(7, stage), seed: seedText + ':intrusion' }).text;
        sentences.splice(Math.floor(rand() * (sentences.length + 1)), 0, decayedFrag);
        mutations.push({ operator: 'mergeIntrusion', from: '', to: decayedFrag, index: -1, wordClass: 'sentence' });
      }
    }
    if (stage >= 5 && sentences.length > 1 && rand() < 0.5) {
      var dropAt = Math.floor(rand() * sentences.length);
      mutations.push({ operator: 'detailLoss', from: sentences[dropAt], to: '', index: -1, wordClass: 'sentence' });
      sentences.splice(dropAt, 1);
    }
    out = sentences.join(' ');
    if (stage >= 7 && out.length > 24) {
      out = out.slice(0, Math.ceil(out.length * 0.72)).replace(/\s+\S*$/, '') + ' … [the rest is stone]';
    }
    return { text: out, stage: stage, integrity: integrity, mutations: mutations, tokens: tokenReport };
  }
  function compareTexts(original, decayed) {
    var a = tokenize(original).map(function (t) { return t.lower; });
    var b = tokenize(decayed).map(function (t) { return t.lower; });
    var bSet = {}; b.forEach(function (w) { bSet[w] = (bSet[w] || 0) + 1; });
    var surviving = 0, lost = [];
    a.forEach(function (w) {
      if (bSet[w] > 0) { surviving++; bSet[w]--; } else lost.push(w);
    });
    return { originalWords: a.length, decayedWords: b.length, surviving: surviving,
      survivalRatio: a.length ? surviving / a.length : 1, lostWords: lost };
  }

  /* ---------------- text analysis / archetypes ---------------- */
  function analyzeText(text) {
    var s = String(text || ''), toks = tokenize(s);
    var fieldScores = {}, valenceSum = 0, concSum = 0, known = 0, freq = {}, proper = [], numbers = [];
    toks.forEach(function (t, i) {
      freq[t.lower] = (freq[t.lower] || 0) + 1;
      var cls = classify(t, i);
      if (cls === 'proper') proper.push(t.text);
      if (cls === 'number') numbers.push(t.text);
      var e = lexEntry(t.lower);
      if (e) {
        known++;
        fieldScores[e.field] = (fieldScores[e.field] || 0) + 1;
        valenceSum += e.valence; concSum += e.concreteness;
      }
    });
    var fields = Object.keys(fieldScores).sort(function (a, b) { return fieldScores[b] - fieldScores[a] || (a < b ? -1 : 1); });
    var sentences = splitSentences(s);
    var entropy = 0, total = toks.length || 1;
    Object.keys(freq).forEach(function (w) { var p = freq[w] / total; entropy -= p * Math.log2(p); });
    var exclam = (s.match(/!/g) || []).length;
    return {
      wordCount: toks.length, sentenceCount: sentences.length,
      avgWordLength: toks.length ? toks.reduce(function (a, t) { return a + t.text.length; }, 0) / toks.length : 0,
      avgSentenceLength: sentences.length ? toks.length / sentences.length : toks.length,
      knownRatio: toks.length ? known / toks.length : 0,
      dominantField: fields[0] || 'memory', fieldScores: fieldScores, fields: fields,
      valence: known ? valenceSum / known : 0,
      concreteness: known ? concSum / known : 0.5,
      emotional: clamp(Math.abs(known ? valenceSum / known : 0) + exclam * 0.05, 0, 1),
      properNames: proper, numbers: numbers,
      uniqueRatio: toks.length ? Object.keys(freq).length / toks.length : 0,
      entropy: entropy
    };
  }
  function archetypeFor(text, seed) {
    var arch = bank('archetypes'); if (!arch.length) return null;
    var analysis = typeof text === 'string' ? analyzeText(text) : text;
    var words = {};
    if (typeof text === 'string') tokenize(text).forEach(function (t) { words[t.lower] = 1; });
    var best = null, bestScore = -1;
    arch.forEach(function (a, i) {
      var score = (hash('arch:' + (seed || '') + ':' + i) % 100) / 1000;
      if (a.field === analysis.dominantField) score += 3;
      (a.keywords || []).forEach(function (k) { if (words[k]) score += 2; });
      if (Math.sign(a.valence || 0) === Math.sign(analysis.valence || 0)) score += 0.5;
      if (score > bestScore) { bestScore = score; best = a; }
    });
    return best;
  }
  function speciesFor(text, stage) {
    var sp = bank('gardenSpecies'); if (!sp.length) return null;
    var analysis = typeof text === 'string' ? analyzeText(text) : text;
    var pool = sp.filter(function (s) { return s.field === analysis.dominantField; });
    if (stage != null) {
      var staged = pool.filter(function (s) { return s.stageAffinity === stage; });
      if (staged.length) pool = staged;
    }
    if (!pool.length) pool = sp;
    return pool[hash('species:' + (typeof text === 'string' ? text : analysis.dominantField)) % pool.length];
  }
  function entityFor(bankName, field, seedText) {
    var list = bank(bankName); if (!list.length) return null;
    var pool = list.filter(function (e) { return e.domain === field || e.field === field || e.origin === field; });
    if (!pool.length) pool = list;
    return pool[hash(bankName + ':' + seedText) % pool.length];
  }
  function fillFragment(fragment, slots) {
    return String(fragment || '')
      .replace(/\{god\}/g, slots.god || 'the unnamed god')
      .replace(/\{hero\}/g, slots.hero || 'the unnamed hero')
      .replace(/\{place\}/g, slots.place || 'the unnamed place')
      .replace(/\{object\}/g, slots.object || 'a small key');
  }

  /* ---------------- mythification ---------------- */
  function mythify(textOrMemory, seed) {
    var text = typeof textOrMemory === 'string' ? textOrMemory
      : (textOrMemory && (textOrMemory.original || textOrMemory.text)) || '';
    var seedText = String(seed != null ? seed : text);
    var rand = rng(hash('myth:' + seedText));
    var analysis = analyzeText(text);
    var field = analysis.dominantField;
    var deity = entityFor('deities', field, seedText);
    var hero = entityFor('heroes', field, seedText + ':hero');
    var place = entityFor('places', field, seedText + ':place');
    var archetype = archetypeFor(analysis, seedText);
    var epithet = pickSeeded(seedText + ':epithet', bank('epithets'));
    var title = pickSeeded(seedText + ':title', bank('titles'));
    var moral = pickSeeded(seedText + ':moral', bank('morals'));
    var slots = { god: deity ? deity.name : 'the Unnamed', hero: hero ? hero.name : 'the Unnamed',
                  place: place ? place.name : 'the Unnamed Place',
                  object: deity ? 'the ' + deity.symbol : 'a small key' };
    var decayed = applyDecay(text, { stage: 6, seed: seedText + ':mythic' });
    var fragments = sampleSeeded(seedText + ':fragments', bank('mythFragments'), 3)
      .map(function (f) { return fillFragment(f, slots); });
    var opening = deity
      ? 'In the beginning of this telling, ' + deity.name + ' (' + deity.meaning + '), ' + deity.title +
        ', ' + (epithet || '') + ', kept the ' + deity.symbol + ' and walked with the ' + deity.animal + '.'
      : 'In the beginning of this telling, someone kept a small key.';
    var heroLine = hero
      ? hero.name + ' (' + hero.meaning + '), whose virtue was ' + hero.virtue + ' and whose flaw was ' +
        hero.flaw + ', set out with a ' + hero.tool + ' and a ' + hero.companion + ' to ' + hero.quest + '.'
      : 'A hero set out, as heroes do.';
    var placeLine = place
      ? 'The road led to ' + place.name + ' (' + place.meaning + '), a ' + place.type + ' known for ' +
        place.feature + ', where the danger is ' + place.danger + ' and the treasure is ' + place.treasure + '.'
      : 'The road led somewhere the maps decline to name.';
    var offering = deity ? 'Those who would remember rightly leave ' + deity.offering + ' at the ' + deity.sacred + '.' : '';
    var paragraphs = [opening, heroLine, placeLine,
      'What the old people actually said was this: “' + decayed.text + '”']
      .concat(fragments)
      .concat([offering, moral ? 'Moral: ' + moral : '']).filter(Boolean);
    void rand;
    return { title: title || 'The Unnamed Story', field: field, deity: deity, hero: hero, place: place,
      archetype: archetype, epithet: epithet, moral: moral, decayedText: decayed.text,
      paragraphs: paragraphs, story: paragraphs.join('\n\n'), fictional: true };
  }
  function dreamify(text, seed) {
    var seedText = String(seed != null ? seed : text);
    var frag = pickSeeded(seedText + ':dream', bank('dreamFragments'));
    var decayed = applyDecay(text, { stage: 4, seed: seedText + ':dreamdecay' }).text;
    return { fragment: frag, decayedText: decayed,
      text: (frag ? frag + ' ' : '') + 'In the dream, the memory said: “' + decayed + '”' };
  }
  function letterify(text, seed) {
    var seedText = String(seed != null ? seed : text);
    var frag = pickSeeded(seedText + ':letter', bank('letterFragments'));
    var decayed = applyDecay(text, { stage: 3, seed: seedText + ':letterdecay' }).text;
    return { fragment: frag, decayedText: decayed,
      text: (frag ? frag + '\n\n' : '') + decayed };
  }

  /* ---------------- memory lifecycle ---------------- */
  var _counter = 0;
  function createMemory(text, opts) {
    opts = opts || {};
    var original = String(text || '').trim();
    var now = opts.now != null ? opts.now : Date.now();
    var analysis = analyzeText(original);
    var model = resolveModel(opts.model, original);
    var archetype = archetypeFor(analysis, original);
    var species = speciesFor(analysis, 0);
    var id = 'mem-' + hash(original + ':' + now + ':' + (_counter++)).toString(36);
    return {
      id: id,
      title: opts.title || (splitSentences(original)[0] || 'Untitled memory').slice(0, 64),
      original: original, createdAt: now, simHours: 0,
      rehearsals: 0, rescues: 0, restoredCount: 0, integrityBonus: 0,
      integrity: 1, stage: 0, modelName: model.name, modelFamily: model.family,
      field: analysis.dominantField, valence: analysis.valence,
      emotional: opts.emotional != null ? clamp(opts.emotional, 0, 1) : analysis.emotional,
      wordCount: analysis.wordCount,
      archetypeName: archetype ? archetype.name : null,
      speciesLatin: species ? species.latin : null,
      speciesCommon: species ? species.common : null,
      color: (D().fields && D().fields[analysis.dominantField] || {}).color || '#84a98c',
      mergedFrom: [], mythTitle: null,
      history: [{ at: now, simHours: 0, integrity: 1, stage: 0, event: 'planted' }]
    };
  }
  function memoryIntegrity(mem) {
    var base = integrityAt(mem.simHours || 0, mem.modelName, {
      seedText: mem.original, rehearsals: mem.rehearsals || 0,
      emotional: mem.emotional || 0, lengthWords: mem.wordCount || 0,
      interference: mem.interference || 0
    });
    return clamp(base + (mem.integrityBonus || 0), 0, 1);
  }
  function refreshMemory(mem) {
    var out = Object.assign({}, mem);
    out.integrity = memoryIntegrity(out);
    out.stage = stageForIntegrity(out.integrity);
    return out;
  }
  function currentText(mem, otherTexts) {
    var m = refreshMemory(mem);
    return applyDecay(m.original, { integrity: m.integrity, seed: m.id, otherTexts: otherTexts || [] });
  }
  function ageMemory(mem, deltaSimHours, opts) {
    opts = opts || {};
    var out = Object.assign({}, mem, { history: (mem.history || []).slice() });
    var beforeStage = refreshMemory(mem).stage;
    out.simHours = Math.max(0, (out.simHours || 0) + Math.max(0, +deltaSimHours || 0));
    if (out.integrityBonus) {
      var hl = Math.max(24, modelByName(out.modelName).halfLifeHours || 720);
      out.integrityBonus *= Math.pow(0.5, Math.max(0, deltaSimHours) / hl);
      if (out.integrityBonus < 0.001) out.integrityBonus = 0;
    }
    out = refreshMemory(out);
    if (out.stage !== beforeStage || opts.record) {
      out.history.push({ at: opts.now != null ? opts.now : Date.now(), simHours: out.simHours,
        integrity: out.integrity, stage: out.stage,
        event: out.stage !== beforeStage ? 'entered ' + stageInfo(out.stage).name : 'aged' });
      if (out.history.length > 200) out.history = out.history.slice(-200);
    }
    return out;
  }
  function rehearse(mem, opts) {
    opts = opts || {};
    var out = refreshMemory(Object.assign({}, mem, { history: (mem.history || []).slice() }));
    out.rehearsals = (out.rehearsals || 0) + 1;
    var gain = (1 - out.integrity) * 0.22;
    out.integrityBonus = clamp((out.integrityBonus || 0) + gain, 0, 0.95);
    out = refreshMemory(out);
    out.history.push({ at: opts.now != null ? opts.now : Date.now(), simHours: out.simHours,
      integrity: out.integrity, stage: out.stage, event: 'rehearsed' });
    return out;
  }
  function rescueCost(mem) {
    var m = refreshMemory(mem);
    return Math.max(1, Math.ceil((m.stage + 1) * (1.2 - m.integrity)));
  }
  function rescue(mem, opts) {
    opts = opts || {};
    var out = refreshMemory(Object.assign({}, mem, { history: (mem.history || []).slice() }));
    var cost = rescueCost(out);
    var rite = pickSeeded(out.id + ':rite:' + (out.rescues || 0), bank('rescueRites'));
    out.rescues = (out.rescues || 0) + 1;
    out.integrityBonus = clamp((out.integrityBonus || 0) + (0.88 - out.integrity), 0, 0.97);
    out = refreshMemory(out);
    out.history.push({ at: opts.now != null ? opts.now : Date.now(), simHours: out.simHours,
      integrity: out.integrity, stage: out.stage, event: 'rescued' });
    return { memory: out, cost: cost, rite: rite };
  }
  function restore(mem, opts) {
    opts = opts || {};
    var out = Object.assign({}, mem, { history: (mem.history || []).slice() });
    out.simHours = 0; out.integrityBonus = 0;
    out.restoredCount = (out.restoredCount || 0) + 1;
    out = refreshMemory(out);
    out.history.push({ at: opts.now != null ? opts.now : Date.now(), simHours: 0,
      integrity: out.integrity, stage: out.stage, event: 'restored to the original' });
    return out;
  }
  function mergeMemories(a, b, opts) {
    opts = opts || {};
    var sa = splitSentences(a.original), sb = splitSentences(b.original);
    var merged = [], i = 0;
    while (i < sa.length || i < sb.length) {
      if (i < sa.length) merged.push(sa[i]);
      if (i < sb.length) merged.push(sb[i]);
      i++;
    }
    var text = merged.join(' ');
    var out = createMemory(text, { now: opts.now, title: (a.title || 'Memory') + ' × ' + (b.title || 'Memory') });
    out.simHours = ((a.simHours || 0) + (b.simHours || 0)) / 2;
    out.rehearsals = Math.min(a.rehearsals || 0, b.rehearsals || 0);
    out.mergedFrom = [a.id, b.id].concat(a.mergedFrom || [], b.mergedFrom || []);
    out.history.push({ at: opts.now != null ? opts.now : Date.now(), simHours: out.simHours,
      integrity: 0, stage: 5, event: 'merged from two memories' });
    out = refreshMemory(out);
    /* merged memories start life already partly merged in texture */
    out.integrityBonus = clamp(out.integrityBonus - 0.08, -0.2, 0.95);
    out = refreshMemory(out);
    return out;
  }
  var TIMELINE_AGES = [0, 1, 24, 24 * 7, 24 * 30, 24 * 365, 24 * 365 * 10, 24 * 365 * 100, 24 * 365 * 1000, 24 * 365 * 10000];
  function timeline(mem, ages, otherTexts) {
    var list = ages && ages.length ? ages : TIMELINE_AGES;
    return list.map(function (age) {
      var integrity = clamp(integrityAt(age, mem.modelName, {
        seedText: mem.original, rehearsals: mem.rehearsals || 0,
        emotional: mem.emotional || 0, lengthWords: mem.wordCount || 0
      }) + (age <= (mem.simHours || 0) ? (mem.integrityBonus || 0) : 0), 0, 1);
      var decayed = applyDecay(mem.original, { integrity: integrity, seed: mem.id, otherTexts: otherTexts || [] });
      return { ageHours: age, ageLabel: formatAge(age), integrity: integrity,
        stage: decayed.stage, stageName: stageInfo(decayed.stage).name, text: decayed.text,
        mutations: decayed.mutations.length };
    });
  }
  function nextStageIn(mem) {
    var m = refreshMemory(mem);
    if (m.stage >= 7) return { stage: 7, hours: Infinity, label: 'already fossil' };
    var target = STAGES[m.stage + 1] ? STAGES[m.stage].min - 0.0001 : 0;
    var total = hoursToIntegrity(target, m.modelName, {
      seedText: m.original, rehearsals: m.rehearsals || 0,
      emotional: m.emotional || 0, lengthWords: m.wordCount || 0 });
    var remaining = Math.max(0, total - (m.simHours || 0));
    return { stage: m.stage + 1, hours: remaining, label: formatAge(remaining) };
  }

  /* ---------------- garden ---------------- */
  function gardenLayout(memories, width, height, seed) {
    var w = width || 800, h = height || 500;
    var cx = w / 2, cy = h / 2, maxR = Math.min(w, h) * 0.46;
    return (memories || []).map(function (mem, i) {
      var m = refreshMemory(mem);
      var golden = i * 2.399963;
      var frac = memories.length <= 1 ? 0 : Math.sqrt((i + 0.5) / memories.length);
      var jitter = (hash('garden:' + m.id + ':' + (seed || '')) % 100) / 100 - 0.5;
      var r = maxR * frac;
      var species = speciesFor(m.original, m.stage);
      return {
        id: m.id, title: m.title, stage: m.stage, integrity: m.integrity,
        x: cx + Math.cos(golden + jitter * 0.3) * r,
        y: cy + Math.sin(golden + jitter * 0.3) * r * 0.82,
        radius: 8 + m.integrity * 26 + Math.min(14, (m.wordCount || 0) / 6),
        height: (species ? species.height : 1) * (0.35 + m.integrity),
        color: stageInfo(m.stage).color, fieldColor: m.color,
        speciesLatin: m.speciesLatin, speciesCommon: m.speciesCommon,
        blooms: Math.round(m.integrity * 9), wilt: 1 - m.integrity,
        season: species ? species.season : 'all year'
      };
    });
  }
  function gardenStats(memories) {
    var list = (memories || []).map(refreshMemory);
    var byStage = [0, 0, 0, 0, 0, 0, 0, 0], byField = {};
    var integritySum = 0, rescues = 0, rehearsals = 0, words = 0;
    list.forEach(function (m) {
      byStage[m.stage]++; byField[m.field] = (byField[m.field] || 0) + 1;
      integritySum += m.integrity; rescues += m.rescues || 0;
      rehearsals += m.rehearsals || 0; words += m.wordCount || 0;
    });
    var oldest = list.slice().sort(function (a, b) { return (b.simHours || 0) - (a.simHours || 0); })[0] || null;
    var frailest = list.slice().sort(function (a, b) { return a.integrity - b.integrity; })[0] || null;
    return { count: list.length, byStage: byStage, byField: byField,
      avgIntegrity: list.length ? integritySum / list.length : 1,
      totalRescues: rescues, totalRehearsals: rehearsals, totalWords: words,
      oldest: oldest, frailest: frailest };
  }
  function vocabularyErosion(memories, otherTexts) {
    var original = 0, surviving = 0, lost = {};
    (memories || []).forEach(function (mem) {
      var cur = currentText(mem, otherTexts);
      var cmp = compareTexts(mem.original, cur.text);
      original += cmp.originalWords; surviving += cmp.surviving;
      cmp.lostWords.forEach(function (w) { lost[w] = (lost[w] || 0) + 1; });
    });
    var topLost = Object.keys(lost).sort(function (a, b) { return lost[b] - lost[a]; }).slice(0, 24)
      .map(function (w) { return { word: w, count: lost[w] }; });
    return { originalWords: original, survivingWords: surviving,
      survivalRatio: original ? surviving / original : 1, topLost: topLost };
  }

  /* ---------------- collective myth book ---------------- */
  function collectiveMythBook(memories, soulMemory, seed) {
    var seedText = String(seed != null ? seed : 'collective');
    var corpus = [];
    (memories || []).forEach(function (m) { if (m && m.original) corpus.push({ text: m.original, source: m.title || 'a planted memory', world: 'forgetting' }); });
    (soulMemory || []).forEach(function (e) {
      if (e && e.text) corpus.push({ text: String(e.text), source: 'soul memory', world: e.world || 'elsewhere' });
    });
    var usedSeeds = false;
    if (corpus.length < 3) {
      usedSeeds = true;
      sampleSeeded(seedText + ':seedcorpus', bank('seedMemories'), 6)
        .forEach(function (t) { corpus.push({ text: t, source: 'seed memory (fictional)', world: 'forgetting' }); });
    }
    var byField = {};
    corpus.forEach(function (c) {
      var f = analyzeText(c.text).dominantField;
      (byField[f] = byField[f] || []).push(c);
    });
    var fields = Object.keys(byField).sort(function (a, b) {
      return byField[b].length - byField[a].length || (a < b ? -1 : 1);
    }).slice(0, 8);
    var chapters = fields.map(function (field, ci) {
      var entries = byField[field];
      var joined = entries.map(function (e) { return e.text; }).join(' ');
      var myth = mythify(joined, seedText + ':chapter:' + field);
      var quotes = entries.slice(0, 3).map(function (e) {
        return { source: e.source, world: e.world,
          decayed: applyDecay(e.text, { stage: 5, seed: seedText + ':' + e.text.slice(0, 24) }).text };
      });
      return { index: ci + 1, field: field, title: myth.title, deity: myth.deity, hero: myth.hero,
        place: myth.place, archetype: myth.archetype, moral: myth.moral,
        paragraphs: myth.paragraphs, quotes: quotes, entryCount: entries.length };
    });
    var gods = {}, heroes = {}, places = {};
    chapters.forEach(function (c) {
      if (c.deity) gods[c.deity.name] = c.deity.title + ' — ' + c.deity.meaning;
      if (c.hero) heroes[c.hero.name] = 'whose virtue was ' + c.hero.virtue + ', whose flaw was ' + c.hero.flaw;
      if (c.place) places[c.place.name] = 'a ' + c.place.type + ' — ' + c.place.meaning;
    });
    return {
      title: pickSeeded(seedText + ':booktitle', bank('titles')) || 'The Collective Myth Book',
      subtitle: 'Generated from ' + corpus.length + ' memories' + (usedSeeds ? ' (including fictional seed memories)' : '') +
        ' — a fictional 示意/虛構 mythology, not a record of fact.',
      corpusSize: corpus.length, usedSeedCorpus: usedSeeds,
      chapters: chapters,
      index: { gods: gods, heroes: heroes, places: places },
      closingMoral: pickSeeded(seedText + ':closing', bank('morals'))
    };
  }

  /* ---------------- clock, search, persistence ---------------- */
  function createClock(accel) { return { accel: accel || 1, simHours: 0, lastReal: null, running: true }; }
  function advanceClock(clock, realMs) {
    if (!clock.running) return 0;
    var deltaHours = (Math.max(0, realMs || 0) / 3600000) * (clock.accel || 1);
    clock.simHours += deltaHours;
    return deltaHours;
  }
  function searchMemories(memories, query) {
    var q = String(query || '').toLowerCase().trim();
    if (!q) return (memories || []).slice();
    return (memories || []).filter(function (m) {
      return (m.title + ' ' + m.original + ' ' + m.field + ' ' + (m.archetypeName || '')).toLowerCase().indexOf(q) >= 0;
    });
  }
  function sortMemories(memories, by) {
    var list = (memories || []).map(refreshMemory);
    var key = {
      newest: function (a, b) { return b.createdAt - a.createdAt; },
      oldest: function (a, b) { return a.createdAt - b.createdAt; },
      frailest: function (a, b) { return a.integrity - b.integrity; },
      vividest: function (a, b) { return b.integrity - a.integrity; },
      longest: function (a, b) { return (b.wordCount || 0) - (a.wordCount || 0); },
      title: function (a, b) { return String(a.title).localeCompare(String(b.title)); }
    }[by] || function (a, b) { return b.createdAt - a.createdAt; };
    return list.sort(key);
  }
  function filterMemories(memories, opts) {
    opts = opts || {};
    return (memories || []).map(refreshMemory).filter(function (m) {
      if (opts.stage != null && m.stage !== opts.stage) return false;
      if (opts.field && m.field !== opts.field) return false;
      if (opts.minIntegrity != null && m.integrity < opts.minIntegrity) return false;
      if (opts.maxIntegrity != null && m.integrity > opts.maxIntegrity) return false;
      return true;
    });
  }
  function validateMemory(obj) {
    if (!obj || typeof obj !== 'object') return null;
    if (typeof obj.original !== 'string' || !obj.original.trim()) return null;
    var m = createMemory(obj.original.slice(0, 20000), {
      title: typeof obj.title === 'string' ? obj.title.slice(0, 120) : undefined,
      now: typeof obj.createdAt === 'number' ? obj.createdAt : Date.now()
    });
    if (typeof obj.id === 'string' && obj.id) m.id = obj.id.slice(0, 64);
    m.simHours = clamp(+obj.simHours || 0, 0, 24 * 365 * 100000);
    m.rehearsals = clamp(obj.rehearsals | 0, 0, 100000);
    m.rescues = clamp(obj.rescues | 0, 0, 100000);
    m.restoredCount = clamp(obj.restoredCount | 0, 0, 100000);
    m.integrityBonus = clamp(+obj.integrityBonus || 0, -0.2, 0.97);
    if (typeof obj.modelName === 'string' && indexes().modelByName[obj.modelName]) m.modelName = obj.modelName;
    if (Array.isArray(obj.mergedFrom)) m.mergedFrom = obj.mergedFrom.filter(function (x) { return typeof x === 'string'; }).slice(0, 50);
    if (Array.isArray(obj.history)) m.history = obj.history.filter(function (h) { return h && typeof h === 'object'; }).slice(-200);
    return refreshMemory(m);
  }
  function exportMemories(memories) {
    return JSON.stringify({ app: 'whiskyboss-beyond-forgetting', version: 1,
      exportedAt: new Date().toISOString(), memories: memories || [] }, null, 2);
  }
  function importMemories(json) {
    var parsed;
    try { parsed = typeof json === 'string' ? JSON.parse(json) : json; } catch (e) { return { memories: [], error: 'invalid JSON' }; }
    var list = Array.isArray(parsed) ? parsed : (parsed && parsed.memories);
    if (!Array.isArray(list)) return { memories: [], error: 'no memories array' };
    var out = list.slice(0, 500).map(validateMemory).filter(Boolean);
    return { memories: out, error: out.length ? null : 'no valid memories', skipped: list.length - out.length };
  }
  function seedMemoryTexts(n, seed) {
    return sampleSeeded(String(seed != null ? seed : 'seeds'), bank('seedMemories'), n || 6);
  }
  function corpusStats() {
    var d = D(), out = {};
    Object.keys(d).forEach(function (k) { out[k] = Array.isArray(d[k]) ? d[k].length : Object.keys(d[k] || {}).length; });
    return out;
  }

  WB.logic.forgetting = {
    STAGES: STAGES, OPERATORS: OPERATORS, OPERATOR_NAMES: OPERATOR_NAMES,
    TIMELINE_AGES: TIMELINE_AGES,
    hash: hash, rng: rng, clamp: clamp, tokenize: tokenize, classify: classify,
    detokenize: detokenize, splitSentences: splitSentences, lexEntry: lexEntry, lexSenses: lexSenses,
    mutationRule: mutationRule, stageForIntegrity: stageForIntegrity, stageInfo: stageInfo,
    integrityAt: integrityAt, hoursToIntegrity: hoursToIntegrity, formatAge: formatAge,
    pickDecayModel: pickDecayModel, modelByName: modelByName, resolveModel: resolveModel,
    applyDecay: applyDecay, compareTexts: compareTexts, analyzeText: analyzeText,
    archetypeFor: archetypeFor, speciesFor: speciesFor, entityFor: entityFor,
    fillFragment: fillFragment, mythify: mythify, dreamify: dreamify, letterify: letterify,
    createMemory: createMemory, refreshMemory: refreshMemory, memoryIntegrity: memoryIntegrity,
    currentText: currentText, ageMemory: ageMemory, rehearse: rehearse,
    rescue: rescue, rescueCost: rescueCost, restore: restore, mergeMemories: mergeMemories,
    timeline: timeline, nextStageIn: nextStageIn,
    gardenLayout: gardenLayout, gardenStats: gardenStats, vocabularyErosion: vocabularyErosion,
    collectiveMythBook: collectiveMythBook,
    createClock: createClock, advanceClock: advanceClock,
    searchMemories: searchMemories, sortMemories: sortMemories, filterMemories: filterMemories,
    validateMemory: validateMemory, exportMemories: exportMemories, importMemories: importMemories,
    seedMemoryTexts: seedMemoryTexts, corpusStats: corpusStats,
    sampleSeeded: sampleSeeded, pickSeeded: pickSeeded
  };
})();
