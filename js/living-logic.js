/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   Pure simulation logic: metabolism, DNA traits, evolution, inheritance,
   ecosystem, events, care actions. Headless-testable; no DOM access here.
   Fictional organism 示意/虛構 — not medical, veterinary, or financial advice. */
(function (g) {
  'use strict';
  var WB = g.WB = g.WB || {};
  WB.logic = WB.logic || {};
  var D = WB.dataLiving = WB.dataLiving || {};

  /* ---------------- utilities ---------------- */
  function clamp(v, lo, hi) { v = +v; if (!isFinite(v)) v = lo; return v < lo ? lo : (v > hi ? hi : v); }
  function clamp100(v) { return clamp(v, 0, 100); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function round(v, n) { var m = Math.pow(10, n || 0); return Math.round(v * m) / m; }
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function rngOf(rng) {
    if (typeof rng === 'function') return rng;
    if (typeof rng === 'number') return mulberry32(rng);
    return Math.random;
  }
  function hashStr(s) {
    if (WB.hash) { try { return WB.hash(String(s)) >>> 0; } catch (e) { /* fall through */ } }
    var h = 2166136261, str = String(s);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function pick(rng, arr) { return arr[Math.floor(rng() * arr.length) % arr.length]; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function fill(text, state) {
    return String(text || '')
      .replace(/\{name\}/g, state && state.name ? state.name : 'the organism')
      .replace(/\{day\}/g, String(state ? Math.floor(state.ageDays || 0) + 1 : 1))
      .replace(/\{biome\}/g, state && state.biomeId ? state.biomeId.replace(/-/g, ' ') : 'habitat');
  }

  var STAT_KEYS = ['satiety', 'energy', 'mood', 'health', 'hygiene', 'bond',
    'intelligence', 'strength', 'agility', 'creativity', 'discipline', 'curiosity'];
  var STAGE_ORDER = ['egg', 'hatchling', 'juvenile', 'adolescent', 'adult', 'elder', 'transcendent'];
  var SEASONS = ['spring', 'summer', 'autumn', 'winter'];

  /* ---------------- catalog indexes (built once, lazily) ---------------- */
  var IDX = null;
  function index() {
    if (IDX) return IDX;
    IDX = { byId: {}, speciesByFamily: {}, traitsByCat: {}, formsByFamily: {},
      foodsByDiet: {}, ecoByBiome: {}, ecoByRole: {}, eventsByCat: {},
      lessonsBySubject: {}, illnessesByCat: {}, gamesByType: {} };
    Object.keys(D).forEach(function (kind) {
      (D[kind] || []).forEach(function (item) { if (item && item.id) IDX.byId[item.id] = item; });
    });
    (D.species || []).forEach(function (s) { (IDX.speciesByFamily[s.family] = IDX.speciesByFamily[s.family] || []).push(s); });
    (D.traits || []).forEach(function (t) { (IDX.traitsByCat[t.cat] = IDX.traitsByCat[t.cat] || []).push(t); });
    (D.forms || []).forEach(function (f) { (IDX.formsByFamily[f.family] = IDX.formsByFamily[f.family] || []).push(f); });
    (D.foods || []).forEach(function (f) { (IDX.foodsByDiet[f.diet] = IDX.foodsByDiet[f.diet] || []).push(f); });
    (D.eco || []).forEach(function (e) {
      (IDX.ecoByBiome[e.biome] = IDX.ecoByBiome[e.biome] || []).push(e);
      (IDX.ecoByRole[e.role] = IDX.ecoByRole[e.role] || []).push(e);
    });
    (D.events || []).forEach(function (e) { (IDX.eventsByCat[e.cat] = IDX.eventsByCat[e.cat] || []).push(e); });
    (D.lessons || []).forEach(function (l) { (IDX.lessonsBySubject[l.subject] = IDX.lessonsBySubject[l.subject] || []).push(l); });
    (D.illnesses || []).forEach(function (i) { (IDX.illnessesByCat[i.cat] = IDX.illnessesByCat[i.cat] || []).push(i); });
    (D.games || []).forEach(function (gm) { (IDX.gamesByType[gm.type] = IDX.gamesByType[gm.type] || []).push(gm); });
    return IDX;
  }
  function byId(id) { return index().byId[id] || null; }
  function catalogStats() {
    var out = {}, total = 0;
    Object.keys(D).forEach(function (k) { out[k] = (D[k] || []).length; total += out[k]; });
    out.total = total;
    return out;
  }
  /* Generic catalog search consumed by the UI browser for every catalog. */
  function searchCatalog(kind, query, filters, limit) {
    var arr = D[kind] || [], q = String(query || '').toLowerCase(), out = [];
    filters = filters || {};
    for (var i = 0; i < arr.length && out.length < (limit || 60); i++) {
      var it = arr[i], ok = true;
      Object.keys(filters).forEach(function (k) {
        if (filters[k] != null && filters[k] !== '' && String(it[k]) !== String(filters[k])) ok = false;
      });
      if (!ok) continue;
      if (q) {
        var hay = [it.name, it.id, it.family, it.cat, it.diet, it.habitat, it.role, it.subject, it.type, it.desc, it.latin]
          .filter(Boolean).join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) continue;
      }
      out.push(it);
    }
    return out;
  }

  /* ---------------- DNA ---------------- */
  function normalizeDna(dna, seedText) {
    var out = [], i;
    if (Array.isArray(dna)) {
      for (i = 0; i < dna.length; i++) out.push(clamp(Math.round(+dna[i] || 0), 0, 255));
    }
    var rng = mulberry32(hashStr(seedText || 'living-seed'));
    while (out.length < 64) out.push(Math.floor(rng() * 256));
    return out.slice(0, 256);
  }
  function dnaFingerprint(dna) {
    var h = 2166136261;
    (dna || []).forEach(function (b) { h ^= b & 255; h = Math.imul(h, 16777619); });
    return ('0000000' + (h >>> 0).toString(16)).slice(-8).toUpperCase();
  }
  function speciesForDna(dna) {
    var sp = D.species || [];
    if (!sp.length) return null;
    var d = normalizeDna(dna);
    /* Family is strongly heritable (first bytes), species within family finer. */
    var families = Object.keys(index().speciesByFamily);
    var fam = families[(d[0] * 256 + d[1]) % families.length];
    var list = index().speciesByFamily[fam];
    return list[(d[2] * 256 + d[3]) % list.length];
  }
  var RARITY_W = { common: 1, uncommon: 1.35, rare: 1.8, epic: 2.5, legendary: 3.6 };
  /* Derive expressed traits from DNA. Two alleles per locus (offset by half
     the genome); dominance mode decides how alleles combine. The strongest
     48 expressed traits are "active" and drive stat modifiers. */
  function deriveTraits(dna, species, limit) {
    var d = normalizeDna(dna), half = Math.floor(d.length / 2), expressed = [];
    var affinity = (species && species.affinity) || [];
    (D.traits || []).forEach(function (t) {
      var a = d[t.locus % d.length], b = d[(t.locus + half) % d.length], v;
      if (t.dominance === 'dominant') v = Math.max(a, b);
      else if (t.dominance === 'recessive') v = Math.min(a, b);
      else if (t.dominance === 'epistatic') v = (a >= t.threshold && b < 128) ? a : Math.min(a, b);
      else v = (a + b) / 2; /* codominant */
      if (v >= t.threshold) {
        var strength = clamp((v - t.threshold) / Math.max(1, 255 - t.threshold), 0.05, 1);
        var score = strength * (RARITY_W[t.rarity] || 1) * (affinity.indexOf(t.cat) >= 0 ? 1.6 : 1);
        expressed.push({ id: t.id, name: t.name, cat: t.cat, rarity: t.rarity,
          strength: round(strength, 3), score: round(score, 3), effects: t.effects });
      }
    });
    expressed.sort(function (x, y) { return y.score - x.score; });
    var active = expressed.slice(0, limit || 48), byCat = {};
    expressed.forEach(function (t) { byCat[t.cat] = (byCat[t.cat] || 0) + 1; });
    return { active: active, totalExpressed: expressed.length, byCat: byCat };
  }
  function traitModifiers(activeTraits) {
    var mods = {};
    STAT_KEYS.forEach(function (k) { mods[k] = 0; });
    (activeTraits || []).forEach(function (t) {
      Object.keys(t.effects || {}).forEach(function (k) {
        if (mods[k] != null) mods[k] += t.effects[k] * (t.strength || 0.5);
      });
    });
    Object.keys(mods).forEach(function (k) { mods[k] = round(clamp(mods[k], -0.6, 0.9), 3); });
    return mods;
  }
  /* Phenotype: the creature's visible form, fully derived from DNA+species. */
  function derivePhenotype(dna, species, form, state) {
    var d = normalizeDna(dna);
    species = species || speciesForDna(d);
    var look = (species && species.look) || { hue: 140, sat: 55, light: 55, pattern: 'spots', appendage: 'ears', eyes: 2, legs: 4 };
    var branchHue = { verdant: 0, ember: -55, tidal: 55, lunar: 130 };
    var bh = form && branchHue[form.branch] != null ? branchHue[form.branch] : 0;
    var wither = state ? clamp(state.wither || 0, 0, 1) : 0;
    var health = state && state.stats ? state.stats.health : 100;
    var hue = ((look.hue + (d[4] - 128) / 4 + bh) % 360 + 360) % 360;
    var sat = clamp(look.sat + (d[5] - 128) / 6, 12, 92) * (1 - wither * 0.75) * (0.55 + health / 220);
    var light = clamp(look.light + (d[6] - 128) / 8, 24, 74);
    var patterns = ['spots', 'stripes', 'rings', 'speckles', 'gradient', 'patches', 'chevrons', 'rosettes', 'bands', 'plain', 'marbled', 'constellation'];
    var appendages = ['horns', 'antennae', 'fins', 'wings', 'ears', 'crest', 'tail-plume', 'whiskers', 'frill', 'antlers', 'spines', 'none'];
    return {
      hue: round(hue, 1), sat: round(sat, 1), light: round(light, 1),
      bellyHue: round((hue + 38 + d[7] / 4) % 360, 1),
      accentHue: round((hue + 150 + d[8] / 3) % 360, 1),
      pattern: d[9] > 205 ? patterns[d[10] % patterns.length] : look.pattern,
      appendage: d[11] > 218 ? appendages[d[12] % appendages.length] : look.appendage,
      eyes: look.eyes, legs: look.legs,
      roundness: round(0.72 + d[13] / 255 * 0.55, 3),
      headSize: round(0.34 + d[14] / 255 * 0.3, 3),
      earSize: round(0.5 + d[15] / 255, 3),
      tailLength: round(0.3 + d[16] / 255 * 1.1, 3),
      spotCount: 4 + (d[17] % 26),
      glow: round(clamp((form && form.bonus ? form.bonus.glow : 0) + (d[18] > 225 ? 0.35 : 0), 0, 1), 3),
      scale: form && form.bonus ? form.bonus.scale : 1,
      droop: round(wither, 3),
      fingerprint: dnaFingerprint(d)
    };
  }

  /* ---------------- state ---------------- */
  function stageForAge(ageDays) {
    var stages = D.stages || [], cur = 'egg';
    stages.forEach(function (s) { if (ageDays >= s.minAgeDays) cur = s.id; });
    return cur;
  }
  function formFor(state) { return byId(state.formId); }
  function baseFormFor(species, stage) {
    var list = (index().formsByFamily[species.family] || []).filter(function (f) { return f.stage === stage; });
    return list[0] || null;
  }
  function initEcosystem(biomeId, rng, count) {
    rng = rngOf(rng);
    var pool = (index().ecoByBiome[biomeId] || []).slice();
    if (pool.length < 12) pool = pool.concat(D.eco || []);
    var pops = {}, chosen = [], guard = 0;
    /* Guarantee trophic coverage: plants, herbivores, a predator, helpers. */
    ['plant', 'plant', 'plant', 'herbivore', 'herbivore', 'predator', 'pollinator', 'decomposer', 'fungus', 'symbiont']
      .forEach(function (role) {
        var cands = pool.filter(function (e) { return e.role === role && !pops[e.id]; });
        if (cands.length) { var e = pick(rng, cands); pops[e.id] = Math.round(e.pop.base * (0.5 + rng())); chosen.push(e.id); }
      });
    while (chosen.length < (count || 24) && guard++ < 400) {
      var e2 = pick(rng, pool);
      if (!pops[e2.id]) { pops[e2.id] = Math.round(e2.pop.base * (0.4 + rng())); chosen.push(e2.id); }
    }
    return { biomeId: biomeId, pops: pops, day: 0, diversity: 0, stability: 1 };
  }
  function defaultState(opts) {
    opts = opts || {};
    var rng = rngOf(opts.rng);
    var dna = normalizeDna(opts.dna, opts.seed || 'living');
    var species = opts.speciesId ? byId(opts.speciesId) : speciesForDna(dna);
    var nameEntry = pick(rng, D.names || [{ name: 'Mochi' }]);
    var biomeId = opts.biomeId || species.habitat;
    var form = baseFormFor(species, 'hatchling') || baseFormFor(species, 'egg');
    var traits = deriveTraits(dna, species);
    var now = opts.now || Date.now();
    var st = {
      version: 1, name: opts.name || nameEntry.name, nameMeaning: nameEntry.meaning || '',
      speciesId: species.id, formId: form ? form.id : null, stage: form ? form.stage : 'hatchling',
      dna: dna, traitIds: traits.active.map(function (t) { return t.id; }),
      bornAt: now, ageDays: 0, hour: 9, generation: opts.generation || 1,
      parents: opts.parents || [], offspring: [], lineage: [],
      stats: { satiety: 72, energy: 80, mood: 68, health: 88, hygiene: 82, bond: 24,
        intelligence: 22, strength: 20, agility: 24, creativity: 26, discipline: 18, curiosity: 42 },
      weight: round(0.4 + species.size * 0.5, 2), height: round(12 + species.size * 8, 1),
      xp: 0, level: 1, coins: 60, asleep: false, wither: 0, dormant: false,
      biomeId: biomeId, illness: null, mutations: 0, neglectHours: 0,
      inventory: { foods: {}, toys: [], medicines: {} },
      journal: [], actions: {}, achievements: [], lessonsDone: [], gamesPlayed: 0,
      eco: initEcosystem(biomeId, rng, 24),
      lastTickAt: now, lastVisitAt: now, createdAt: now
    };
    /* Starter pantry: three foods matching its diet, one toy. */
    var dietFoods = index().foodsByDiet[species.diet] || D.foods || [];
    for (var i = 0; i < 3 && dietFoods.length; i++) {
      var f = dietFoods[Math.floor(rng() * dietFoods.length)];
      st.inventory.foods[f.id] = (st.inventory.foods[f.id] || 0) + 2;
    }
    if ((D.toys || []).length) st.inventory.toys.push(pick(rng, D.toys).id);
    addJournal(st, 'birth', rng, st.name + ' (' + species.name + ', ' + species.latin + ') opened its eyes in the ' +
      biomeId.replace(/-/g, ' ') + '. DNA fingerprint ' + dnaFingerprint(dna) + '.');
    return st;
  }
  function normalizeState(raw, opts) {
    if (!raw || typeof raw !== 'object' || !raw.speciesId || !byId(raw.speciesId)) return defaultState(opts);
    var st = clone(raw), fresh = defaultState(Object.assign({}, opts, { dna: st.dna, speciesId: st.speciesId, name: st.name }));
    Object.keys(fresh).forEach(function (k) { if (st[k] == null) st[k] = fresh[k]; });
    STAT_KEYS.forEach(function (k) { st.stats[k] = clamp100(st.stats[k] == null ? fresh.stats[k] : st.stats[k]); });
    st.dna = normalizeDna(st.dna);
    st.ageDays = Math.max(0, +st.ageDays || 0);
    st.hour = ((+st.hour || 9) % 24 + 24) % 24;
    st.wither = clamp(st.wither || 0, 0, 1);
    if (!st.eco || !st.eco.pops) st.eco = initEcosystem(st.biomeId, rngOf(opts && opts.rng), 24);
    return st;
  }
  function refreshTraits(state) {
    var species = byId(state.speciesId);
    var derived = deriveTraits(state.dna, species);
    state.traitIds = derived.active.map(function (t) { return t.id; });
    state._traitCache = derived;
    return derived;
  }
  function activeTraits(state) {
    if (!state._traitCache) refreshTraits(state);
    return state._traitCache.active;
  }
  function modifiers(state) { return traitModifiers(activeTraits(state)); }
  function addJournal(state, kind, rng, text) {
    var entry = { t: Date.now(), day: Math.floor(state.ageDays || 0) + 1, kind: kind,
      text: text || fill(pick(rngOf(rng), D.journalTemplates || [{ text: '{name} rested.' }]).text, state) };
    state.journal = state.journal || [];
    state.journal.push(entry);
    if (state.journal.length > 400) state.journal = state.journal.slice(-400);
    return entry;
  }
  function gainXp(state, amount) {
    state.xp = Math.max(0, (state.xp || 0) + amount);
    var lvl = 1 + Math.floor(Math.sqrt(state.xp / 60));
    var leveled = lvl > state.level;
    state.level = lvl;
    return leveled;
  }
  function applyEffects(state, effects, scale) {
    scale = scale == null ? 1 : scale;
    var deltas = {};
    Object.keys(effects || {}).forEach(function (k) {
      var v = effects[k] * scale;
      if (k === 'xp') { gainXp(state, Math.max(0, v)); deltas.xp = round(v, 1); }
      else if (k === 'coins') { state.coins = Math.max(0, state.coins + v); deltas.coins = round(v, 1); }
      else if (STAT_KEYS.indexOf(k) >= 0) {
        var before = state.stats[k];
        /* Diminishing returns near the ceiling, sharper pain near the floor. */
        var eff = v > 0 ? v * (1 - before / 160) : v * (1.25 - before / 200);
        state.stats[k] = clamp100(before + eff);
        deltas[k] = round(state.stats[k] - before, 1);
      }
    });
    return deltas;
  }

  /* ---------------- environment ---------------- */
  function seasonForDay(day) { return SEASONS[Math.floor(((day % 360) + 360) % 360 / 90) % 4]; }
  function weatherForDay(day, biomeId) {
    var list = D.weather || [];
    if (!list.length) return { id: 'wx-clear', name: 'Clear', tempDelta: 0, mood: 0, energy: 0, rain: 0 };
    var season = seasonForDay(day);
    var seasonal = list.filter(function (w) { return w.name.toLowerCase().indexOf(season) >= 0; });
    var pool = seasonal.length ? seasonal : list;
    return pool[hashStr(biomeId + ':' + Math.floor(day)) % pool.length];
  }
  function biomeOf(state) { return byId(state.biomeId) || (D.biomes || [])[0] || { temp: 20, humidity: 50, fertility: 0.8, hue: 120 }; }
  function circadian(hour, dna) {
    /* Sleepiness 0..1: peaks in deep night, dips mid-morning; DNA shifts phase. */
    var phase = dna ? (dna[20] - 128) / 64 : 0;
    var h = ((hour + phase) % 24 + 24) % 24;
    var night = Math.exp(-Math.pow(h - 3, 2) / 10) + Math.exp(-Math.pow(h - 27, 2) / 10);
    var siesta = 0.35 * Math.exp(-Math.pow(h - 14, 2) / 3);
    return clamp(night + siesta, 0, 1);
  }
  function isNight(hour) { return hour < 6 || hour >= 19; }

  /* ---------------- metabolism ---------------- */
  function metabolismRates(state, env) {
    env = env || {};
    var species = byId(state.speciesId) || { stats: { met: 1, app: 1, life: 60, grow: 1, social: 0.5, tempMin: 5, tempMax: 30 } };
    var mods = modifiers(state);
    var stageIdx = Math.max(0, STAGE_ORDER.indexOf(state.stage));
    var stageMet = [0.25, 1.25, 1.15, 1.0, 0.9, 0.7, 0.55][stageIdx];
    var biome = biomeOf(state);
    var weather = env.weather || weatherForDay(state.ageDays, state.biomeId);
    var temp = (env.temp != null ? env.temp : biome.temp + weather.tempDelta);
    var tempStress = temp < species.stats.tempMin ? (species.stats.tempMin - temp) / 18
      : temp > species.stats.tempMax ? (temp - species.stats.tempMax) / 18 : 0;
    var activity = env.activity == null ? 0.45 : clamp(env.activity, 0, 1);
    var asleepFactor = state.asleep ? 0.38 : 1;
    var ill = state.illness ? byId(state.illness.id) : null;
    var appetite = species.stats.app * (ill && ill.effects ? ill.effects.appetite : 1);
    return {
      temp: temp, tempStress: round(tempStress, 3), weather: weather,
      satietyPerHour: -(1.15 * species.stats.met * stageMet * appetite * asleepFactor *
        (1 + activity * 0.7) * (1 - mods.satiety * 0.5)),
      energyPerHour: state.asleep ? (7.5 * (1 + mods.energy * 0.6))
        : -(2.6 * stageMet * (0.55 + activity) * (1 - mods.energy * 0.45)),
      hygienePerHour: -(0.17 + activity * 0.16 + weather.rain * 0.14) * (1 - mods.hygiene * 0.4),
      bondPerHour: env.attended ? 0.012 : -(0.008 + species.stats.social * 0.022) * (env.neglect ? 5 : 1) * (1 - mods.bond * 0.4),
      growthPerDay: species.stats.grow * [0.4, 1.6, 1.25, 0.8, 0.25, 0.05, 0.1][stageIdx],
      healthRegenPerHour: (state.stats.satiety > 35 && state.stats.energy > 25 && !ill)
        ? 0.55 * (1 + mods.health) : 0,
      lifespanDays: species.stats.life * 6 * (1 + mods.health * 0.35)
    };
  }
  function needsReport(state) {
    var s = state.stats, warnings = [];
    if (state.dormant) warnings.push({ level: 'critical', text: state.name + ' is dormant and withered — feed, warm, and revive it.' });
    if (s.satiety < 18) warnings.push({ level: 'critical', text: 'Starving: satiety critically low.' });
    else if (s.satiety < 38) warnings.push({ level: 'warn', text: 'Hungry: time for a meal.' });
    if (s.energy < 15) warnings.push({ level: 'critical', text: 'Exhausted: needs sleep now.' });
    else if (s.energy < 32) warnings.push({ level: 'warn', text: 'Sleepy: energy running low.' });
    if (s.health < 30) warnings.push({ level: 'critical', text: 'Health is failing.' });
    else if (s.health < 55) warnings.push({ level: 'warn', text: 'Health is fragile.' });
    if (s.hygiene < 30) warnings.push({ level: 'warn', text: 'Dirty: a wash would lift mood and health.' });
    if (s.mood < 28) warnings.push({ level: 'warn', text: 'Unhappy: play, company, or a favorite food.' });
    if (s.bond < 20) warnings.push({ level: 'info', text: 'Bond is thin: visit, pet, and play together.' });
    if (state.illness) { var ill = byId(state.illness.id); warnings.push({ level: 'warn', text: 'Ill: ' + (ill ? ill.name : 'unknown') + ' (' + state.illness.daysLeft + 'd left).' }); }
    if (state.wither > 0.45) warnings.push({ level: 'warn', text: 'Withered from neglect — colors and posture will recover with care.' });
    var care = round((s.satiety + s.energy + s.mood + s.health + s.hygiene + s.bond) / 6, 1);
    var species = byId(state.speciesId);
    return { warnings: warnings, careScore: care,
      happiness: round(clamp(s.mood * 0.5 + s.bond * 0.25 + s.health * 0.25 - state.wither * 22, 0, 100), 1),
      ageStage: state.stage, lifespanFraction: species ? round(clamp(state.ageDays / (species.stats.life * 6), 0, 1), 3) : 0 };
  }

  /* ---------------- ecosystem simulation ---------------- */
  function ecosystemSummary(state) {
    var eco = state.eco, byRole = {}, total = 0, speciesCount = 0;
    Object.keys(eco.pops).forEach(function (id) {
      var e = byId(id), pop = eco.pops[id];
      if (!e || pop <= 0) return;
      byRole[e.role] = (byRole[e.role] || 0) + pop;
      total += pop; speciesCount++;
    });
    var shannon = 0;
    Object.keys(eco.pops).forEach(function (id) {
      var p = total ? eco.pops[id] / total : 0;
      if (p > 0) shannon -= p * Math.log(p);
    });
    return { byRole: byRole, total: Math.round(total), speciesCount: speciesCount,
      diversity: round(shannon, 3), stability: round(eco.stability == null ? 1 : eco.stability, 3) };
  }
  /* One ecosystem day: logistic growth, trophic predation, pollination and
     decomposition feedbacks, seasonal peaks, immigration from the catalog.
     Returns the feedback the organism feels (forage food, mood, health). */
  function tickEcosystem(state, days, rng) {
    rng = rngOf(rng);
    var eco = state.eco, biome = biomeOf(state), feedback = { food: 0, mood: 0, health: 0, notes: [] };
    for (var d = 0; d < days; d++) {
      eco.day++;
      var season = seasonForDay(state.ageDays + d);
      var weather = weatherForDay(state.ageDays + d, state.biomeId);
      var rolePop = ecosystemSummary(state).byRole;
      var plantPop = rolePop.plant || 0, herbPop = rolePop.herbivore || 0;
      var predPop = rolePop.predator || 0, pollPop = rolePop.pollinator || 0;
      var decompPop = rolePop.decomposer || 0, fungusPop = rolePop.fungus || 0;
      Object.keys(eco.pops).forEach(function (id) {
        var e = byId(id); if (!e) return;
        var pop = eco.pops[id];
        var seasonBoost = e.pop.seasonPeak === season ? 1.45 : 0.82;
        var rainBoost = e.role === 'plant' || e.role === 'fungus' ? 0.75 + weather.rain * 0.7 : 1;
        var carrying = e.pop.carrying * biome.fertility * seasonBoost;
        var growth = e.pop.growth * 0.38 * pop * clamp(1 - pop / Math.max(10, carrying), -0.45, 1) * rainBoost;
        var loss = 0;
        if (e.role === 'plant') {
          growth *= 1 + Math.min(0.8, pollPop / 900);            /* pollination */
          loss = pop * Math.min(0.07, herbPop / 11000);           /* grazing */
        } else if (e.role === 'herbivore') {
          growth *= clamp(plantPop / 2200, 0.45, 1.4);           /* forage limit */
          loss = pop * Math.min(0.09, predPop / 7000);            /* predation */
        } else if (e.role === 'predator') {
          growth *= clamp(herbPop / 2200, 0.2, 1.1);
          loss = pop * 0.02;
        } else if (e.role === 'pollinator') {
          growth *= clamp(plantPop / 3000, 0.3, 1.4);
        } else if (e.role === 'decomposer' || e.role === 'fungus') {
          growth *= 0.7 + Math.min(0.9, (decompPop + fungusPop) / 2400);
        }
        pop = pop + growth - loss + (rng() - 0.5) * pop * 0.02;
        if (pop < 1) {
          delete eco.pops[id];
          feedback.notes.push(e.name + ' vanished from the ' + state.biomeId.replace(/-/g, ' ') + '.');
        } else eco.pops[id] = round(pop, 1);
      });
      /* Immigration: a catalog species from this biome may arrive. */
      if (rng() < 0.16) {
        var pool = index().ecoByBiome[state.biomeId] || D.eco || [];
        var immigrant = pick(rng, pool);
        if (immigrant && !eco.pops[immigrant.id]) {
          eco.pops[immigrant.id] = Math.round(immigrant.pop.base * 0.3);
          feedback.notes.push(immigrant.name + ' (' + immigrant.role + ') arrived in the ecosystem.');
        }
      }
      var summary = ecosystemSummary(state);
      eco.diversity = summary.diversity;
      eco.stability = clamp(1 - Math.abs((summary.total ? (summary.byRole.plant || 0) / summary.total : 0) - 0.34) * 1.7, 0.1, 1);
      feedback.food += clamp(((summary.byRole.plant || 0) - 900) / 2600, -0.7, 1.4);
      feedback.mood += clamp(summary.diversity - 2.1, -0.8, 1.1);
      feedback.health += clamp(((summary.byRole.decomposer || 0) + (summary.byRole.fungus || 0)) / 1600 - 0.35, -0.5, 0.8);
    }
    feedback.food = round(feedback.food, 2); feedback.mood = round(feedback.mood, 2);
    feedback.health = round(feedback.health, 2);
    return feedback;
  }

  /* ---------------- events & illness ---------------- */
  function eligibleEvents(state) {
    var season = seasonForDay(state.ageDays), stageIdx = STAGE_ORDER.indexOf(state.stage);
    return (D.events || []).filter(function (e) {
      return STAGE_ORDER.indexOf(e.minStage) <= stageIdx &&
        (e.season === 'any' || e.season === season) &&
        state.stats.mood >= e.cond.moodMin && state.stats.mood <= e.cond.moodMax &&
        state.stats.health >= e.cond.healthMin && state.ageDays >= e.cond.ageMin;
    });
  }
  function pickEvent(state, rng, cat) {
    rng = rngOf(rng);
    var pool = eligibleEvents(state);
    if (cat) pool = pool.filter(function (e) { return e.cat === cat; });
    if (!pool.length) return null;
    var totalW = pool.reduce(function (a, e) { return a + e.weight; }, 0), roll = rng() * totalW;
    for (var i = 0; i < pool.length; i++) { roll -= pool[i].weight; if (roll <= 0) return pool[i]; }
    return pool[pool.length - 1];
  }
  function applyEvent(state, event, rng) {
    if (!event) return null;
    var deltas = applyEffects(state, event.effects, 0.6);
    var text = fill(event.text, state);
    addJournal(state, 'event:' + event.cat, rng, text);
    return { event: event, text: text, deltas: deltas };
  }
  function maybeContractIllness(state, rng, env) {
    rng = rngOf(rng); env = env || {};
    if (state.illness || state.dormant) return null;
    var mods = modifiers(state);
    var risk = 0.012 + (state.stats.hygiene < 35 ? 0.03 : 0) + (state.stats.health < 45 ? 0.025 : 0) +
      (env.tempStress || 0) * 0.05 - Math.max(0, mods.health) * 0.02;
    if (rng() > clamp(risk, 0.001, 0.16)) return null;
    var ill = pick(rng, D.illnesses || []);
    if (!ill) return null;
    state.illness = { id: ill.id, daysLeft: ill.durationDays, sinceDay: Math.floor(state.ageDays) };
    addJournal(state, 'illness', rng, state.name + ' came down with ' + ill.name + '. Rest and the right remedy will help.');
    return ill;
  }
  function dream(state, rng) {
    var d = pick(rngOf(rng), D.dreams || [{ text: '{name} dreamed quietly.', mood: 2, energy: 2 }]);
    applyEffects(state, { mood: d.mood, energy: d.energy }, 1);
    var text = fill(d.text, state);
    addJournal(state, 'dream', rng, text);
    return text;
  }

  /* ---------------- core tick ---------------- */
  /* Advance simulated time. dtHours may span an absence; substeps hourly,
     ecosystem + events resolve daily. env: {activity, neglect, temp, rng}. */
  function tick(state, dtHours, env) {
    env = env || {};
    var rng = rngOf(env.rng);
    var report = { hours: dtHours, events: [], journal: [], evolved: null, becameDormant: false, woke: false, slept: false };
    if (!(dtHours > 0)) return report;
    var remaining = Math.min(dtHours, 24 * 400); /* hard cap: ~13 months per call */
    var journalBefore = state.journal.length;
    while (remaining > 0) {
      var step = Math.min(1, remaining);
      remaining -= step;
      var prevDay = Math.floor(state.ageDays);
      state.ageDays += step / 24;
      state.hour = (state.hour + step) % 24;
      var rates = metabolismRates(state, env);
      var s = state.stats;
      /* Sleep cycle: circadian pressure + exhaustion vs. restedness. */
      var sleepy = circadian(state.hour, state.dna);
      if (!state.asleep && (s.energy < 12 || (sleepy > 0.72 && s.energy < 46))) {
        state.asleep = true; report.slept = true;
        if (rng() < 0.6) dream(state, rng);
      } else if (state.asleep && s.energy > 92 && sleepy < 0.55) {
        state.asleep = false; report.woke = true;
      }
      s.satiety = clamp100(s.satiety + rates.satietyPerHour * step);
      s.energy = clamp100(s.energy + rates.energyPerHour * step);
      s.hygiene = clamp100(s.hygiene + rates.hygienePerHour * step);
      s.bond = clamp100(s.bond + rates.bondPerHour * step);
      /* Mood drifts toward a needs-based equilibrium. */
      var equilibrium = clamp(14 + s.satiety * 0.26 + s.energy * 0.2 + s.health * 0.24 +
        s.hygiene * 0.12 + s.bond * 0.24 - state.wither * 26 - (state.illness ? 14 : 0), 2, 98);
      s.mood = clamp100(s.mood + (equilibrium - s.mood) * 0.055 * step + rates.weather.mood * 0.02 * step);
      /* Health: regeneration vs. starvation / exhaustion / illness / climate. */
      var healthDelta = rates.healthRegenPerHour;
      if (s.satiety <= 2) healthDelta -= 1.15;
      else if (s.satiety < 18) healthDelta -= 0.4;
      if (s.energy <= 2 && !state.asleep) healthDelta -= 0.55;
      if (s.hygiene < 22) healthDelta -= 0.22;
      healthDelta -= rates.tempStress * 0.8;
      var ill = state.illness ? byId(state.illness.id) : null;
      if (ill) healthDelta += (ill.effects.health / Math.max(1, ill.durationDays * 24)) * 2.2;
      s.health = clamp100(s.health + healthDelta * step);
      /* Wither: neglect + poor condition visibly withers; care restores. */
      var witherTarget = env.neglect ? clamp(0.25 + (100 - s.health) / 130 + (100 - s.satiety) / 220, 0, 1)
        : clamp((42 - s.health) / 90 + (30 - s.satiety) / 160, 0, 0.75);
      state.wither = clamp(state.wither + (witherTarget - state.wither) * (env.neglect ? 0.012 : 0.03) * step, 0, 1);
      if (s.health <= 0.5 && !state.dormant) {
        state.dormant = true; report.becameDormant = true;
        addJournal(state, 'dormant', rng, state.name + ' curled into dormancy, withered but alive. It waits for care.');
      }
      if (state.dormant && s.health > 26 && s.satiety > 30) {
        state.dormant = false;
        addJournal(state, 'revive', rng, state.name + ' stirred, uncurled, and blinked at the light again.');
      }
      /* Daily resolution. */
      if (Math.floor(state.ageDays) > prevDay) {
        var fb = tickEcosystem(state, 1, rng);
        if (!env.neglect) applyEffects(state, { satiety: fb.food * 2.2, mood: fb.mood * 1.6, health: fb.health * 1.2 }, 1);
        fb.notes.slice(0, 2).forEach(function (n) { addJournal(state, 'ecosystem', rng, n); });
        var species = byId(state.speciesId);
        var growth = rates.growthPerDay * (0.35 + s.satiety / 130) * (state.dormant ? 0.1 : 1);
        state.weight = round(Math.max(0.15, state.weight + growth * 0.06 * (species ? species.size : 1) +
          (s.satiety > 86 ? 0.03 : s.satiety < 16 ? -0.05 : 0)), 3);
        state.height = round(state.height + growth * 0.55, 2);
        gainXp(state, 4 + Math.round(s.curiosity / 18));
        if (state.illness) {
          state.illness.daysLeft -= 1;
          if (state.illness.daysLeft <= 0) {
            addJournal(state, 'recovery', rng, state.name + ' shook off its illness and ate with appetite.');
            state.illness = null;
          }
        } else maybeContractIllness(state, rng, rates);
        if (!env.neglect && rng() < 0.55) {
          var ev = applyEvent(state, pickEvent(state, rng), rng);
          if (ev) report.events.push(ev.text);
        }
        var ready = evolutionReadiness(state).filter(function (r) { return r.ready; });
        if (ready.length && !report.evolved) report.evolved = ready[0].form;
        checkAchievements(state, rng);
      }
    }
    state.lastTickAt = Date.now();
    report.journal = state.journal.slice(journalBefore).map(function (j) { return j.text; });
    return report;
  }
  /* Time away: the organism lives on without you — and withers. Effective
     simulation caps at 45 days so a long absence is survivable but costly. */
  function applyNeglect(state, hoursAway, rng) {
    rng = rngOf(rng);
    var effective = clamp(hoursAway, 0, 24 * 45);
    state.neglectHours = (state.neglectHours || 0) + hoursAway;
    var before = { health: state.stats.health, mood: state.stats.mood, bond: state.stats.bond, wither: state.wither };
    var report = tick(state, effective, { neglect: true, activity: 0.18, rng: rng });
    if (hoursAway >= 6) {
      var days = round(hoursAway / 24, 1);
      addJournal(state, 'neglect', rng, 'You were away ' + days + ' day(s). ' + state.name +
        (state.dormant ? ' withered into dormancy, waiting.' :
          state.wither > 0.4 ? ' withered noticeably and missed you.' : ' managed, but kept watching the door.'));
    }
    report.neglect = { hoursAway: hoursAway, effectiveHours: effective, before: before,
      after: { health: state.stats.health, mood: state.stats.mood, bond: state.stats.bond, wither: state.wither } };
    return report;
  }

  /* ---------------- evolution ---------------- */
  function nextForms(state) {
    var form = formFor(state);
    if (form && form.next && form.next.length) return form.next.map(byId).filter(Boolean);
    var species = byId(state.speciesId);
    if (!species) return [];
    var idx = STAGE_ORDER.indexOf(state.stage);
    if (idx < 0 || idx >= STAGE_ORDER.length - 1) return [];
    return (index().formsByFamily[species.family] || []).filter(function (f) { return f.stage === STAGE_ORDER[idx + 1]; });
  }
  function evolutionReadiness(state) {
    return nextForms(state).map(function (form) {
      var req = form.req, checks = [
        { key: 'ageDays', label: 'Age ' + req.ageDays + 'd', have: Math.floor(state.ageDays), need: req.ageDays, ok: state.ageDays >= req.ageDays },
        { key: 'xp', label: 'XP ' + req.xp, have: Math.floor(state.xp), need: req.xp, ok: state.xp >= req.xp },
        { key: 'bond', label: 'Bond ' + req.bond, have: Math.floor(state.stats.bond), need: req.bond, ok: state.stats.bond >= req.bond },
        { key: 'stat', label: req.stat + ' ' + req.statMin, have: Math.floor(state.stats[req.stat] || 0), need: req.statMin, ok: (state.stats[req.stat] || 0) >= req.statMin }
      ];
      var score = checks.reduce(function (a, c) { return a + clamp(c.have / Math.max(1, c.need), 0, 1); }, 0) / checks.length;
      return { form: form, checks: checks, ready: checks.every(function (c) { return c.ok; }), score: round(score, 3) };
    }).sort(function (a, b) { return b.score - a.score; });
  }
  function evolve(state, formId, rng) {
    var readiness = evolutionReadiness(state);
    var chosen = formId ? readiness.filter(function (r) { return r.form.id === formId; })[0]
      : readiness.filter(function (r) { return r.ready; })[0];
    if (!chosen) return { ok: false, message: 'No evolution is ready yet.', readiness: readiness };
    if (!chosen.ready) return { ok: false, message: chosen.form.name + ' requirements are not met.', readiness: readiness };
    var form = chosen.form, prevStage = state.stage;
    state.formId = form.id;
    state.stage = form.stage;
    Object.keys(form.bonus || {}).forEach(function (k) {
      if (STAT_KEYS.indexOf(k) >= 0) state.stats[k] = clamp100(state.stats[k] + form.bonus[k] * 60);
    });
    applyEffects(state, { mood: 16, energy: -12, satiety: -10, bond: 5 }, 1);
    gainXp(state, 60);
    state.wither = clamp(state.wither - 0.25, 0, 1);
    addJournal(state, 'evolution', rng, state.name + ' evolved from ' + prevStage + ' into ' + form.name + '! ' + form.desc);
    if (WB.bus && WB.bus.emit) { try { WB.bus.emit('living:evolve', { form: form, state: state }); } catch (e) {} }
    return { ok: true, form: form, message: state.name + ' evolved into ' + form.name + '!' };
  }

  /* ---------------- care actions ---------------- */
  function countAction(state, kind) {
    state.actions = state.actions || {};
    state.actions[kind] = (state.actions[kind] || 0) + 1;
    return state.actions[kind];
  }
  function actionResult(state, ok, message, deltas, extra) {
    var out = { ok: ok, message: message, deltas: deltas || {}, needs: needsReport(state) };
    if (extra) Object.keys(extra).forEach(function (k) { out[k] = extra[k]; });
    return out;
  }
  function tastePreference(state) {
    var tastes = ['sweet', 'sour', 'salty', 'umami', 'bitter', 'spicy', 'smoky', 'floral', 'earthy', 'bright'];
    return tastes[state.dna[21] % tastes.length];
  }
  function favoriteFoods(state, n) {
    var species = byId(state.speciesId), pref = tastePreference(state);
    return (D.foods || []).map(function (f) {
      var score = f.effects.satiety + f.nutrition.vitamins * 0.4 + f.effects.mood;
      if (species && f.diet === species.diet) score += 34;
      if (f.taste === pref) score += 22;
      if (f.allergen !== 'none' && state.dna[22] % 7 === 0) score -= 18;
      return { food: f, score: round(score, 1) };
    }).sort(function (a, b) { return b.score - a.score; }).slice(0, n || 12);
  }
  function feed(state, foodId, rng) {
    rng = rngOf(rng);
    var food = byId(foodId);
    if (!food) return actionResult(state, false, 'Unknown food.');
    var owned = state.inventory.foods[foodId] || 0;
    if (owned <= 0) return actionResult(state, false, 'No ' + food.name + ' in the pantry — buy or forage first.');
    state.inventory.foods[foodId] = owned - 1;
    var species = byId(state.speciesId);
    var dietMatch = species && food.diet === species.diet;
    var tasteMatch = food.taste === tastePreference(state);
    var allergenHit = food.allergen !== 'none' && state.dna[22] % 7 === 0 && rng() < 0.4;
    var scale = (dietMatch ? 1.18 : 0.62) * (tasteMatch ? 1.15 : 1) * (state.dormant ? 0.8 : 1);
    var effects = clone(food.effects);
    effects.health = (effects.health || 0) + food.nutrition.vitamins / 9 - (allergenHit ? 9 : 0);
    effects.mood = (effects.mood || 0) + (tasteMatch ? 6 : 0) - (dietMatch ? 0 : 5);
    effects.hygiene = -2;
    var deltas = applyEffects(state, effects, scale);
    gainXp(state, 3);
    countAction(state, 'feed');
    state.asleep = false;
    if (state.dormant && state.stats.satiety > 34) { state.dormant = false; }
    var msg = state.name + (dietMatch ? ' devoured ' : ' nibbled cautiously at ') + food.name +
      (tasteMatch ? ' — a favorite ' + food.taste + ' taste!' : '.') +
      (allergenHit ? ' But its ' + food.allergen + ' allergen caused a reaction.' : '');
    addJournal(state, 'feed', rng, msg);
    return actionResult(state, true, msg, deltas, { food: food, dietMatch: dietMatch, tasteMatch: tasteMatch });
  }
  function play(state, toyId, rng) {
    rng = rngOf(rng);
    var toy = byId(toyId);
    if (!toy) return actionResult(state, false, 'Unknown toy.');
    if (state.inventory.toys.indexOf(toyId) < 0) return actionResult(state, false, 'You do not own ' + toy.name + '.');
    if (state.stats.energy < 10) return actionResult(state, false, state.name + ' is too tired to play.');
    var deltas = applyEffects(state, toy.effects, 1 + modifiers(state).mood * 0.4);
    gainXp(state, 5); countAction(state, 'play'); state.asleep = false;
    var coins = rng() < 0.3 ? 2 + Math.floor(rng() * 8) : 0;
    if (coins) state.coins += coins;
    var msg = state.name + ' played with the ' + toy.name + (coins ? ' and found ' + coins + ' coins in the grass!' : '.');
    addJournal(state, 'play', rng, msg);
    return actionResult(state, true, msg, deltas, { toy: toy, coinsFound: coins });
  }
  function playGame(state, gameId, rng) {
    rng = rngOf(rng);
    var game = byId(gameId) || pick(rng, D.games || []);
    if (!game) return actionResult(state, false, 'No games known.');
    if (state.stats.energy < game.energyCost * 0.6) return actionResult(state, false, state.name + ' needs rest before ' + game.name + '.');
    var skill = state.stats[game.trains] || 30;
    var winChance = clamp(0.34 + skill / 220 - game.difficulty * 0.035 + modifiers(state).agility * 0.2, 0.08, 0.94);
    var won = rng() < winChance;
    var effects = { mood: game.mood * (won ? 1 : 0.45), bond: game.bond, energy: -game.energyCost };
    effects[game.trains] = won ? 3.2 : 1.4;
    var deltas = applyEffects(state, effects, 1);
    var reward = won ? game.rewardCoins : Math.floor(game.rewardCoins / 4);
    state.coins += reward; state.gamesPlayed = (state.gamesPlayed || 0) + 1;
    gainXp(state, won ? 10 : 5); countAction(state, 'game'); state.asleep = false;
    var msg = state.name + (won ? ' won at ' : ' gave its best at ') + game.name + ' (+' + reward + ' coins). ' + game.rules;
    addJournal(state, 'game', rng, msg);
    return actionResult(state, true, msg, deltas, { game: game, won: won, rewardCoins: reward });
  }
  function recommendedLessons(state, n) {
    return (D.lessons || []).filter(function (l) { return l.reqLevel <= state.level + 2; })
      .map(function (l) {
        var gap = 100 - (state.stats[l.skill] || 0);
        return { lesson: l, score: round(gap * 0.6 + l.xp - Math.abs(l.difficulty - state.level) * 4, 1) };
      }).sort(function (a, b) { return b.score - a.score; }).slice(0, n || 12);
  }
  function teach(state, lessonId, answerIndex, rng) {
    rng = rngOf(rng);
    var lesson = byId(lessonId);
    if (!lesson) return actionResult(state, false, 'Unknown lesson.');
    if (state.stats.energy < lesson.energyCost * 0.6) return actionResult(state, false, state.name + ' is too tired to study.');
    var correct = answerIndex == null ? null : (answerIndex === lesson.answer);
    var aptitude = 0.7 + (state.stats.intelligence / 160) + modifiers(state).intelligence * 0.5;
    var effects = { energy: -lesson.energyCost, mood: lesson.mood, discipline: 1.6, curiosity: 1.2 };
    effects[lesson.skill] = (effects[lesson.skill] || 0) + (correct === false ? 1.2 : 3.4) * aptitude;
    var deltas = applyEffects(state, effects, 1);
    var xpGain = Math.round(lesson.xp * (correct === false ? 0.45 : 1) * aptitude);
    gainXp(state, xpGain); countAction(state, 'teach'); state.asleep = false;
    if (state.lessonsDone.indexOf(lessonId) < 0) state.lessonsDone.push(lessonId);
    var msg = 'Lesson: ' + lesson.name + '. ' + lesson.fact +
      (correct === true ? ' Quiz answered correctly!' : correct === false ? ' Quiz missed — still learned something.' : '');
    addJournal(state, 'teach', rng, state.name + ' studied ' + lesson.subject + ' (' + lesson.name + ').');
    return actionResult(state, true, msg, deltas, { lesson: lesson, correct: correct, xpGain: xpGain });
  }
  function pet(state, rng) {
    var deltas = applyEffects(state, { mood: 7, bond: 5, energy: 1 }, 1 + modifiers(state).bond * 0.4);
    countAction(state, 'pet');
    var species = byId(state.speciesId);
    var msg = state.name + ' leaned into your hand and answered with a ' + (species ? species.call : 'soft sound') + '.';
    addJournal(state, 'pet', rng, msg);
    return actionResult(state, true, msg, deltas);
  }
  function clean(state, rng) {
    var deltas = applyEffects(state, { hygiene: 46, mood: 5, health: 3, energy: -3 }, 1);
    countAction(state, 'clean'); state.asleep = false;
    var msg = state.name + ' got a warm wash and shook water everywhere, delighted.';
    addJournal(state, 'clean', rng, msg);
    return actionResult(state, true, msg, deltas);
  }
  function heal(state, medicineId, rng) {
    rng = rngOf(rng);
    var med = byId(medicineId);
    if (!med) return actionResult(state, false, 'Unknown medicine.');
    if ((state.inventory.medicines[medicineId] || 0) <= 0) return actionResult(state, false, 'No ' + med.name + ' in stock.');
    state.inventory.medicines[medicineId]--;
    var ill = state.illness ? byId(state.illness.id) : null;
    var match = ill && ill.cat === med.cures;
    var deltas = applyEffects(state, med.effects, match ? 1.25 : 0.55);
    var cured = false;
    if (ill && match && rng() < 0.35 + med.potency / 130) { state.illness = null; cured = true; }
    else if (ill && match) state.illness.daysLeft = Math.max(1, state.illness.daysLeft - 2);
    countAction(state, 'heal');
    var msg = state.name + ' took ' + med.name + (cured ? ' and recovered!' :
      match ? ' and is improving.' : ill ? ' — but it does not match this illness (' + ill.cat + ').' : ' as a tonic.') +
      (med.sideEffect !== 'none' ? ' Side effect: ' + med.sideEffect + '.' : '');
    addJournal(state, 'heal', rng, msg);
    return actionResult(state, true, msg, deltas, { medicine: med, cured: cured, match: !!match });
  }
  function toggleSleep(state, rng) {
    state.asleep = !state.asleep;
    countAction(state, 'sleep');
    var msg = state.asleep ? state.name + ' curled up to sleep.' : state.name + ' woke and stretched.';
    if (state.asleep && rngOf(rng)() < 0.7) msg += ' ' + dream(state, rng);
    addJournal(state, 'sleep', rng, msg);
    return actionResult(state, true, msg, {});
  }
  function explore(state, biomeId, rng) {
    rng = rngOf(rng);
    if (state.stats.energy < 14) return actionResult(state, false, state.name + ' is too tired to explore.');
    var target = biomeId && byId(biomeId) ? biomeId : state.biomeId;
    var moved = target !== state.biomeId;
    if (moved) { state.biomeId = target; state.eco = initEcosystem(target, rng, 24); }
    var deltas = applyEffects(state, { energy: -13, satiety: -6, mood: 8, curiosity: 2.4, agility: 1.2, hygiene: -6 }, 1);
    var found = [];
    if (rng() < 0.75) {
      var pool = index().ecoByBiome[target] || D.eco || [];
      var creature = pick(rng, pool);
      if (creature) {
        found.push(creature.name + ' (' + creature.role + ')');
        if (!state.eco.pops[creature.id]) state.eco.pops[creature.id] = Math.round(creature.pop.base * 0.4);
      }
    }
    if (rng() < 0.65) {
      var food = pick(rng, D.foods || []);
      if (food) { state.inventory.foods[food.id] = (state.inventory.foods[food.id] || 0) + 1; found.push(food.name); }
    }
    var coins = rng() < 0.55 ? 3 + Math.floor(rng() * 18) : 0;
    state.coins += coins;
    gainXp(state, 8); countAction(state, 'explore'); state.asleep = false;
    var msg = state.name + ' explored the ' + target.replace(/-/g, ' ') +
      (found.length ? ' and found: ' + found.join(', ') + '.' : ' and found only wind and interesting smells.') +
      (coins ? ' +' + coins + ' coins.' : '');
    addJournal(state, 'explore', rng, msg);
    return actionResult(state, true, msg, deltas, { found: found, coinsFound: coins, biomeId: target });
  }
  function buy(state, kind, itemId) {
    var item = byId(itemId);
    if (!item || item.price == null) return actionResult(state, false, 'That cannot be bought.');
    if (state.coins < item.price) return actionResult(state, false, 'Not enough coins (' + state.coins + ' < ' + item.price + ').');
    state.coins -= item.price;
    if (kind === 'foods') state.inventory.foods[itemId] = (state.inventory.foods[itemId] || 0) + 1;
    else if (kind === 'medicines') state.inventory.medicines[itemId] = (state.inventory.medicines[itemId] || 0) + 1;
    else if (kind === 'toys') { if (state.inventory.toys.indexOf(itemId) < 0) state.inventory.toys.push(itemId); }
    else return actionResult(state, false, 'Unknown shop kind.');
    countAction(state, 'buy');
    return actionResult(state, true, 'Bought ' + item.name + ' for ' + item.price + ' coins.', { coins: -item.price }, { item: item });
  }
  function revive(state, rng) {
    if (!state.dormant && state.stats.health > 30) return actionResult(state, false, state.name + ' does not need reviving.');
    var deltas = applyEffects(state, { health: 30, satiety: 22, mood: 12, bond: 6, energy: 14 }, 1);
    state.dormant = false; state.wither = clamp(state.wither - 0.4, 0, 1);
    countAction(state, 'revive');
    var msg = 'Warmth, food, and your voice coaxed ' + state.name + ' back from dormancy.';
    addJournal(state, 'revive', rng, msg);
    return actionResult(state, true, msg, deltas);
  }

  /* ---------------- mutation (soul:mutate from every world) ---------------- */
  function applyMutation(state, amount, source, rng) {
    rng = rngOf(rng);
    amount = clamp(Math.abs(amount || 1), 1, 24);
    var before = activeTraits(state).map(function (t) { return t.id; });
    var lociChanged = [];
    for (var i = 0; i < amount; i++) {
      var locus = Math.floor(rng() * state.dna.length);
      var delta = Math.floor((rng() - 0.42) * 90);
      state.dna[locus] = clamp(state.dna[locus] + delta, 0, 255);
      lociChanged.push(locus);
    }
    state.mutations = (state.mutations || 0) + amount;
    var derived = refreshTraits(state);
    var after = derived.active.map(function (t) { return t.id; });
    var gained = after.filter(function (id) { return before.indexOf(id) < 0; }).map(byId).filter(Boolean);
    var lost = before.filter(function (id) { return after.indexOf(id) < 0; }).map(byId).filter(Boolean);
    var species = byId(state.speciesId);
    var pheno = derivePhenotype(state.dna, species, formFor(state), state);
    var msg = 'DNA mutated (' + amount + ' loci' + (source ? ', via ' + source : '') + '). Fingerprint now ' + pheno.fingerprint + '.' +
      (gained.length ? ' New traits: ' + gained.slice(0, 3).map(function (t) { return t.name; }).join(', ') + '.' : '') +
      (lost.length ? ' Faded traits: ' + lost.slice(0, 3).map(function (t) { return t.name; }).join(', ') + '.' : '');
    addJournal(state, 'mutation', rng, msg);
    applyEffects(state, { curiosity: 2, mood: gained.length ? 4 : -1 }, 1);
    return { ok: true, message: msg, lociChanged: lociChanged, gained: gained, lost: lost, phenotype: pheno };
  }

  /* ---------------- breeding & inheritance ---------------- */
  function compatibility(state, mate) {
    var a = byId(state.speciesId), b = byId(mate.speciesId);
    if (!a || !b) return 0;
    var score = 0.25;
    if (a.family === b.family) score += 0.4;
    if (a.habitat === b.habitat) score += 0.14;
    if (a.diet === b.diet) score += 0.1;
    var dnaDist = 0;
    for (var i = 0; i < 32; i++) dnaDist += Math.abs(state.dna[i] - mate.dna[i]) / 255;
    score += clamp(0.22 - Math.abs(dnaDist / 32 - 0.33) * 0.5, -0.1, 0.22); /* not too close, not too far */
    score += clamp(state.stats.bond / 500, 0, 0.16);
    return round(clamp(score, 0.02, 0.98), 3);
  }
  function mateCandidates(state, rng, n) {
    rng = rngOf(rng);
    var species = byId(state.speciesId), out = [];
    var pool = (index().speciesByFamily[species.family] || []).concat(D.species || []);
    for (var i = 0; i < (n || 6); i++) {
      var mateSpecies = pool[Math.floor(rng() * Math.min(pool.length, 400))];
      var dna = [];
      for (var j = 0; j < 64; j++) dna.push(Math.floor(rng() * 256));
      var nameEntry = pick(rng, D.names || [{ name: 'Pip' }]);
      var mate = { name: nameEntry.name, speciesId: mateSpecies.id, speciesName: mateSpecies.name,
        family: mateSpecies.family, dna: dna, generation: state.generation,
        traits: deriveTraits(dna, mateSpecies).active.slice(0, 8) };
      mate.compatibility = compatibility(state, mate);
      out.push(mate);
    }
    return out.sort(function (x, y) { return y.compatibility - x.compatibility; });
  }
  function crossoverDna(dnaA, dnaB, rng, mutationRate) {
    rng = rngOf(rng);
    var a = normalizeDna(dnaA), b = normalizeDna(dnaB), len = Math.max(a.length, b.length);
    var child = [], fromA = 0, mutations = 0;
    var segment = 4 + Math.floor(rng() * 12), useA = rng() < 0.5;
    for (var i = 0; i < len; i++) {
      if (i > 0 && i % segment === 0) { useA = !useA; segment = 4 + Math.floor(rng() * 12); }
      var gene = useA ? a[i % a.length] : b[i % b.length];
      if (useA) fromA++;
      /* Blend occasionally: codominant averaging at some loci. */
      if (rng() < 0.12) gene = Math.round((a[i % a.length] + b[i % b.length]) / 2);
      if (rng() < (mutationRate == null ? 0.02 : mutationRate)) {
        gene = clamp(gene + Math.floor((rng() - 0.5) * 110), 0, 255);
        mutations++;
      }
      child.push(gene);
    }
    return { dna: child, fractionFromA: round(fromA / len, 3), mutations: mutations };
  }
  function inheritanceReport(parentATraits, parentBTraits, childTraits) {
    var aIds = (parentATraits || []).map(function (t) { return t.id; });
    var bIds = (parentBTraits || []).map(function (t) { return t.id; });
    var childIds = (childTraits || []).map(function (t) { return t.id; });
    return {
      fromA: childIds.filter(function (id) { return aIds.indexOf(id) >= 0 && bIds.indexOf(id) < 0; }).length,
      fromB: childIds.filter(function (id) { return bIds.indexOf(id) >= 0 && aIds.indexOf(id) < 0; }).length,
      fromBoth: childIds.filter(function (id) { return aIds.indexOf(id) >= 0 && bIds.indexOf(id) >= 0; }).length,
      novel: childIds.filter(function (id) { return aIds.indexOf(id) < 0 && bIds.indexOf(id) < 0; }).length
    };
  }
  function breed(state, mate, rng) {
    rng = rngOf(rng);
    if (!mate || !mate.dna) return actionResult(state, false, 'Choose a mate first.');
    if (STAGE_ORDER.indexOf(state.stage) < 3) return actionResult(state, false, state.name + ' is too young to breed (needs adolescent+).');
    if (state.stats.energy < 26 || state.stats.health < 34) return actionResult(state, false, state.name + ' needs rest and health before breeding.');
    var compat = compatibility(state, mate);
    if (rng() > compat + 0.18) {
      applyEffects(state, { energy: -10, mood: -4 }, 1);
      return actionResult(state, false, 'The courtship did not take this time (compatibility ' + Math.round(compat * 100) + '%). Try again after bonding.');
    }
    var cross = crossoverDna(state.dna, mate.dna, rng, 0.022);
    var childSpecies = speciesForDna(cross.dna);
    var nameEntry = pick(rng, D.names || [{ name: 'Pip', meaning: 'little seed' }]);
    var childTraits = deriveTraits(cross.dna, childSpecies);
    var report = inheritanceReport(
      deriveTraits(state.dna, byId(state.speciesId), 600).active,
      deriveTraits(mate.dna, byId(mate.speciesId), 600).active,
      deriveTraits(cross.dna, childSpecies, 600).active);
    var offspring = {
      name: nameEntry.name, meaning: nameEntry.meaning || '', speciesId: childSpecies.id,
      speciesName: childSpecies.name, family: childSpecies.family, dna: cross.dna,
      fingerprint: dnaFingerprint(cross.dna), generation: state.generation + 1,
      parents: [state.name, mate.name], bornDay: Math.floor(state.ageDays) + 1,
      traitIds: childTraits.active.slice(0, 16).map(function (t) { return t.id; }),
      inheritance: report, mutations: cross.mutations, fractionFromA: cross.fractionFromA,
      phenotype: derivePhenotype(cross.dna, childSpecies, null, null)
    };
    state.offspring.push(offspring);
    applyEffects(state, { energy: -24, satiety: -12, mood: 14, bond: 6 }, 1);
    gainXp(state, 40); countAction(state, 'breed');
    var msg = 'A new life! ' + offspring.name + ' the ' + childSpecies.name + ' (generation ' + offspring.generation +
      ') inherited traits from both parents' + (report.novel ? ', plus ' + report.novel + ' novel trait(s) from mutation' : '') + '.';
    addJournal(state, 'birth', rng, msg);
    return actionResult(state, true, msg, {}, { offspring: offspring, compatibility: compat });
  }
  function adoptOffspring(state, indexInList, rng) {
    var child = state.offspring[indexInList];
    if (!child) return actionResult(state, false, 'No such offspring.');
    state.lineage.push({ name: state.name, speciesId: state.speciesId, generation: state.generation,
      ageDays: Math.floor(state.ageDays), fingerprint: dnaFingerprint(state.dna) });
    var fresh = defaultState({ dna: child.dna, speciesId: child.speciesId, name: child.name,
      generation: child.generation, parents: child.parents, rng: rng });
    fresh.offspring = state.offspring; fresh.lineage = state.lineage;
    fresh.coins = state.coins; fresh.journal = state.journal; fresh.achievements = state.achievements;
    fresh.stats.bond = clamp100(30 + state.stats.bond * 0.4);
    addJournal(fresh, 'lineage', rng, 'Now caring for ' + child.name + ', generation ' + child.generation + ' of the line.');
    return { ok: true, message: 'Now raising ' + child.name + '.', state: fresh };
  }

  /* ---------------- achievements, quests, forecast ---------------- */
  var ACHIEVEMENTS = [
    ['first-feed', 'First Meal', function (s) { return (s.actions.feed || 0) >= 1; }],
    ['chef-50', 'Devoted Chef', function (s) { return (s.actions.feed || 0) >= 50; }],
    ['play-25', 'Playmate', function (s) { return (s.actions.play || 0) + (s.actions.game || 0) >= 25; }],
    ['scholar-20', 'Scholar', function (s) { return s.lessonsDone.length >= 20; }],
    ['explorer-10', 'Pathfinder', function (s) { return (s.actions.explore || 0) >= 10; }],
    ['bond-90', 'Inseparable', function (s) { return s.stats.bond >= 90; }],
    ['adult', 'All Grown Up', function (s) { return STAGE_ORDER.indexOf(s.stage) >= 4; }],
    ['elder', 'Wise Elder', function (s) { return STAGE_ORDER.indexOf(s.stage) >= 5; }],
    ['transcendent', 'Beyond Species', function (s) { return s.stage === 'transcendent'; }],
    ['parent', 'New Generation', function (s) { return s.offspring.length >= 1; }],
    ['mutant-25', 'Ever-Changing', function (s) { return s.mutations >= 25; }],
    ['rich-500', 'Coin Keeper', function (s) { return s.coins >= 500; }],
    ['level-10', 'Seasoned', function (s) { return s.level >= 10; }],
    ['diverse-eco', 'Web Keeper', function (s) { return ecosystemSummary(s).diversity >= 2.6; }],
    ['survivor', 'Back From Dormancy', function (s) { return (s.actions.revive || 0) >= 1; }],
    ['happy-95', 'Radiant', function (s) { return needsReport(s).happiness >= 95; }]
  ];
  function checkAchievements(state, rng) {
    var newly = [];
    ACHIEVEMENTS.forEach(function (a) {
      if (state.achievements.indexOf(a[0]) < 0) {
        var ok = false;
        try { ok = a[2](state); } catch (e) { ok = false; }
        if (ok) {
          state.achievements.push(a[0]); newly.push({ id: a[0], name: a[1] });
          addJournal(state, 'achievement', rng, 'Achievement unlocked: ' + a[1] + '.');
          state.coins += 25;
        }
      }
    });
    return newly;
  }
  function dailyQuests(state, day) {
    var rng = mulberry32(hashStr('quests:' + Math.floor(day == null ? state.ageDays : day) + ':' + state.name));
    var food = pick(rng, favoriteFoods(state, 24)).food;
    var lesson = pick(rng, recommendedLessons(state, 24)).lesson;
    var game = pick(rng, D.games || []);
    var ecoPool = index().ecoByBiome[state.biomeId] || D.eco || [];
    var creature = pick(rng, ecoPool);
    return [
      { kind: 'feed', text: 'Feed ' + state.name + ' a ' + food.name, targetId: food.id, reward: 12 },
      { kind: 'teach', text: 'Teach: ' + lesson.name, targetId: lesson.id, reward: 14 },
      { kind: 'game', text: 'Play ' + game.name, targetId: game.id, reward: 12 },
      { kind: 'ecosystem', text: 'Spot a ' + creature.name + ' (' + creature.role + ') while exploring', targetId: creature.id, reward: 10 }
    ];
  }
  /* Forecast: clone the organism and simulate a care policy. Pure. */
  function forecast(state, days, policy, rng) {
    var sim = normalizeState(clone(state));
    sim._traitCache = null; refreshTraits(sim);
    var r = rngOf(rng || 4242);
    for (var d = 0; d < days; d++) {
      if (policy === 'cared') {
        var fav = favoriteFoods(sim, 6)[0];
        if (fav) { sim.inventory.foods[fav.food.id] = 99; feed(sim, fav.food.id, r); }
        pet(sim, r); clean(sim, r);
        var lesson = recommendedLessons(sim, 6)[0];
        if (lesson) teach(sim, lesson.lesson.id, lesson.lesson.answer, r);
        tick(sim, 24, { rng: r, activity: 0.5 });
      } else if (policy === 'neglected') {
        tick(sim, 24, { rng: r, neglect: true, activity: 0.18 });
      } else {
        tick(sim, 24, { rng: r, activity: 0.4 });
      }
      var ready = evolutionReadiness(sim).filter(function (x) { return x.ready; });
      if (ready.length) evolve(sim, ready[0].form.id, r);
    }
    return { days: days, policy: policy, stats: clone(sim.stats), stage: sim.stage,
      wither: round(sim.wither, 3), dormant: sim.dormant, xp: sim.xp, level: sim.level,
      careScore: needsReport(sim).careScore, ecoDiversity: ecosystemSummary(sim).diversity };
  }

  /* ---------------- care guide / planning (catalog-driven) ---------------- */
  function speciesProfile(speciesId) {
    var sp = byId(speciesId);
    if (!sp) return null;
    var family = index().speciesByFamily[sp.family] || [];
    var forms = index().formsByFamily[sp.family] || [];
    var habitatEco = index().ecoByBiome[sp.habitat] || [];
    var dietFoods = index().foodsByDiet[sp.diet] || [];
    return { species: sp, familySize: family.length, formCount: forms.length,
      habitatSpecies: habitatEco.length, dietFoodCount: dietFoods.length,
      relatives: family.filter(function (x) { return x.id !== sp.id; }).slice(0, 8),
      topFoods: dietFoods.slice().sort(function (a, b) {
        return (b.effects.satiety + b.nutrition.vitamins) - (a.effects.satiety + a.nutrition.vitamins);
      }).slice(0, 6) };
  }
  function weeklyMenu(state) {
    var favorites = favoriteFoods(state, 28);
    var menu = [];
    for (var day = 0; day < 7; day++) {
      var meals = [];
      for (var m = 0; m < 3; m++) {
        var pickFood = favorites[(day * 3 + m * 7) % favorites.length];
        meals.push({ slot: ['morning', 'midday', 'evening'][m], food: pickFood.food, score: pickFood.score });
      }
      menu.push({ day: day + 1, meals: meals,
        satietyTotal: meals.reduce(function (a, x) { return a + x.food.effects.satiety; }, 0),
        cost: meals.reduce(function (a, x) { return a + x.food.price; }, 0) });
    }
    return menu;
  }
  function curriculumPlan(state, weeks) {
    var lessons = recommendedLessons(state, 60), plan = [], used = {};
    for (var w = 0; w < (weeks || 4); w++) {
      var week = { week: w + 1, lessons: [], xpTotal: 0, skills: {} };
      for (var i = 0; i < lessons.length && week.lessons.length < 5; i++) {
        var lesson = lessons[(i + w * 5) % lessons.length].lesson;
        if (used[lesson.id]) continue;
        used[lesson.id] = true;
        week.lessons.push(lesson);
        week.xpTotal += lesson.xp;
        week.skills[lesson.skill] = (week.skills[lesson.skill] || 0) + 1;
      }
      plan.push(week);
    }
    return plan;
  }
  function evolutionRoadmap(state) {
    var species = byId(state.speciesId);
    if (!species) return [];
    var forms = index().formsByFamily[species.family] || [];
    return STAGE_ORDER.map(function (stage) {
      var stageForms = forms.filter(function (f) { return f.stage === stage; });
      var easiest = stageForms.slice().sort(function (a, b) {
        return (a.req.xp + a.req.bond * 4) - (b.req.xp + b.req.bond * 4);
      })[0];
      return { stage: stage, forms: stageForms, easiest: easiest,
        reached: STAGE_ORDER.indexOf(state.stage) >= STAGE_ORDER.indexOf(stage),
        current: state.stage === stage };
    });
  }
  function traitSynergies(state) {
    var active = activeTraits(state), byCat = {};
    active.forEach(function (t) { (byCat[t.cat] = byCat[t.cat] || []).push(t); });
    var synergies = Object.keys(byCat).filter(function (cat) { return byCat[cat].length >= 2; })
      .map(function (cat) {
        var strength = byCat[cat].reduce(function (a, t) { return a + t.strength; }, 0);
        return { cat: cat, count: byCat[cat].length, strength: round(strength, 2),
          traits: byCat[cat].slice(0, 4).map(function (t) { return t.name; }),
          note: cat + ' synergy ×' + byCat[cat].length + ' amplifies related care actions.' };
      }).sort(function (a, b) { return b.strength - a.strength; });
    return { synergies: synergies, categoriesCovered: Object.keys(byCat).length,
      dominantCat: synergies.length ? synergies[0].cat : null };
  }
  function lifeStageGuide(state) {
    var guides = {
      egg: 'Keep warm and talk to the shell; bond starts before hatching.',
      hatchling: 'Frequent small meals, gentle play, early lessons; sleep is growth.',
      juvenile: 'Growth spurts burn satiety fast; teach daily and explore together.',
      adolescent: 'Identity forms: favorite foods, games, and subjects harden into character. Breeding unlocks.',
      adult: 'Peak strength and fertility; evolution branches reward a chosen specialty.',
      elder: 'Slower metabolism, deeper wisdom; gentle exercise, rich food, long stories.',
      transcendent: 'Beyond species: glow, memory, and presence. Care becomes companionship.'
    };
    var idx = STAGE_ORDER.indexOf(state.stage);
    return { stage: state.stage, guide: guides[state.stage] || '',
      nextStage: idx < STAGE_ORDER.length - 1 ? STAGE_ORDER[idx + 1] : null,
      rates: metabolismRates(state, { attended: true }) };
  }
  function carePlan(state) {
    var needs = needsReport(state), guide = lifeStageGuide(state);
    var priorities = needs.warnings.map(function (w) { return w.text; });
    if (!priorities.length) priorities.push('Maintain rhythm: feed favorites, one lesson, one game, wash, sleep.');
    var readiness = evolutionReadiness(state);
    return { priorities: priorities, stageGuide: guide,
      menu: weeklyMenu(state), curriculum: curriculumPlan(state, 4),
      roadmap: evolutionRoadmap(state), synergies: traitSynergies(state),
      nextEvolution: readiness.length ? readiness[0] : null,
      profile: speciesProfile(state.speciesId), quests: dailyQuests(state) };
  }
  function serialize(state) {
    var copy = clone(state);
    delete copy._traitCache;
    return JSON.stringify(copy);
  }
  function deserialize(text, opts) {
    try { return normalizeState(JSON.parse(text), opts); }
    catch (e) { return defaultState(opts); }
  }

  WB.logic.living = {
    STAT_KEYS: STAT_KEYS, STAGE_ORDER: STAGE_ORDER, SEASONS: SEASONS,
    clamp: clamp, clamp100: clamp100, mulberry32: mulberry32, hashStr: hashStr,
    byId: byId, index: index, catalogStats: catalogStats, searchCatalog: searchCatalog,
    normalizeDna: normalizeDna, dnaFingerprint: dnaFingerprint, speciesForDna: speciesForDna,
    deriveTraits: deriveTraits, traitModifiers: traitModifiers, derivePhenotype: derivePhenotype,
    stageForAge: stageForAge, formFor: formFor, baseFormFor: baseFormFor,
    initEcosystem: initEcosystem, defaultState: defaultState, normalizeState: normalizeState,
    refreshTraits: refreshTraits, activeTraits: activeTraits, modifiers: modifiers,
    addJournal: addJournal, gainXp: gainXp, applyEffects: applyEffects,
    seasonForDay: seasonForDay, weatherForDay: weatherForDay, biomeOf: biomeOf,
    circadian: circadian, isNight: isNight, metabolismRates: metabolismRates,
    needsReport: needsReport, ecosystemSummary: ecosystemSummary, tickEcosystem: tickEcosystem,
    eligibleEvents: eligibleEvents, pickEvent: pickEvent, applyEvent: applyEvent,
    maybeContractIllness: maybeContractIllness, dream: dream,
    tick: tick, applyNeglect: applyNeglect,
    nextForms: nextForms, evolutionReadiness: evolutionReadiness, evolve: evolve,
    tastePreference: tastePreference, favoriteFoods: favoriteFoods,
    feed: feed, play: play, playGame: playGame, recommendedLessons: recommendedLessons,
    teach: teach, pet: pet, clean: clean, heal: heal, toggleSleep: toggleSleep,
    explore: explore, buy: buy, revive: revive, applyMutation: applyMutation,
    compatibility: compatibility, mateCandidates: mateCandidates, crossoverDna: crossoverDna,
    inheritanceReport: inheritanceReport, breed: breed, adoptOffspring: adoptOffspring,
    ACHIEVEMENTS: ACHIEVEMENTS.map(function (a) { return { id: a[0], name: a[1] }; }),
    checkAchievements: checkAchievements, dailyQuests: dailyQuests, forecast: forecast,
    speciesProfile: speciesProfile, weeklyMenu: weeklyMenu, curriculumPlan: curriculumPlan,
    evolutionRoadmap: evolutionRoadmap, traitSynergies: traitSynergies,
    lifeStageGuide: lifeStageGuide, carePlan: carePlan,
    serialize: serialize, deserialize: deserialize
  };
})(typeof window !== 'undefined' ? window : globalThis);
