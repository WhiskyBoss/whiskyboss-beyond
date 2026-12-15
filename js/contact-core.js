/* Copyright (c) WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond #1004.
   First Contact — alien language logic. Simulated / fictional. 示意/虛構。
   Pure logic, headless-testable: no DOM access in this file.
   Data lives in contact-data-*.js / contact-phonology.js / contact-morphology.js
   and is consumed lazily via WB.contactData so script order is flexible. */
(function () {
'use strict';
var WB = globalThis.WB || (globalThis.WB = {});
WB.logic = WB.logic || {};
WB.contactData = WB.contactData || {};

function D() { return WB.contactData; }
function hash(str) {
  if (WB.hash) { try { var h = WB.hash(String(str)); if (typeof h === 'number') return h >>> 0; } catch (e) {} }
  var x = 2166136261, s = String(str);
  for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return x >>> 0;
}
function rng(seed) {
  if (WB.rng) { try { var r = WB.rng(seed >>> 0); if (typeof r === 'function') return r; } catch (e) {} }
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
function shuffle(r, arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

/* ---------- concept index ---------- */
var _conceptIdx = null;
function conceptIndex() {
  var list = D().concepts || [];
  if (_conceptIdx && _conceptIdx.len === list.length) return _conceptIdx;
  var byId = {}, byEn = {}, byCat = {}, byPos = {};
  list.forEach(function (c) {
    byId[c.id] = c; byEn[c.en.toLowerCase()] = c;
    (byCat[c.cat] = byCat[c.cat] || []).push(c);
    (byPos[c.pos] = byPos[c.pos] || []).push(c);
  });
  _conceptIdx = { len: list.length, byId: byId, byEn: byEn, byCat: byCat, byPos: byPos, list: list };
  return _conceptIdx;
}
function concept(id) { return conceptIndex().byId[id] || null; }
function conceptByEn(en) { return conceptIndex().byEn[String(en).toLowerCase()] || null; }

/* ---------- affix index ---------- */
var _affixIdx = null;
function affixIndex() {
  var list = D().affixes || [];
  if (_affixIdx && _affixIdx.len === list.length) return _affixIdx;
  var map = {}, byForm = [];
  list.forEach(function (a) {
    map[a.fn + '|' + a.cls + '|' + a.harmony + '|' + a.variant] = a;
    byForm.push(a);
  });
  byForm.sort(function (x, y) { return y.form.length - x.form.length; });
  _affixIdx = { len: list.length, map: map, byForm: byForm, list: list };
  return _affixIdx;
}
function affixFor(lang, fn, cls) {
  var idx = affixIndex();
  var a = idx.map[fn + '|' + (cls % 4) + '|' + lang.harmony + '|' + lang.affixVariant] ||
          idx.map[fn + '|0|' + lang.harmony + '|0'];
  return a || { fn: fn, form: '', position: 'suffix', gloss: fn };
}

/* ---------- language generation ---------- */
var MANNER_WEIGHT = { plosive: 10, nasal: 9, fricative: 7, affricate: 5, lateral: 6, tap: 6,
  trill: 4, approximant: 7, ejective: 2, implosive: 2, click: 1, 'lateral-fricative': 2 };
function generateLanguage(seed) {
  seed = (seed == null ? 1004 : seed) >>> 0;
  var r = rng(hash('contact-lang:' + seed));
  var dialects = D().dialects || [];
  var dialect = dialects.length ? dialects[seed % dialects.length]
    : { name: 'Aveli', region: 'coastal delta', wordOrder: 'SOV', cases: 5, tones: 0,
        vowels: 5, consonants: 14, syllable: 'CV', speakers: 1000, prestige: 0.5 };
  var phon = D().phonemes || [];
  var consPool = phon.filter(function (p) { return p.kind === 'consonant'; });
  var vowPool = phon.filter(function (p) { return p.kind === 'vowel'; });
  // weighted sampling without replacement, guaranteeing core manners
  function sample(pool, n, weightFn) {
    var items = pool.map(function (p) { return { p: p, k: Math.pow(r(), 1 / Math.max(1, weightFn(p))) }; });
    items.sort(function (a, b) { return b.k - a.k; });
    return items.slice(0, Math.min(n, items.length)).map(function (x) { return x.p; });
  }
  var consonants = sample(consPool, dialect.consonants, function (p) { return MANNER_WEIGHT[p.manner] || 3; });
  ['plosive', 'nasal', 'fricative'].forEach(function (m) {
    if (!consonants.some(function (p) { return p.manner === m; })) {
      var cand = consPool.filter(function (p) { return p.manner === m; })[0];
      if (cand) consonants.push(cand);
    }
  });
  var vowels = sample(vowPool, dialect.vowels, function (p) {
    return (p.manner === 'low' || p.manner === 'high' ? 8 : 5);
  });
  if (!vowels.length) vowels = [{ ipa: 'a', roman: 'a', place: 'central', manner: 'low', voiced: 1, sonority: 10, kind: 'vowel', respell: 'ah' }];
  var templates = (D().syllableTemplates || []).filter(function (t) {
    return t.onset <= 2 && t.coda <= 1;
  });
  if (!templates.length) templates = [{ tpl: 'CV', onset: 1, coda: 0, weight: 2, example: 'ka', note: 'open' }];
  var myTemplates = shuffle(r, templates).slice(0, 4 + (seed % 4));
  var lang = {
    seed: seed,
    name: dialect.name,
    dialect: dialect,
    region: dialect.region,
    wordOrder: dialect.wordOrder,
    cases: dialect.cases,
    tones: dialect.tones,
    consonants: consonants,
    vowels: vowels,
    templates: myTemplates,
    harmony: seed % 3,
    affixVariant: seed % 2,
    stress: ['initial', 'penultimate', 'final', 'weight-sensitive'][seed % 4],
    adjectiveOrder: seed % 2 ? 'adj-noun' : 'noun-adj',
    adposition: seed % 3 === 0 ? 'preposition' : 'postposition',
    numeralBase: [5, 10, 10, 12, 20][seed % 5],
    inclusiveWe: seed % 2 === 0,
    evidential: seed % 3 !== 0,
    honorifics: seed % 4 !== 0,
    questionParticle: pick(r, ['ka', 'mi', 'sa', 'ne', 'lo', 'vi']),
    greetingConcept: 'hello',
    _lexicon: null,
    _reverse: null
  };
  lang.description = describeLanguage(lang);
  return lang;
}
function describeLanguage(lang) {
  return lang.name + ' of the ' + lang.region + ': ' + lang.wordOrder + ' word order, ' +
    lang.consonants.length + ' consonants, ' + lang.vowels.length + ' vowels, ' +
    lang.cases + ' cases, ' + lang.tones + ' tones, ' + lang.stress + ' stress, base-' +
    lang.numeralBase + ' numerals, ' + lang.adjectiveOrder + ', ' + lang.adposition + 's' +
    (lang.evidential ? ', evidential marking' : '') + (lang.honorifics ? ', honorifics' : '') + '.';
}
function phonemeInventory(lang) {
  return {
    consonants: lang.consonants.map(function (p) { return p.ipa; }),
    vowels: lang.vowels.map(function (p) { return p.ipa; }),
    byManner: lang.consonants.reduce(function (m, p) { m[p.manner] = (m[p.manner] || 0) + 1; return m; }, {}),
    byPlace: lang.consonants.reduce(function (m, p) { m[p.place] = (m[p.place] || 0) + 1; return m; }, {})
  };
}

/* ---------- word generation / lexicon ---------- */
function syllableCount(c) {
  if (c.pos === 'func') return 1;
  if (c.freq < 120) return 1 + (hash(c.id) % 2);
  if (c.freq < 900) return 2;
  if (c.freq < 2600) return 2 + (hash(c.id) % 2);
  return 3;
}
function makeSyllable(lang, r, allowCoda) {
  var tpl = pick(r, lang.templates);
  var onset = null, coda = null;
  if (tpl.onset > 0 && r() < 0.92) onset = pick(r, lang.consonants);
  var nucleus = pick(r, lang.vowels);
  if (allowCoda && tpl.coda > 0 && r() < 0.45) {
    var codas = lang.consonants.filter(function (p) {
      return p.manner === 'nasal' || p.manner === 'lateral' || p.manner === 'fricative';
    });
    if (codas.length) coda = pick(r, codas);
  }
  return {
    onset: onset, nucleus: nucleus, coda: coda,
    roman: (onset ? onset.roman : '') + nucleus.roman + (coda ? coda.roman : ''),
    ipa: (onset ? onset.ipa : '') + nucleus.ipa + (coda ? coda.ipa : '')
  };
}
function rawWord(lang, c, salt) {
  var r = rng(hash(lang.seed + ':' + c.id + ':' + salt));
  var n = syllableCount(c), syls = [];
  for (var i = 0; i < n; i++) syls.push(makeSyllable(lang, r, i === n - 1 || r() < 0.3));
  // tone assignment when the dialect has tones
  var tones = [];
  if (lang.tones > 0) for (var j = 0; j < n; j++) tones.push(1 + Math.floor(r() * lang.tones));
  return {
    id: c.id, en: c.en, zh: c.zh, pos: c.pos, cat: c.cat,
    form: syls.map(function (s) { return s.roman; }).join(''),
    ipa: syls.map(function (s) { return s.ipa; }).join(''),
    syllables: syls.map(function (s) { return s.roman; }),
    tones: tones,
    stressIndex: lang.stress === 'initial' ? 0 : lang.stress === 'final' ? n - 1 : Math.max(0, n - 2)
  };
}
function buildLexicon(lang) {
  if (lang._lexicon) return lang._lexicon;
  var list = conceptIndex().list.slice().sort(function (a, b) { return a.freq - b.freq; });
  var lex = {}, used = {}, reverse = {};
  list.forEach(function (c) {
    var w = null;
    for (var salt = 0; salt < 60; salt++) {
      w = rawWord(lang, c, salt);
      if (!used[w.form]) break;
      w = null;
    }
    if (!w) { // deterministic fallback: append a distinguishing syllable
      w = rawWord(lang, c, 999);
      var extra = makeSyllable(lang, rng(hash(lang.seed + ':x:' + c.id)), true);
      w.form += extra.roman; w.ipa += extra.ipa; w.syllables.push(extra.roman);
    }
    used[w.form] = c.id; lex[c.id] = w; reverse[w.form] = c.id;
  });
  lang._lexicon = lex; lang._reverse = reverse;
  return lex;
}
function wordFor(lang, conceptId) {
  var lex = buildLexicon(lang);
  return lex[conceptId] || null;
}
function pronounce(lang, conceptId) {
  var w = wordFor(lang, conceptId);
  if (!w) return null;
  var parts = w.syllables.map(function (s, i) {
    var t = w.tones.length ? s + w.tones[i] : s;
    return i === w.stressIndex ? t.toUpperCase() : t;
  });
  return { form: w.form, ipa: '/' + w.ipa + '/', respell: parts.join('-'), syllables: w.syllables.slice() };
}
function nounClass(c) { return hash(c ? c.cat : 'x') % 4; }

/* ---------- morphology ---------- */
function harmonize(lang, stem, affixForm) {
  if (!affixForm) return affixForm;
  var lastVowel = (stem.match(/[aeiou]/g) || ['a']).pop();
  var map = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u' };
  if (lang.harmony === 1) map = { a: 'e', e: 'e', i: 'i', o: 'e', u: 'i' };       // fronting
  if (lang.harmony === 2) map = { a: 'o', e: 'o', i: 'u', o: 'o', u: 'u' };       // rounding
  return affixForm.replace(/[aeiou]/, map[lastVowel] || 'a');
}
function applyAffix(lang, stem, fn, cls) {
  var a = affixFor(lang, fn, cls);
  if (!a.form) return { form: stem, affix: a };
  var f = harmonize(lang, stem, a.form);
  return { form: a.position === 'prefix' ? f + stem : stem + f, affix: a, surface: f };
}
var CASES = ['nom', 'acc', 'dat', 'gen', 'loc', 'abl', 'instr', 'voc'];
function inflect(lang, conceptId, feats) {
  feats = feats || {};
  var c = concept(conceptId), w = wordFor(lang, conceptId);
  if (!c || !w) return null;
  var cls = nounClass(c), form = w.form, glossParts = [c.en], applied = [];
  function add(fn) {
    var res = applyAffix(lang, form, fn, cls);
    if (res.form !== form) { applied.push({ fn: fn, surface: res.surface, gloss: res.affix.gloss }); }
    form = res.form;
  }
  if (feats.derive) { add(feats.derive); glossParts.push(feats.derive); }
  if (feats.number && feats.number !== 'singular') add(feats.number);       // plural|dual|paucal|collective
  if (feats.poss) add(feats.poss);                                          // poss1|poss2|poss3
  if (feats.honorific && lang.honorifics) add('honorific');
  if (c.pos === 'verb') {
    if (feats.causative) add('causative');
    if (feats.passive) add('passive');
    if (feats.reciprocal) add('reciprocal');
    if (feats.reflexive) add('reflexive');
    if (feats.negation) add('negation');
    if (feats.aspect) add(feats.aspect);                                    // perfective|imperfective|habitual|inceptive
    if (feats.tense) add(feats.tense);                                      // past|present|future|remotePast
    if (feats.mood) add(feats.mood);                                        // imperative|optative|conditional
    if (feats.evidential && lang.evidential) add(feats.evidential);
    if (feats.question) add('interrogative');
  } else {
    if (feats.case && feats.case !== 'nom') add(feats.case);
    if (feats.comparative) add('comparative');
    if (feats.superlative) add('superlative');
  }
  return { form: form, stem: w.form, concept: c, gloss: glossParts.join('.') +
    (applied.length ? '-' + applied.map(function (a) { return a.fn.toUpperCase(); }).join('-') : ''),
    applied: applied };
}
function derive(lang, conceptId, kind) { return inflect(lang, conceptId, { derive: kind }); }
function compound(lang, idA, idB) {
  var a = wordFor(lang, idA), b = wordFor(lang, idB);
  if (!a || !b) return null;
  var linker = lang.harmony === 1 ? 'i' : lang.harmony === 2 ? 'u' : 'a';
  return { form: a.form + linker + b.form, gloss: a.en + '-' + b.en,
           en: a.en + ' ' + b.en, parts: [idA, idB] };
}
function paradigm(lang, conceptId) {
  var c = concept(conceptId); if (!c) return null;
  var out = { concept: c, base: wordFor(lang, conceptId).form, rows: [] };
  if (c.pos === 'verb') {
    ['past', 'present', 'future', 'remotePast'].forEach(function (t) {
      ['perfective', 'imperfective', 'habitual'].forEach(function (a) {
        out.rows.push({ label: t + ' ' + a, form: inflect(lang, conceptId, { tense: t, aspect: a }).form });
      });
    });
    out.rows.push({ label: 'negated present', form: inflect(lang, conceptId, { tense: 'present', negation: true }).form });
    out.rows.push({ label: 'imperative', form: inflect(lang, conceptId, { mood: 'imperative' }).form });
    out.rows.push({ label: 'question', form: inflect(lang, conceptId, { tense: 'present', question: true }).form });
  } else {
    CASES.slice(0, Math.max(2, lang.cases)).forEach(function (cs) {
      out.rows.push({ label: cs + ' singular', form: inflect(lang, conceptId, { case: cs }).form });
      out.rows.push({ label: cs + ' plural', form: inflect(lang, conceptId, { case: cs, number: 'plural' }).form });
    });
    out.rows.push({ label: 'dual', form: inflect(lang, conceptId, { number: 'dual' }).form });
    out.rows.push({ label: 'diminutive', form: inflect(lang, conceptId, { derive: 'diminutive' }).form });
    out.rows.push({ label: 'augmentative', form: inflect(lang, conceptId, { derive: 'augmentative' }).form });
  }
  return out;
}
function numeral(lang, n) {
  // compose a numeral phrase in the alien base from number concepts
  var base = lang.numeralBase, parts = [];
  if (n === 0) return { form: wordFor(lang, 'zero').form, gloss: 'zero', value: 0, base: base };
  var digits = [];
  var m = Math.abs(n);
  while (m > 0) { digits.unshift(m % base); m = Math.floor(m / base); }
  digits.forEach(function (d, i) {
    var power = digits.length - 1 - i;
    var dc = conceptByEn(['zero','one','two','three','four','five','six','seven','eight','nine','ten',
      'eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty'][d]);
    if (d && dc) parts.push(wordFor(lang, dc.id).form + (power ? '-' + power : ''));
  });
  return { form: parts.join(' '), gloss: digits.join(','), value: n, base: base, digits: digits };
}

/* ---------- sentences & translation ---------- */
function sentence(lang, frame) {
  frame = frame || {};
  var tokens = [];
  function tok(id, feats, role) {
    if (!id || !concept(id)) return;
    var inf = inflect(lang, id, feats || {});
    tokens.push({ form: inf.form, gloss: inf.gloss, concept: id, role: role });
  }
  var verbFeats = { tense: frame.tense || 'present', aspect: frame.aspect,
    negation: !!frame.negation, question: !!frame.question, mood: frame.mood,
    evidential: frame.evidential };
  var S = function () { tok(frame.agent || 'i', { case: 'nom', number: frame.agentNumber, honorific: frame.honorific }, 'S'); };
  var O = function () { tok(frame.patient, { case: 'acc', number: frame.patientNumber }, 'O'); };
  var V = function () { tok(frame.verb || 'go', verbFeats, 'V'); };
  var order = { SOV: [S, O, V], SVO: [S, V, O], VSO: [V, S, O], VOS: [V, O, S], OVS: [O, V, S], OSV: [O, S, V] }[lang.wordOrder] || [S, O, V];
  order.forEach(function (f) { f(); });
  if (frame.recipient) tok(frame.recipient, { case: 'dat' }, 'DAT');
  if (frame.location) tok(frame.location, { case: 'loc' }, 'LOC');
  if (frame.source) tok(frame.source, { case: 'abl' }, 'ABL');
  if (frame.instrument) tok(frame.instrument, { case: 'instr' }, 'INSTR');
  if (frame.question && lang.tones === 0) {
    tokens.push({ form: lang.questionParticle, gloss: 'Q', concept: null, role: 'Q' });
  }
  var agentEn = frame.agent && concept(frame.agent) ? concept(frame.agent).en : 'I';
  var verbEn = frame.verb && concept(frame.verb) ? concept(frame.verb).en : 'go';
  var patEn = frame.patient && concept(frame.patient) ? concept(frame.patient).en : '';
  var english = (frame.question ? 'Do ' : '') + agentEn + ' ' +
    (frame.negation ? 'not ' : '') + verbEn + (patEn ? ' the ' + patEn : '') +
    (frame.location && concept(frame.location) ? ' at the ' + concept(frame.location).en : '') +
    (frame.question ? '?' : '.');
  return {
    alien: tokens.map(function (t) { return t.form; }).join(' '),
    gloss: tokens.map(function (t) { return t.gloss; }).join(' '),
    english: english.charAt(0).toUpperCase() + english.slice(1),
    tokens: tokens, wordOrder: lang.wordOrder
  };
}
function translateToAlien(lang, englishText) {
  var words = String(englishText).toLowerCase().replace(/[^a-z\s-]/g, ' ').split(/\s+/).filter(Boolean);
  var out = [], unknown = [];
  for (var i = 0; i < words.length; i++) {
    var two = i + 1 < words.length ? conceptByEn(words[i] + ' ' + words[i + 1]) : null;
    var three = i + 2 < words.length ? conceptByEn(words[i] + ' ' + words[i + 1] + ' ' + words[i + 2]) : null;
    var c = three || two || conceptByEn(words[i]);
    if (c) {
      out.push({ form: wordFor(lang, c.id).form, gloss: c.en, concept: c.id });
      i += (three ? 2 : two ? 1 : 0);
    } else if (['the', 'a', 'an', 'is', 'are', 'was', 'were', 'do', 'does'].indexOf(words[i]) >= 0) {
      continue; // articles/copula often unexpressed
    } else {
      unknown.push(words[i]);
      out.push({ form: '«' + words[i] + '»', gloss: words[i] + ' (visitor word)', concept: null });
    }
  }
  return { alien: out.map(function (t) { return t.form; }).join(' '), tokens: out, unknown: unknown };
}
function parseAlienWord(lang, form) {
  buildLexicon(lang);
  var clean = String(form).toLowerCase().replace(/[^a-z']/g, '');
  if (lang._reverse[clean]) return { concept: lang._reverse[clean], stem: clean, features: [] };
  var affixes = affixIndex().byForm;
  // try stripping one or two affixes (suffix or prefix)
  function strip(word, a) {
    var forms = [a.form];
    'aeiou'.split('').forEach(function (v) { forms.push(a.form.replace(/[aeiou]/, v)); });
    for (var fi = 0; fi < forms.length; fi++) {
      var f = forms[fi];
      if (!f || f.length >= word.length) continue;
      if (a.position === 'suffix' && word.slice(-f.length) === f) return word.slice(0, -f.length);
      if (a.position === 'prefix' && word.slice(0, f.length) === f) return word.slice(f.length);
    }
    return null;
  }
  for (var i = 0; i < affixes.length; i++) {
    var a = affixes[i]; if (!a.form || a.form.length >= clean.length) continue;
    var stem = strip(clean, a);
    if (stem && lang._reverse[stem]) return { concept: lang._reverse[stem], stem: stem, features: [a.fn] };
    if (stem) {
      for (var j = 0; j < affixes.length; j++) {
        var b = affixes[j]; if (!b.form || b.form.length >= stem.length) continue;
        var stem2 = strip(stem, b);
        if (stem2 && lang._reverse[stem2]) return { concept: lang._reverse[stem2], stem: stem2, features: [b.fn, a.fn] };
      }
    }
  }
  return { concept: null, stem: clean, features: [] };
}
function translateToEnglish(lang, alienText) {
  var words = String(alienText).toLowerCase().split(/\s+/).filter(Boolean);
  var tokens = words.map(function (w) {
    if (w === lang.questionParticle) return { form: w, gloss: 'Q', concept: null, features: ['question'] };
    var p = parseAlienWord(lang, w);
    var c = p.concept ? concept(p.concept) : null;
    return { form: w, gloss: c ? c.en : '???', concept: p.concept, features: p.features };
  });
  return { english: tokens.map(function (t) { return t.gloss; }).join(' '), tokens: tokens,
           understood: tokens.filter(function (t) { return t.concept; }).length,
           total: tokens.length };
}

/* ---------- semantics, quiz, ostension ---------- */
function similarity(a, b) {
  if (!a || !b) return 0;
  var dot = 0, na = 0, nb = 0;
  for (var i = 0; i < a.feat.length; i++) { dot += a.feat[i] * b.feat[i]; na += a.feat[i] * a.feat[i]; nb += b.feat[i] * b.feat[i]; }
  var cos = na && nb ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
  return cos * 0.7 + (a.cat === b.cat ? 0.2 : 0) + (a.pos === b.pos ? 0.1 : 0);
}
function neighbors(conceptId, n) {
  var c = concept(conceptId); if (!c) return [];
  var pool = (conceptIndex().byCat[c.cat] || []).concat(conceptIndex().byPos[c.pos] || []);
  var seen = {}, scored = [];
  pool.forEach(function (o) {
    if (o.id === c.id || seen[o.id]) return; seen[o.id] = 1;
    scored.push({ concept: o, score: similarity(c, o) });
  });
  scored.sort(function (a, b) { return b.score - a.score; });
  return scored.slice(0, n || 8);
}
function distractors(conceptId, n, r) {
  var nb = neighbors(conceptId, 40);
  var pool = nb.slice(0, Math.max(12, n * 4));
  return shuffle(r, pool).slice(0, n).map(function (x) { return x.concept; });
}
function newState(seed) {
  return { seed: seed == null ? 1004 : seed, known: {}, visitorVocab: {}, score: 0,
    streak: 0, bestStreak: 0, answers: 0, correct: 0, log: [],
    trust: { curiosity: 0.1, safety: 0.1, reciprocity: 0.05, comprehension: 0.0 },
    chapter: 1, metAt: Date.now(), alienName: null };
}
function masteryOf(state, id) {
  var k = state.known[id];
  if (!k) return 0;
  return clamp(k.mastery || 0, 0, 1);
}
function knownCount(state, threshold) {
  var t = threshold == null ? 0.5 : threshold, n = 0;
  Object.keys(state.known).forEach(function (id) { if (masteryOf(state, id) >= t) n++; });
  return n;
}
function recordAnswer(state, id, correct, now) {
  now = now || Date.now();
  var k = state.known[id] || (state.known[id] = { seen: 0, correct: 0, wrong: 0, ease: 2.5, interval: 0, due: 0, mastery: 0 });
  k.seen++; state.answers++;
  if (correct) {
    k.correct++; state.correct++; state.streak++;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    k.interval = k.interval === 0 ? 1 : Math.round(k.interval * k.ease);
    k.ease = clamp(k.ease + 0.1, 1.3, 2.8);
    k.mastery = clamp(k.mastery + 0.34 * (1 - k.mastery) + 0.08, 0, 1);
    state.score += 10 + Math.min(20, state.streak * 2);
  } else {
    k.wrong++; state.streak = 0; k.interval = 0;
    k.ease = clamp(k.ease - 0.2, 1.3, 2.8);
    k.mastery = clamp(k.mastery * 0.55, 0, 1);
  }
  k.due = now + k.interval * 86400000;
  k.last = now;
  return k;
}
function dueList(state, now, n) {
  now = now || Date.now();
  return Object.keys(state.known)
    .filter(function (id) { return state.known[id].due <= now; })
    .sort(function (a, b) { return state.known[a].due - state.known[b].due; })
    .slice(0, n || 20);
}
function pickTarget(lang, state, r, difficulty) {
  var list = conceptIndex().list;
  var due = dueList(state, Date.now(), 30);
  if (due.length && r() < 0.55) return concept(pick(r, due));
  var maxFreq = [400, 900, 1800, 3000, 99999][clamp((difficulty || 2) - 1, 0, 4)];
  for (var tries = 0; tries < 80; tries++) {
    var c = list[Math.floor(r() * list.length)];
    if (c.freq <= maxFreq && masteryOf(state, c.id) < 0.95) return c;
  }
  return list[Math.floor(r() * Math.min(400, list.length))];
}
function makeQuiz(lang, state, opts) {
  opts = opts || {};
  var r = rng(hash('quiz:' + lang.seed + ':' + state.answers + ':' + (opts.salt || 0)));
  var templates = D().quizTemplates || [];
  var tpl = templates.length ? templates[Math.floor(r() * templates.length)]
    : { type: 'listen', desc: 'Choose the meaning.', difficulty: 2, choices: 4, points: 10, hintCost: 2, prompt: 'Choose.' };
  var type = opts.type || tpl.type;
  var target = opts.conceptId ? concept(opts.conceptId) : pickTarget(lang, state, r, tpl.difficulty);
  var ds = distractors(target.id, 3, r);
  var w = wordFor(lang, target.id);
  var prompt, choices;
  if (type === 'produce' || type === 'read') {
    prompt = (type === 'read' ? 'Read the glyphs for: ' : 'Choose the alien word for: ') + target.en + ' (' + target.zh + ')';
    choices = shuffle(r, [target].concat(ds)).map(function (c) {
      return { id: c.id, label: wordFor(lang, c.id).form, correct: c.id === target.id };
    });
  } else if (type === 'plural' || type === 'tense' || type === 'case' || type === 'negation') {
    var feats = type === 'plural' ? { number: 'plural' } : type === 'tense' ? { tense: 'past' }
      : type === 'case' ? { case: 'acc' } : { negation: true, tense: 'present' };
    var baseId = target.pos === 'verb' || type === 'tense' || type === 'negation' ? target.id : target.id;
    prompt = 'Choose the ' + type + ' form of "' + target.en + '" (' + w.form + ')';
    var right = inflect(lang, baseId, feats).form;
    var wrongs = [w.form,
      inflect(lang, baseId, { number: 'dual' }).form,
      inflect(lang, baseId, { case: 'loc' }).form].filter(function (f, i, arr) { return f !== right && arr.indexOf(f) === i; });
    choices = shuffle(r, [{ id: target.id, label: right, correct: true }]
      .concat(wrongs.slice(0, 3).map(function (f) { return { id: target.id, label: f, correct: false }; })));
  } else if (type === 'sentence') {
    var s = sentence(lang, { agent: 'i', verb: target.pos === 'verb' ? target.id : 'see',
      patient: target.pos === 'noun' ? target.id : 'star', tense: 'present' });
    prompt = 'Translate: ' + s.alien;
    choices = shuffle(r, [{ id: target.id, label: s.english, correct: true }]
      .concat(ds.map(function (c) { return { id: c.id, label: 'I see the ' + c.en + '.', correct: false }; })));
  } else { // listen / ostension / odd_one
    prompt = (type === 'ostension' ? 'The alien points and says: ' : 'The alien says: ') +
      w.form + '  /' + w.ipa + '/ — what does it mean?';
    choices = shuffle(r, [target].concat(ds)).map(function (c) {
      return { id: c.id, label: c.en + ' (' + c.zh + ')', correct: c.id === target.id };
    });
  }
  return { type: type, template: tpl, target: target, word: w, prompt: prompt,
           choices: choices, hint: target.hint, points: tpl.points };
}
function ostensionRound(lang, state, sceneIndex) {
  var scenes = D().scenes || [];
  if (!scenes.length) return null;
  var idx = sceneIndex == null ? Math.floor(Math.random() * scenes.length) : sceneIndex % scenes.length;
  var sc = scenes[idx];
  var target = concept(sc.target);
  var r = rng(hash('scene:' + lang.seed + ':' + sc.id + ':' + state.answers));
  var choices = shuffle(r, [sc.target].concat(sc.distractors)).map(function (id) {
    var c = concept(id);
    return { id: id, label: c ? c.icon + ' ' + c.en + ' (' + c.zh + ')' : id, correct: id === sc.target };
  });
  return { scene: sc, target: target, word: wordFor(lang, sc.target), choices: choices,
           prompt: sc.prompt, gesture: sc.gesture, setting: sc.setting };
}

/* ---------- trust, chapters, alien learning visitor words ---------- */
function trustScore(state) {
  var t = state.trust;
  return clamp((t.curiosity + t.safety + t.reciprocity + t.comprehension) / 4, 0, 1);
}
function trustLevel(state) {
  var s = trustScore(state);
  var levels = ['stranger', 'curious stranger', 'acquaintance', 'guest', 'friend', 'trusted friend', 'kin by word'];
  return { score: s, level: levels[Math.min(levels.length - 1, Math.floor(s * levels.length))],
           dimensions: Object.assign({}, state.trust) };
}
var TRUST_EVENTS = {
  greet: { curiosity: 0.02, safety: 0.02 }, correctAnswer: { comprehension: 0.015, curiosity: 0.005 },
  wrongAnswer: { comprehension: 0.004 }, teachWord: { reciprocity: 0.04, curiosity: 0.02 },
  gift: { reciprocity: 0.05, safety: 0.02 }, apologize: { safety: 0.05 },
  promise: { safety: 0.03, reciprocity: 0.03 }, warn: { safety: 0.04 },
  sing: { curiosity: 0.03, reciprocity: 0.02 }, story: { curiosity: 0.04 },
  celebrate: { reciprocity: 0.03, safety: 0.02 }, insult: { safety: -0.08 },
  ignore: { curiosity: -0.02 }, negotiate: { reciprocity: 0.02, comprehension: 0.02 }
};
function applyTrustEvent(state, event, scale) {
  var delta = TRUST_EVENTS[event] || { curiosity: 0.01 };
  var s = scale == null ? 1 : scale;
  Object.keys(delta).forEach(function (k) {
    state.trust[k] = clamp((state.trust[k] || 0) + delta[k] * s, 0, 1);
  });
  return trustLevel(state);
}
function chapterStatus(state) {
  var chapters = D().chapters || [];
  var known = knownCount(state), trust = trustScore(state);
  return chapters.map(function (ch) {
    return { chapter: ch, unlocked: known >= ch.vocabNeeded && trust >= ch.trustNeeded,
             known: known, trust: trust,
             progress: clamp(Math.min(known / Math.max(1, ch.vocabNeeded),
               ch.trustNeeded ? trust / ch.trustNeeded : 1), 0, 1) };
  });
}
function currentChapter(state) {
  var st = chapterStatus(state), cur = st[0] || null;
  st.forEach(function (s) { if (s.unlocked) cur = s; });
  return cur;
}
function alienLearnWord(state, visitorWord, meaning) {
  var w = String(visitorWord).toLowerCase().trim();
  if (!w) return null;
  var entry = state.visitorVocab[w] || (state.visitorVocab[w] = { word: w, meaning: meaning || w, uses: 0, confidence: 0.3 });
  entry.meaning = meaning || entry.meaning;
  entry.confidence = clamp(entry.confidence + 0.25, 0, 1);
  applyTrustEvent(state, 'teachWord');
  return entry;
}
function mispronounce(lang, word, r) {
  // alien filters visitor word through its own phoneme inventory
  var allowed = {};
  lang.consonants.forEach(function (p) { allowed[p.roman] = 1; });
  lang.vowels.forEach(function (p) { allowed[p.roman] = 1; });
  var out = String(word).toLowerCase().split('').map(function (ch) {
    if ('aeiou'.indexOf(ch) >= 0) return pick(r, lang.vowels).roman;
    if (allowed[ch]) return ch;
    return pick(r, lang.consonants).roman;
  }).join('');
  return out || word;
}
function alienUseVisitorWord(state, lang, r) {
  var words = Object.keys(state.visitorVocab);
  if (!words.length) return null;
  var w = pick(r, words), entry = state.visitorVocab[w];
  entry.uses++;
  var form = entry.confidence > 0.8 ? w : mispronounce(lang, w, r);
  return { visitorWord: w, alienForm: form, meaning: entry.meaning, confidence: entry.confidence };
}

/* ---------- glyphs ---------- */
function glyphForConcept(lang, conceptId) {
  var glyphs = D().glyphs || [];
  if (!glyphs.length) return null;
  return glyphs[hash(lang.seed + ':glyph:' + conceptId) % glyphs.length];
}
function glyphsForWord(lang, conceptId) {
  var w = wordFor(lang, conceptId), glyphs = D().glyphs || [];
  if (!w || !glyphs.length) return [];
  return w.syllables.map(function (s, i) {
    return glyphs[hash(lang.seed + ':syl:' + s + ':' + i) % glyphs.length];
  });
}
function glyphPath(glyph, width, height) {
  if (!glyph) return [];
  var sx = (width || 100) / 100, sy = (height || 100) / 100;
  return glyph.strokes.map(function (stroke) {
    return stroke.map(function (pt) { return [pt[0] * sx, pt[1] * sy]; });
  });
}
function drawGlyph(ctx, glyph, x, y, size, color) {
  if (!ctx || !glyph) return false;
  try {
    ctx.save();
    ctx.strokeStyle = color || '#e8f6ff'; ctx.lineWidth = Math.max(1, size / 28);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    glyphPath(glyph, size, size).forEach(function (stroke) {
      ctx.beginPath();
      stroke.forEach(function (pt, i) {
        if (i === 0) ctx.moveTo(x + pt[0], y + pt[1]); else ctx.lineTo(x + pt[0], y + pt[1]);
      });
      ctx.stroke();
    });
    ctx.restore();
    return true;
  } catch (e) { return false; }
}
function drawWordGlyphs(ctx, lang, conceptId, x, y, size, color) {
  var gs = glyphsForWord(lang, conceptId), ok = true;
  gs.forEach(function (g, i) { ok = drawGlyph(ctx, g, x + i * (size + 6), y, size, color) && ok; });
  return ok;
}

/* ---------- names, minimal pairs, grammar lookup ---------- */
function alienName(lang, salt) {
  var parts = D().nameParts || [];
  var r = rng(hash('name:' + lang.seed + ':' + (salt || 0)));
  if (!parts.length) return lang.name;
  var n = 2 + Math.floor(r() * 2), out = [];
  for (var i = 0; i < n; i++) out.push(pick(r, parts).syl);
  var name = out.join('');
  return name.charAt(0).toUpperCase() + name.slice(1);
}
function grammarRule(type, condition, variant) {
  var rules = D().grammarRules || [];
  var found = rules.filter(function (x) { return x.type === type && x.condition === condition; });
  return found.length ? found[(variant || 0) % found.length] : null;
}
function minimalPairs(lang, limit) {
  var lex = buildLexicon(lang), forms = Object.keys(lex).map(function (id) { return lex[id]; });
  var pairs = [];
  var byLen = {};
  forms.forEach(function (w) { (byLen[w.form.length] = byLen[w.form.length] || []).push(w); });
  Object.keys(byLen).forEach(function (len) {
    var arr = byLen[len];
    for (var i = 0; i < arr.length && pairs.length < (limit || 20); i++) {
      for (var j = i + 1; j < arr.length; j++) {
        var diff = 0;
        for (var k = 0; k < arr[i].form.length; k++) if (arr[i].form[k] !== arr[j].form[k]) diff++;
        if (diff === 1) { pairs.push([arr[i], arr[j]]); break; }
      }
    }
  });
  return pairs.slice(0, limit || 20);
}
function soundChangesFor(region, register) {
  return (D().soundChanges || []).filter(function (c) {
    return (!region || c.region === region) && (!register || c.register === register);
  });
}
function scenarioFor(state, intent) {
  var list = (D().scenarios || []).filter(function (s) { return !intent || s.intent === intent; });
  if (!list.length) return null;
  var ch = currentChapter(state);
  var inChapter = list.filter(function (s) { return !ch || s.chapter <= ch.chapter.n; });
  var pool = inChapter.length ? inChapter : list;
  return pool[hash('scenario:' + state.answers + ':' + (intent || '')) % pool.length];
}
function logEntry(state, kind) {
  var logs = (D().logTemplates || []).filter(function (l) { return !kind || l.kind === kind; });
  if (!logs.length) return null;
  var tpl = logs[hash('log:' + state.log.length + ':' + state.answers) % logs.length];
  var c = concept(tpl.concept);
  var text = tpl.template.replace('{d}', String(state.log.length + 1))
    .replace('{s}', tpl.setting).replace('{c}', c ? c.en : tpl.concept);
  var entry = { t: Date.now(), kind: tpl.kind, chapter: tpl.chapter, text: text };
  state.log.push(entry);
  return entry;
}

/* ---------- dialogue engine ---------- */
var INTENT_PATTERNS = [
  ['greet', /\b(hello|hi|hey|greetings)\b|你好/],
  ['farewell', /\b(goodbye|bye|farewell)\b|再見/],
  ['teach_word', /\bmeans\b|叫做|意思是/],
  ['ask_what', /\bwhat is\b|\bwhat's\b|什麼/],
  ['ask_where', /\bwhere\b|哪裡/],
  ['ask_who', /\bwho\b|誰/],
  ['ask_why', /\bwhy\b|為什麼/],
  ['offer_gift', /\b(gift|give you|offer)\b|禮物|送給/],
  ['apologize', /\b(sorry|apolog)/i],
  ['promise', /\bpromise\b|承諾/],
  ['sing', /\bsing\b|唱歌/],
  ['thank', /\bthank/],
  ['name', /\bmy name is\b|我叫/],
  ['describe_home', /\b(home|earth|my world)\b|家鄉|地球/],
  ['celebrate', /\b(celebrat|party|feast)\b|慶祝/],
  ['warn', /\b(danger|warn|careful)\b|危險/]
];
function detectIntent(text) {
  var t = String(text);
  for (var i = 0; i < INTENT_PATTERNS.length; i++) {
    if (INTENT_PATTERNS[i][1].test(t)) return INTENT_PATTERNS[i][0];
  }
  return 'chat';
}
var INTENT_REPLIES = {
  greet: { verb: 'greet', patient: 'friend', english: 'Greetings, friend. I am glad you came.' },
  farewell: { verb: 'farewell', patient: 'friend', english: 'Farewell for now. The stars keep your path.' },
  ask_what: { verb: 'show', patient: 'star', english: 'That? Let me show you and name it slowly.' },
  ask_where: { verb: 'point', patient: 'house', english: 'There — follow my hand, past the water.' },
  ask_who: { verb: 'know', patient: 'elder', english: 'That is an elder, keeper of old words.' },
  ask_why: { verb: 'think', patient: 'truth', english: 'Because the old stories say the river remembers.' },
  offer_gift: { verb: 'thank', patient: 'gift', english: 'A gift! I accept with both hands and a song.' },
  apologize: { verb: 'forgive', patient: 'friend', english: 'Forgiven. Words stumble; hearts need not.' },
  promise: { verb: 'promise', patient: 'trust', english: 'I hear your promise and bind mine to it.' },
  sing: { verb: 'sing', patient: 'song', english: 'Yes — sing, and I will find the harmony.' },
  thank: { verb: 'welcome', patient: 'guest', english: 'You are welcome, guest-friend.' },
  name: { verb: 'remember', patient: 'name', english: 'Your name is now written in my memory.' },
  describe_home: { verb: 'listen', patient: 'story', english: 'Tell me of your sky. I will draw it in sand.' },
  celebrate: { verb: 'celebrate', patient: 'festival', english: 'Then let the drums learn your name tonight!' },
  warn: { verb: 'protect', patient: 'friend', english: 'Danger? Stay close — I will guide you safe.' },
  teach_word: { verb: 'learn', patient: 'word', english: 'I learn your word. Say it again, slowly.' },
  chat: { verb: 'listen', patient: 'word', english: 'I listen. Your words grow clearer each day.' }
};
function dialogue(lang, state, input) {
  var text = String(input || '');
  var intent = detectIntent(text);
  var learned = null;
  var teachMatch = text.match(/["“]?([A-Za-z][A-Za-z-]{1,30})["”]?\s+(?:means|is called|叫做|意思是)\s+["“]?([^"”.,!?]{1,40})/i);
  if (teachMatch) {
    learned = alienLearnWord(state, teachMatch[1], teachMatch[2].trim());
    intent = 'teach_word';
  }
  var nameMatch = text.match(/my name is\s+([A-Za-z][A-Za-z-]{1,30})/i);
  if (nameMatch) learned = alienLearnWord(state, nameMatch[1], 'visitor name');
  var reply = INTENT_REPLIES[intent] || INTENT_REPLIES.chat;
  var s = sentence(lang, { agent: 'i', verb: reply.verb, patient: reply.patient,
    tense: intent === 'promise' ? 'future' : 'present',
    honorific: trustScore(state) > 0.4 });
  var r = rng(hash('dialogue:' + lang.seed + ':' + state.answers + ':' + text));
  var visitorUse = null;
  if (Object.keys(state.visitorVocab).length && r() < 0.35 + trustScore(state) * 0.4) {
    visitorUse = alienUseVisitorWord(state, lang, r);
  }
  var trustEvent = { greet: 'greet', offer_gift: 'gift', apologize: 'apologize', promise: 'promise',
    sing: 'sing', celebrate: 'celebrate', warn: 'warn', teach_word: 'teachWord',
    describe_home: 'story' }[intent];
  if (trustEvent && intent !== 'teach_word') applyTrustEvent(state, trustEvent);
  else if (!trustEvent) applyTrustEvent(state, 'greet', 0.3);
  applyTrustEvent(state, 'correctAnswer', 0.4);
  var scenario = scenarioFor(state, intent === 'chat' ? null : intent);
  if (state.log.length === 0 || state.answers % 12 === 0) logEntry(state, 'discovery');
  return {
    intent: intent, alien: s.alien + (visitorUse ? ' «' + visitorUse.alienForm + '»' : ''),
    gloss: s.gloss, english: reply.english, learned: learned, visitorUse: visitorUse,
    scenario: scenario, trust: trustLevel(state), chapter: currentChapter(state)
  };
}

/* ---------- stats / export ---------- */
function stats() {
  var d = D();
  function n(k) { return (d[k] || []).length; }
  return { concepts: n('concepts'), phonemes: n('phonemes'), syllableTemplates: n('syllableTemplates'),
    soundChanges: n('soundChanges'), affixes: n('affixes'), glyphs: n('glyphs'),
    dialects: n('dialects'), grammarRules: n('grammarRules'), scenes: n('scenes'),
    scenarios: n('scenarios'), chapters: n('chapters'), quizTemplates: n('quizTemplates'),
    personalities: n('personalities'), logTemplates: n('logTemplates'), nameParts: n('nameParts') };
}
WB.logic.contact = {
  hash: hash, rng: rng, data: D, stats: stats,
  concept: concept, conceptByEn: conceptByEn, conceptIndex: conceptIndex,
  generateLanguage: generateLanguage, describeLanguage: describeLanguage,
  phonemeInventory: phonemeInventory, buildLexicon: buildLexicon, wordFor: wordFor,
  pronounce: pronounce, affixFor: affixFor, inflect: inflect, derive: derive,
  compound: compound, paradigm: paradigm, numeral: numeral, CASES: CASES,
  sentence: sentence, translateToAlien: translateToAlien,
  translateToEnglish: translateToEnglish, parseAlienWord: parseAlienWord,
  similarity: similarity, neighbors: neighbors, distractors: distractors,
  newState: newState, masteryOf: masteryOf, knownCount: knownCount,
  recordAnswer: recordAnswer, dueList: dueList, makeQuiz: makeQuiz,
  ostensionRound: ostensionRound, trustScore: trustScore, trustLevel: trustLevel,
  applyTrustEvent: applyTrustEvent, TRUST_EVENTS: TRUST_EVENTS,
  chapterStatus: chapterStatus, currentChapter: currentChapter,
  alienLearnWord: alienLearnWord, mispronounce: mispronounce,
  alienUseVisitorWord: alienUseVisitorWord, glyphForConcept: glyphForConcept,
  glyphsForWord: glyphsForWord, glyphPath: glyphPath, drawGlyph: drawGlyph,
  drawWordGlyphs: drawWordGlyphs, alienName: alienName, grammarRule: grammarRule,
  minimalPairs: minimalPairs, soundChangesFor: soundChangesFor,
  scenarioFor: scenarioFor, logEntry: logEntry, detectIntent: detectIntent,
  dialogue: dialogue
};
})();
