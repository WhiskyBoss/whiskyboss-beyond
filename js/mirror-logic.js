/* WhiskyBoss Beyond #1004 - The Mirror (digital twin). Copyright (c) WhiskyBoss, All Rights Reserved.
   Pure headless logic: tokenizer, Markov/style model, taste model, rhythm analysis,
   decision prediction, art-spec generation, compare/export. Simulated/fictional twin (示意/虛構):
   it learns only from what the visitor types/chooses here; nothing leaves the browser.
   Data banks (mirror-data-*.js) are genuinely consumed below: lexicon -> tagging/sentiment/
   topics, corpus -> seed Markov + retrieval replies, phrases -> styled generation,
   questions -> interview, typingPrompts -> typing lab, decisions -> decision arena,
   tastePairs -> preference games, palettes+motifs -> art generation. */
(function () {
  "use strict";
  var root = (typeof window !== "undefined") ? window : globalThis;
  var WB = root.WB || (root.WB = {});
  WB.logic = WB.logic || {};
  var M = WB.logic.mirror = WB.logic.mirror || {};
  M.data = M.data || {};
  M.version = "1.0.0";
  M.worldId = "mirror";

  /* ---------------- constants ---------------- */
  M.TRAITS = ["risk", "novelty", "social", "patience", "thrift", "curiosity", "comfort", "ambition"];
  M.TRAIT_LABELS = {
    risk: "Risk appetite", novelty: "Novelty seeking", social: "Sociability",
    patience: "Patience", thrift: "Thrift", curiosity: "Curiosity",
    comfort: "Comfort seeking", ambition: "Ambition"
  };
  M.MOODS = ["joyful", "calm", "wistful", "curious", "tired", "hopeful", "playful", "solemn"];
  M.REGISTERS = ["casual", "neutral", "formal", "poetic"];
  M.PHRASE_CATEGORIES = ["opener", "hedge", "intensifier", "closer", "affirm", "doubt", "transition", "humor"];
  M.MILESTONES = [
    { id: "first-words", label: "First words learned", test: function (t) { return t.stats.tokens >= 10; }, dna: 2 },
    { id: "voice", label: "A voice emerges (100 tokens)", test: function (t) { return t.stats.tokens >= 100; }, dna: 4 },
    { id: "vocab-100", label: "100-word vocabulary", test: function (t) { return t.stats.vocabSize >= 100; }, dna: 5 },
    { id: "vocab-500", label: "500-word vocabulary", test: function (t) { return t.stats.vocabSize >= 500; }, dna: 9 },
    { id: "taste-10", label: "10 taste choices made", test: function (t) { return t.stats.choices >= 10; }, dna: 4 },
    { id: "taste-50", label: "50 taste choices made", test: function (t) { return t.stats.choices >= 50; }, dna: 8 },
    { id: "decisions-10", label: "10 decisions rehearsed", test: function (t) { return t.stats.decisions >= 10; }, dna: 5 },
    { id: "rhythm", label: "Typing rhythm captured", test: function (t) { return t.rhythm.samples >= 30; }, dna: 4 },
    { id: "clicks", label: "Click pattern captured", test: function (t) { return t.clicks.samples >= 20; }, dna: 3 },
    { id: "sessions-3", label: "Returned for 3 sessions", test: function (t) { return t.stats.sessions >= 3; }, dna: 6 },
    { id: "artist", label: "First twin artwork generated", test: function (t) { return t.stats.artworks >= 1; }, dna: 3 },
    { id: "mature-50", label: "Twin maturity 50%", test: function (t) { return M.maturity(t).score >= 50; }, dna: 10 },
    { id: "mature-90", label: "Twin maturity 90% — uncanny", test: function (t) { return M.maturity(t).score >= 90; }, dna: 16 }
  ];

  /* ---------------- small utilities ---------------- */
  function clamp(x, a, b) { if (a === undefined) a = -1; if (b === undefined) b = 1; return x < a ? a : (x > b ? b : x); }
  function clamp01(x) { return clamp(x, 0, 1); }
  function round(x, d) { var p = Math.pow(10, d === undefined ? 3 : d); return Math.round(x * p) / p; }
  function isNum(x) { return typeof x === "number" && isFinite(x); }
  function safeNum(x, def) { return isNum(x) ? x : (def || 0); }
  function hashStr(str) {
    if (WB.hash) { try { return WB.hash(String(str)) >>> 0; } catch (e) { /* fall through */ } }
    var h = 2166136261, s = String(str), i;
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rngFrom(seed) {
    if (typeof seed === "function") return seed;
    if (seed === undefined || seed === null) seed = (Date.now() % 2147483647);
    if (typeof seed === "string") seed = hashStr(seed);
    if (WB.rng) { try { return WB.rng(seed); } catch (e) { /* fall through */ } }
    return mulberry32(seed);
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  function shuffle(rng, arr) {
    var a = arr.slice(), i, j, tmp;
    for (i = a.length - 1; i > 0; i--) { j = Math.floor(rng() * (i + 1)); tmp = a[i]; a[i] = a[j]; a[j] = tmp; }
    return a;
  }
  function mean(xs) { if (!xs.length) return 0; var s = 0, i; for (i = 0; i < xs.length; i++) s += xs[i]; return s / xs.length; }
  function variance(xs) {
    if (xs.length < 2) return 0;
    var m = mean(xs), s = 0, i;
    for (i = 0; i < xs.length; i++) s += (xs[i] - m) * (xs[i] - m);
    return s / (xs.length - 1);
  }
  function stdev(xs) { return Math.sqrt(variance(xs)); }
  function median(xs) {
    if (!xs.length) return 0;
    var a = xs.slice().sort(function (x, y) { return x - y; });
    var mid = Math.floor(a.length / 2);
    return a.length % 2 ? a[mid] : (a[mid - 1] + a[mid]) / 2;
  }
  function percentile(xs, p) {
    if (!xs.length) return 0;
    var a = xs.slice().sort(function (x, y) { return x - y; });
    var idx = clamp01(p) * (a.length - 1), lo = Math.floor(idx), hi = Math.ceil(idx);
    return lo === hi ? a[lo] : a[lo] + (a[hi] - a[lo]) * (idx - lo);
  }
  function dot(a, b) { var s = 0, i, n = Math.min(a.length, b.length); for (i = 0; i < n; i++) s += a[i] * b[i]; return s; }
  function norm(a) { return Math.sqrt(dot(a, a)); }
  function cosine(a, b) { var d = norm(a) * norm(b); return d === 0 ? 0 : dot(a, b) / d; }
  function sigmoid(x) { return 1 / (1 + Math.exp(-x)); }
  function softmaxPick(rng, items, scores, temperature) {
    if (!items.length) return null;
    var t = temperature === undefined ? 1 : Math.max(0.01, temperature);
    var max = Math.max.apply(null, scores), weights = [], sum = 0, i;
    for (i = 0; i < items.length; i++) { weights[i] = Math.exp((scores[i] - max) / t); sum += weights[i]; }
    var r = rng() * sum;
    for (i = 0; i < items.length; i++) { r -= weights[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  }
  function topEntries(counts, n) {
    return Object.keys(counts).map(function (k) { return [k, counts[k]]; })
      .sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); }).slice(0, n || 10);
  }
  M.util = { clamp: clamp, clamp01: clamp01, round: round, hashStr: hashStr, rngFrom: rngFrom,
    pick: pick, shuffle: shuffle, mean: mean, stdev: stdev, median: median, percentile: percentile,
    dot: dot, cosine: cosine, sigmoid: sigmoid, topEntries: topEntries };

  /* ---------------- tokenizer ---------------- */
  var WORD_RE = /[A-Za-z]+(?:['-][A-Za-z]+)*|\d+(?:[.,]\d+)?|[\u4e00-\u9fff]|[^\sA-Za-z\d\u4e00-\u9fff]/g;
  M.tokenize = function (text) {
    if (!text) return [];
    var raw = String(text).match(WORD_RE) || [], out = [], i, tok;
    for (i = 0; i < raw.length; i++) {
      tok = raw[i];
      if (/^[A-Za-z]/.test(tok)) out.push({ text: tok, lower: tok.toLowerCase(), kind: "word" });
      else if (/^\d/.test(tok)) out.push({ text: tok, lower: tok, kind: "number" });
      else if (/^[\u4e00-\u9fff]$/.test(tok)) out.push({ text: tok, lower: tok, kind: "cjk" });
      else out.push({ text: tok, lower: tok, kind: "punct" });
    }
    return out;
  };
  M.words = function (text) {
    return M.tokenize(text).filter(function (t) { return t.kind === "word" || t.kind === "cjk"; })
      .map(function (t) { return t.lower; });
  };
  M.splitSentences = function (text) {
    if (!text) return [];
    var parts = String(text).replace(/\s+/g, " ").match(/[^.!?…。！？]+[.!?…。！？]*/g) || [];
    return parts.map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
  };
  M.syllables = function (word) {
    var w = String(word).toLowerCase().replace(/[^a-z]/g, "");
    if (!w) return 0;
    if (w.length <= 3) return 1;
    w = w.replace(/(?:[^laeiouy]e|ed|es)$/, "").replace(/^y/, "");
    var groups = w.match(/[aeiouy]{1,2}/g);
    return Math.max(1, groups ? groups.length : 1);
  };
  M.normalizeText = function (text) {
    return String(text || "").replace(/\s+/g, " ").trim();
  };
  M.emojiCount = function (text) {
    var m = String(text || "").match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu);
    return m ? m.length : 0;
  };

  /* ---------------- lexicon index (consumes mirror-data-lexicon) ---------------- */
  var lexIndex = null, lexByField = null, lexByPos = null;
  function buildLexicon() {
    if (lexIndex) return lexIndex;
    lexIndex = {}; lexByField = {}; lexByPos = {};
    var lex = M.data.lexicon || [], i, e;
    for (i = 0; i < lex.length; i++) {
      e = lex[i];
      lexIndex[e[0]] = { word: e[0], pos: e[1], field: e[2], valence: e[3], arousal: e[4], register: e[5], concreteness: e[6] };
      (lexByField[e[2]] = lexByField[e[2]] || []).push(e[0]);
      (lexByPos[e[1]] = lexByPos[e[1]] || []).push(e[0]);
    }
    return lexIndex;
  }
  M.lookupWord = function (word) {
    buildLexicon();
    var w = String(word || "").toLowerCase();
    if (lexIndex[w]) return lexIndex[w];
    // morphological fallback: strip common suffixes and retry
    var stems = [w.replace(/ies$/, "y"), w.replace(/es$/, ""), w.replace(/s$/, ""),
      w.replace(/ing$/, ""), w.replace(/ing$/, "e"), w.replace(/ed$/, ""), w.replace(/ed$/, "e"),
      w.replace(/ly$/, ""), w.replace(/ness$/, ""), w.replace(/er$/, ""), w.replace(/est$/, ""),
      w.replace(/^un/, ""), w.replace(/^re/, "")];
    for (var i = 0; i < stems.length; i++) if (stems[i] && lexIndex[stems[i]]) return lexIndex[stems[i]];
    return null;
  };
  M.wordsInField = function (field, pos) {
    buildLexicon();
    var all = lexByField[field] || [];
    if (!pos) return all.slice();
    return all.filter(function (w) { return lexIndex[w].pos === pos; });
  };
  M.lexiconFields = function () { buildLexicon(); return Object.keys(lexByField).sort(); };
  M.tagWords = function (text) {
    return M.words(text).map(function (w) {
      var e = M.lookupWord(w);
      return { word: w, pos: e ? e.pos : "unknown", field: e ? e.field : null,
        valence: e ? e.valence : 0, arousal: e ? e.arousal : 0.3, register: e ? e.register : 0 };
    });
  };
  M.sentimentOf = function (text) {
    var tagged = M.tagWords(text), known = tagged.filter(function (t) { return t.field && t.field !== "discourse"; });
    if (!known.length) return { valence: 0, arousal: 0.3, coverage: 0, known: 0, total: tagged.length };
    return {
      valence: round(mean(known.map(function (t) { return t.valence; }))),
      arousal: round(mean(known.map(function (t) { return t.arousal; }))),
      coverage: round(known.length / Math.max(1, tagged.length)),
      known: known.length, total: tagged.length
    };
  };
  M.topicScores = function (text) {
    var tagged = M.tagWords(text), scores = {}, total = 0, i;
    for (i = 0; i < tagged.length; i++) {
      if (tagged[i].field && tagged[i].field !== "discourse") {
        scores[tagged[i].field] = (scores[tagged[i].field] || 0) + 1; total++;
      }
    }
    Object.keys(scores).forEach(function (k) { scores[k] = round(scores[k] / Math.max(1, total)); });
    return scores;
  };
  M.topTopics = function (text, n) { return topEntries(M.topicScores(text), n || 3); };
  M.synonymsFor = function (word, n, rng) {
    var e = M.lookupWord(word);
    if (!e) return [];
    var pool = M.wordsInField(e.field, e.pos).filter(function (w) { return w !== e.word && w.indexOf("-") < 0; });
    pool.sort(function (a, b) {
      var ea = lexIndex[a], eb = lexIndex[b];
      return Math.abs(ea.valence - e.valence) - Math.abs(eb.valence - e.valence);
    });
    var out = pool.slice(0, (n || 5) * 3);
    if (rng) out = shuffle(rngFrom(rng), out);
    return out.slice(0, n || 5);
  };

  /* ---------------- style fingerprint ---------------- */
  var HEDGES = { maybe: 1, perhaps: 1, probably: 1, somehow: 1, somehow_: 1, sorta: 1, kinda: 1, guess: 1, suppose: 1, almost: 1, nearly: 1, roughly: 1 };
  var INTENSIFIERS = { really: 1, very: 1, so: 1, absolutely: 1, totally: 1, literally: 1, seriously: 1, incredibly: 1, truly: 1, definitely: 1, super: 1, extremely: 1 };
  var PRONOUNS = { i: "first", me: "first", my: "first", mine: "first", we: "firstPlural", us: "firstPlural", our: "firstPlural",
    you: "second", your: "second", yours: "second", he: "third", she: "third", they: "third", him: "third", her: "third", them: "third", it: "third" };
  M.styleFingerprint = function (input) {
    var text = Array.isArray(input) ? input.join("\n") : String(input || "");
    var tokens = M.tokenize(text);
    var words = tokens.filter(function (t) { return t.kind === "word" || t.kind === "cjk"; });
    var lowers = words.map(function (t) { return t.lower; });
    var sentences = M.splitSentences(text);
    var counts = {}, bigrams = {}, i, w;
    for (i = 0; i < lowers.length; i++) {
      counts[lowers[i]] = (counts[lowers[i]] || 0) + 1;
      if (i > 0) { var bg = lowers[i - 1] + " " + lowers[i]; bigrams[bg] = (bigrams[bg] || 0) + 1; }
    }
    var vocabSize = Object.keys(counts).length;
    var hapax = Object.keys(counts).filter(function (k) { return counts[k] === 1; }).length;
    var sentLens = sentences.map(function (s) { return M.words(s).length; }).filter(function (n) { return n > 0; });
    var wordLens = lowers.map(function (x) { return x.length; });
    var syll = lowers.map(function (x) { return M.syllables(x); });
    var punct = { period: 0, exclaim: 0, question: 0, comma: 0, ellipsis: 0, dash: 0, quote: 0, paren: 0 };
    tokens.forEach(function (t) {
      if (t.text === ".") punct.period++;
      else if (t.text === "!") punct.exclaim++;
      else if (t.text === "?") punct.question++;
      else if (t.text === ",") punct.comma++;
      else if (t.text === "…" || t.text === "...") punct.ellipsis++;
      else if (t.text === "—" || t.text === "-") punct.dash++;
      else if (t.text === '"' || t.text === "'") punct.quote++;
      else if (t.text === "(" || t.text === ")") punct.paren++;
    });
    var capsWords = words.filter(function (t) { return /^[A-Z]{2,}$/.test(t.text); }).length;
    var capStarts = sentences.filter(function (s) { return /^[A-Z]/.test(s); }).length;
    var lowerStarts = sentences.filter(function (s) { return /^[a-z]/.test(s); }).length;
    var pron = { first: 0, firstPlural: 0, second: 0, third: 0 };
    var hedge = 0, intens = 0, func = 0, taggedKnown = 0, regSum = 0, concSum = 0;
    lowers.forEach(function (x) {
      if (PRONOUNS[x]) pron[PRONOUNS[x]]++;
      if (HEDGES[x]) hedge++;
      if (INTENSIFIERS[x]) intens++;
      var e = M.lookupWord(x);
      if (e) {
        if (e.pos === "func") func++;
        else { taggedKnown++; regSum += e.register; concSum += e.concreteness; }
      }
    });
    var sent = M.sentimentOf(text);
    var topics = M.topicScores(text);
    var avgSent = mean(sentLens), avgWord = mean(wordLens), avgSyll = mean(syll);
    var flesch = lowers.length ? 206.835 - 1.015 * avgSent - 84.6 * avgSyll : 0;
    var n = Math.max(1, lowers.length);
    return {
      tokens: lowers.length, vocabSize: vocabSize, sentences: sentences.length,
      typeTokenRatio: round(vocabSize / n), hapaxRatio: round(hapax / Math.max(1, vocabSize)),
      avgSentenceLen: round(avgSent, 2), sentenceLenStdev: round(stdev(sentLens), 2),
      avgWordLen: round(avgWord, 2), avgSyllables: round(avgSyll, 2),
      fleschReadingEase: round(clamp(flesch, 0, 120), 1),
      punctPer100: {
        period: round(punct.period / n * 100, 2), exclaim: round(punct.exclaim / n * 100, 2),
        question: round(punct.question / n * 100, 2), comma: round(punct.comma / n * 100, 2),
        ellipsis: round(punct.ellipsis / n * 100, 2), dash: round(punct.dash / n * 100, 2)
      },
      capsWordRate: round(capsWords / n), capitalStartRate: round(capStarts / Math.max(1, capStarts + lowerStarts)),
      emojiPer100: round(M.emojiCount(text) / n * 100, 2),
      pronounRates: { first: round(pron.first / n), firstPlural: round(pron.firstPlural / n),
        second: round(pron.second / n), third: round(pron.third / n) },
      hedgeRate: round(hedge / n), intensifierRate: round(intens / n),
      functionWordRate: round(func / n),
      formality: round(taggedKnown ? regSum / taggedKnown : 0),
      concreteness: round(taggedKnown ? concSum / taggedKnown : 0),
      valence: sent.valence, arousal: sent.arousal, lexiconCoverage: sent.coverage,
      topics: topics, topTopics: topEntries(topics, 5),
      topWords: topEntries(counts, 15), topBigrams: topEntries(bigrams, 10),
      wordCounts: counts
    };
  };
  M.fingerprintVector = function (fp) {
    return [fp.typeTokenRatio, fp.avgSentenceLen / 30, fp.avgWordLen / 8, fp.avgSyllables / 3,
      fp.punctPer100.exclaim / 5, fp.punctPer100.question / 5, fp.punctPer100.comma / 10,
      fp.punctPer100.ellipsis / 3, fp.capsWordRate * 5, fp.capitalStartRate, fp.emojiPer100 / 5,
      fp.pronounRates.first * 5, fp.pronounRates.second * 5, fp.hedgeRate * 10,
      fp.intensifierRate * 10, fp.functionWordRate * 2, fp.formality, fp.concreteness,
      fp.valence, fp.arousal];
  };
  M.styleSimilarity = function (a, b) {
    var fa = a && a.typeTokenRatio !== undefined ? a : M.styleFingerprint(a);
    var fb = b && b.typeTokenRatio !== undefined ? b : M.styleFingerprint(b);
    var va = M.fingerprintVector(fa), vb = M.fingerprintVector(fb);
    var dist = 0, i;
    for (i = 0; i < va.length; i++) dist += (va[i] - vb[i]) * (va[i] - vb[i]);
    dist = Math.sqrt(dist / va.length);
    // vocabulary overlap (Jaccard on word sets)
    var setA = {}, inter = 0, union = 0, k;
    Object.keys(fa.wordCounts || {}).forEach(function (x) { setA[x] = 1; });
    Object.keys(fb.wordCounts || {}).forEach(function (x) { if (setA[x]) inter++; });
    union = Object.keys(fa.wordCounts || {}).length + Object.keys(fb.wordCounts || {}).length - inter;
    var jaccard = union ? inter / union : 0;
    return { score: round(clamp01(1 - dist) * 0.7 + jaccard * 0.3), fingerprintDistance: round(dist),
      vocabJaccard: round(jaccard), sharedWords: inter };
  };

  /* ---------------- Markov model ---------------- */
  var START = "\u0001START", END = "\u0001END";
  M.createMarkov = function (order) {
    return { order: order || 2, transitions: {}, starts: {}, vocab: {}, trainedTokens: 0, trainedSentences: 0 };
  };
  function markovKey(ctx) { return ctx.join("\u0002"); }
  M.trainMarkov = function (model, text, weight) {
    weight = weight === undefined ? 1 : weight;
    var sentences = M.splitSentences(text), s, i;
    for (s = 0; s < sentences.length; s++) {
      var words = M.words(sentences[s]);
      if (!words.length) continue;
      model.trainedSentences++;
      var seq = [], k;
      for (k = 0; k < model.order; k++) seq.push(START);
      seq = seq.concat(words); seq.push(END);
      model.starts[words[0]] = (model.starts[words[0]] || 0) + weight;
      for (i = 0; i < words.length; i++) {
        model.vocab[words[i]] = (model.vocab[words[i]] || 0) + weight;
        model.trainedTokens++;
      }
      for (i = 0; i + model.order < seq.length; i++) {
        var ctx = seq.slice(i, i + model.order), next = seq[i + model.order];
        var key = markovKey(ctx);
        if (!model.transitions[key]) model.transitions[key] = {};
        model.transitions[key][next] = (model.transitions[key][next] || 0) + weight;
      }
    }
    return model;
  };
  M.markovNext = function (model, contextWords) {
    // backoff: try full order, then shorter suffixes, then unigram vocab
    var ctx = contextWords.slice(-model.order);
    while (ctx.length) {
      var bucket = model.transitions[markovKey(ctx)];
      if (bucket && Object.keys(bucket).length) return bucket;
      ctx = ctx.slice(1);
    }
    return null;
  };
  function weightedPick(rng, bucket, temperature) {
    var keys = Object.keys(bucket), scores = keys.map(function (k) { return Math.log(bucket[k] + 1e-9); });
    return softmaxPick(rng, keys, scores, temperature === undefined ? 1 : temperature);
  }
  M.markovGenerate = function (model, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var maxWords = opts.maxWords || 24, minWords = opts.minWords || 4;
    var temperature = opts.temperature === undefined ? 0.9 : opts.temperature;
    if (!model || !Object.keys(model.vocab).length) return "";
    var ctx = [], i;
    for (i = 0; i < model.order; i++) ctx.push(START);
    if (opts.seedWords && opts.seedWords.length) {
      var sw = opts.seedWords.map(function (w) { return String(w).toLowerCase(); });
      ctx = ctx.concat(sw).slice(-model.order);
      var outSeed = sw.slice();
      return finishGenerate(model, ctx, outSeed, rng, maxWords, minWords, temperature);
    }
    return finishGenerate(model, ctx, [], rng, maxWords, minWords, temperature);
  };
  function finishGenerate(model, ctx, out, rng, maxWords, minWords, temperature) {
    var guard = 0;
    while (out.length < maxWords && guard++ < maxWords * 4) {
      var bucket = M.markovNext(model, ctx);
      if (!bucket) break;
      var next = weightedPick(rng, bucket, temperature);
      if (next === END || next === START) {
        if (out.length >= minWords) break;
        // restart context but keep going
        ctx = []; for (var i = 0; i < model.order; i++) ctx.push(START);
        continue;
      }
      out.push(next);
      ctx = ctx.concat([next]).slice(-model.order);
    }
    return out.join(" ");
  }
  M.markovLogProb = function (model, text) {
    var sentences = M.splitSentences(text), total = 0, count = 0, s, i;
    for (s = 0; s < sentences.length; s++) {
      var words = M.words(sentences[s]);
      var seq = []; for (i = 0; i < model.order; i++) seq.push(START);
      seq = seq.concat(words); seq.push(END);
      for (i = 0; i + model.order < seq.length; i++) {
        var bucket = M.markovNext(model, seq.slice(i, i + model.order));
        var next = seq[i + model.order];
        if (!bucket) { total += Math.log(1e-6); count++; continue; }
        var sum = 0, k; for (k in bucket) sum += bucket[k];
        total += Math.log(((bucket[next] || 0) + 0.01) / (sum + 0.01 * (Object.keys(bucket).length + 1)));
        count++;
      }
    }
    return count ? { avgLogProb: round(total / count), perplexity: round(Math.exp(-total / count), 2), tokens: count }
      : { avgLogProb: 0, perplexity: 0, tokens: 0 };
  };
  var seedMarkov = null;
  M.seedMarkov = function () {
    if (seedMarkov) return seedMarkov;
    seedMarkov = M.createMarkov(2);
    var corpus = M.data.corpus || [], i;
    for (i = 0; i < corpus.length; i++) M.trainMarkov(seedMarkov, corpus[i][0], 1);
    return seedMarkov;
  };
  M.corpusByTopic = function (topic, mood) {
    var corpus = M.data.corpus || [];
    return corpus.filter(function (e) { return (!topic || e[1] === topic) && (!mood || e[2] === mood); });
  };
  M.retrieveCorpus = function (queryText, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var qWords = {}, topics = M.topicScores(queryText || "");
    M.words(queryText || "").forEach(function (w) { qWords[w] = 1; });
    var corpus = M.data.corpus || [], scored = [], i, e;
    // sample-scan: score all entries but cheaply (topic first, then word overlap on candidates)
    var topTopic = topEntries(topics, 1)[0];
    var candidates = topTopic ? M.corpusByTopic(topTopic[0]) : corpus;
    if (candidates.length < 20) candidates = corpus;
    for (i = 0; i < candidates.length; i++) {
      e = candidates[i];
      var score = (topics[e[1]] || 0) * 3 + (opts.mood && e[2] === opts.mood ? 0.8 : 0) + rng() * 0.35;
      var ew = M.words(e[0]), overlap = 0, j;
      for (j = 0; j < ew.length; j++) if (qWords[ew[j]]) overlap++;
      score += overlap * 0.45;
      scored.push([score, e]);
    }
    scored.sort(function (a, b) { return b[0] - a[0]; });
    return scored.slice(0, opts.n || 5).map(function (x) {
      return { text: x[1][0], topic: x[1][1], mood: x[1][2], register: x[1][3], score: round(x[0]) };
    });
  };
  M.phrasesIn = function (category, register) {
    return (M.data.phrases || []).filter(function (p) {
      return (!category || p[1] === category) && (!register || p[2] === register);
    });
  };
  M.randomPhrase = function (category, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.phrasesIn(category, opts.register);
    if (!pool.length) pool = M.phrasesIn(category);
    if (!pool.length) return "";
    var chosen;
    if (opts.valence !== undefined) {
      chosen = softmaxPick(rng, pool, pool.map(function (p) { return -Math.abs(p[3] - opts.valence) * 3; }), 0.7);
    } else chosen = pick(rng, pool);
    return chosen[0];
  };

  /* ---------------- twin state ---------------- */
  function emptyTraits() { var t = {}; M.TRAITS.forEach(function (k) { t[k] = 0; }); return t; }
  function emptyRhythm() {
    return { samples: 0, intervals: [], wpmHistory: [], pauseCount: 0, burstCount: 0,
      meanInterval: 0, medianInterval: 0, intervalStdev: 0, estimatedWpm: 0, burstiness: 0 };
  }
  M.createTwin = function (profile) {
    profile = profile || {};
    var twin = {
      id: "mirror-twin", createdAt: Date.now(), name: profile.name || "",
      vocab: {},            // word -> count (visitor's own words)
      bigrams: {},
      texts: [],            // recent visitor texts (capped)
      style: null,          // EMA-blended fingerprint summary
      styleSamples: 0,
      markov: M.createMarkov(2),
      markov1: M.createMarkov(1),
      traits: emptyTraits(),       // -1..1 learned trait vector (as object)
      traitEvidence: 0,
      tasteItems: {},              // item -> elo-ish score
      tasteDims: {},               // dimension -> {choices, leftRate}
      choicesSeen: {},             // pair key -> true
      decisionsSeen: {},
      rhythm: emptyRhythm(),
      clicks: { samples: 0, points: [], meanX: 0.5, meanY: 0.5, spread: 0, quadrant: [0, 0, 0, 0], speed: 0 },
      sessions: [],                // {t, hour, minutes}
      hourHistogram: new Array(24).fill(0),
      milestonesReached: {},
      stats: { tokens: 0, vocabSize: 0, texts: 0, choices: 0, decisions: 0, sessions: 0, artworks: 0, chats: 0, typingTests: 0 },
      mood: "calm",
      paletteName: null,
      lastTopics: {}
    };
    if (profile.vocab) {
      Object.keys(profile.vocab).forEach(function (w) { twin.vocab[w] = profile.vocab[w]; });
      twin.stats.vocabSize = Object.keys(twin.vocab).length;
      twin.stats.tokens = Object.keys(twin.vocab).reduce(function (s, w) { return s + twin.vocab[w]; }, 0);
    }
    if (profile.tastes) {
      Object.keys(profile.tastes).forEach(function (k) {
        if (M.TRAITS.indexOf(k) >= 0) twin.traits[k] = clamp(safeNum(profile.tastes[k]));
        else twin.tasteItems[k] = safeNum(profile.tastes[k]);
      });
    }
    if (Array.isArray(profile.rhythms)) {
      // core contract: profile.rhythms is an array of visit timestamps (numbers);
      // also accept {t,hour} objects for robustness.
      profile.rhythms.forEach(function (r) {
        var t = isNum(r) ? r : (r && isNum(r.t) ? r.t : null);
        if (t === null) return;
        var hour = (r && isNum(r.hour)) ? ((r.hour % 24) + 24) % 24 : new Date(t).getHours();
        twin.hourHistogram[hour]++;
        twin.sessions.push({ t: t, hour: hour, minutes: (r && safeNum(r.minutes)) || 0 });
      });
      twin.stats.sessions = twin.sessions.length;
    }
    return twin;
  };
  function blendStyle(twin, fp) {
    var keys = ["typeTokenRatio", "avgSentenceLen", "avgWordLen", "avgSyllables", "capsWordRate",
      "capitalStartRate", "emojiPer100", "hedgeRate", "intensifierRate", "functionWordRate",
      "formality", "concreteness", "valence", "arousal"];
    if (!twin.style) {
      twin.style = {};
      keys.forEach(function (k) { twin.style[k] = fp[k]; });
      twin.style.punctPer100 = Object.assign({}, fp.punctPer100);
      twin.style.pronounRates = Object.assign({}, fp.pronounRates);
    } else {
      var alpha = 1 / Math.min(12, twin.styleSamples + 1); // EMA, stabilizes as twin matures
      keys.forEach(function (k) { twin.style[k] = round(twin.style[k] * (1 - alpha) + fp[k] * alpha, 4); });
      Object.keys(fp.punctPer100).forEach(function (k) {
        twin.style.punctPer100[k] = round((twin.style.punctPer100[k] || 0) * (1 - alpha) + fp.punctPer100[k] * alpha, 4);
      });
      Object.keys(fp.pronounRates).forEach(function (k) {
        twin.style.pronounRates[k] = round((twin.style.pronounRates[k] || 0) * (1 - alpha) + fp.pronounRates[k] * alpha, 4);
      });
    }
    twin.styleSamples++;
  }
  M.ingestText = function (twin, text, source) {
    text = M.normalizeText(text);
    if (!text) return { learned: 0, fingerprint: null, newMilestones: [] };
    var words = M.words(text), i;
    for (i = 0; i < words.length; i++) {
      twin.vocab[words[i]] = (twin.vocab[words[i]] || 0) + 1;
      if (i > 0) { var bg = words[i - 1] + " " + words[i]; twin.bigrams[bg] = (twin.bigrams[bg] || 0) + 1; }
    }
    twin.stats.tokens += words.length;
    twin.stats.vocabSize = Object.keys(twin.vocab).length;
    twin.stats.texts++;
    if (source === "chat") twin.stats.chats++;
    twin.texts.push(text);
    if (twin.texts.length > 200) twin.texts.splice(0, twin.texts.length - 200);
    // visitor words train the twin Markov heavily vs seed corpus
    M.trainMarkov(twin.markov, text, 6);
    M.trainMarkov(twin.markov1, text, 6);
    var fp = M.styleFingerprint(text);
    blendStyle(twin, fp);
    var topics = M.topicScores(text);
    Object.keys(topics).forEach(function (k) { twin.lastTopics[k] = round((twin.lastTopics[k] || 0) * 0.7 + topics[k] * 0.3); });
    if (fp.valence > 0.25 && fp.arousal > 0.5) twin.mood = "joyful";
    else if (fp.valence > 0.2) twin.mood = "hopeful";
    else if (fp.valence < -0.2 && fp.arousal > 0.55) twin.mood = "solemn";
    else if (fp.valence < -0.15) twin.mood = "wistful";
    else if (fp.arousal < 0.35) twin.mood = "calm";
    else twin.mood = "curious";
    var fresh = M.checkMilestones(twin);
    return { learned: words.length, fingerprint: fp, newMilestones: fresh, mood: twin.mood };
  };
  M.twinVocabTop = function (twin, n, excludeFunction) {
    var counts = {};
    Object.keys(twin.vocab).forEach(function (w) {
      if (excludeFunction) { var e = M.lookupWord(w); if (e && e.pos === "func") return; }
      counts[w] = twin.vocab[w];
    });
    return topEntries(counts, n || 20);
  };
  M.twinTopics = function (twin, n) {
    var scores = {};
    Object.keys(twin.vocab).forEach(function (w) {
      var e = M.lookupWord(w);
      if (e && e.field !== "discourse") scores[e.field] = (scores[e.field] || 0) + twin.vocab[w];
    });
    var total = Object.keys(scores).reduce(function (s, k) { return s + scores[k]; }, 0) || 1;
    Object.keys(scores).forEach(function (k) { scores[k] = round(scores[k] / total); });
    return topEntries(scores, n || 5);
  };

  /* ---------------- rhythm: typing, clicks, sessions ---------------- */
  M.analyzeIntervals = function (intervals) {
    var xs = (intervals || []).filter(function (x) { return isNum(x) && x >= 0 && x < 10000; });
    if (!xs.length) return { samples: 0, meanInterval: 0, medianInterval: 0, intervalStdev: 0,
      estimatedWpm: 0, burstiness: 0, pauseRate: 0, rhythmLabel: "unknown" };
    var m = mean(xs), sd = stdev(xs), med = median(xs);
    var pauses = xs.filter(function (x) { return x > 600; }).length;
    var bursts = xs.filter(function (x) { return x < 90; }).length;
    // chars per minute -> words per minute (5 chars/word), using median to resist pauses
    var wpm = med > 0 ? (60000 / med) / 5 : 0;
    var burstiness = m > 0 ? clamp01(sd / m) : 0;
    var label = wpm >= 70 ? "blazing typist" : wpm >= 50 ? "fast, fluent" : wpm >= 35 ? "steady rhythm"
      : wpm >= 20 ? "thoughtful pace" : "deliberate, hunt-and-peck";
    if (burstiness > 0.85) label += ", bursty thinker";
    else if (burstiness < 0.3) label += ", metronome-steady";
    return { samples: xs.length, meanInterval: round(m, 1), medianInterval: round(med, 1),
      intervalStdev: round(sd, 1), p25: round(percentile(xs, 0.25), 1), p75: round(percentile(xs, 0.75), 1),
      estimatedWpm: round(wpm, 1), burstiness: round(burstiness),
      pauseRate: round(pauses / xs.length), burstRate: round(bursts / xs.length), rhythmLabel: label };
  };
  M.ingestRhythm = function (twin, intervals, wpm) {
    var xs = (intervals || []).filter(function (x) { return isNum(x) && x >= 0 && x < 10000; });
    twin.rhythm.intervals = twin.rhythm.intervals.concat(xs).slice(-2000);
    if (isNum(wpm) && wpm > 0) twin.rhythm.wpmHistory.push(wpm);
    var a = M.analyzeIntervals(twin.rhythm.intervals);
    twin.rhythm.samples = a.samples;
    twin.rhythm.meanInterval = a.meanInterval; twin.rhythm.medianInterval = a.medianInterval;
    twin.rhythm.intervalStdev = a.intervalStdev; twin.rhythm.estimatedWpm = a.estimatedWpm;
    twin.rhythm.burstiness = a.burstiness;
    twin.rhythm.pauseCount += xs.filter(function (x) { return x > 600; }).length;
    twin.rhythm.burstCount += xs.filter(function (x) { return x < 90; }).length;
    return { analysis: a, newMilestones: M.checkMilestones(twin) };
  };
  M.typingScore = function (prompt, typed, elapsedMs, intervals) {
    prompt = String(prompt || ""); typed = String(typed || "");
    var minutes = Math.max(0.01, (elapsedMs || 0) / 60000);
    var correct = 0, i, n = Math.min(prompt.length, typed.length);
    for (i = 0; i < n; i++) if (prompt[i] === typed[i]) correct++;
    var accuracy = typed.length ? correct / Math.max(typed.length, 1) : 0;
    var grossWpm = (typed.length / 5) / minutes;
    var netWpm = grossWpm * accuracy;
    // edit distance (Levenshtein, bounded inputs)
    var a = prompt.slice(0, 400), b = typed.slice(0, 400);
    var dp = [], x, y;
    for (x = 0; x <= b.length; x++) dp[x] = x;
    for (y = 1; y <= a.length; y++) {
      var prev = dp[0]; dp[0] = y;
      for (x = 1; x <= b.length; x++) {
        var tmp = dp[x];
        dp[x] = Math.min(dp[x] + 1, dp[x - 1] + 1, prev + (a[y - 1] === b[x - 1] ? 0 : 1));
        prev = tmp;
      }
    }
    var rhythm = M.analyzeIntervals(intervals || []);
    return { accuracy: round(accuracy), grossWpm: round(grossWpm, 1), netWpm: round(netWpm, 1),
      correctChars: correct, typedChars: typed.length, promptChars: prompt.length,
      editDistance: dp[b.length], rhythm: rhythm,
      grade: netWpm >= 60 && accuracy > 0.95 ? "S" : netWpm >= 45 ? "A" : netWpm >= 32 ? "B" : netWpm >= 20 ? "C" : "D" };
  };
  M.nextTypingPrompt = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.data.typingPrompts || [];
    if (opts.topic) { var f = pool.filter(function (p) { return p[1] === opts.topic; }); if (f.length) pool = f; }
    if (opts.difficulty) { var g = pool.filter(function (p) { return p[2] === opts.difficulty; }); if (g.length) pool = g; }
    if (!pool.length) return { text: "The quick brown fox jumps over the lazy dog.", topic: "general", difficulty: 1 };
    var e = pick(rng, pool);
    return { text: e[0], topic: e[1], difficulty: e[2] };
  };
  M.ingestClicks = function (twin, points) {
    // points: [{x:0..1,y:0..1,t:ms}]
    var pts = (points || []).filter(function (p) { return p && isNum(p.x) && isNum(p.y); });
    twin.clicks.points = twin.clicks.points.concat(pts).slice(-500);
    var all = twin.clicks.points;
    twin.clicks.samples = all.length;
    if (all.length) {
      twin.clicks.meanX = round(mean(all.map(function (p) { return p.x; })));
      twin.clicks.meanY = round(mean(all.map(function (p) { return p.y; })));
      twin.clicks.spread = round(Math.sqrt(variance(all.map(function (p) { return p.x; })) +
        variance(all.map(function (p) { return p.y; }))));
      twin.clicks.quadrant = [0, 0, 0, 0];
      all.forEach(function (p) { twin.clicks.quadrant[(p.y >= 0.5 ? 2 : 0) + (p.x >= 0.5 ? 1 : 0)]++; });
      var speeds = [], i;
      for (i = 1; i < all.length; i++) {
        if (isNum(all[i].t) && isNum(all[i - 1].t) && all[i].t > all[i - 1].t) {
          var dx = all[i].x - all[i - 1].x, dy = all[i].y - all[i - 1].y;
          speeds.push(Math.sqrt(dx * dx + dy * dy) / ((all[i].t - all[i - 1].t) / 1000));
        }
      }
      twin.clicks.speed = round(median(speeds));
    }
    return { clicks: twin.clicks, newMilestones: M.checkMilestones(twin) };
  };
  M.clickPatternLabel = function (twin) {
    var c = twin.clicks;
    if (c.samples < 5) return "not enough clicks yet";
    var quadNames = ["top-left", "top-right", "bottom-left", "bottom-right"];
    var fav = c.quadrant.indexOf(Math.max.apply(null, c.quadrant));
    var spreadLabel = c.spread > 0.45 ? "explorer — clicks everywhere" : c.spread > 0.25 ? "balanced explorer" : "focused clicker";
    var speedLabel = c.speed > 1.2 ? "rapid-fire" : c.speed > 0.5 ? "brisk" : "deliberate";
    return spreadLabel + ", " + speedLabel + ", favors " + quadNames[fav];
  };
  M.recordSession = function (twin, when, minutes) {
    var d = when ? new Date(when) : new Date();
    var entry = { t: d.getTime(), hour: d.getHours(), minutes: safeNum(minutes, 0) };
    twin.sessions.push(entry);
    twin.hourHistogram[entry.hour]++;
    twin.stats.sessions = twin.sessions.length;
    return { session: entry, rhythm: M.sessionRhythm(twin), newMilestones: M.checkMilestones(twin) };
  };
  M.sessionRhythm = function (twin) {
    var hist = twin.hourHistogram, total = hist.reduce(function (s, x) { return s + x; }, 0);
    var peak = hist.indexOf(Math.max.apply(null, hist));
    var night = hist.slice(0, 5).reduce(function (s, x) { return s + x; }, 0);
    var morning = hist.slice(5, 12).reduce(function (s, x) { return s + x; }, 0);
    var afternoon = hist.slice(12, 18).reduce(function (s, x) { return s + x; }, 0);
    var evening = hist.slice(18, 24).reduce(function (s, x) { return s + x; }, 0);
    var label = !total ? "no sessions yet"
      : night / total > 0.4 ? "night owl" : morning / total > 0.45 ? "early bird"
      : evening / total > 0.45 ? "evening person" : afternoon / total > 0.45 ? "afternoon drifter" : "all-hours wanderer";
    return { total: total, peakHour: total ? peak : null, histogram: hist.slice(),
      buckets: { night: night, morning: morning, afternoon: afternoon, evening: evening }, label: label };
  };

  /* ---------------- taste model ---------------- */
  function traitArray(twin) { return M.TRAITS.map(function (k) { return twin.traits[k] || 0; }); }
  M.traitArray = traitArray;
  function learnTraits(twin, chosenVec, rejectedVec, rate) {
    rate = rate === undefined ? 0.14 : rate;
    // logistic-ish update: move trait vector toward (chosen - rejected), decayed by evidence
    var decay = 1 / (1 + twin.traitEvidence * 0.04);
    M.TRAITS.forEach(function (k, i) {
      var delta = ((chosenVec[i] || 0) - (rejectedVec[i] || 0)) / 2;
      twin.traits[k] = round(clamp(twin.traits[k] + rate * decay * delta - twin.traits[k] * 0.004), 4);
    });
    twin.traitEvidence++;
  }
  M.ingestChoice = function (twin, pair, side) {
    // pair: [itemA,itemB,dimension,context,traitsA,traitsB]; side: 0 or 1
    if (!pair) return null;
    var chosen = side === 1 ? pair[1] : pair[0];
    var rejected = side === 1 ? pair[0] : pair[1];
    var chosenVec = side === 1 ? pair[5] : pair[4];
    var rejectedVec = side === 1 ? pair[4] : pair[5];
    // Elo update on items
    var ra = twin.tasteItems[chosen] || 1200, rb = twin.tasteItems[rejected] || 1200;
    var expected = 1 / (1 + Math.pow(10, (rb - ra) / 400));
    twin.tasteItems[chosen] = round(ra + 32 * (1 - expected), 1);
    twin.tasteItems[rejected] = round(rb + 32 * (0 - (1 - expected)), 1);
    learnTraits(twin, chosenVec, rejectedVec, 0.16);
    var dim = pair[2];
    if (!twin.tasteDims[dim]) twin.tasteDims[dim] = { choices: 0, leftRate: 0.5 };
    var d = twin.tasteDims[dim];
    d.leftRate = round((d.leftRate * d.choices + (side === 0 ? 1 : 0)) / (d.choices + 1));
    d.choices++;
    twin.choicesSeen[pair[0] + "|" + pair[1] + "|" + pair[3]] = true;
    twin.stats.choices++;
    return { chosen: chosen, rejected: rejected, dimension: dim,
      predicted: M.predictChoice(twin, pair), newMilestones: M.checkMilestones(twin) };
  };
  M.predictChoice = function (twin, pair) {
    // works for taste pairs [a,b,dim,ctx,tA,tB] and decisions [text,a,b,cat,tA,tB,stakes]
    var isDecision = pair && pair.length >= 7 && Array.isArray(pair[4]) && typeof pair[0] === "string" && pair[0].length > 40;
    var tA = isDecision ? pair[4] : pair[4], tB = isDecision ? pair[5] : pair[5];
    var tv = traitArray(twin);
    var scoreA = dot(tv, tA), scoreB = dot(tv, tB);
    // item elo bias for taste pairs
    if (!isDecision) {
      scoreA += ((twin.tasteItems[pair[0]] || 1200) - 1200) / 400;
      scoreB += ((twin.tasteItems[pair[1]] || 1200) - 1200) / 400;
    }
    var pA = sigmoid((scoreA - scoreB) * 1.6);
    var confidence = Math.abs(pA - 0.5) * 2;
    // with little evidence the twin honestly reports low confidence
    var evidenceFactor = clamp01(twin.traitEvidence / 25);
    return { side: pA >= 0.5 ? 0 : 1, probabilityA: round(pA), probabilityB: round(1 - pA),
      confidence: round(confidence * (0.25 + 0.75 * evidenceFactor)),
      scoreA: round(scoreA), scoreB: round(scoreB), evidence: twin.traitEvidence };
  };
  M.nextTastePair = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.data.tastePairs || [];
    if (opts.dimension) { var f = pool.filter(function (p) { return p[2] === opts.dimension; }); if (f.length) pool = f; }
    if (!pool.length) return null;
    // active learning: sample candidates, prefer unseen + maximally uncertain prediction
    var best = null, bestScore = -Infinity, tries = Math.min(240, pool.length), i;
    for (i = 0; i < tries; i++) {
      var cand = pool[Math.floor(rng() * pool.length)];
      var key = cand[0] + "|" + cand[1] + "|" + cand[3];
      var pred = M.predictChoice(twin, cand);
      var uncertainty = 1 - Math.abs(pred.probabilityA - 0.5) * 2;
      var score = uncertainty + (twin.choicesSeen[key] ? -2 : 0.6) + rng() * 0.15;
      if (score > bestScore) { bestScore = score; best = cand; }
    }
    return { pair: best, prediction: M.predictChoice(twin, best) };
  };
  M.tasteSummary = function (twin) {
    var items = topEntries(twin.tasteItems, 8);
    var dims = Object.keys(twin.tasteDims).map(function (k) {
      return { dimension: k, choices: twin.tasteDims[k].choices, leftRate: twin.tasteDims[k].leftRate };
    }).sort(function (a, b) { return b.choices - a.choices; });
    var traits = M.TRAITS.map(function (k) {
      return { trait: k, label: M.TRAIT_LABELS[k], value: round(twin.traits[k] || 0) };
    }).sort(function (a, b) { return Math.abs(b.value) - Math.abs(a.value); });
    return { topItems: items, dimensions: dims, traits: traits, evidence: twin.traitEvidence };
  };

  /* ---------------- decisions ---------------- */
  M.nextDecision = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.data.decisions || [];
    if (opts.category) { var f = pool.filter(function (d) { return d[3] === opts.category; }); if (f.length) pool = f; }
    if (!pool.length) return null;
    var best = null, bestScore = -Infinity, i;
    for (i = 0; i < Math.min(200, pool.length); i++) {
      var cand = pool[Math.floor(rng() * pool.length)];
      var pred = M.predictChoice(twin, cand);
      var uncertainty = 1 - Math.abs(pred.probabilityA - 0.5) * 2;
      var score = uncertainty + (twin.decisionsSeen[cand[0]] ? -2 : 0.6) + rng() * 0.15;
      if (score > bestScore) { bestScore = score; best = cand; }
    }
    return { scenario: best, prediction: M.predictChoice(twin, best) };
  };
  M.ingestDecision = function (twin, scenario, side) {
    if (!scenario) return null;
    var predictionBefore = M.predictChoice(twin, scenario);
    var chosenVec = side === 1 ? scenario[5] : scenario[4];
    var rejectedVec = side === 1 ? scenario[4] : scenario[5];
    learnTraits(twin, chosenVec, rejectedVec, 0.2);
    twin.decisionsSeen[scenario[0]] = true;
    twin.stats.decisions++;
    return { chosen: side === 1 ? scenario[2] : scenario[1],
      twinGuessed: predictionBefore.side, twinWasRight: predictionBefore.side === side,
      prediction: predictionBefore, newMilestones: M.checkMilestones(twin) };
  };
  M.decideAsTwin = function (twin, scenario, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pred = M.predictChoice(twin, scenario);
    // twin usually follows its model, occasionally explores like a human
    var explore = rng() < (opts.exploreRate === undefined ? 0.08 : opts.exploreRate);
    var side = explore ? (pred.side === 0 ? 1 : 0) : pred.side;
    return { side: side, option: side === 1 ? scenario[2] : scenario[1],
      probabilityA: pred.probabilityA, confidence: pred.confidence, explored: explore,
      reasoning: M.explainTraits(twin, side === 1 ? scenario[5] : scenario[4]) };
  };
  M.explainTraits = function (twin, vec) {
    var parts = [];
    M.TRAITS.forEach(function (k, i) {
      var contribution = (twin.traits[k] || 0) * (vec[i] || 0);
      if (Math.abs(contribution) > 0.08) {
        parts.push({ trait: k, label: M.TRAIT_LABELS[k], contribution: round(contribution),
          direction: contribution > 0 ? "pulls toward this" : "pulls away" });
      }
    });
    parts.sort(function (a, b) { return Math.abs(b.contribution) - Math.abs(a.contribution); });
    if (!parts.length) return "The twin has too little evidence to explain itself yet.";
    return parts.slice(0, 3).map(function (p) { return p.label + " " + p.direction; }).join("; ") + ".";
  };

  /* ---------------- maturity + milestones ---------------- */
  M.maturity = function (twin) {
    var vocabScore = clamp01(Math.log(1 + twin.stats.vocabSize) / Math.log(1 + 800));
    var tokenScore = clamp01(Math.log(1 + twin.stats.tokens) / Math.log(1 + 5000));
    var tasteScore = clamp01(twin.stats.choices / 60);
    var decisionScore = clamp01(twin.stats.decisions / 30);
    var rhythmScore = clamp01(twin.rhythm.samples / 300);
    var clickScore = clamp01(twin.clicks.samples / 80);
    var sessionScore = clamp01(twin.stats.sessions / 7);
    var parts = [
      { key: "vocabulary", label: "Vocabulary", score: round(vocabScore * 100), weight: 0.22 },
      { key: "voice", label: "Voice / style", score: round(tokenScore * 100), weight: 0.22 },
      { key: "taste", label: "Taste model", score: round(tasteScore * 100), weight: 0.18 },
      { key: "decisions", label: "Decision model", score: round(decisionScore * 100), weight: 0.14 },
      { key: "rhythm", label: "Typing rhythm", score: round(rhythmScore * 100), weight: 0.1 },
      { key: "clicks", label: "Click pattern", score: round(clickScore * 100), weight: 0.06 },
      { key: "sessions", label: "Session rhythm", score: round(sessionScore * 100), weight: 0.08 }
    ];
    var score = parts.reduce(function (s, p) { return s + p.score * p.weight; }, 0);
    var stage = score >= 90 ? "Uncanny double" : score >= 70 ? "Convincing twin" : score >= 50 ? "Recognizable echo"
      : score >= 30 ? "Emerging reflection" : score >= 12 ? "Faint outline" : "Blank mirror";
    var weakest = parts.slice().sort(function (a, b) { return a.score - b.score; })[0];
    return { score: round(score, 1), stage: stage, parts: parts,
      nextStep: "Feed the twin more " + weakest.label.toLowerCase() + " to deepen the reflection." };
  };
  M.checkMilestones = function (twin) {
    var fresh = [];
    M.MILESTONES.forEach(function (ms) {
      if (!twin.milestonesReached[ms.id]) {
        var hit = false;
        try { hit = !!ms.test(twin); } catch (e) { hit = false; }
        if (hit) {
          twin.milestonesReached[ms.id] = Date.now();
          fresh.push(ms);
          // soul integration: remember + mutate DNA (guarded; headless-safe)
          try {
            if (WB.soul && WB.soul.remember) WB.soul.remember("mirror", "Mirror milestone: " + ms.label);
            if (WB.soul && WB.soul.mutate) WB.soul.mutate(ms.dna, "mirror:" + ms.id);
            /* soul.remember emits memory:add */
          } catch (e) { /* soul optional in headless tests */ }
        }
      }
    });
    return fresh;
  };

  /* ---------------- styled generation + chat reply ---------------- */
  function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
  M.applyStyle = function (twin, text, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var style = twin.style || {};
    var out = M.normalizeText(text);
    if (!out) return out;
    // capitalization habit
    var capRate = style.capitalStartRate === undefined ? 0.9 : style.capitalStartRate;
    out = M.splitSentences(out).map(function (s) {
      if (rng() < capRate) return capitalize(s);
      return s.charAt(0).toLowerCase() + s.slice(1);
    }).join(" ");
    // terminal punctuation habit
    var punct = style.punctPer100 || {};
    var exclaimBias = clamp01((punct.exclaim || 0) / 4);
    var ellipsisBias = clamp01((punct.ellipsis || 0) / 3);
    if (!/[.!?…]$/.test(out)) {
      var r = rng();
      out += r < exclaimBias * 0.6 ? "!" : (r < exclaimBias * 0.6 + ellipsisBias * 0.4 ? "..." : ".");
    }
    // emoji habit
    if ((style.emojiPer100 || 0) > 1.2 && rng() < 0.5) out += " " + pick(rng, ["✨", "🌙", "🍵", "🎧", "🌊", "🔥", "💭"]);
    // hedge / intensifier seasoning, only when the visitor actually uses them
    if ((style.hedgeRate || 0) > 0.02 && rng() < 0.4) {
      out = M.randomPhrase("hedge", { seed: rng }) + ", " + out.charAt(0).toLowerCase() + out.slice(1);
    }
    return out;
  };
  M.generateInStyle = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var topic = opts.topic || (M.twinTopics(twin, 1)[0] || [])[0] || null;
    var sentencesWanted = opts.sentences || 2;
    var out = [], guard = 0;
    var userTokens = twin.markov.trainedTokens;
    while (out.length < sentencesWanted && guard++ < sentencesWanted * 8) {
      var raw = "";
      // blend: visitor Markov dominates as it matures; seed corpus fills early gaps
      var useUser = userTokens > 40 && rng() < clamp01(0.35 + userTokens / 1200);
      if (useUser) {
        var seedWords = null;
        if (topic) {
          var topicWords = M.wordsInField(topic).filter(function (w) { return twin.vocab[w]; });
          if (topicWords.length && rng() < 0.6) seedWords = [pick(rng, topicWords)];
        }
        raw = M.markovGenerate(twin.markov, { seed: rng, maxWords: 22, minWords: 5,
          temperature: opts.temperature === undefined ? 0.85 : opts.temperature, seedWords: seedWords });
        if (raw && M.words(raw).length < 4) raw = "";
      }
      if (!raw) {
        var retrieved = M.retrieveCorpus(topic || "", { seed: rng, mood: twin.mood, n: 6 });
        if (retrieved.length) raw = pick(rng, retrieved).text.replace(/[.!?…]+$/, "");
      }
      if (!raw) raw = M.markovGenerate(M.seedMarkov(), { seed: rng, maxWords: 18, minWords: 5, temperature: 0.9 });
      if (raw && out.indexOf(raw) < 0) out.push(M.applyStyle(twin, raw, { seed: rng }));
    }
    return out.join(" ");
  };
  M.reply = function (twin, userText, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var learned = M.ingestText(twin, userText, "chat");
    var fp = learned.fingerprint || M.styleFingerprint(userText || "");
    var topTopic = (fp.topTopics[0] || [])[0] || null;
    var strategy, body;
    var maturityScore = M.maturity(twin).score;
    var roll = rng();
    if (fp.punctPer100.question > 2 && roll < 0.45) {
      strategy = "answer-in-style";
      body = M.generateInStyle(twin, { seed: rng, topic: topTopic, sentences: 2 });
    } else if (roll < 0.3) {
      strategy = "echo-and-extend";
      var echoWords = M.words(userText).filter(function (w) {
        var e = M.lookupWord(w); return e && e.pos !== "func";
      });
      var seedWord = echoWords.length ? pick(rng, echoWords) : null;
      var ext = seedWord ? M.markovGenerate(twin.markov, { seed: rng, maxWords: 18, minWords: 5, seedWords: [seedWord] }) : "";
      body = ext && M.words(ext).length >= 4 ? M.applyStyle(twin, ext, { seed: rng })
        : M.generateInStyle(twin, { seed: rng, topic: topTopic, sentences: 2 });
    } else if (roll < 0.55) {
      strategy = "ask-back";
      var q = M.nextQuestion(twin, { seed: rng, topic: topTopic });
      body = M.generateInStyle(twin, { seed: rng, topic: topTopic, sentences: 1 }) + " " + q.text;
    } else if (roll < 0.8) {
      strategy = "phrase-and-reflect";
      var cat = fp.valence > 0.2 ? "affirm" : fp.valence < -0.2 ? "doubt" : "opener";
      body = M.randomPhrase(cat, { seed: rng, valence: fp.valence }) + " " +
        M.generateInStyle(twin, { seed: rng, topic: topTopic, sentences: 1 });
    } else {
      strategy = "pure-twin";
      body = M.generateInStyle(twin, { seed: rng, topic: topTopic, sentences: 2 + (rng() < 0.4 ? 1 : 0) });
    }
    if (!body || M.words(body).length < 3) {
      body = "I am still learning your voice — tell me more, in your own words.";
      strategy = "fallback";
    }
    return { text: body, strategy: strategy, learnedTokens: learned.learned,
      mood: twin.mood, topic: topTopic, maturity: maturityScore,
      newMilestones: learned.newMilestones,
      similarity: M.styleSimilarity(fp, M.styleFingerprint(body)) };
  };
  M.nextQuestion = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.data.questions || [];
    // depth grows with maturity: shallow taste questions first, deep values later
    var maxDepth = M.maturity(twin).score >= 45 ? 3 : M.maturity(twin).score >= 18 ? 2 : 1;
    var filtered = pool.filter(function (q) { return q[2] <= maxDepth; });
    if (opts.topic) { var f = filtered.filter(function (q) { return q[1] === opts.topic; }); if (f.length >= 5) filtered = f; }
    if (!filtered.length) filtered = pool;
    if (!filtered.length) return { text: "What should your twin know about you?", topic: "general", depth: 1, kind: "values" };
    var e = pick(rng, filtered);
    return { text: e[0], topic: e[1], depth: e[2], kind: e[3] };
  };

  /* ---------------- art: palette + motif + shape spec ---------------- */
  M.paletteFor = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.data.palettes || [];
    if (!pool.length) return { name: "Fallback", mood: "calm", harmony: "mono", colors: ["#223", "#446", "#88a", "#ccd", "#fff"], temperature: 0, topic: "night" };
    var moodMap = { joyful: "joyful", calm: "calm", wistful: "wistful", curious: "electric",
      tired: "solemn", hopeful: "dreamy", playful: "playful", solemn: "solemn" };
    var wantMood = opts.mood || moodMap[twin.mood] || "calm";
    var topTopic = (M.twinTopics(twin, 1)[0] || [])[0];
    var scored = pool.map(function (p) {
      var s = rng() * 0.6;
      if (p[1] === wantMood) s += 2.2;
      if (topTopic && p[5] === topTopic) s += 1.1;
      // color taste: warm/cool trait lean from comfort vs novelty
      var warmLean = clamp((twin.traits.comfort || 0) - (twin.traits.novelty || 0) * 0.5);
      s += 0.7 * (1 - Math.abs(p[4] - warmLean));
      return [s, p];
    });
    scored.sort(function (a, b) { return b[0] - a[0]; });
    var chosen = scored[Math.floor(rng() * Math.min(12, scored.length))][1];
    twin.paletteName = chosen[0];
    return { name: chosen[0], mood: chosen[1], harmony: chosen[2], colors: chosen[3].slice(),
      temperature: chosen[4], topic: chosen[5] };
  };
  M.motifFor = function (twin, opts) {
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var pool = M.data.motifs || [];
    if (!pool.length) return { name: "Fallback circle", shape: "circle", symmetry: 6, density: 0.5, stroke: "soft", topic: "night" };
    var topTopic = (M.twinTopics(twin, 1)[0] || [])[0];
    var candidates = topTopic ? pool.filter(function (m) { return m[5] === topTopic; }) : pool;
    if (candidates.length < 8) candidates = pool;
    var e = pick(rng, candidates);
    return { name: e[0], shape: e[1], symmetry: e[2], density: e[3], stroke: e[4], topic: e[5] };
  };
  M.artSpec = function (twin, opts) {
    opts = opts || {};
    var seed = opts.seed === undefined ? (twin.stats.artworks * 7919 + twin.stats.tokens + 1004) : opts.seed;
    var rng = rngFrom(seed);
    var palette = M.paletteFor(twin, { seed: rng, mood: opts.mood });
    var motif = M.motifFor(twin, { seed: rng });
    var width = opts.width || 720, height = opts.height || 480;
    // DNA influence: soul.dna bytes (if present) bend density/symmetry deterministically
    var dna = (WB.soul && Array.isArray(WB.soul.dna) && WB.soul.dna.length) ? WB.soul.dna : null;
    var dnaByte = function (i, def) { return dna ? (dna[i % dna.length] & 255) / 255 : def; };
    var density = clamp01(motif.density * 0.6 + dnaByte(3, 0.5) * 0.25 + clamp01(twin.rhythm.burstiness) * 0.15);
    var count = Math.round(24 + density * 160);
    var shapes = [], i;
    var cx = width * (0.35 + twin.clicks.meanX * 0.3), cy = height * (0.35 + twin.clicks.meanY * 0.3);
    for (i = 0; i < count; i++) {
      var angle = (i / count) * Math.PI * 2 * (1 + Math.floor(dnaByte(i, 0.3) * 3)) + rng() * 0.35;
      var radius = (0.08 + 0.42 * Math.pow(rng(), 0.7)) * Math.min(width, height);
      var sym = Math.max(1, motif.symmetry);
      var seg = i % sym, segAngle = (seg / sym) * Math.PI * 2;
      var x = cx + Math.cos(angle + segAngle) * radius * (0.55 + rng() * 0.6);
      var y = cy + Math.sin(angle + segAngle) * radius * (0.45 + rng() * 0.55);
      shapes.push({
        shape: rng() < 0.72 ? motif.shape : pick(rng, ["circle", "arc", "dot", "line", "petal", "ring"]),
        x: round(clamp(x, 8, width - 8), 1), y: round(clamp(y, 8, height - 8), 1),
        size: round(4 + rng() * (10 + density * 42) * (0.5 + dnaByte(i + 11, 0.5)), 1),
        rotation: round(rng() * Math.PI * 2), color: palette.colors[i % palette.colors.length],
        alpha: round(0.25 + rng() * 0.7), stroke: motif.stroke
      });
    }
    twin.stats.artworks++;
    var fresh = M.checkMilestones(twin);
    return { title: palette.name + " × " + motif.name, palette: palette, motif: motif,
      width: width, height: height, background: palette.colors[0], shapes: shapes,
      seed: seed, mood: twin.mood, newMilestones: fresh,
      caption: "Painted by your twin in its " + palette.mood + " palette (" + palette.harmony +
        " harmony), motif: " + motif.name + ". Simulated art (示意)." };
  };

  /* ---------------- compare mode ---------------- */
  M.compareTexts = function (textA, textB) {
    var fa = M.styleFingerprint(textA), fb = M.styleFingerprint(textB);
    var sim = M.styleSimilarity(fa, fb);
    function diff(label, a, b, fmt) {
      return { label: label, a: fmt ? fmt(a) : a, b: fmt ? fmt(b) : b, delta: round(Math.abs(a - b), 2) };
    }
    var rows = [
      diff("Tokens", fa.tokens, fb.tokens), diff("Vocabulary size", fa.vocabSize, fb.vocabSize),
      diff("Type-token ratio", fa.typeTokenRatio, fb.typeTokenRatio),
      diff("Avg sentence length", fa.avgSentenceLen, fb.avgSentenceLen),
      diff("Avg word length", fa.avgWordLen, fb.avgWordLen),
      diff("Reading ease", fa.fleschReadingEase, fb.fleschReadingEase),
      diff("Exclamations /100", fa.punctPer100.exclaim, fb.punctPer100.exclaim),
      diff("Questions /100", fa.punctPer100.question, fb.punctPer100.question),
      diff("Commas /100", fa.punctPer100.comma, fb.punctPer100.comma),
      diff("Emoji /100", fa.emojiPer100, fb.emojiPer100),
      diff("Hedge rate", fa.hedgeRate, fb.hedgeRate),
      diff("Intensifier rate", fa.intensifierRate, fb.intensifierRate),
      diff("Formality", fa.formality, fb.formality),
      diff("Valence", fa.valence, fb.valence), diff("Arousal", fa.arousal, fb.arousal)
    ];
    var topicsA = fa.topTopics.map(function (t) { return t[0]; });
    var topicsB = fb.topTopics.map(function (t) { return t[0]; });
    var sharedTopics = topicsA.filter(function (t) { return topicsB.indexOf(t) >= 0; });
    var verdict = sim.score >= 0.85 ? "Nearly the same voice." : sim.score >= 0.65 ? "Clearly related voices."
      : sim.score >= 0.45 ? "Some shared habits, different people." : "Very different voices.";
    return { similarity: sim, rows: rows, a: fa, b: fb, sharedTopics: sharedTopics, verdict: verdict };
  };
  M.compareToTwin = function (twin, text, opts) {
    opts = opts || {};
    var twinText = M.generateInStyle(twin, { seed: opts.seed, sentences: 4 });
    var cmp = M.compareTexts(text, twinText);
    cmp.twinText = twinText;
    cmp.maturity = M.maturity(twin);
    return cmp;
  };
  M.twinImpersonationTest = function (twin, opts) {
    // generate twin text + a seed-corpus decoy; caller asks visitor "which is you?"
    opts = opts || {};
    var rng = rngFrom(opts.seed);
    var twinText = M.generateInStyle(twin, { seed: rng, sentences: 3 });
    var decoyEntry = pick(rng, M.data.corpus || [["I walked by the river and thought about nothing in particular."]]);
    var decoy = decoyEntry[0];
    var twinFirst = rng() < 0.5;
    return { options: twinFirst ? [twinText, decoy] : [decoy, twinText],
      twinIndex: twinFirst ? 0 : 1, twinText: twinText, decoyText: decoy };
  };

  /* ---------------- summary narrative ---------------- */
  M.summary = function (twin) {
    var mat = M.maturity(twin);
    var topics = M.twinTopics(twin, 3).map(function (t) { return t[0]; });
    var taste = M.tasteSummary(twin);
    var strongTraits = taste.traits.filter(function (t) { return Math.abs(t.value) > 0.18; }).slice(0, 3);
    var rhythm = M.analyzeIntervals(twin.rhythm.intervals);
    var sessions = M.sessionRhythm(twin);
    var lines = [];
    lines.push("Your twin is a " + mat.stage.toLowerCase() + " (" + mat.score + "% mature).");
    if (topics.length) lines.push("It thinks in " + topics.join(", ") + " — those topics dominate your words.");
    if (twin.style) {
      lines.push("Your sentences average " + twin.style.avgSentenceLen + " words; formality " +
        twin.style.formality + ", valence " + twin.style.valence + ", arousal " + twin.style.arousal + ".");
      if (twin.style.hedgeRate > 0.02) lines.push("You hedge often — the twin has learned to soften claims.");
      if (twin.style.intensifierRate > 0.02) lines.push("You intensify often — really, truly, absolutely.");
      if (twin.style.emojiPer100 > 1) lines.push("Emoji are part of your punctuation, so they are part of the twin's too.");
    }
    if (strongTraits.length) {
      lines.push("Strongest learned traits: " + strongTraits.map(function (t) {
        return t.label.toLowerCase() + " " + (t.value > 0 ? "+" : "") + t.value;
      }).join(", ") + ".");
    }
    if (taste.topItems.length) lines.push("Favorite things so far: " + taste.topItems.slice(0, 3).map(function (x) { return x[0]; }).join(", ") + ".");
    if (rhythm.samples >= 10) lines.push("Typing rhythm: " + rhythm.rhythmLabel + " (~" + rhythm.estimatedWpm + " wpm).");
    if (twin.clicks.samples >= 5) lines.push("Click pattern: " + M.clickPatternLabel(twin) + ".");
    if (sessions.total) lines.push("Session rhythm: " + sessions.label + (sessions.peakHour !== null ? ", peak hour " + sessions.peakHour + ":00" : "") + ".");
    lines.push(mat.nextStep);
    return { maturity: mat, topics: topics, traits: taste.traits, topItems: taste.topItems,
      rhythm: rhythm, sessions: sessions, narrative: lines.join(" "), lines: lines };
  };

  /* ---------------- export / import ---------------- */
  M.exportTwin = function (twin) {
    var payload = {
      kind: "whiskyboss-beyond-mirror-twin", version: 1, exportedAt: new Date().toISOString(),
      name: twin.name || "", mood: twin.mood, paletteName: twin.paletteName,
      vocab: twin.vocab, bigrams: twin.bigrams, texts: twin.texts.slice(-60),
      style: twin.style, styleSamples: twin.styleSamples,
      traits: twin.traits, traitEvidence: twin.traitEvidence,
      tasteItems: twin.tasteItems, tasteDims: twin.tasteDims,
      rhythm: { intervals: twin.rhythm.intervals.slice(-600), wpmHistory: twin.rhythm.wpmHistory },
      clicks: { points: twin.clicks.points.slice(-200) },
      sessions: twin.sessions, hourHistogram: twin.hourHistogram,
      milestonesReached: twin.milestonesReached, stats: twin.stats,
      maturity: M.maturity(twin), summary: M.summary(twin).narrative,
      disclaimer: "Simulated digital twin (示意/虛構). Learned only from in-browser input; no data left the device."
    };
    return payload;
  };
  M.exportTwinJSON = function (twin) { return JSON.stringify(M.exportTwin(twin), null, 2); };
  M.importTwin = function (data) {
    var payload = typeof data === "string" ? JSON.parse(data) : data;
    if (!payload || payload.kind !== "whiskyboss-beyond-mirror-twin") {
      throw new Error("Not a Mirror twin export");
    }
    var twin = M.createTwin({ name: payload.name || "" });
    twin.mood = payload.mood || "calm";
    twin.paletteName = payload.paletteName || null;
    twin.vocab = payload.vocab || {};
    twin.bigrams = payload.bigrams || {};
    twin.texts = Array.isArray(payload.texts) ? payload.texts : [];
    twin.style = payload.style || null;
    twin.styleSamples = safeNum(payload.styleSamples, 0);
    M.TRAITS.forEach(function (k) { twin.traits[k] = clamp(safeNum((payload.traits || {})[k])); });
    twin.traitEvidence = safeNum(payload.traitEvidence, 0);
    twin.tasteItems = payload.tasteItems || {};
    twin.tasteDims = payload.tasteDims || {};
    twin.sessions = Array.isArray(payload.sessions) ? payload.sessions : [];
    twin.hourHistogram = Array.isArray(payload.hourHistogram) && payload.hourHistogram.length === 24
      ? payload.hourHistogram : new Array(24).fill(0);
    twin.milestonesReached = payload.milestonesReached || {};
    if (payload.stats) Object.assign(twin.stats, payload.stats);
    twin.stats.vocabSize = Object.keys(twin.vocab).length;
    // rebuild Markov from stored texts + vocab-weighted unigrams
    twin.texts.forEach(function (t) { M.trainMarkov(twin.markov, t, 6); M.trainMarkov(twin.markov1, t, 6); });
    if (payload.rhythm && Array.isArray(payload.rhythm.intervals)) {
      M.ingestRhythm(twin, payload.rhythm.intervals);
      twin.rhythm.wpmHistory = payload.rhythm.wpmHistory || [];
    }
    if (payload.clicks && Array.isArray(payload.clicks.points)) M.ingestClicks(twin, payload.clicks.points);
    return twin;
  };

  /* ---------------- soul integration ---------------- */
  M.syncToSoul = function (twin) {
    try {
      if (!WB.soul) return false;
      var profile = WB.soul.profile || (WB.soul.profile = {});
      profile.vocab = Object.assign({}, profile.vocab || {}, twin.vocab);
      profile.tastes = Object.assign({}, profile.tastes || {});
      M.TRAITS.forEach(function (k) { profile.tastes[k] = round(twin.traits[k] || 0); });
      Object.keys(twin.tasteItems).slice(0, 200).forEach(function (k) { profile.tastes[k] = twin.tasteItems[k]; });
      // core contract: rhythms are visit timestamps (numbers), capped
      profile.rhythms = twin.sessions.slice(-200).map(function (s) { return s.t; });
      if (twin.name) profile.name = twin.name;
      if (WB.soul.set) {
        WB.soul.set("mirror:twin", {
          stats: twin.stats, traits: twin.traits, mood: twin.mood,
          maturity: M.maturity(twin).score, paletteName: twin.paletteName,
          milestones: Object.keys(twin.milestonesReached), updatedAt: Date.now()
        });
        WB.soul.set("mirror:export", M.exportTwin(twin));
      }
      return true;
    } catch (e) { return false; }
  };
  M.loadFromSoul = function () {
    try {
      if (WB.soul && WB.soul.get) {
        var saved = WB.soul.get("mirror:export", null);
        if (saved) return M.importTwin(saved);
      }
      if (WB.soul && WB.soul.profile) return M.createTwin(WB.soul.profile);
    } catch (e) { /* fresh twin below */ }
    return M.createTwin();
  };
  var singleton = null;
  M.twin = function () {
    if (!singleton) {
      singleton = M.loadFromSoul();
      M.recordSession(singleton, Date.now(), 0);
    }
    return singleton;
  };
  M.setTwin = function (twin) { singleton = twin; return singleton; };
  M.resetTwin = function () {
    singleton = M.createTwin();
    try {
      if (WB.soul && WB.soul.set) { WB.soul.set("mirror:export", null); WB.soul.set("mirror:twin", null); }
      if (WB.soul && WB.soul.remember) WB.soul.remember("mirror", "Mirror twin was reset — a blank reflection.");
    } catch (e) { /* ignore */ }
    return singleton;
  };
  M.remember = function (text) {
    try {
      if (WB.soul && WB.soul.remember) WB.soul.remember("mirror", text);
      /* soul.remember emits memory:add */
    } catch (e) { /* ignore */ }
  };

  /* ---------------- data bank stats (proves consumption surface) ---------------- */
  M.dataStats = function () {
    var d = M.data;
    function len(k) { return Array.isArray(d[k]) ? d[k].length : 0; }
    return {
      lexicon: len("lexicon"), corpus: len("corpus"), phrases: len("phrases"),
      questions: len("questions"), typingPrompts: len("typingPrompts"),
      decisions: len("decisions"), tastePairs: len("tastePairs"),
      palettes: len("palettes"), motifs: len("motifs"),
      total: len("lexicon") + len("corpus") + len("phrases") + len("questions") +
        len("typingPrompts") + len("decisions") + len("tastePairs") + len("palettes") + len("motifs")
    };
  };
  M.dataReady = function () {
    var s = M.dataStats();
    return s.lexicon > 1000 && s.corpus > 1000 && s.decisions > 100 && s.tastePairs > 100 && s.palettes > 100;
  };
})();
