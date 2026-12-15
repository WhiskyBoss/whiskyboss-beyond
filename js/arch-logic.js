/* WhiskyBoss Beyond — Digital Archaeology logic. Copyright © WhiskyBoss, All Rights Reserved.
   Fictional civilization simulation 虛構. Pure logic, headless-testable. */
(function (g) {
'use strict';
g.WB = g.WB || {};
var WB = g.WB;
WB.logic = WB.logic || {};
WB._arch = WB._arch || {};
var A = WB._arch;

var ERAS = [
  { id: 'founding', name: 'Founding Age', zh: '奠基時代', start: -4200, end: -3200, tech: 'stone & early copper' },
  { id: 'river', name: 'River Kingdoms', zh: '河川王國', start: -3200, end: -2200, tech: 'bronze & irrigation' },
  { id: 'empire', name: 'First Empire', zh: '第一帝國', start: -2200, end: -1200, tech: 'iron, roads & coinage' },
  { id: 'scholars', name: 'Age of Scholars', zh: '學者時代', start: -1200, end: -200, tech: 'steel, glass & archives' },
  { id: 'fracture', name: 'Fractured Realms', zh: '分裂諸國', start: -200, end: 800, tech: 'siege engines & ocean trade' },
  { id: 'twilight', name: 'Twilight & Burial', zh: '暮光與埋葬', start: 800, end: 1600, tech: 'printing, gunpowder & decline' }
];
var FALL_CAUSES = ['climate shift','river avulsion','foreign invasion','civil war','succession crisis','religious schism','trade route shift','plague','famine','drought','flood','earthquake','volcanic eruption','soil exhaustion','deforestation','debt crisis','tax burden','coinage debasement','migration wave','sea level rise'];
var PEAK_TECH = ['irrigation canals','bronze casting','iron smelting','glass blowing','paper making','printing','ocean navigation','astronomical calendars','hydraulic engineering','steel forging','gunpowder','lens grinding','textile looms','coin minting','road networks','aqueducts','seismic architecture','crop rotation','selective breeding','metallurgy alloys'];
var BURIAL = ['chamber tombs','cremation urns','shaft graves','tumulus mounds','ossuary caves','sky burial platforms','river burial','ancestor shrines','catacombs','pyramid tombs'];
var STAPLES = ['wheat','rice','millet','barley','maize','sorghum','taro','yam','quinoa','oats','rye','lentils','chickpeas','soy','cassava','potato','sweet potato','breadfruit','dates','olives'];
var SCRIPT_STYLES = ['spiral','circle','diamond','triangle','star','grid','wave','ladder','steps','zigzag','scroll','branch','feather','scale','eye','hand','heart','wing','shell','seed'];
var RARITY_NAMES = ['common','uncommon','rare','epic','legendary'];
var RARITY_MULT = [1, 1.8, 3.4, 7, 16];

function hashStr(s) {
  if (WB.hash) { try { var h = WB.hash(String(s)); if (typeof h === 'number') return h >>> 0; } catch (e) {} }
  var x = 2166136261 >>> 0; s = String(s);
  for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return x >>> 0;
}
function mulberry32(seed) {
  var a = (typeof seed === 'number' ? seed : hashStr(seed)) >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function rngFor(seed) {
  if (WB.rng) { try { var r = WB.rng(typeof seed === 'number' ? seed : hashStr(seed)); if (typeof r === 'function') return r; } catch (e) {} }
  return mulberry32(seed);
}
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function lerp(a, b, t) { return a + (b - a) * t; }
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
function pickWeighted(rng, arr, weightFn) {
  var total = 0, i;
  for (i = 0; i < arr.length; i++) total += Math.max(0, weightFn(arr[i], i));
  if (total <= 0) return pick(rng, arr);
  var x = rng() * total;
  for (i = 0; i < arr.length; i++) { x -= Math.max(0, weightFn(arr[i], i)); if (x <= 0) return arr[i]; }
  return arr[arr.length - 1];
}
function sample(rng, arr, n) {
  var idx = {}, out = [], guard = 0;
  n = Math.min(n, arr.length);
  while (out.length < n && guard++ < n * 80 + 100) {
    var i = Math.floor(rng() * arr.length);
    if (!idx[i]) { idx[i] = 1; out.push(arr[i]); }
  }
  return out;
}
function shuffle(rng, arr) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
  return a;
}
function normText(s) { return String(s == null ? '' : s).toLowerCase().trim().replace(/\s+/g, ' '); }
function titleCase(s) { return String(s).replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }
var _cache = {};
function cached(key, builder) {
  if (!Object.prototype.hasOwnProperty.call(_cache, key)) _cache[key] = builder();
  return _cache[key];
}

/* ---------- catalog access (every catalog is genuinely consumed) ---------- */
var CATALOGS = ['lexicon','artifacts','sites','rulers','chronicle','deities','laws','provenance','exhibits','contracts','claims','materials','motifs','strata','tools','radicals'];
function catalog(name) { return A[name] || []; }
function catalogStats() {
  var out = {}, total = 0;
  CATALOGS.forEach(function (n) { out[n] = catalog(n).length; total += out[n]; });
  out.total = total;
  return out;
}
function rowText(row) { return row.join(' ').toLowerCase(); }
function searchCatalog(name, query, limit) {
  return cached('search|' + name + '|' + normText(query) + '|' + (limit || 25), function () {
  var rows = catalog(name), q = normText(query), out = [];
  limit = limit || 25;
  if (!q) return rows.slice(0, limit).map(function (r, i) { return { index: i, row: r }; });
  var terms = q.split(' ');
  for (var i = 0; i < rows.length && out.length < limit; i++) {
    var t = rowText(rows[i]), ok = true;
    for (var j = 0; j < terms.length; j++) if (t.indexOf(terms[j]) < 0) { ok = false; break; }
    if (ok) out.push({ index: i, row: rows[i] });
  }
  return out;
  });
}
function searchAllCatalogs(query, limitPer) {
  var out = {};
  CATALOGS.forEach(function (n) { out[n] = searchCatalog(n, query, limitPer || 5); });
  return out;
}
function filterArtifacts(f) {
  f = f || {};
  return cached('filterArtifacts|' + JSON.stringify(f), function () { return catalog('artifacts').filter(function (r) {
    if (f.type && r[1] !== f.type) return false;
    if (f.material && r[2] !== f.material) return false;
    if (f.motif && r[3] !== f.motif) return false;
    if (f.era != null && r[4] !== f.era) return false;
    if (f.minRarity != null && r[5] < f.minRarity) return false;
    if (f.maxFragility != null && r[7] > f.maxFragility) return false;
    if (f.minInscription != null && r[9] < f.minInscription) return false;
    if (f.dynastyAffinity != null && r[10] !== f.dynastyAffinity) return false;
    return true;
  }); });
}
function filterLexicon(f) {
  f = f || {};
  return cached('filterLexicon|' + JSON.stringify(f), function () { return catalog('lexicon').filter(function (r) {
    if (f.pos && r[3] !== f.pos) return false;
    if (f.field && r[4] !== f.field) return false;
    if (f.era != null && r[5] !== f.era) return false;
    if (f.minFrequency != null && r[6] < f.minFrequency) return false;
    if (f.cognate && r[7] !== f.cognate) return false;
    return true;
  }); });
}
function filterSites(f) {
  f = f || {};
  return cached('filterSites|' + JSON.stringify(f), function () { return catalog('sites').filter(function (r) {
    if (f.kind && r[1] !== f.kind) return false;
    if (f.biome && r[2] !== f.biome) return false;
    if (f.era != null && r[3] !== f.era) return false;
    if (f.maxDanger != null && r[8] > f.maxDanger) return false;
    if (f.minDensity != null && r[7] < f.minDensity) return false;
    if (f.minPreservation != null && r[12] < f.minPreservation) return false;
    return true;
  }); });
}
function distinctValues(name, col) {
  return cached('distinct|' + name + '|' + col, function () {
  var seen = {}, out = [];
  catalog(name).forEach(function (r) { var v = r[col]; if (!seen[v]) { seen[v] = 1; out.push(v); } });
  return out.sort();
  });
}
function catalogSummary(name) {
  return cached('summary|' + name, function () {
  var rows = catalog(name);
  if (!rows.length) return { name: name, count: 0 };
  var numeric = {};
  rows[0].forEach(function (v, c) {
    if (typeof v === 'number') {
      var min = Infinity, max = -Infinity, sum = 0;
      rows.forEach(function (r) { min = Math.min(min, r[c]); max = Math.max(max, r[c]); sum += r[c]; });
      numeric[c] = { min: min, max: max, mean: sum / rows.length };
    }
  });
  return { name: name, count: rows.length, columns: rows[0].length, numeric: numeric };
  });
}

/* ---------- civilization generator (seeded, hidden ground truth) ---------- */
function civName(rng) {
  var lex = catalog('lexicon');
  var a = pick(rng, lex)[0], b = pick(rng, lex)[0];
  return titleCase(a) + '-' + titleCase(b);
}
function generateDynasties(rng, civ) {
  var count = 3 + Math.floor(rng() * 5); /* 3..7 */
  var year = civ.foundingYear, dynasties = [];
  var rulers = catalog('rulers');
  for (var d = 0; d < count; d++) {
    var eraIdx = clamp(Math.floor(d / count * 6), 0, 5);
    var span = 90 + Math.floor(rng() * 520);
    var rulerCount = 2 + Math.floor(rng() * 7);
    var rs = [];
    var pool = cached('rulersEra|' + eraIdx, function () { return rulers.filter(function (r) { return r[7] === eraIdx; }); });
    if (!pool.length) pool = rulers;
    for (var i = 0; i < rulerCount; i++) {
      var r = pick(rng, pool);
      rs.push({ name: r[0], title: r[1], epithet: r[2], reignYears: r[3], trait: r[4], flaw: r[5], achievement: r[6], popularity: r[8] });
    }
    var nameWord = pick(rng, catalog('lexicon'))[0];
    dynasties.push({
      index: d, name: titleCase(nameWord) + ' Dynasty', eraIndex: eraIdx, era: ERAS[eraIdx].name,
      startYear: year, endYear: year + span, spanYears: span, rulers: rs,
      capital: pick(rng, catalog('sites'))[0],
      stability: Math.round(25 + rng() * 70),
      wealth: Math.round(15 + rng() * 85),
      military: Math.round(10 + rng() * 90),
      scholarship: Math.round(5 + rng() * 95),
      piety: Math.round(5 + rng() * 95)
    });
    year += span;
  }
  civ.dynastyCount = count;
  civ.fallYear = year;
  return dynasties;
}
function generatePantheon(rng, n) {
  var deities = sample(rng, catalog('deities'), n || 7);
  return deities.map(function (d, i) {
    return { rank: i + 1, name: d[0], domain: d[1], secondDomain: d[2], symbol: d[3], animal: d[4], offering: d[5], eraIndex: d[6], popularity: d[7] };
  }).sort(function (a, b) { return b.popularity - a.popularity; })
    .map(function (d, i) { d.rank = i + 1; return d; });
}
function generateLawCode(rng, n) {
  return sample(rng, catalog('laws'), n || 12).map(function (l) {
    return { offence: l[0], penalty: l[1], code: l[2], eraIndex: l[3], severity: l[4], text: l[5] };
  }).sort(function (a, b) { return b.severity - a.severity; });
}
function generateVocabulary(rng, eraIdx, size) {
  var pool = cached('lexEra|' + eraIdx, function () {
    var p = catalog('lexicon').filter(function (r) { return Math.abs(r[5] - eraIdx) <= 1; });
    return p.length >= size ? p : catalog('lexicon');
  });
  /* lexicon is frequency-sorted: pow-bias toward the head = frequency weighting */
  var head = Math.min(4000, pool.length);
  var chosen = {}, out = [], guard = 0;
  while (out.length < size && guard++ < size * 100) {
    var r = pool[Math.floor(Math.pow(rng(), 1.7) * head)];
    if (!chosen[r[0]]) {
      chosen[r[0]] = 1;
      out.push({ transliteration: r[0], glyph: r[1], gloss: r[2], pos: r[3], field: r[4], eraIndex: r[5], frequency: r[6], cognate: r[7] });
    }
  }
  return out;
}
function simulatePopulation(rng, civ) {
  var years = [], pop = 8000 + rng() * 40000, start = civ.foundingYear, end = civ.fallYear;
  var steps = 40;
  for (var i = 0; i <= steps; i++) {
    var t = i / steps, year = Math.round(lerp(start, end, t));
    var capacity = 400000 + civ.wealthIndex * 9000;
    var growth = 0.018 * (1 - pop / capacity);
    var shock = 0;
    if (t > 0.82) shock = -0.05 * (t - 0.82) * 6; /* terminal decline */
    if (rng() < 0.08) shock -= rng() * 0.12; /* plague / famine years */
    pop = Math.max(400, pop * Math.exp(growth * ((end - start) / steps) / 28 + shock));
    years.push({ year: year, population: Math.round(pop) });
  }
  return years;
}
function tradeNetwork(rng, civ, n) {
  var sites = sample(rng, catalog('sites'), n || 9);
  var nodes = sites.map(function (s, i) {
    return { id: i, name: s[0], kind: s[1], biome: s[2], lat: s[4], lon: s[5], good: pick(rng, catalog('materials'))[1] };
  });
  var edges = [];
  for (var i = 0; i < nodes.length; i++) for (var j = i + 1; j < nodes.length; j++) {
    var dLat = nodes[i].lat - nodes[j].lat, dLon = nodes[i].lon - nodes[j].lon;
    var dist = Math.sqrt(dLat * dLat + dLon * dLon);
    if (dist < 55 || rng() < 0.12) edges.push({ from: i, to: j, distanceDeg: Math.round(dist * 10) / 10, volume: Math.round(1000 / (1 + dist) * (0.4 + rng())) });
  }
  return { nodes: nodes, edges: edges };
}
function generateCivilization(seed, opts) {
  opts = opts || {};
  var rng = rngFor(seed == null ? 'beyond-arch' : seed);
  var foundingEra = opts.foundingEra != null ? opts.foundingEra : Math.floor(rng() * 3);
  var civ = {
    fictional: true, label: '虛構 fictional civilization',
    seed: String(seed == null ? 'beyond-arch' : seed),
    name: civName(rng),
    foundingEra: foundingEra,
    foundingYear: ERAS[foundingEra].start + Math.floor(rng() * 500),
    wealthIndex: Math.round(rng() * 100),
    fallCause: pick(rng, FALL_CAUSES),
    peakTech: pick(rng, PEAK_TECH),
    burialPractice: pick(rng, BURIAL),
    staple: pick(rng, STAPLES),
    scriptStyle: pick(rng, SCRIPT_STYLES),
    tradeMaterial: pick(rng, catalog('materials'))[1]
  };
  var capitalRow = pick(rng, cached('capitalSites|' + foundingEra, function () { return catalog('sites').filter(function (s) { return s[3] === foundingEra; }).concat(catalog('sites').slice(0, 50)); }));
  civ.capital = { name: capitalRow[0], kind: capitalRow[1], biome: capitalRow[2], lat: capitalRow[4], lon: capitalRow[5] };
  civ.capitalBiome = capitalRow[2];
  civ.dynasties = generateDynasties(rng, civ);
  civ.pantheon = generatePantheon(rng, 5 + Math.floor(rng() * 6));
  civ.primaryDomain = civ.pantheon[0].domain;
  civ.laws = generateLawCode(rng, 10 + Math.floor(rng() * 8));
  civ.vocabulary = generateVocabulary(rng, foundingEra + 2, 140);
  civ.populationCurve = simulatePopulation(rng, civ);
  civ.trade = tradeNetwork(rng, civ, 9);
  civ.chronicle = sample(rng, cached('chronEra|' + foundingEra, function () { return catalog('chronicle').filter(function (c) { return c[5] >= foundingEra; }); }), 24)
    .map(function (c) { return { year: c[0], actor: c[1], event: c[2], place: c[3], consequence: c[4], eraIndex: c[5], importance: c[6], text: c[7] }; })
    .sort(function (a, b) { return a.year - b.year; });
  civ.groundTruth = {
    fallCause: civ.fallCause, primaryDomain: civ.primaryDomain, capitalBiome: civ.capitalBiome,
    dynastyCount: civ.dynastyCount, foundingEra: civ.foundingEra, peakTech: civ.peakTech,
    tradeMaterial: civ.tradeMaterial, scriptStyle: civ.scriptStyle,
    burialPractice: civ.burialPractice, staple: civ.staple
  };
  return civ;
}
function civSummary(civ) {
  return {
    name: civ.name, fictional: true, foundingYear: civ.foundingYear, fallYear: civ.fallYear,
    lifespanYears: civ.fallYear - civ.foundingYear, dynastyCount: civ.dynastyCount,
    capital: civ.capital.name, peakPopulation: Math.max.apply(null, civ.populationCurve.map(function (p) { return p.population; })),
    pantheonSize: civ.pantheon.length, vocabularySize: civ.vocabulary.length,
    tradeNodes: civ.trade.nodes.length, tradeEdges: civ.trade.edges.length
  };
}
/* Evidence clues: mostly truthful, sometimes misleading — the archaeology problem. */
function clueFor(civ, field, rng, reliability) {
  rng = rng || rngFor(civ.seed + field);
  reliability = reliability == null ? 0.78 : reliability;
  var truth = civ.groundTruth[field];
  var pools = { fallCause: FALL_CAUSES, peakTech: PEAK_TECH, burialPractice: BURIAL, staple: STAPLES, scriptStyle: SCRIPT_STYLES };
  var value = truth, truthful = true;
  if (rng() > reliability && pools[field]) { value = pick(rng, pools[field]); truthful = value === truth; }
  var templates = {
    fallCause: 'Burn / abandonment layers suggest: ' + value,
    peakTech: 'Workshop debris points to mastery of: ' + value,
    burialPractice: 'Funerary evidence indicates: ' + value,
    staple: 'Charred seed assemblage dominated by: ' + value,
    scriptStyle: 'Dominant glyph radical shape: ' + value,
    primaryDomain: 'Temple iconography centres on: ' + value,
    capitalBiome: 'Capital catchment landscape: ' + value,
    tradeMaterial: 'Imported material most common in elite contexts: ' + value
  };
  return { field: field, value: value, truthful: truthful, text: templates[field] || (field + ': ' + value) };
}

/* ---------- inscriptions & decipherment (own glyph implementation) ---------- */
var SENTENCE_TEMPLATES = [
  ['noun','verb','noun'], ['adjective','noun','verb','noun'], ['noun','verb','adjective','noun'],
  ['noun','particle','noun','verb'], ['verb','noun','noun'], ['adjective','noun','noun','verb','noun'],
  ['noun','verb','noun','particle','noun'], ['noun','noun','verb'], ['verb','adjective','noun'],
  ['noun','verb','verb','noun']
];
function vocabByPos(civ, pos) { return civ.vocabulary.filter(function (v) { return v.pos === pos; }); }
function vocabByField(civ, field) { return civ.vocabulary.filter(function (v) { return v.field === field; }); }
function generateInscription(rng, civ, opts) {
  opts = opts || {};
  var template = pick(rng, SENTENCE_TEMPLATES);
  var themeField = opts.field || pick(rng, ['ritual','rule','water','trade','death','time','craft','war']);
  var tokens = template.map(function (pos) {
    var pool = vocabByPos(civ, pos);
    if (!pool.length) pool = civ.vocabulary;
    var themed = pool.filter(function (v) { return v.field === themeField; });
    var chosen = (themed.length && rng() < 0.55)
      ? pickWeighted(rng, themed, function (v) { return 0.02 + v.frequency; })
      : pickWeighted(rng, pool, function (v) { return 0.02 + v.frequency; });
    return { glyph: chosen.glyph, transliteration: chosen.transliteration, gloss: chosen.gloss, pos: chosen.pos, field: chosen.field, cognate: chosen.cognate, frequency: chosen.frequency };
  });
  var radicals = sample(rng, cached('radicals|' + civ.scriptStyle, function () { return catalog('radicals').filter(function (r) { return r[2] === civ.scriptStyle; }).concat(catalog('radicals').slice(0, 30)); }), 3);
  return {
    id: 'insc-' + hashStr(tokens.map(function (t) { return t.glyph; }).join('|') + rng()).toString(36),
    fictional: true, themeField: themeField, tokens: tokens,
    glyphText: tokens.map(function (t) { return t.glyph; }).join(' '),
    translation: tokens.map(function (t) { return t.gloss; }).join(' '),
    radicals: radicals.map(function (r) { return { name: r[0], glyph: r[1], shape: r[2], meaning: r[3], field: r[4], strokes: r[5] }; }),
    difficulty: Math.round(tokens.reduce(function (s, t) { return s + (1 - t.frequency); }, 0) / tokens.length * 100)
  };
}
function glyphIndex() {
  return cached('glyphIndex', function () {
    var map = {};
    catalog('lexicon').forEach(function (r) { (map[r[1]] = map[r[1]] || []).push(r); });
    return map;
  });
}
function lexRowToWord(r) {
  return { transliteration: r[0], glyph: r[1], gloss: r[2], pos: r[3], field: r[4], eraIndex: r[5], frequency: r[6], cognate: r[7] };
}
function glyphCandidates(glyph, limit) {
  return (glyphIndex()[glyph] || []).slice(0, limit || 12).map(lexRowToWord);
}
function lookupWord(query) {
  var index = cached('wordIndex', function () {
    var map = {};
    catalog('lexicon').forEach(function (r) {
      (map[r[0]] = map[r[0]] || []).push(r);
      var g = normText(r[2]);
      if (g !== r[0]) (map[g] = map[g] || []).push(r);
    });
    return map;
  });
  return (index[normText(query)] || []).slice(0, 20).map(lexRowToWord);
}
function decipherOptions(rng, civ, token, n) {
  n = n || 4;
  var opts = [token.gloss], guard = 0;
  var sameField = vocabByField(civ, token.field).map(function (v) { return v.gloss; });
  while (opts.length < n && guard++ < 200) {
    var cand = (sameField.length && rng() < 0.6) ? pick(rng, sameField) : pick(rng, civ.vocabulary).gloss;
    if (opts.indexOf(cand) < 0) opts.push(cand);
  }
  return shuffle(rng, opts);
}
function scoreDecipherment(inscription, guesses) {
  /* guesses: array of gloss strings aligned with tokens */
  var per = inscription.tokens.map(function (t, i) {
    var guess = normText(guesses && guesses[i]);
    var truth = normText(t.gloss);
    var score = 0, verdict = 'wrong';
    if (guess && guess === truth) { score = 1; verdict = 'exact'; }
    else if (guess) {
      var gw = guess.split(' '), tw = truth.split(' ');
      var shared = gw.filter(function (w) { return tw.indexOf(w) >= 0; }).length;
      if (shared) { score = 0.45; verdict = 'partial — shared word'; }
      else {
        var lexHit = lookupWord(guess)[0];
        if (lexHit && lexHit.field === t.field) { score = 0.3; verdict = 'right semantic field (' + t.field + ')'; }
        else if (lexHit && lexHit.pos === t.pos) { score = 0.12; verdict = 'right part of speech'; }
      }
    }
    return { glyph: t.glyph, guess: guesses && guesses[i], truth: t.gloss, field: t.field, pos: t.pos, score: score, verdict: verdict };
  });
  var total = per.reduce(function (s, p) { return s + p.score; }, 0);
  var pct = inscription.tokens.length ? Math.round(total / inscription.tokens.length * 100) : 0;
  return { perToken: per, total: Math.round(total * 100) / 100, max: inscription.tokens.length, percent: pct,
    grade: pct >= 90 ? 'S — fluent' : pct >= 70 ? 'A — strong reading' : pct >= 50 ? 'B — plausible' : pct >= 30 ? 'C — fragmentary' : 'D — guesswork',
    reputation: Math.round(pct / 4), coins: pct * 2 };
}
function frequencyAnalysis(inscriptions) {
  var counts = {}, total = 0;
  inscriptions.forEach(function (ins) { ins.tokens.forEach(function (t) { counts[t.glyph] = (counts[t.glyph] || 0) + 1; total++; }); });
  var ranked = Object.keys(counts).map(function (glyph) { return { glyph: glyph, count: counts[glyph], share: total ? counts[glyph] / total : 0 }; })
    .sort(function (a, b) { return b.count - a.count; });
  var entropy = 0;
  ranked.forEach(function (r) { if (r.share > 0) entropy -= r.share * Math.log2(r.share); });
  return { totalTokens: total, distinctGlyphs: ranked.length, ranked: ranked, entropyBits: Math.round(entropy * 1000) / 1000,
    hapaxLegomena: ranked.filter(function (r) { return r.count === 1; }).length };
}
function zipfFit(ranked) {
  if (ranked.length < 3) return { slope: 0, r2: 0 };
  var xs = ranked.map(function (_, i) { return Math.log(i + 1); });
  var ys = ranked.map(function (r) { return Math.log(r.count); });
  var mx = xs.reduce(function (a, b) { return a + b; }, 0) / xs.length;
  var my = ys.reduce(function (a, b) { return a + b; }, 0) / ys.length;
  var num = 0, den = 0, ssTot = 0, ssRes = 0;
  xs.forEach(function (x, i) { num += (x - mx) * (ys[i] - my); den += (x - mx) * (x - mx); });
  var slope = den ? num / den : 0, intercept = my - slope * mx;
  xs.forEach(function (x, i) { var pred = slope * x + intercept; ssRes += (ys[i] - pred) * (ys[i] - pred); ssTot += (ys[i] - my) * (ys[i] - my); });
  return { slope: Math.round(slope * 1000) / 1000, intercept: Math.round(intercept * 1000) / 1000, r2: ssTot ? Math.round((1 - ssRes / ssTot) * 1000) / 1000 : 0 };
}

/* ---------- artifact instances, provenance, museum valuation ---------- */
function provenanceChain(rng, artifactRow) {
  var owners = sample(rng, cached('prov|' + artifactRow[1], function () { return catalog('provenance').filter(function (p) { return p[5] === artifactRow[1]; }).concat(catalog('provenance').slice(0, 60)); }), 3);
  var year = 1680 + Math.floor(rng() * 180);
  return owners.map(function (o) {
    year += 12 + Math.floor(rng() * 70);
    return { owner: o[0], role: o[1], reputation: o[4], region: o[6], evidence: o[7], acquiredYear: Math.min(year, 2024) };
  }).sort(function (a, b) { return a.acquiredYear - b.acquiredYear; });
}
function generateArtifactInstance(rng, civ, context) {
  context = context || {};
  var era = context.eraIndex != null ? context.eraIndex : Math.floor(rng() * 6);
  var poolData = cached('artPool|' + era + '|' + (context.minRarity == null ? '' : context.minRarity), function () {
    var pool = catalog('artifacts').filter(function (r) { return Math.abs(r[4] - era) <= 1; });
    if (context.minRarity != null) pool = pool.filter(function (r) { return r[5] >= context.minRarity; });
    if (!pool.length) pool = catalog('artifacts');
    var cumulative = [], total = 0;
    pool.forEach(function (r) { total += [46, 30, 15, 7, 2][r[5]] / 46; cumulative.push(total); });
    return { pool: pool, cumulative: cumulative, total: total };
  });
  var row = null, guard = 0;
  while (!row && guard++ < 200) {
    var x = rng() * poolData.total, lo = 0, hi = poolData.cumulative.length - 1;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (poolData.cumulative[mid] < x) lo = mid + 1; else hi = mid; }
    var candidate = poolData.pool[lo];
    var modifier = 1;
    if (civ && candidate[2] === civ.tradeMaterial) modifier *= 1.7;
    if (context.dynastyAffinity != null && candidate[10] === context.dynastyAffinity) modifier *= 2.2;
    if (context.preservation != null) modifier *= 0.5 + context.preservation * (1 - candidate[7]);
    if (rng() < modifier / 5.61 || guard > 60) row = candidate;
  }
  var integrity = clamp((context.preservation == null ? 0.55 + rng() * 0.45 : 0.3 + context.preservation * 0.7) * (1 - row[7] * rng() * 0.45), 0.05, 1);
  var hasInscription = rng() < row[9];
  var instance = {
    id: 'art-' + hashStr(row[0] + rng() + Date.now()).toString(36),
    fictional: true,
    name: row[0], type: row[1], material: row[2], motif: row[3], eraIndex: row[4], era: ERAS[row[4]].name,
    rarity: row[5], rarityName: RARITY_NAMES[row[5]], baseValue: row[6], fragility: row[7],
    sizeCm: row[8], inscriptionChance: row[9], dynastyAffinity: row[10], condition: row[11],
    integrity: Math.round(integrity * 1000) / 1000,
    provenance: provenanceChain(rng, row),
    hasInscription: hasInscription,
    inscription: hasInscription && civ ? generateInscription(rng, civ, {}) : null,
    clue: civ && rng() < 0.4 ? clueFor(civ, pick(rng, ['fallCause','peakTech','burialPractice','staple','scriptStyle','primaryDomain','tradeMaterial']), rng) : null
  };
  instance.value = artifactValue(instance);
  return instance;
}
function artifactValue(inst, exhibit) {
  var provRep = inst.provenance && inst.provenance.length
    ? inst.provenance.reduce(function (s, p) { return s + p.reputation; }, 0) / inst.provenance.length : 50;
  var v = inst.baseValue * RARITY_MULT[inst.rarity] * (0.25 + 0.75 * inst.integrity) * (0.7 + provRep / 160);
  if (inst.hasInscription) v *= 1.45;
  if (exhibit) {
    var fit = 1;
    if (exhibit.focusType === inst.type) fit += 0.35;
    if (exhibit.focusMaterial === inst.material) fit += 0.3;
    if (exhibit.focusMotif === inst.motif) fit += 0.3;
    if (exhibit.eraIndex === inst.eraIndex) fit += 0.2;
    v *= fit * (0.8 + exhibit.prestige / 250);
  }
  return Math.round(v);
}
function parsedExhibits() {
  return cached('exhibitsParsed', function () {
    return catalog('exhibits').map(function (e) {
      return { title: e[0], theme: e[1], wing: e[2], hall: e[3], capacity: e[4], eraIndex: e[5], focusType: e[6], focusMaterial: e[7], focusMotif: e[8], prestige: e[9] };
    });
  });
}
function bestExhibitFor(inst) {
  var best = null, bestValue = -1;
  parsedExhibits().forEach(function (ex) {
    var v = artifactValue(inst, ex);
    if (v > bestValue) { bestValue = v; best = ex; }
  });
  return { exhibit: best, value: bestValue };
}
function collectionStats(collection) {
  collection = collection || [];
  var byRarity = [0,0,0,0,0], byEra = [0,0,0,0,0,0], types = {}, materials = {}, motifs = {}, total = 0, inscriptions = 0;
  collection.forEach(function (a) {
    byRarity[a.rarity]++; byEra[a.eraIndex]++; types[a.type] = 1; materials[a.material] = 1; motifs[a.motif] = 1;
    total += a.value || artifactValue(a); if (a.hasInscription) inscriptions++;
  });
  var diversity = Object.keys(types).length + Object.keys(materials).length + Object.keys(motifs).length;
  return { count: collection.length, totalValue: total, byRarity: byRarity, byEra: byEra,
    distinctTypes: Object.keys(types).length, distinctMaterials: Object.keys(materials).length,
    distinctMotifs: Object.keys(motifs).length, diversityScore: diversity, inscriptions: inscriptions,
    museumScore: Math.round(total / 40 + diversity * 3 + inscriptions * 12 + byRarity[4] * 120 + byRarity[3] * 45) };
}
function materialInfo(material) {
  var map = cached('materialByBase', function () {
    var m = {};
    catalog('materials').forEach(function (r) { if (!m[r[1]]) m[r[1]] = r; });
    return m;
  });
  return map[material] || null;
}
function motifInfo(motif) {
  var map = cached('motifByWord', function () {
    var m = {};
    catalog('motifs').forEach(function (r) {
      r[0].split(' ').forEach(function (w) { if (!m[w]) m[w] = r; });
    });
    return m;
  });
  return map[String(motif).split(' ')[0]] || null;
}
function classifyTypology(inst) {
  var motifRow = motifInfo(inst.motif);
  var matRow = materialInfo(inst.material);
  return {
    phase: ERAS[inst.eraIndex].name + ' / ' + inst.rarityName,
    motifField: motifRow ? motifRow[4] : 'unknown',
    materialHardness: matRow ? matRow[4] : null,
    materialOrigin: matRow ? matRow[3] : 'unknown',
    culturalAffiliation: 'dynasty-affinity ' + inst.dynastyAffinity,
    researchValue: Math.round((inst.rarity + 1) * 18 + (inst.hasInscription ? 35 : 0) + inst.integrity * 25)
  };
}

/* ---------- dating & stratigraphy ---------- */
var DATING_METHODS = {
  radiocarbon: { name: 'Radiocarbon (fictional 示意)', relError: 0.04, needs: 'organic material', cost: 220 },
  thermoluminescence: { name: 'Thermoluminescence (fictional 示意)', relError: 0.09, needs: 'fired clay', cost: 180 },
  dendrochronology: { name: 'Dendrochronology (fictional 示意)', relError: 0.008, needs: 'preserved wood rings', cost: 140 },
  stratigraphic: { name: 'Stratigraphic bracketing', relError: 0.16, needs: 'sealed layers above/below', cost: 40 },
  typological: { name: 'Typological seriation', relError: 0.22, needs: 'diagnostic form', cost: 25 },
  epigraphic: { name: 'Epigraphic / regnal year', relError: 0.03, needs: 'readable inscription', cost: 90 },
  archaeomagnetic: { name: 'Archaeomagnetic (fictional 示意)', relError: 0.07, needs: 'fired features in situ', cost: 200 },
  obsidianHydration: { name: 'Obsidian hydration (fictional 示意)', relError: 0.12, needs: 'obsidian surface', cost: 110 }
};
function estimateAge(rng, trueYear, methodId, preservation) {
  var m = DATING_METHODS[methodId] || DATING_METHODS.stratigraphic;
  var age = 2026 - trueYear;
  var sigma = Math.max(4, age * m.relError * (1.25 - (preservation == null ? 0.5 : preservation) * 0.5));
  /* Box-Muller */
  var u = Math.max(rng(), 1e-9), v = rng();
  var gauss = Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  var estAge = Math.max(1, age + gauss * sigma);
  return { method: m.name, methodId: methodId, estimatedYear: Math.round(2026 - estAge),
    sigmaYears: Math.round(sigma), range95: [Math.round(2026 - estAge - 2 * sigma), Math.round(2026 - estAge + 2 * sigma)],
    cost: m.cost, needs: m.needs, fictional: true };
}
function stratigraphyForSite(rng, siteRow, civ) {
  var count = siteRow[10], pool = catalog('strata');
  var layers = [], depth = 0;
  for (var i = 0; i < count; i++) {
    var eraIdx = clamp(5 - Math.floor(i / count * 6), 0, 5); /* deeper = older */
    var candidates = cached('strataEra|' + eraIdx, function () { return pool.filter(function (s) { return s[6] === eraIdx; }); });
    var row = pick(rng, candidates.length ? candidates : pool);
    var thickness = row[5] * (0.6 + rng() * 0.9);
    layers.push({
      index: i, name: row[0], mineral: row[1], color: row[2], formation: row[3],
      hardness: row[4], thicknessM: Math.round(thickness * 100) / 100,
      topDepthM: Math.round(depth * 100) / 100, bottomDepthM: Math.round((depth + thickness) * 100) / 100,
      eraIndex: eraIdx, era: ERAS[eraIdx].name, fossilChance: row[7], artifactChance: row[8],
      estimatedYear: Math.round(lerp(1500, civ ? civ.foundingYear : -3000, i / Math.max(1, count - 1)))
    });
    depth += thickness;
  }
  return layers;
}
function layerAtDepth(layers, depthM) {
  for (var i = 0; i < layers.length; i++) if (depthM <= layers[i].bottomDepthM) return layers[i];
  return layers[layers.length - 1];
}
function seriationOrder(artifacts) {
  /* order by era, then motif popularity proxy (rarity), oldest first */
  return artifacts.slice().sort(function (a, b) {
    return a.eraIndex - b.eraIndex || a.rarity - b.rarity || a.name.localeCompare(b.name);
  });
}

/* ---------- timeline reconstruction & theory scoring ---------- */
function timelinePuzzle(rng, civ, n) {
  var events = civ.chronicle.slice(0, n || 8).map(function (c, i) {
    return { id: i, year: c.year, text: c.text, eraIndex: c.eraIndex, importance: c.importance };
  });
  return { events: shuffle(rng, events), truthOrder: events.map(function (e) { return e.id; }) };
}
function scoreTimeline(puzzle, orderIds) {
  var truthPos = {};
  puzzle.truthOrder.forEach(function (id, i) { truthPos[id] = i; });
  var exact = 0, concordant = 0, pairs = 0;
  orderIds.forEach(function (id, i) { if (truthPos[id] === i) exact++; });
  for (var i = 0; i < orderIds.length; i++) for (var j = i + 1; j < orderIds.length; j++) {
    pairs++; if (truthPos[orderIds[i]] < truthPos[orderIds[j]]) concordant++;
  }
  var tau = pairs ? (2 * concordant / pairs - 1) : 1;
  var pct = Math.round(clamp((tau + 1) / 2, 0, 1) * 100);
  return { exactPositions: exact, total: orderIds.length, kendallTau: Math.round(tau * 1000) / 1000,
    percent: pct, grade: pct >= 95 ? 'S' : pct >= 85 ? 'A' : pct >= 70 ? 'B' : pct >= 50 ? 'C' : 'D',
    reputation: Math.round(pct / 5), coins: pct * 3 };
}
var THEORY_FIELDS = [
  { id: 'fallCause', label: 'Cause of fall', weight: 24, options: FALL_CAUSES },
  { id: 'primaryDomain', label: 'Primary deity domain', weight: 14, options: null },
  { id: 'capitalBiome', label: 'Capital landscape', weight: 10, options: null },
  { id: 'dynastyCount', label: 'Number of dynasties', weight: 12, options: [3,4,5,6,7] },
  { id: 'foundingEra', label: 'Founding era index', weight: 10, options: [0,1,2,3,4,5] },
  { id: 'peakTech', label: 'Peak technology', weight: 12, options: PEAK_TECH },
  { id: 'tradeMaterial', label: 'Key trade material', weight: 8, options: null },
  { id: 'scriptStyle', label: 'Script radical style', weight: 5, options: SCRIPT_STYLES },
  { id: 'burialPractice', label: 'Burial practice', weight: 3, options: BURIAL },
  { id: 'staple', label: 'Staple crop', weight: 2, options: STAPLES }
];
function theoryOptions(civ, fieldId) {
  var f = THEORY_FIELDS.filter(function (x) { return x.id === fieldId; })[0];
  if (!f) return [];
  if (f.options) return f.options.slice();
  if (fieldId === 'primaryDomain') return distinctValues('deities', 1);
  if (fieldId === 'capitalBiome') return distinctValues('sites', 2);
  if (fieldId === 'tradeMaterial') return distinctValues('materials', 1);
  return [];
}
function scoreTheory(civ, theory, evidence) {
  theory = theory || {}; evidence = evidence || {};
  var per = THEORY_FIELDS.map(function (f) {
    var truth = civ.groundTruth[f.id], guess = theory[f.id];
    var score = 0, verdict = 'unanswered';
    if (guess != null && guess !== '') {
      if (String(guess) === String(truth)) { score = f.weight; verdict = 'confirmed by ground truth'; }
      else if (typeof truth === 'number' && Math.abs(Number(guess) - truth) === 1) { score = f.weight * 0.45; verdict = 'off by one'; }
      else verdict = 'refuted (truth: ' + truth + ')';
    }
    return { field: f.id, label: f.label, weight: f.weight, guess: guess, truth: truth, score: Math.round(score * 10) / 10, verdict: verdict };
  });
  var base = per.reduce(function (s, p) { return s + p.score; }, 0);
  var evidenceBonus = Math.min(12, (evidence.artifacts || 0) * 0.35 + (evidence.inscriptions || 0) * 1.4 + (evidence.clues || 0) * 0.8);
  var total = Math.round(clamp(base + evidenceBonus, 0, 112) * 10) / 10;
  var grade = total >= 95 ? 'S — landmark publication' : total >= 80 ? 'A — field-defining' : total >= 65 ? 'B — solid monograph'
    : total >= 50 ? 'C — publishable with revisions' : total >= 35 ? 'D — speculative' : 'F — retracted';
  var claims = sample(rngFor(civ.seed + JSON.stringify(theory)), catalog('claims'), 3)
    .map(function (c) { return { subject: c[0], cause: c[1], text: c[6], priorConfidence: c[3] }; });
  return { perField: per, baseScore: Math.round(base * 10) / 10, evidenceBonus: Math.round(evidenceBonus * 10) / 10,
    total: total, max: 112, grade: grade, reputation: Math.round(total / 2), coins: Math.round(total * 6),
    peerClaims: claims, fictional: true };
}
function matchContract(contractRow, progress) {
  /* contractRow: [client,objective,siteKind,era,reward,rep,days,diff,text]; progress {artifacts,inscriptions,sitesVisited,eraIndex,siteKind} */
  progress = progress || {};
  var need = 2 + contractRow[7] * 2;
  var have = progress.artifacts || 0;
  var eraOk = progress.eraIndex == null || progress.eraIndex === contractRow[3];
  var kindOk = !progress.siteKind || progress.siteKind === contractRow[2];
  return { needArtifacts: need, haveArtifacts: have, eraOk: eraOk, kindOk: kindOk,
    complete: have >= need && eraOk && kindOk,
    progressPct: Math.round(clamp(have / need, 0, 1) * 100),
    rewardCoins: contractRow[4], rewardReputation: contractRow[5] };
}
function offerContracts(rng, n) {
  return sample(rng, catalog('contracts'), n || 5).map(function (c, i) {
    return { id: 'contract-' + i + '-' + hashStr(c[8]).toString(36), client: c[0], objective: c[1], siteKind: c[2],
      eraIndex: c[3], rewardCoins: c[4], reputation: c[5], days: c[6], difficulty: c[7], text: c[8], row: c };
  });
}
function offerSites(rng, n) {
  return sample(rng, catalog('sites'), n || 3).map(function (s, i) {
    return { offerIndex: i, name: s[0], kind: s[1], biome: s[2], eraIndex: s[3], era: ERAS[s[3]].name,
      lat: s[4], lon: s[5], elevationM: s[6], density: s[7], danger: s[8], access: s[9],
      strataCount: s[10], maxDepthM: s[11], preservation: s[12], row: s,
      permitCost: Math.round(60 + s[8] * 45 + (5 - s[9]) * 30 + s[7] * 120) };
  });
}

WB.logic.archaeology = Object.assign(WB.logic.archaeology || {}, {
  ERAS: ERAS, FALL_CAUSES: FALL_CAUSES, PEAK_TECH: PEAK_TECH, BURIAL: BURIAL, STAPLES: STAPLES,
  SCRIPT_STYLES: SCRIPT_STYLES, RARITY_NAMES: RARITY_NAMES, RARITY_MULT: RARITY_MULT,
  DATING_METHODS: DATING_METHODS, THEORY_FIELDS: THEORY_FIELDS, CATALOGS: CATALOGS,
  hashStr: hashStr, mulberry32: mulberry32, rngFor: rngFor, clamp: clamp, pick: pick,
  pickWeighted: pickWeighted, sample: sample, shuffle: shuffle, normText: normText,
  catalog: catalog, catalogStats: catalogStats, catalogSummary: catalogSummary,
  searchCatalog: searchCatalog, searchAllCatalogs: searchAllCatalogs,
  filterArtifacts: filterArtifacts, filterLexicon: filterLexicon, filterSites: filterSites,
  distinctValues: distinctValues,
  generateCivilization: generateCivilization, civSummary: civSummary, clueFor: clueFor,
  generateDynasties: generateDynasties, generatePantheon: generatePantheon, generateLawCode: generateLawCode,
  generateVocabulary: generateVocabulary, simulatePopulation: simulatePopulation, tradeNetwork: tradeNetwork,
  generateInscription: generateInscription, glyphCandidates: glyphCandidates, lookupWord: lookupWord,
  decipherOptions: decipherOptions, scoreDecipherment: scoreDecipherment,
  frequencyAnalysis: frequencyAnalysis, zipfFit: zipfFit,
  provenanceChain: provenanceChain, generateArtifactInstance: generateArtifactInstance,
  artifactValue: artifactValue, bestExhibitFor: bestExhibitFor, collectionStats: collectionStats,
  classifyTypology: classifyTypology, materialInfo: materialInfo, motifInfo: motifInfo, parsedExhibits: parsedExhibits, estimateAge: estimateAge,
  stratigraphyForSite: stratigraphyForSite, layerAtDepth: layerAtDepth, seriationOrder: seriationOrder,
  timelinePuzzle: timelinePuzzle, scoreTimeline: scoreTimeline,
  theoryOptions: theoryOptions, scoreTheory: scoreTheory,
  matchContract: matchContract, offerContracts: offerContracts, offerSites: offerSites
});
})(typeof window !== 'undefined' ? window : globalThis);
