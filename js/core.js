/* WhiskyBoss Beyond — site #1004 CORE: hub shell, soul engine, router.
   Ten worlds, one soul. Zero external dependencies.
   Copyright (c) WhiskyBoss. All Rights Reserved.
   Fingerprint: WHISKYBOSS-BEYOND-1004-4AB7A3B66C1B9BBB
   Honesty: hub lore catalogues are fictional (虛構) and labelled in the UI;
   the soul state below is real, local-only data (localStorage, prefix wb:). */
(function (g) {
  'use strict';

  var WB = g.WB = g.WB || {};
  WB.data = WB.data || {};
  WB.logic = WB.logic || {};
  WB.VERSION = '1.0.0';
  WB.FINGERPRINT = 'WHISKYBOSS-BEYOND-1004-4AB7A3B66C1B9BBB';
  WB.BUILD_LINES = 1007258; /* placeholder — coordinator stamps the final count */
  WB.SITE_NUMBER = 1004;

  /* ------------------------------------------------------------------ */
  /* Pure utilities (headless-testable, no DOM)                          */
  /* ------------------------------------------------------------------ */

  /* FNV-1a 32-bit string hash -> unsigned int. Stable across sessions,
     which is what makes seeded mutations and relic keys reproducible. */
  function hash(str) {
    var h = 0x811c9dc5;
    var s = String(str == null ? '' : str);
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
  }
  WB.hash = hash;

  function hashHex(str, len) {
    var out = '';
    var seed = String(str == null ? '' : str);
    var n = len || 16;
    while (out.length < n) {
      seed = seed + ':' + out.length;
      out += ('0000000' + hash(seed).toString(16)).slice(-8);
    }
    return out.slice(0, n).toUpperCase();
  }
  WB.hashHex = hashHex;

  /* mulberry32: small fast seeded PRNG. WB.rng(seed) -> function ()->[0,1).
     Accepts numeric or string seeds (strings go through WB.hash). */
  function rng(seed) {
    var a = (typeof seed === 'string' ? hash(seed) : (seed >>> 0)) || 0x9e3779b9;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  WB.rng = rng;

  function clamp(n, lo, hi) {
    n = Number(n);
    if (!isFinite(n)) return lo;
    return n < lo ? lo : (n > hi ? hi : n);
  }
  WB.clamp = clamp;

  /* Human number formatting: 999 -> "999", 12345 -> "12,345",
     1234567 -> "1.23M" when compact requested. */
  function fmt(n, compact) {
    var v = Number(n);
    if (!isFinite(v)) return '0';
    if (compact && Math.abs(v) >= 10000) {
      var units = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M'], [1e3, 'K']];
      for (var i = 0; i < units.length; i++) {
        if (Math.abs(v) >= units[i][0]) {
          var scaled = v / units[i][0];
          return (Math.round(scaled * 100) / 100).toString() + units[i][1];
        }
      }
    }
    var neg = v < 0;
    var parts = String(Math.abs(Math.round(v))).split('');
    var out = '';
    for (var j = 0; j < parts.length; j++) {
      if (j > 0 && (parts.length - j) % 3 === 0) out += ',';
      out += parts[j];
    }
    return (neg ? '-' : '') + out;
  }
  WB.fmt = fmt;

  function fmtBytes(n) {
    var v = Number(n) || 0;
    var units = ['B', 'KB', 'MB', 'GB'];
    var i = 0;
    while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
    return (Math.round(v * 10) / 10) + ' ' + units[i];
  }
  WB.fmtBytes = fmtBytes;

  function slug(s) {
    return String(s == null ? '' : s).toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  WB.slug = slug;

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  WB.esc = esc;

  function timeAgo(t, now) {
    var diff = Math.max(0, (now || Date.now()) - Number(t || 0));
    var sec = Math.floor(diff / 1000);
    if (sec < 5) return 'just now';
    if (sec < 60) return sec + 's ago';
    var min = Math.floor(sec / 60);
    if (min < 60) return min + 'm ago';
    var hr = Math.floor(min / 60);
    if (hr < 24) return hr + 'h ago';
    var day = Math.floor(hr / 24);
    if (day < 30) return day + 'd ago';
    var mon = Math.floor(day / 30);
    if (mon < 12) return mon + 'mo ago';
    return Math.floor(mon / 12) + 'y ago';
  }
  WB.timeAgo = timeAgo;

  function paginate(items, page, per) {
    var total = items.length;
    var pages = Math.max(1, Math.ceil(total / per));
    var p = clamp(Math.floor(page) || 1, 1, pages);
    return {
      items: items.slice((p - 1) * per, p * per),
      page: p, pages: pages, total: total, per: per,
      hasPrev: p > 1, hasNext: p < pages
    };
  }
  WB.paginate = paginate;

  function tokenize(text) {
    return String(text == null ? '' : text).toLowerCase()
      .replace(/[^a-z0-9'\u4e00-\u9fff]+/g, ' ')
      .split(/\s+/)
      .filter(function (w) { return w.length > 1; });
  }
  WB.tokenize = tokenize;

  /* DOM helper: WB.el('div','card','text') -> element.
     Optional 4th arg: attribute map. Guards missing document. */
  function el(tag, cls, text, attrs) {
    if (typeof document === 'undefined' || !document.createElement) return null;
    var node = document.createElement(tag || 'div');
    if (cls) node.className = cls;
    if (text != null) node.textContent = String(text);
    if (attrs) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) {
          if (k === 'dataset' && node.dataset) {
            for (var d in attrs.dataset) node.dataset[d] = attrs.dataset[d];
          } else if (node.setAttribute) {
            node.setAttribute(k, attrs[k]);
          } else {
            node[k] = attrs[k];
          }
        }
      }
    }
    return node;
  }
  WB.el = el;

  function on(node, evt, fn) {
    if (node && node.addEventListener) node.addEventListener(evt, fn);
    return node;
  }
  WB.on = on;

  /* ------------------------------------------------------------------ */
  /* Event bus                                                           */
  /* Events: soul:mutate, world:open, memory:add (+ world:register,     */
  /* soul:reset, quest:claim, relic:collect, achievement:unlock).       */
  /* ------------------------------------------------------------------ */
  var busHandlers = {};
  WB.bus = {
    on: function (evt, fn) {
      if (typeof fn !== 'function') return function () {};
      (busHandlers[evt] = busHandlers[evt] || []).push(fn);
      return function () { WB.bus.off(evt, fn); };
    },
    once: function (evt, fn) {
      var off = WB.bus.on(evt, function (data) { off(); fn(data); });
      return off;
    },
    off: function (evt, fn) {
      var list = busHandlers[evt];
      if (!list) return;
      busHandlers[evt] = list.filter(function (f) { return f !== fn; });
    },
    emit: function (evt, data) {
      var list = (busHandlers[evt] || []).slice();
      var errors = 0;
      for (var i = 0; i < list.length; i++) {
        try { list[i](data); } catch (e) { errors++; }
      }
      return { delivered: list.length - errors, errors: errors };
    },
    listeners: function (evt) { return (busHandlers[evt] || []).length; },
    clear: function () { busHandlers = {}; }
  };

  /* ------------------------------------------------------------------ */
  /* Storage: localStorage prefix wb:, in-memory fallback                */
  /* ------------------------------------------------------------------ */
  var memoryStore = {};
  var storage = {
    available: false,
    get: function (key) {
      try {
        if (typeof localStorage !== 'undefined' && localStorage) {
          return localStorage.getItem('wb:' + key);
        }
      } catch (e) { /* fall through */ }
      return Object.prototype.hasOwnProperty.call(memoryStore, key)
        ? memoryStore[key] : null;
    },
    set: function (key, val) {
      try {
        if (typeof localStorage !== 'undefined' && localStorage) {
          localStorage.setItem('wb:' + key, val);
          storage.available = true;
          return true;
        }
      } catch (e) { /* quota / privacy mode: keep in memory */ }
      memoryStore[key] = val;
      return false;
    },
    remove: function (key) {
      try {
        if (typeof localStorage !== 'undefined' && localStorage) {
          localStorage.removeItem('wb:' + key);
        }
      } catch (e) { /* ignore */ }
      delete memoryStore[key];
    }
  };
  try {
    if (typeof localStorage !== 'undefined' && localStorage) {
      localStorage.setItem('wb:__probe', '1');
      localStorage.removeItem('wb:__probe');
      storage.available = true;
    }
  } catch (e) { storage.available = false; }
  WB.storage = storage;

  /* ------------------------------------------------------------------ */
  /* Soul: shared state for hub + all ten worlds                         */
  /* profile {name, vocab:{}, rhythms:[], tastes:{}, visits, firstSeen} */
  /* dna: 256 bytes 0-255. memory: [{t, world, text}] capped at 500.    */
  /* ------------------------------------------------------------------ */
  var DNA_LEN = 256;
  var MEMORY_CAP = 500;
  var RHYTHM_CAP = 1000;
  var VOCAB_CAP = 5000;
  var SOUL_KEY = 'soul:v1';

  function freshDna(seedText) {
    var r = rng('wb-dna:' + seedText);
    var dna = [];
    for (var i = 0; i < DNA_LEN; i++) dna.push(Math.floor(r() * 256));
    return dna;
  }

  function freshState(now) {
    return {
      v: 1,
      profile: {
        name: '', vocab: {}, rhythms: [], tastes: {},
        visits: 0, firstSeen: now
      },
      dna: freshDna(String(now)),
      memory: [],
      data: {},
      stats: {
        mutations: 0, xp: 0,
        worldsOpened: {}, codexRead: {}, questsDone: {},
        relics: {}, achievements: {}
      }
    };
  }

  function sanitizeState(raw, now) {
    var base = freshState(now);
    if (!raw || typeof raw !== 'object') return base;
    var p = raw.profile || {};
    base.profile.name = typeof p.name === 'string' ? p.name.slice(0, 80) : '';
    base.profile.vocab = (p.vocab && typeof p.vocab === 'object') ? p.vocab : {};
    base.profile.rhythms = Array.isArray(p.rhythms)
      ? p.rhythms.filter(function (t) { return isFinite(t); }).slice(-RHYTHM_CAP) : [];
    base.profile.tastes = (p.tastes && typeof p.tastes === 'object') ? p.tastes : {};
    base.profile.visits = Math.max(0, Math.floor(Number(p.visits) || 0));
    base.profile.firstSeen = isFinite(p.firstSeen) ? p.firstSeen : now;
    if (Array.isArray(raw.dna) && raw.dna.length) {
      base.dna = [];
      for (var i = 0; i < DNA_LEN; i++) {
        base.dna.push(clamp(Math.floor(Number(raw.dna[i % raw.dna.length]) || 0), 0, 255));
      }
    }
    base.memory = Array.isArray(raw.memory)
      ? raw.memory.filter(function (m) {
          return m && typeof m.text === 'string';
        }).slice(-MEMORY_CAP).map(function (m) {
          return { t: Number(m.t) || now, world: String(m.world || 'beyond'),
                   text: m.text.slice(0, 500) };
        })
      : [];
    base.data = (raw.data && typeof raw.data === 'object') ? raw.data : {};
    var s = raw.stats || {};
    base.stats.mutations = Math.max(0, Math.floor(Number(s.mutations) || 0));
    base.stats.xp = Math.max(0, Math.floor(Number(s.xp) || 0));
    ['worldsOpened', 'codexRead', 'questsDone', 'relics', 'achievements']
      .forEach(function (k) {
        base.stats[k] = (s[k] && typeof s[k] === 'object') ? s[k] : {};
      });
    return base;
  }

  var state = (function load() {
    var now = Date.now();
    try {
      var raw = storage.get(SOUL_KEY);
      if (raw) return sanitizeState(JSON.parse(raw), now);
    } catch (e) { /* corrupted state: start fresh rather than crash */ }
    return freshState(now);
  })();

  var persistTimer = null;
  function persist(immediate) {
    var write = function () {
      persistTimer = null;
      try { storage.set(SOUL_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
    };
    if (immediate || typeof setTimeout === 'undefined') { write(); return; }
    if (persistTimer) return;
    persistTimer = setTimeout(write, 120);
    if (persistTimer && persistTimer.unref) persistTimer.unref();
  }

  function countKeys(obj) {
    var n = 0;
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k)) n++;
    return n;
  }

  var soul = {
    get profile() { return state.profile; },
    get dna() { return state.dna; },
    get memory() { return state.memory; },
    get stats() { return state.stats; },
    DNA_LEN: DNA_LEN,

    get: function (key, def) {
      return Object.prototype.hasOwnProperty.call(state.data, key)
        ? state.data[key] : def;
    },
    set: function (key, val) {
      if (val === undefined) delete state.data[key];
      else state.data[key] = val;
      persist();
      return val;
    },

    /* Mutate `amount` DNA positions (1..64). Deterministic in
       (source, mutation count) apart from a time salt, so a given
       source leaves a recognisable family of scars. Emits soul:mutate. */
    mutate: function (amount, source) {
      var n = clamp(Math.floor(Number(amount) || 1), 1, 64);
      var src = String(source || 'beyond');
      var r = rng(hash(src + '|' + state.stats.mutations + '|' + Date.now()));
      var changes = [];
      for (var i = 0; i < n; i++) {
        var idx = Math.floor(r() * DNA_LEN);
        var before = state.dna[idx];
        var after;
        if (r() < 0.2) after = Math.floor(r() * 256);
        else after = (before + Math.floor(r() * 65) - 32) & 255;
        state.dna[idx] = after;
        changes.push({ index: idx, before: before, after: after });
      }
      state.stats.mutations++;
      state.stats.xp += n;
      persist();
      WB.bus.emit('soul:mutate', {
        amount: n, source: src, changes: changes,
        mutations: state.stats.mutations
      });
      return changes;
    },

    remember: function (world, text) {
      var entry = {
        t: Date.now(),
        world: String(world || 'beyond'),
        text: String(text == null ? '' : text).slice(0, 500)
      };
      state.memory.push(entry);
      if (state.memory.length > MEMORY_CAP) {
        state.memory.splice(0, state.memory.length - MEMORY_CAP);
      }
      persist();
      WB.bus.emit('memory:add', entry);
      return entry;
    },

    learn: function (text) {
      var words = tokenize(text);
      var vocab = state.profile.vocab;
      var learned = 0;
      for (var i = 0; i < words.length; i++) {
        if (!vocab[words[i]]) learned++;
        vocab[words[i]] = (vocab[words[i]] || 0) + 1;
      }
      if (countKeys(vocab) > VOCAB_CAP) {
        var entries = Object.keys(vocab).sort(function (a, b) {
          return vocab[a] - vocab[b];
        });
        for (var j = 0; j < entries.length - VOCAB_CAP; j++) {
          delete vocab[entries[j]];
        }
      }
      persist();
      return { tokens: words.length, newWords: learned };
    },

    taste: function (name, amount) {
      var key = String(name || '').toLowerCase();
      if (!key) return state.profile.tastes;
      state.profile.tastes[key] =
        (state.profile.tastes[key] || 0) + (Number(amount) || 1);
      persist();
      return state.profile.tastes;
    },

    setName: function (name) {
      var clean = String(name == null ? '' : name).trim().slice(0, 80);
      var old = state.profile.name;
      state.profile.name = clean;
      persist(true);
      if (clean && clean !== old) {
        soul.remember('beyond', 'Chose the name "' + clean + '".');
        soul.mutate(3, 'name:' + clean);
      }
      return clean;
    },

    touchVisit: function (now) {
      var t = now || Date.now();
      if (!state.profile.firstSeen) state.profile.firstSeen = t;
      state.profile.visits++;
      state.profile.rhythms.push(t);
      if (state.profile.rhythms.length > RHYTHM_CAP) {
        state.profile.rhythms.splice(0, state.profile.rhythms.length - RHYTHM_CAP);
      }
      persist(true);
      return state.profile.visits;
    },

    addXp: function (n) {
      state.stats.xp = Math.max(0, state.stats.xp + Math.floor(Number(n) || 0));
      persist();
      return state.stats.xp;
    },

    snapshot: function () { return WB.logic.core.snapshot(state); },

    exportJSON: function () {
      return JSON.stringify({
        app: 'whiskyboss-beyond', fingerprint: WB.FINGERPRINT,
        exportedAt: new Date().toISOString(), soul: state
      }, null, 2);
    },

    importJSON: function (text) {
      var parsed;
      try { parsed = JSON.parse(String(text)); }
      catch (e) { return { ok: false, error: 'Not valid JSON.' }; }
      var raw = parsed && parsed.soul ? parsed.soul : parsed;
      if (!raw || typeof raw !== 'object' || !raw.profile) {
        return { ok: false, error: 'Missing soul.profile.' };
      }
      state = sanitizeState(raw, Date.now());
      persist(true);
      WB.bus.emit('soul:reset', { imported: true });
      return { ok: true, visits: state.profile.visits,
               memories: state.memory.length };
    },

    reset: function () {
      state = freshState(Date.now());
      persist(true);
      WB.bus.emit('soul:reset', { imported: false });
      return state.profile;
    },

    _state: function () { return state; },
    _persist: function () { persist(true); }
  };
  WB.soul = soul;

  /* ------------------------------------------------------------------ */
  /* Pure hub logic: WB.logic.core (headless-testable)                   */
  /* ------------------------------------------------------------------ */
  var TASTE_KINDS = ['sweet', 'sour', 'bitter', 'salty', 'umami', 'spicy'];

  function dnaStats(dna) {
    var arr = Array.isArray(dna) ? dna : [];
    var sum = 0, min = 255, max = 0, even = 0;
    var buckets = [0, 0, 0, 0, 0, 0, 0, 0];
    for (var i = 0; i < arr.length; i++) {
      var v = clamp(Math.floor(Number(arr[i]) || 0), 0, 255);
      sum += v;
      if (v < min) min = v;
      if (v > max) max = v;
      if (v % 2 === 0) even++;
      buckets[Math.min(7, Math.floor(v / 32))]++;
    }
    var mean = arr.length ? sum / arr.length : 0;
    var variance = 0;
    for (var j = 0; j < arr.length; j++) {
      variance += Math.pow((Number(arr[j]) || 0) - mean, 2);
    }
    return {
      length: arr.length, sum: sum, mean: Math.round(mean * 100) / 100,
      min: arr.length ? min : 0, max: max, even: even,
      odd: arr.length - even, buckets: buckets,
      stdev: arr.length ? Math.round(Math.sqrt(variance / arr.length) * 100) / 100 : 0,
      fingerprint: hashHex(arr.join(','), 16)
    };
  }

  function snapshot(st) {
    var p = st.profile, s = st.stats;
    var ds = dnaStats(st.dna);
    return {
      visits: p.visits,
      memories: st.memory.length,
      vocabSize: countKeys(p.vocab),
      mutations: s.mutations,
      worldsOpened: countKeys(s.worldsOpened),
      tasteKinds: TASTE_KINDS.filter(function (t) {
        return (p.tastes[t] || 0) > 0;
      }).length,
      rhythmDays: p.rhythms.length,
      codexRead: countKeys(s.codexRead),
      achievements: countKeys(s.achievements),
      relics: countKeys(s.relics),
      questsDone: countKeys(s.questsDone),
      dnaMean: Math.round(ds.mean),
      xp: s.xp
    };
  }

  function metricValue(snap, metric) {
    return Number(snap && snap[metric]) || 0;
  }

  function progressOf(item, snap) {
    var value = metricValue(snap, item.metric);
    var target = Math.max(1, Number(item.target) || 1);
    return {
      value: value, target: target,
      ratio: clamp(value / target, 0, 1),
      done: value >= target,
      remaining: Math.max(0, target - value)
    };
  }

  function questStatus(quest, snap, doneMap) {
    var prog = progressOf(quest, snap);
    var claimed = !!(doneMap && doneMap[quest.id]);
    return {
      id: quest.id, claimed: claimed,
      claimable: prog.done && !claimed,
      value: prog.value, target: prog.target,
      ratio: prog.ratio, remaining: prog.remaining
    };
  }

  function evalAchievements(catalog, snap, unlockedMap) {
    var out = [];
    (catalog || []).forEach(function (a) {
      var prog = progressOf(a, snap);
      out.push({
        id: a.id, name: a.name, tier: a.tier,
        unlocked: prog.done || !!(unlockedMap && unlockedMap[a.id]),
        newly: prog.done && !(unlockedMap && unlockedMap[a.id]),
        value: prog.value, target: prog.target, ratio: prog.ratio
      });
    });
    return out;
  }

  function decodeGenes(dna, genes, limit) {
    var expressed = [];
    (genes || []).forEach(function (gene) {
      var byte = clamp(Math.floor(Number(dna[gene.byte % dna.length]) || 0), 0, 255);
      if (byte >= gene.threshold) {
        expressed.push({
          id: gene.id, name: gene.name, trait: gene.trait,
          byte: gene.byte, value: byte, threshold: gene.threshold,
          strength: byte - gene.threshold, dominance: gene.dominance
        });
      }
    });
    expressed.sort(function (a, b) { return b.strength - a.strength; });
    return limit ? expressed.slice(0, limit) : expressed;
  }

  function genesForByte(genes, byteIndex) {
    return (genes || []).filter(function (gene) {
      return gene.byte === byteIndex;
    });
  }

  function searchCatalog(items, query, fields) {
    var q = String(query || '').trim().toLowerCase();
    if (!q) return (items || []).slice();
    var terms = q.split(/\s+/);
    return (items || []).filter(function (item) {
      var hay = fields.map(function (f) {
        var v = item[f];
        return Array.isArray(v) ? v.join(' ') : String(v == null ? '' : v);
      }).join(' ').toLowerCase();
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
  }

  function filterBy(items, key, value) {
    if (!value || value === 'all') return (items || []).slice();
    return (items || []).filter(function (item) { return item[key] === value; });
  }

  function searchCodex(entries, opts) {
    opts = opts || {};
    var out = filterBy(entries, 'world', opts.world);
    out = filterBy(out, 'cat', opts.cat);
    out = searchCatalog(out, opts.q, ['title', 'body', 'tags', 'era']);
    if (opts.sort === 'weight') {
      out.sort(function (a, b) { return b.weight - a.weight; });
    } else if (opts.sort === 'title') {
      out.sort(function (a, b) { return a.title < b.title ? -1 : 1; });
    }
    return paginate(out, opts.page || 1, opts.per || 12);
  }

  function filterChronicle(entries, opts) {
    opts = opts || {};
    var out = filterBy(entries, 'world', opts.world);
    out = filterBy(out, 'era', opts.era);
    out = searchCatalog(out, opts.q, ['title', 'text', 'tags']);
    out.sort(function (a, b) {
      return opts.sort === 'impact' ? b.impact - a.impact : a.year - b.year;
    });
    return paginate(out, opts.page || 1, opts.per || 15);
  }

  function lexiconIndex(lexicon) {
    var map = {};
    (lexicon || []).forEach(function (entry) { map[entry.word] = entry; });
    return map;
  }

  /* Score text against the lexicon: mean valence/arousal over matched
     words, taste totals, top matched terms, coverage ratio. */
  function analyzeText(text, lexicon) {
    var words = tokenize(text);
    var index = Array.isArray(lexicon) ? lexiconIndex(lexicon) : (lexicon || {});
    var matched = 0, valenceSum = 0, arousalSum = 0;
    var tastes = {}, hits = {};
    words.forEach(function (w) {
      var entry = index[w];
      if (!entry) return;
      matched++;
      valenceSum += Number(entry.valence) || 0;
      arousalSum += Number(entry.arousal) || 0;
      if (entry.taste) tastes[entry.taste] = (tastes[entry.taste] || 0) + 1;
      hits[w] = (hits[w] || 0) + 1;
    });
    var top = Object.keys(hits).sort(function (a, b) {
      return hits[b] - hits[a];
    }).slice(0, 12).map(function (w) {
      return { word: w, count: hits[w], valence: index[w].valence,
               taste: index[w].taste, domain: index[w].domain };
    });
    var valence = matched ? valenceSum / matched : 0;
    var arousal = matched ? arousalSum / matched : 0;
    return {
      tokens: words.length, matched: matched,
      coverage: words.length ? matched / words.length : 0,
      valence: Math.round(valence * 1000) / 1000,
      arousal: Math.round(arousal * 1000) / 1000,
      mood: moodLabel(valence, arousal, matched),
      tastes: tastes, top: top,
      uniqueWords: countKeys(words.reduce(function (acc, w) {
        acc[w] = 1; return acc;
      }, {}))
    };
  }

  function moodLabel(valence, arousal, matched) {
    if (!matched) return 'unread — no lexicon words matched';
    if (valence > 0.45) return arousal > 0.55 ? 'radiant and awake' : 'warm and content';
    if (valence > 0.15) return arousal > 0.55 ? 'curious, leaning in' : 'quietly pleased';
    if (valence > -0.15) return arousal > 0.55 ? 'restless, searching' : 'even, observant';
    if (valence > -0.45) return arousal > 0.55 ? 'tense and weathered' : 'low, reflective';
    return arousal > 0.55 ? 'storm-lit and defiant' : 'deep water, heavy heart';
  }

  function paletteVars(palette) {
    if (!palette) return {};
    return {
      '--wb-bg': palette.bg, '--wb-surface': palette.surface,
      '--wb-text': palette.text, '--wb-muted': palette.muted,
      '--wb-accent': palette.accent, '--wb-accent2': palette.accent2,
      '--wb-border': palette.border
    };
  }

  /* Project catalogue RA/Dec onto a canvas rectangle (equirectangular). */
  function starProject(star, width, height) {
    return {
      x: (Number(star.ra) / 24) * width,
      y: ((90 - Number(star.dec)) / 180) * height,
      r: clamp(2.6 - Number(star.mag) * 0.32, 0.4, 3.2)
    };
  }

  function relicStatus(relic, snap, collectedMap) {
    var prog = progressOf(relic, snap);
    return {
      id: relic.id, collected: !!(collectedMap && collectedMap[relic.id]),
      unlockable: prog.done && !(collectedMap && collectedMap[relic.id]),
      value: prog.value, target: prog.target, ratio: prog.ratio
    };
  }

  function vocabTop(vocab, limit) {
    return Object.keys(vocab || {}).sort(function (a, b) {
      return vocab[b] - vocab[a] || (a < b ? -1 : 1);
    }).slice(0, limit || 24).map(function (w) {
      return { word: w, count: vocab[w] };
    });
  }

  function rhythmProfile(rhythms) {
    var hours = [];
    for (var i = 0; i < 24; i++) hours.push(0);
    (rhythms || []).forEach(function (t) {
      var d = new Date(t);
      if (isFinite(d.getTime())) hours[d.getHours()]++;
    });
    var peak = 0;
    hours.forEach(function (n, h) { if (n > hours[peak]) peak = h; });
    return { hours: hours, peakHour: peak, total: (rhythms || []).length };
  }

  function tasteProfile(tastes) {
    var total = 0;
    TASTE_KINDS.forEach(function (t) { total += Number(tastes[t]) || 0; });
    return TASTE_KINDS.map(function (t) {
      var v = Number(tastes[t]) || 0;
      return { taste: t, value: v, ratio: total ? v / total : 0 };
    }).sort(function (a, b) { return b.value - a.value; });
  }

  function levelForXp(xp, titles) {
    var v = Math.max(0, Number(xp) || 0);
    if (titles && titles.length) {
      var current = titles[0];
      for (var i = 0; i < titles.length; i++) {
        if (v >= titles[i].xp) current = titles[i];
        else break;
      }
      var next = titles[current.level] || null;
      return {
        level: current.level, title: current.title, xp: v,
        nextXp: next ? next.xp : null,
        progress: next
          ? clamp((v - current.xp) / Math.max(1, next.xp - current.xp), 0, 1)
          : 1
      };
    }
    var level = Math.max(1, Math.floor(Math.pow(v / 50, 1 / 1.6)) + 1);
    return { level: level, title: 'Visitor of Beyond', xp: v,
             nextXp: Math.ceil(50 * Math.pow(level, 1.6)), progress: 0 };
  }

  function memorySearch(memory, query, world) {
    var out = filterBy(memory, 'world', world);
    out = searchCatalog(out, query, ['text', 'world']);
    return out.slice().reverse();
  }

  /* Hash router: '' | '#/' -> hub; '#/world/<id>' -> world;
     '#/section/<id>' -> hub section. Anything else -> hub. */
  function parseRoute(hashValue) {
    var h = String(hashValue == null ? '' : hashValue);
    if (h.charAt(0) === '#') h = h.slice(1);
    if (h.charAt(0) === '/') h = h.slice(1);
    var parts = h.split('/').filter(function (p) { return p.length; });
    if (!parts.length) return { name: 'hub' };
    if (parts[0] === 'world' && parts[1]) {
      return { name: 'world', id: decodeURIComponent(parts[1]) };
    }
    if (parts[0] === 'section' && parts[1]) {
      return { name: 'section', id: decodeURIComponent(parts[1]) };
    }
    return { name: 'hub', unknown: h };
  }

  WB.logic.core = {
    TASTE_KINDS: TASTE_KINDS,
    dnaStats: dnaStats, snapshot: snapshot, metricValue: metricValue,
    progressOf: progressOf, questStatus: questStatus,
    evalAchievements: evalAchievements, decodeGenes: decodeGenes,
    genesForByte: genesForByte, searchCatalog: searchCatalog,
    filterBy: filterBy, searchCodex: searchCodex,
    filterChronicle: filterChronicle, lexiconIndex: lexiconIndex,
    analyzeText: analyzeText, moodLabel: moodLabel,
    paletteVars: paletteVars, starProject: starProject,
    relicStatus: relicStatus, vocabTop: vocabTop,
    rhythmProfile: rhythmProfile, tasteProfile: tasteProfile,
    levelForXp: levelForXp, memorySearch: memorySearch,
    parseRoute: parseRoute, paginate: paginate, tokenize: tokenize
  };

  /* ------------------------------------------------------------------ */
  /* World catalogue + registry + router                                 */
  /* ------------------------------------------------------------------ */
  WB.WORLD_CATALOG = [
    { id: 'mirror', name: 'The Mirror', icon: '◐', zh: '鏡像分身', color: '#c0c8e8',
      desc: 'A digital twin that learns your vocabulary, rhythms and choices — then starts answering back.' },
    { id: 'living', name: 'Living Site', icon: '❦', zh: '活體網站', color: '#7fd08a',
      desc: 'The website as organism: it grows, seasons, prunes itself and reacts to how you tend it.' },
    { id: 'contact', name: 'First Contact', icon: '✦', zh: '第一次接觸', color: '#8ad0e8',
      desc: 'Decode an alien language from glyphs, tones and patience. Say hello correctly, or not at all.' },
    { id: 'noneuclid', name: 'Non-Euclidean World', icon: '⬡', zh: '非歐幾何世界', color: '#e8b07f',
      desc: 'Corridors longer inside than out, rooms with five corners, doors that open onto their own backs.' },
    { id: 'fourd', name: '4D Explorer', icon: '⬣', zh: '四維探索者', color: '#b08ae8',
      desc: 'Rotate tesseracts, slice hyperspheres and walk ana-ward through the fourth dimension.' },
    { id: 'synesthesia', name: 'Synesthesia', icon: '♬', zh: '聯覺樂器', color: '#e88ab0',
      desc: 'Paint with sound and taste with colour: an instrument where every sense trespasses on the others.' },
    { id: 'forgetting', name: 'Forgetting Machine', icon: '☁', zh: '遺忘機器', color: '#a8b8c8',
      desc: 'A gentle machine for letting go: feed it memories and watch them dissolve with mercy.' },
    { id: 'archaeology', name: 'Digital Archaeology', icon: '⛏', zh: '數位考古', color: '#d0a86a',
      desc: 'Excavate dead links, forum ruins and backup tombs from the strata of the early web.' },
    { id: 'ocean', name: 'Ocean of Data', icon: '⚓', zh: '資料海洋', color: '#5aa8d8',
      desc: 'One thousand and three sites as islands in a navigable sea of currents, reefs and lighthouses.' },
    { id: 'prophecy', name: 'Prophecy Engine', icon: '☉', zh: '預言引擎', color: '#e8d07f',
      desc: 'Branching futures priced in probability. The oracle is honest about its odds; are you?' }
  ];

  var registered = {};
  var registrationOrder = [];

  WB.registerWorld = function (def) {
    if (!def || !def.id || typeof def.open !== 'function') {
      if (typeof console !== 'undefined') {
        console.warn('[WB] registerWorld ignored: needs {id, open(el,ctx)}');
      }
      return false;
    }
    var id = String(def.id);
    if (!registered[id]) registrationOrder.push(id);
    registered[id] = {
      id: id,
      name: def.name || id,
      icon: def.icon || '✦',
      zh: def.zh || '',
      desc: def.desc || '',
      color: def.color || '#e8b34b',
      open: def.open
    };
    WB.bus.emit('world:register', { id: id });
    if (uiReady) renderWorldGrid();
    return true;
  };

  WB.getWorld = function (id) { return registered[id] || null; };
  WB.registeredWorlds = function () {
    return registrationOrder.map(function (id) { return registered[id]; });
  };

  /* Catalogue merged with live registrations: cards exist for all ten
     worlds even before their scripts load; `loaded` marks openable ones. */
  WB.worldList = function () {
    var seen = {};
    var list = WB.WORLD_CATALOG.map(function (cat) {
      seen[cat.id] = true;
      var reg = registered[cat.id];
      return {
        id: cat.id,
        name: reg ? reg.name : cat.name,
        icon: reg ? reg.icon : cat.icon,
        zh: reg && reg.zh ? reg.zh : cat.zh,
        desc: reg && reg.desc ? reg.desc : cat.desc,
        color: reg ? reg.color : cat.color,
        loaded: !!reg
      };
    });
    registrationOrder.forEach(function (id) {
      if (!seen[id]) {
        var reg = registered[id];
        list.push({ id: id, name: reg.name, icon: reg.icon, zh: reg.zh,
                    desc: reg.desc, color: reg.color, loaded: true });
      }
    });
    return list;
  };

  var currentWorld = null; /* {id, destroy} */

  function worldContext(id) {
    return {
      WB: WB, soul: soul, bus: WB.bus, rng: rng, hash: hash,
      el: el, fmt: fmt, worldId: id,
      remember: function (text) { return soul.remember(id, text); },
      mutate: function (amount, source) {
        return soul.mutate(amount, source || id);
      },
      back: function () { WB.router.goHub(); }
    };
  }

  WB.router = {
    parse: parseRoute,
    current: function () { return currentWorld ? currentWorld.id : null; },

    openWorld: function (id, stageEl) {
      var world = registered[id];
      if (!world) return { ok: false, error: 'world-not-loaded', id: id };
      WB.router.closeWorld();
      var stage = stageEl ||
        (typeof document !== 'undefined' && document.getElementById
          ? document.getElementById('stage-body') : null);
      if (!stage) return { ok: false, error: 'no-stage', id: id };
      stage.innerHTML = '';
      var destroy = null;
      try {
        destroy = world.open(stage, worldContext(id)) || null;
      } catch (err) {
        stage.innerHTML = '';
        var note = el('p', 'wb-error',
          'This world stumbled while opening. The hub is unharmed; ' +
          'try again or return to the grid.');
        if (note && stage.appendChild) stage.appendChild(note);
        if (typeof console !== 'undefined') console.error('[WB] world open failed', id, err);
        return { ok: false, error: 'open-threw', id: id };
      }
      currentWorld = {
        id: id,
        destroy: typeof destroy === 'function' ? destroy : null
      };
      var first = !state.stats.worldsOpened[id];
      state.stats.worldsOpened[id] = (state.stats.worldsOpened[id] || 0) + 1;
      persist();
      if (first) {
        soul.remember(id, 'Opened ' + world.name + ' for the first time.');
        soul.mutate(2, 'world-open:' + id);
      }
      WB.bus.emit('world:open', { id: id, first: first });
      return { ok: true, id: id, first: first };
    },

    closeWorld: function () {
      if (!currentWorld) return false;
      var prev = currentWorld;
      currentWorld = null;
      if (prev.destroy) {
        try { prev.destroy(); } catch (e) { /* a world must not trap the hub */ }
      }
      if (typeof document !== 'undefined' && document.getElementById) {
        var stage = document.getElementById('stage-body');
        if (stage) stage.innerHTML = '';
      }
      WB.bus.emit('world:close', { id: prev.id });
      return true;
    },

    goHub: function () {
      if (typeof location !== 'undefined') location.hash = '#/';
      else WB.router.handleHash('#/');
    },
    goWorld: function (id) {
      if (typeof location !== 'undefined') location.hash = '#/world/' + id;
      else WB.router.handleHash('#/world/' + id);
    },

    handleHash: function (hashValue) {
      var route = parseRoute(
        hashValue != null ? hashValue
          : (typeof location !== 'undefined' ? location.hash : ''));
      if (route.name === 'world') {
        showStage(route.id);
        var result = WB.router.openWorld(route.id);
        if (!result.ok) showStageError(route.id, result.error);
        return route;
      }
      WB.router.closeWorld();
      hideStage();
      if (route.name === 'section') scrollToSection(route.id);
      return route;
    }
  };

  /* ------------------------------------------------------------------ */
  /* Hub UI (guarded: skipped entirely without #app, e.g. in tests)     */
  /* ------------------------------------------------------------------ */
  var uiReady = false;
  var ui = {
    codex: { q: '', world: 'all', cat: 'all', sort: 'id', page: 1 },
    quests: { world: 'all', tier: 'all', filter: 'all', page: 1 },
    chron: { q: '', world: 'all', era: 'all', sort: 'year', page: 1 },
    vault: { world: 'all', rarity: 'all', filter: 'all', page: 1 },
    lex: { q: '', domain: 'all', page: 1 },
    stars: { q: '', con: 'all', page: 1 },
    ach: { filter: 'all' },
    palette: { q: '', mood: 'all' },
    memory: { q: '' }
  };

  function byId(id) {
    return (typeof document !== 'undefined' && document.getElementById)
      ? document.getElementById(id) : null;
  }
  function setText(id, text) {
    var node = byId(id);
    if (node) node.textContent = String(text);
    return node;
  }
  function clearNode(node) { if (node) node.innerHTML = ''; return node; }
  function append(parent, child) {
    if (parent && child && parent.appendChild) parent.appendChild(child);
    return child;
  }
  function loadingNote(text) {
    return el('p', 'wb-loading', text || 'Catalogue loading…');
  }
  function toast(message) {
    var node = byId('toast');
    if (!node) return;
    node.textContent = message;
    node.className = 'wb-toast wb-toast-show';
    setTimeout(function () { node.className = 'wb-toast'; }, 3400);
  }
  WB.toast = toast;

  function statCard(label, value, sub) {
    var card = el('div', 'wb-stat');
    append(card, el('div', 'wb-stat-value', value));
    append(card, el('div', 'wb-stat-label', label));
    if (sub) append(card, el('div', 'wb-stat-sub', sub));
    return card;
  }

  function pagerControls(kind, pageInfo) {
    var wrap = el('div', 'wb-pager');
    var prev = el('button', 'wb-btn wb-btn-small', '← Prev',
      { type: 'button', 'data-action': kind + '-prev' });
    var next = el('button', 'wb-btn wb-btn-small', 'Next →',
      { type: 'button', 'data-action': kind + '-next' });
    if (prev) prev.disabled = !pageInfo.hasPrev;
    if (next) next.disabled = !pageInfo.hasNext;
    append(wrap, prev);
    append(wrap, el('span', 'wb-pager-info',
      'Page ' + fmt(pageInfo.page) + ' of ' + fmt(pageInfo.pages) +
      ' · ' + fmt(pageInfo.total) + ' entries'));
    append(wrap, next);
    return wrap;
  }

  function fillSelect(select, values, allLabel) {
    if (!select) return;
    var current = select.value || 'all';
    select.innerHTML = '';
    var all = el('option', null, allLabel || 'All');
    if (all) { all.value = 'all'; append(select, all); }
    values.forEach(function (v) {
      var opt = el('option', null, v.label || v);
      if (opt) { opt.value = v.value || v; append(select, opt); }
    });
    select.value = current;
    if (!select.value) select.value = 'all';
  }

  function uniqueValues(items, key) {
    var seen = {}, out = [];
    (items || []).forEach(function (item) {
      if (!seen[item[key]]) { seen[item[key]] = 1; out.push(item[key]); }
    });
    return out.sort();
  }

  function worldName(id) {
    var list = WB.worldList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i].name;
    }
    return id === 'beyond' ? 'WhiskyBoss Beyond (hub)' : id;
  }

  /* --- Hero + world grid ------------------------------------------- */
  function renderHeroStats() {
    var host = clearNode(byId('hero-stats'));
    if (!host) return;
    var snap = soul.snapshot();
    var worlds = WB.worldList();
    var loaded = worlds.filter(function (w) { return w.loaded; }).length;
    append(host, statCard('worlds', loaded + ' / ' + worlds.length, 'loaded / catalogued'));
    append(host, statCard('your visits', fmt(snap.visits),
      'since ' + new Date(state.profile.firstSeen).toLocaleDateString()));
    append(host, statCard('DNA mutations', fmt(snap.mutations), 'mean byte ' + snap.dnaMean));
    append(host, statCard('memories', fmt(snap.memories), 'in the shared ledger'));
    append(host, statCard('vocabulary', fmt(snap.vocabSize), 'distinct words learned'));
    append(host, statCard('soul XP', fmt(snap.xp, true), 'level ' +
      levelForXp(snap.xp, WB.data.titles).level));
    setText('worlds-count', loaded + ' of ' + worlds.length + ' worlds loaded');
  }

  function renderWorldGrid() {
    var host = clearNode(byId('world-grid'));
    if (!host) return;
    var opened = state.stats.worldsOpened;
    WB.worldList().forEach(function (world, idx) {
      var card = el('article', 'wb-world-card' + (world.loaded ? '' : ' wb-world-pending'));
      if (card && card.style && card.style.setProperty) {
        card.style.setProperty('--world-color', world.color);
      }
      var head = el('div', 'wb-world-head');
      append(head, el('span', 'wb-world-icon', world.icon));
      append(head, el('span', 'wb-world-num', '#' + (idx + 1)));
      append(card, head);
      append(card, el('h3', 'wb-world-name', world.name));
      if (world.zh) append(card, el('div', 'wb-world-zh', world.zh));
      append(card, el('p', 'wb-world-desc', world.desc));
      var foot = el('div', 'wb-world-foot');
      var visits = opened[world.id] || 0;
      append(foot, el('span', 'wb-chip',
        visits ? 'opened ' + fmt(visits) + '×' : 'never opened'));
      if (world.loaded) {
        var btn = el('button', 'wb-btn wb-btn-primary', 'Open world →', {
          type: 'button', 'data-action': 'open-world', 'data-id': world.id
        });
        append(foot, btn);
      } else {
        append(foot, el('span', 'wb-chip wb-chip-dim', 'not loaded yet'));
      }
      append(card, foot);
      append(host, card);
    });
    renderHeroStats();
  }

  /* --- Stage -------------------------------------------------------- */
  function showStage(id) {
    var stage = byId('stage');
    if (!stage) return;
    stage.hidden = false;
    var world = WB.worldList().filter(function (w) { return w.id === id; })[0];
    setText('stage-title', world
      ? world.icon + ' ' + world.name + (world.zh ? ' · ' + world.zh : '')
      : id);
    scrollToSection('stage');
  }
  function hideStage() {
    var stage = byId('stage');
    if (stage) stage.hidden = true;
  }
  function showStageError(id, error) {
    var body = clearNode(byId('stage-body'));
    if (!body) return;
    append(body, el('p', 'wb-error',
      error === 'world-not-loaded'
        ? '"' + worldName(id) + '" has not loaded yet. Its card stays ' +
          'in the grid; once its script registers, this route will open it.'
        : 'The stage could not open "' + worldName(id) + '" (' + error + ').'));
  }
  function scrollToSection(id) {
    var node = byId(id);
    if (node && node.scrollIntoView) {
      try { node.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      catch (e) { node.scrollIntoView(); }
    }
  }

  /* --- Soul dashboard ----------------------------------------------- */
  function renderSoul() {
    var snap = soul.snapshot();
    var p = state.profile;
    var nameInput = byId('soul-name-input');
    if (nameInput && document.activeElement !== nameInput) {
      nameInput.value = p.name || '';
    }
    setText('soul-greeting', p.name
      ? 'Welcome back, ' + p.name + '.'
      : 'Welcome, unnamed visitor. Choose a name and the hub will remember it.');

    var summary = clearNode(byId('soul-summary'));
    if (summary) {
      append(summary, statCard('visits', fmt(p.visits)));
      append(summary, statCard('first seen',
        new Date(p.firstSeen).toLocaleDateString()));
      append(summary, statCard('worlds opened', snap.worldsOpened + ' / 10'));
      append(summary, statCard('mutations', fmt(snap.mutations)));
      append(summary, statCard('memories', fmt(snap.memories)));
      append(summary, statCard('vocabulary', fmt(snap.vocabSize)));
    }

    var lvl = levelForXp(snap.xp, WB.data.titles);
    var levelHost = clearNode(byId('soul-level'));
    if (levelHost) {
      append(levelHost, el('div', 'wb-level-title',
        'Level ' + lvl.level + ' — ' + lvl.title));
      var bar = el('div', 'wb-progress');
      var fill = el('div', 'wb-progress-fill');
      if (fill && fill.style) fill.style.width = Math.round(lvl.progress * 100) + '%';
      append(bar, fill);
      append(levelHost, bar);
      append(levelHost, el('div', 'wb-level-sub',
        fmt(snap.xp) + ' XP' + (lvl.nextXp
          ? ' · next level at ' + fmt(lvl.nextXp) + ' XP' : ' · maximum title')));
    }

    renderDna();
    renderVocab();
    renderTastes();
    renderRhythms();
    renderMemory();
    renderHeroStats();
  }

  function renderDna() {
    var grid = clearNode(byId('dna-grid'));
    var statsHost = clearNode(byId('dna-stats'));
    var ds = dnaStats(state.dna);
    if (statsHost) {
      append(statsHost, el('span', 'wb-chip', 'mean ' + ds.mean));
      append(statsHost, el('span', 'wb-chip', 'min ' + ds.min));
      append(statsHost, el('span', 'wb-chip', 'max ' + ds.max));
      append(statsHost, el('span', 'wb-chip', 'σ ' + ds.stdev));
      append(statsHost, el('span', 'wb-chip wb-chip-mono',
        'strand ' + ds.fingerprint));
    }
    if (grid) {
      state.dna.forEach(function (byte, idx) {
        var cell = el('button', 'wb-dna-cell', null, {
          type: 'button', 'data-action': 'dna-cell', 'data-id': String(idx),
          title: 'byte ' + idx + ' = ' + byte,
          'aria-label': 'DNA byte ' + idx + ', value ' + byte
        });
        if (cell && cell.style) {
          cell.style.background =
            'hsl(' + Math.round(byte / 255 * 300) + ',70%,' +
            (22 + Math.round(byte / 255 * 38)) + '%)';
        }
        append(grid, cell);
      });
    }
    renderGenes();
  }

  function renderGenes() {
    var host = clearNode(byId('gene-panel'));
    if (!host) return;
    if (!WB.data.genes) { append(host, loadingNote('Gene catalogue loading…')); return; }
    var expressed = decodeGenes(state.dna, WB.data.genes, 14);
    append(host, el('h4', null, 'Strongest expressed genes (fictional lore)'));
    if (!expressed.length) {
      append(host, el('p', 'wb-dim',
        'No genes currently expressed. Mutate your DNA — open worlds, ' +
        'claim quests, analyse text — and traits will surface.'));
      return;
    }
    var list = el('ul', 'wb-gene-list');
    expressed.forEach(function (gene) {
      var item = el('li', 'wb-gene');
      append(item, el('strong', null, gene.name));
      append(item, el('span', null, ' ' + gene.trait));
      append(item, el('span', 'wb-dim',
        ' · byte ' + gene.byte + '=' + gene.value +
        ' ≥ ' + gene.threshold + ' (' + gene.dominance + ')'));
      append(list, item);
    });
    append(host, list);
    var total = decodeGenes(state.dna, WB.data.genes).length;
    append(host, el('p', 'wb-dim',
      fmt(total) + ' of ' + fmt(WB.data.genes.length) +
      ' catalogued genes expressed by the current strand.'));
  }

  function showByteGenes(idx) {
    var host = clearNode(byId('gene-panel'));
    if (!host) return;
    var byte = state.dna[idx];
    append(host, el('h4', null, 'DNA byte ' + idx + ' = ' + byte));
    var genes = genesForByte(WB.data.genes || [], idx);
    if (!genes.length) {
      append(host, el('p', 'wb-dim', 'Gene catalogue not loaded yet.'));
      return;
    }
    var list = el('ul', 'wb-gene-list');
    genes.forEach(function (gene) {
      var on = byte >= gene.threshold;
      var item = el('li', 'wb-gene' + (on ? ' wb-gene-on' : ''));
      append(item, el('strong', null, gene.name));
      append(item, el('span', null, ' ' + gene.trait));
      append(item, el('span', 'wb-dim',
        ' · chr ' + gene.chromosome + gene.band +
        ' · threshold ' + gene.threshold + ' · ' +
        (on ? 'expressed' : 'silent')));
      append(list, item);
    });
    append(host, list);
    var back = el('button', 'wb-btn wb-btn-small', '← Strongest genes',
      { type: 'button', 'data-action': 'genes-top' });
    append(host, back);
  }

  function renderVocab() {
    var host = clearNode(byId('vocab-list'));
    if (!host) return;
    var top = vocabTop(state.profile.vocab, 30);
    if (!top.length) {
      append(host, el('p', 'wb-dim',
        'No vocabulary yet. Analyse some text below, or let the worlds ' +
        'teach the hub how you speak.'));
      return;
    }
    top.forEach(function (entry) {
      var chip = el('span', 'wb-chip wb-vocab-chip');
      append(chip, el('span', null, entry.word));
      append(chip, el('span', 'wb-chip-count', '×' + entry.count));
      append(host, chip);
    });
  }

  function renderTastes() {
    var host = clearNode(byId('taste-bars'));
    if (!host) return;
    tasteProfile(state.profile.tastes).forEach(function (row) {
      var line = el('div', 'wb-bar-row');
      append(line, el('span', 'wb-bar-label', row.taste));
      var bar = el('div', 'wb-progress wb-bar');
      var fill = el('div', 'wb-progress-fill wb-taste-' + row.taste);
      if (fill && fill.style) {
        fill.style.width = Math.round(row.ratio * 100) + '%';
      }
      append(bar, fill);
      append(line, bar);
      append(line, el('span', 'wb-bar-value', fmt(row.value)));
      append(host, line);
    });
  }

  function renderRhythms() {
    var host = clearNode(byId('rhythm-chart'));
    if (!host) return;
    var profile = rhythmProfile(state.profile.rhythms);
    var max = Math.max(1, Math.max.apply(null, profile.hours));
    var chart = el('div', 'wb-rhythm');
    profile.hours.forEach(function (n, hour) {
      var col = el('div', 'wb-rhythm-col',
        null, { title: hour + ':00 — ' + n + ' visit(s)' });
      var bar = el('div', 'wb-rhythm-bar' +
        (hour === profile.peakHour && n > 0 ? ' wb-rhythm-peak' : ''));
      if (bar && bar.style) {
        bar.style.height = Math.max(3, Math.round(n / max * 100)) + '%';
      }
      append(col, bar);
      append(col, el('span', 'wb-rhythm-hour',
        hour % 6 === 0 ? String(hour) : ''));
      append(chart, col);
    });
    append(host, chart);
    append(host, el('p', 'wb-dim', profile.total
      ? 'Peak visiting hour: ' + profile.peakHour + ':00 across ' +
        fmt(profile.total) + ' logged visits.'
      : 'No rhythms logged yet.'));
  }

  function renderMemory() {
    var host = clearNode(byId('memory-list'));
    if (!host) return;
    var entries = memorySearch(state.memory, ui.memory.q);
    setText('memory-count', fmt(entries.length) + ' of ' +
      fmt(state.memory.length) + ' memories');
    if (!entries.length) {
      append(host, el('p', 'wb-dim',
        state.memory.length
          ? 'No memories match that search.'
          : 'The ledger is empty. Open a world, claim a quest, or name ' +
            'yourself — the hub will start remembering.'));
      return;
    }
    entries.slice(0, 60).forEach(function (entry) {
      var row = el('div', 'wb-memory');
      append(row, el('span', 'wb-chip wb-memory-world', worldName(entry.world)));
      append(row, el('span', 'wb-memory-text', entry.text));
      append(row, el('span', 'wb-dim wb-memory-time', timeAgo(entry.t)));
      append(host, row);
    });
    if (entries.length > 60) {
      append(host, el('p', 'wb-dim',
        'Showing the newest 60 of ' + fmt(entries.length) +
        '. Search to narrow the ledger.'));
    }
  }

  function runAnalyzer() {
    var input = byId('analyzer-input');
    var host = clearNode(byId('analyzer-result'));
    if (!input || !host) return;
    var text = input.value || '';
    if (!text.trim()) {
      append(host, el('p', 'wb-dim', 'Paste or write something first.'));
      return;
    }
    if (!WB.data.lexicon) {
      append(host, loadingNote('Lexicon still loading — try again in a moment.'));
      return;
    }
    var result = analyzeText(text, WB.data.lexicon);
    var learned = soul.learn(text);
    Object.keys(result.tastes).forEach(function (taste) {
      soul.taste(taste, result.tastes[taste]);
    });
    soul.addXp(Math.min(25, result.matched));
    soul.mutate(clamp(Math.round(result.arousal * 6), 1, 8),
      'lexicon:' + hash(text));
    soul.remember('beyond',
      'Analysed ' + result.tokens + ' words; mood read as "' +
      result.mood + '" (valence ' + result.valence + ').');
    append(host, el('h4', null, 'Mood: ' + result.mood));
    var chips = el('div', 'wb-chip-row');
    append(chips, el('span', 'wb-chip', fmt(result.tokens) + ' tokens'));
    append(chips, el('span', 'wb-chip',
      fmt(result.matched) + ' lexicon matches (' +
      Math.round(result.coverage * 100) + '%)'));
    append(chips, el('span', 'wb-chip', 'valence ' + result.valence));
    append(chips, el('span', 'wb-chip', 'arousal ' + result.arousal));
    append(chips, el('span', 'wb-chip',
      fmt(learned.newWords) + ' new words learned'));
    append(host, chips);
    if (result.top.length) {
      var list = el('ul', 'wb-hit-list');
      result.top.forEach(function (hit) {
        append(list, el('li', null,
          hit.word + ' ×' + hit.count + ' · ' + hit.domain +
          ' · valence ' + hit.valence + ' · ' + hit.taste));
      });
      append(host, list);
    }
    renderSoul();
    checkAchievements();
  }

  /* --- Codex --------------------------------------------------------- */
  function renderCodex() {
    var host = clearNode(byId('codex-results'));
    var pager = clearNode(byId('codex-pager'));
    if (!host) return;
    if (!WB.data.codex) { append(host, loadingNote()); return; }
    var page = searchCodex(WB.data.codex, {
      q: ui.codex.q, world: ui.codex.world, cat: ui.codex.cat,
      sort: ui.codex.sort, page: ui.codex.page, per: 12
    });
    ui.codex.page = page.page;
    setText('codex-count', fmt(page.total) + ' of ' +
      fmt(WB.data.codex.length) + ' fictional lore entries');
    if (!page.items.length) {
      append(host, el('p', 'wb-dim', 'No codex entries match. Loosen the filters.'));
    }
    page.items.forEach(function (entry) {
      var card = el('article', 'wb-card wb-codex-card');
      append(card, el('h4', null, entry.title));
      var meta = el('div', 'wb-chip-row');
      append(meta, el('span', 'wb-chip', worldName(entry.world)));
      append(meta, el('span', 'wb-chip', entry.cat));
      append(meta, el('span', 'wb-chip wb-chip-dim', entry.era));
      if (state.stats.codexRead[entry.id]) {
        append(meta, el('span', 'wb-chip wb-chip-done', 'read'));
      }
      append(card, meta);
      append(card, el('p', 'wb-card-body',
        entry.body.length > 220 ? entry.body.slice(0, 220) + '…' : entry.body));
      append(card, el('button', 'wb-btn wb-btn-small', 'Read entry', {
        type: 'button', 'data-action': 'codex-read', 'data-id': entry.id
      }));
      append(host, card);
    });
    if (pager) append(pager, pagerControls('codex', page));
  }

  function readCodexEntry(id) {
    var host = clearNode(byId('codex-reader'));
    if (!host || !WB.data.codex) return;
    var entry = null;
    for (var i = 0; i < WB.data.codex.length; i++) {
      if (WB.data.codex[i].id === id) { entry = WB.data.codex[i]; break; }
    }
    if (!entry) return;
    if (!state.stats.codexRead[id]) {
      state.stats.codexRead[id] = Date.now();
      soul.addXp(2);
      persist();
    }
    append(host, el('div', 'wb-reader-kicker',
      entry.id + ' · ' + worldName(entry.world) + ' · ' + entry.cat +
      ' · ' + entry.era + ' · fictional lore (虛構)'));
    append(host, el('h3', null, entry.title));
    append(host, el('p', 'wb-reader-body', entry.body));
    var tags = el('div', 'wb-chip-row');
    entry.tags.forEach(function (tag) {
      append(tags, el('span', 'wb-chip wb-chip-dim', '#' + tag));
    });
    append(tags, el('span', 'wb-chip', 'weight ' + entry.weight));
    append(host, tags);
    scrollToSection('codex-reader');
    renderCodex();
    renderHeroStats();
    checkAchievements();
  }

  /* --- Quests + achievements ---------------------------------------- */
  function renderQuests() {
    var host = clearNode(byId('quests-results'));
    var pager = clearNode(byId('quests-pager'));
    if (!host) return;
    if (!WB.data.quests) { append(host, loadingNote()); return; }
    var snap = soul.snapshot();
    var items = filterBy(WB.data.quests, 'world', ui.quests.world);
    items = filterBy(items, 'tier', ui.quests.tier);
    if (ui.quests.filter !== 'all') {
      items = items.filter(function (quest) {
        var st = questStatus(quest, snap, state.stats.questsDone);
        if (ui.quests.filter === 'claimable') return st.claimable;
        if (ui.quests.filter === 'claimed') return st.claimed;
        if (ui.quests.filter === 'open') return !st.claimed;
        return true;
      });
    }
    /* Claimable first, then closest to completion. */
    items = items.slice().sort(function (a, b) {
      var sa = questStatus(a, snap, state.stats.questsDone);
      var sb = questStatus(b, snap, state.stats.questsDone);
      if (sa.claimable !== sb.claimable) return sa.claimable ? -1 : 1;
      if (sa.claimed !== sb.claimed) return sa.claimed ? 1 : -1;
      return sb.ratio - sa.ratio;
    });
    var page = paginate(items, ui.quests.page, 12);
    ui.quests.page = page.page;
    setText('quests-count', fmt(page.total) + ' quests · ' +
      fmt(snap.questsDone) + ' claimed so far');
    if (!page.items.length) {
      append(host, el('p', 'wb-dim', 'No quests match those filters.'));
    }
    page.items.forEach(function (quest) {
      var st = questStatus(quest, snap, state.stats.questsDone);
      var card = el('article', 'wb-card wb-quest-card' +
        (st.claimed ? ' wb-card-done' : st.claimable ? ' wb-card-ready' : ''));
      append(card, el('h4', null, quest.title));
      var meta = el('div', 'wb-chip-row');
      append(meta, el('span', 'wb-chip', worldName(quest.world)));
      append(meta, el('span', 'wb-chip', quest.tier));
      append(meta, el('span', 'wb-chip wb-chip-dim',
        'reward: DNA ×' + quest.rewardDna + ' · ' + quest.xp + ' XP'));
      append(card, meta);
      append(card, el('p', 'wb-card-body', quest.objective));
      var bar = el('div', 'wb-progress');
      var fill = el('div', 'wb-progress-fill');
      if (fill && fill.style) fill.style.width = Math.round(st.ratio * 100) + '%';
      append(bar, fill);
      append(card, bar);
      var foot = el('div', 'wb-card-foot');
      append(foot, el('span', 'wb-dim',
        quest.metric + ': ' + fmt(st.value) + ' / ' + fmt(st.target)));
      if (st.claimed) {
        append(foot, el('span', 'wb-chip wb-chip-done', 'claimed'));
      } else if (st.claimable) {
        append(foot, el('button', 'wb-btn wb-btn-primary wb-btn-small',
          'Claim reward', { type: 'button', 'data-action': 'quest-claim',
                            'data-id': quest.id }));
      } else {
        append(foot, el('span', 'wb-chip wb-chip-dim',
          fmt(st.remaining) + ' to go'));
      }
      append(card, foot);
      append(host, card);
    });
    if (pager) append(pager, pagerControls('quests', page));
  }

  function claimQuest(id) {
    if (!WB.data.quests) return;
    var quest = null;
    for (var i = 0; i < WB.data.quests.length; i++) {
      if (WB.data.quests[i].id === id) { quest = WB.data.quests[i]; break; }
    }
    if (!quest) return;
    var st = questStatus(quest, soul.snapshot(), state.stats.questsDone);
    if (!st.claimable) { toast('That quest is not claimable yet.'); return; }
    state.stats.questsDone[id] = Date.now();
    soul.addXp(quest.xp);
    soul.mutate(quest.rewardDna, 'quest:' + id);
    soul.remember(quest.world,
      'Completed the quest "' + quest.title + '" (+' + quest.xp + ' XP).');
    persist(true);
    WB.bus.emit('quest:claim', { id: id, xp: quest.xp });
    toast('Quest claimed: ' + quest.title);
    renderQuests(); renderSoul(); checkAchievements();
  }

  function checkAchievements() {
    if (!WB.data.achievements) return [];
    var newly = [];
    for (var pass = 0; pass < 5; pass++) {
      var results = evalAchievements(
        WB.data.achievements, soul.snapshot(), state.stats.achievements);
      var fresh = results.filter(function (r) { return r.newly; });
      if (!fresh.length) break;
      fresh.forEach(function (r) {
        state.stats.achievements[r.id] = Date.now();
        newly.push(r);
      });
      persist();
    }
    if (newly.length) {
      newly.slice(0, 5).forEach(function (r) {
        soul.remember('beyond',
          'Achievement unlocked: "' + r.name + '" (' + r.tier + ').');
        WB.bus.emit('achievement:unlock', { id: r.id, name: r.name });
      });
      if (newly.length > 5) {
        soul.remember('beyond',
          '…and ' + (newly.length - 5) + ' more achievements in the same breath.');
      }
      toast(newly.length + ' achievement(s) unlocked');
    }
    renderAchievements();
    return newly;
  }

  function renderAchievements() {
    var host = clearNode(byId('ach-results'));
    if (!host) return;
    if (!WB.data.achievements) { append(host, loadingNote()); return; }
    var results = evalAchievements(
      WB.data.achievements, soul.snapshot(), state.stats.achievements);
    var unlocked = results.filter(function (r) { return r.unlocked; }).length;
    setText('ach-summary', fmt(unlocked) + ' of ' + fmt(results.length) +
      ' achievements unlocked');
    var byIdMap = {};
    WB.data.achievements.forEach(function (a) { byIdMap[a.id] = a; });
    var shown = results.filter(function (r) {
      if (ui.ach.filter === 'unlocked') return r.unlocked;
      if (ui.ach.filter === 'locked') return !r.unlocked;
      if (ui.ach.filter === 'near') return !r.unlocked && r.ratio >= 0.5;
      return true;
    }).sort(function (a, b) {
      if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
      return b.ratio - a.ratio;
    }).slice(0, 36);
    if (!shown.length) {
      append(host, el('p', 'wb-dim', 'Nothing here under that filter yet.'));
    }
    shown.forEach(function (r) {
      var a = byIdMap[r.id];
      var card = el('article', 'wb-card wb-ach-card' +
        (r.unlocked ? ' wb-card-done' : ''));
      append(card, el('h4', null, (r.unlocked ? '★ ' : '☆ ') + r.name));
      var meta = el('div', 'wb-chip-row');
      append(meta, el('span', 'wb-chip', r.tier));
      append(meta, el('span', 'wb-chip wb-chip-dim', a.desc));
      append(card, meta);
      var bar = el('div', 'wb-progress');
      var fill = el('div', 'wb-progress-fill');
      if (fill && fill.style) fill.style.width = Math.round(r.ratio * 100) + '%';
      append(bar, fill);
      append(card, bar);
      append(card, el('div', 'wb-dim',
        a.metric + ': ' + fmt(r.value) + ' / ' + fmt(r.target)));
      append(host, card);
    });
  }

  /* --- Chronicle ------------------------------------------------------ */
  function renderChronicle() {
    var host = clearNode(byId('chron-results'));
    var pager = clearNode(byId('chron-pager'));
    if (!host) return;
    if (!WB.data.chronicle) { append(host, loadingNote()); return; }
    var page = filterChronicle(WB.data.chronicle, {
      q: ui.chron.q, world: ui.chron.world, era: ui.chron.era,
      sort: ui.chron.sort, page: ui.chron.page, per: 15
    });
    ui.chron.page = page.page;
    setText('chron-count', fmt(page.total) +
      ' fictional chronicle entries (虛構)');
    if (!page.items.length) {
      append(host, el('p', 'wb-dim', 'The chronicle is silent on that.'));
    }
    page.items.forEach(function (entry) {
      var row = el('article', 'wb-chron-row');
      append(row, el('div', 'wb-chron-year',
        entry.year < 0 ? Math.abs(entry.year) + ' BB' : String(entry.year)));
      var main = el('div', 'wb-chron-main');
      append(main, el('h4', null, entry.title));
      append(main, el('p', 'wb-card-body', entry.text));
      var meta = el('div', 'wb-chip-row');
      append(meta, el('span', 'wb-chip', worldName(entry.world)));
      append(meta, el('span', 'wb-chip wb-chip-dim', entry.era));
      append(meta, el('span', 'wb-chip wb-chip-dim',
        'impact ' + entry.impact + '/10'));
      entry.tags.forEach(function (tag) {
        append(meta, el('span', 'wb-chip wb-chip-dim', '#' + tag));
      });
      append(main, meta);
      append(row, main);
      append(host, row);
    });
    if (pager) append(pager, pagerControls('chron', page));
  }

  /* --- Relic vault ---------------------------------------------------- */
  function renderVault() {
    var host = clearNode(byId('vault-results'));
    var pager = clearNode(byId('vault-pager'));
    if (!host) return;
    if (!WB.data.relics) { append(host, loadingNote()); return; }
    var snap = soul.snapshot();
    var items = filterBy(WB.data.relics, 'world', ui.vault.world);
    items = filterBy(items, 'rarity', ui.vault.rarity);
    if (ui.vault.filter !== 'all') {
      items = items.filter(function (relic) {
        var st = relicStatus(relic, snap, state.stats.relics);
        if (ui.vault.filter === 'collected') return st.collected;
        if (ui.vault.filter === 'unlockable') return st.unlockable;
        if (ui.vault.filter === 'locked') return !st.collected && !st.unlockable;
        return true;
      });
    }
    items = items.slice().sort(function (a, b) {
      var sa = relicStatus(a, snap, state.stats.relics);
      var sb = relicStatus(b, snap, state.stats.relics);
      if (sa.unlockable !== sb.unlockable) return sa.unlockable ? -1 : 1;
      if (sa.collected !== sb.collected) return sa.collected ? -1 : 1;
      return sb.ratio - sa.ratio;
    });
    var page = paginate(items, ui.vault.page, 12);
    ui.vault.page = page.page;
    setText('vault-count', fmt(snap.relics) + ' collected · ' +
      fmt(page.total) + ' relics shown (fictional, 虛構)');
    if (!page.items.length) {
      append(host, el('p', 'wb-dim', 'The vault shelf is empty under those filters.'));
    }
    page.items.forEach(function (relic) {
      var st = relicStatus(relic, snap, state.stats.relics);
      var card = el('article', 'wb-card wb-relic-card wb-rarity-' +
        relic.rarity.toLowerCase() +
        (st.collected ? ' wb-card-done' : st.unlockable ? ' wb-card-ready' : ''));
      append(card, el('h4', null, relic.name));
      var meta = el('div', 'wb-chip-row');
      append(meta, el('span', 'wb-chip', relic.rarity));
      append(meta, el('span', 'wb-chip', worldName(relic.world)));
      append(meta, el('span', 'wb-chip wb-chip-dim', relic.material));
      append(card, meta);
      append(card, el('p', 'wb-card-body',
        'From ' + relic.origin + '. ' + relic.power));
      var bar = el('div', 'wb-progress');
      var fill = el('div', 'wb-progress-fill');
      if (fill && fill.style) fill.style.width = Math.round(st.ratio * 100) + '%';
      append(bar, fill);
      append(card, bar);
      var foot = el('div', 'wb-card-foot');
      append(foot, el('span', 'wb-dim',
        relic.metric + ': ' + fmt(st.value) + ' / ' + fmt(st.target)));
      if (st.collected) {
        append(foot, el('span', 'wb-chip wb-chip-done', 'in your vault'));
      } else if (st.unlockable) {
        append(foot, el('button', 'wb-btn wb-btn-primary wb-btn-small',
          'Collect relic', { type: 'button', 'data-action': 'relic-collect',
                             'data-id': relic.id }));
      } else {
        append(foot, el('span', 'wb-chip wb-chip-dim', 'sealed'));
      }
      append(card, foot);
      append(host, card);
    });
    if (pager) append(pager, pagerControls('vault', page));
  }

  function collectRelic(id) {
    if (!WB.data.relics) return;
    var relic = null;
    for (var i = 0; i < WB.data.relics.length; i++) {
      if (WB.data.relics[i].id === id) { relic = WB.data.relics[i]; break; }
    }
    if (!relic) return;
    var st = relicStatus(relic, soul.snapshot(), state.stats.relics);
    if (!st.unlockable) { toast('That relic is still sealed.'); return; }
    state.stats.relics[id] = Date.now();
    soul.addXp(15);
    soul.mutate(4, 'relic:' + id);
    soul.remember(relic.world, 'Collected the relic "' + relic.name + '".');
    persist(true);
    WB.bus.emit('relic:collect', { id: id });
    toast('Relic collected: ' + relic.name);
    renderVault(); renderSoul(); checkAchievements();
  }

  /* --- Palette lab ---------------------------------------------------- */
  function applyPalette(palette, save) {
    if (!palette || typeof document === 'undefined') return;
    var vars = paletteVars(palette);
    var root = document.documentElement;
    if (root && root.style && root.style.setProperty) {
      Object.keys(vars).forEach(function (key) {
        root.style.setProperty(key, vars[key]);
      });
    }
    if (save) {
      soul.set('palette', palette.id);
      soul.remember('beyond',
        'Repainted the hub with the "' + palette.name + '" palette.');
    }
    setText('palette-current', 'Current palette: ' + palette.name +
      ' (' + palette.mood + (palette.dark ? ', dark' : ', light') + ')');
  }

  function renderPalettes() {
    var host = clearNode(byId('palette-results'));
    if (!host) return;
    if (!WB.data.palettes) { append(host, loadingNote()); return; }
    var items = filterBy(WB.data.palettes, 'mood', ui.palette.mood);
    items = searchCatalog(items, ui.palette.q, ['name', 'mood']);
    var currentId = soul.get('palette', null);
    items.slice(0, 24).forEach(function (palette) {
      var card = el('article', 'wb-card wb-palette-card' +
        (palette.id === currentId ? ' wb-card-done' : ''));
      var swatches = el('div', 'wb-swatches');
      [palette.bg, palette.surface, palette.accent, palette.accent2,
       palette.text].forEach(function (color) {
        var sw = el('span', 'wb-swatch', null, { title: color });
        if (sw && sw.style) sw.style.background = color;
        append(swatches, sw);
      });
      append(card, swatches);
      append(card, el('h4', null, palette.name));
      append(card, el('p', 'wb-dim',
        palette.mood + ' · ' + (palette.dark ? 'dark' : 'light')));
      append(card, el('button', 'wb-btn wb-btn-small',
        palette.id === currentId ? 'Applied' : 'Apply palette', {
          type: 'button', 'data-action': 'palette-apply',
          'data-id': palette.id
        }));
      append(host, card);
    });
    if (items.length > 24) {
      append(host, el('p', 'wb-dim',
        'Showing 24 of ' + fmt(items.length) + ' palettes. Search to narrow.'));
    }
    if (!items.length) {
      append(host, el('p', 'wb-dim', 'No palettes match.'));
    }
  }

  /* --- Lexicon explorer + stars --------------------------------------- */
  function renderLexicon() {
    var host = clearNode(byId('lex-results'));
    var pager = clearNode(byId('lex-pager'));
    if (!host) return;
    if (!WB.data.lexicon) { append(host, loadingNote()); return; }
    var items = filterBy(WB.data.lexicon, 'domain', ui.lex.domain);
    items = searchCatalog(items, ui.lex.q, ['word', 'gloss', 'taste']);
    var page = paginate(items, ui.lex.page, 18);
    ui.lex.page = page.page;
    if (!page.items.length) {
      append(host, el('p', 'wb-dim', 'No lexicon entries match.'));
    }
    page.items.forEach(function (entry) {
      var card = el('article', 'wb-card wb-lex-card');
      var head = el('div', 'wb-lex-head');
      append(head, el('strong', 'wb-lex-word', entry.word));
      append(head, el('span', 'wb-dim', entry.pos + ' · ' + entry.domain +
        ' · ' + entry.origin));
      append(card, head);
      append(card, el('p', 'wb-card-body', entry.gloss));
      var meta = el('div', 'wb-chip-row');
      append(meta, el('span', 'wb-chip', 'valence ' + entry.valence));
      append(meta, el('span', 'wb-chip', 'arousal ' + entry.arousal));
      append(meta, el('span', 'wb-chip wb-chip-dim', entry.taste));
      append(card, meta);
      append(host, card);
    });
    if (pager) append(pager, pagerControls('lex', page));
  }

  function renderStars() {
    var host = clearNode(byId('stars-results'));
    var pager = clearNode(byId('stars-pager'));
    if (!host) return;
    if (!WB.data.stars) { append(host, loadingNote()); return; }
    var items = filterBy(WB.data.stars, 'constellation', ui.stars.con);
    items = searchCatalog(items, ui.stars.q, ['name', 'constellation']);
    items = items.slice().sort(function (a, b) { return a.mag - b.mag; });
    var page = paginate(items, ui.stars.page, 18);
    ui.stars.page = page.page;
    if (!page.items.length) {
      append(host, el('p', 'wb-dim', 'No stars match. The sky is patient.'));
    }
    page.items.forEach(function (star) {
      var card = el('article', 'wb-card wb-star-card');
      var head = el('div', 'wb-lex-head');
      var dot = el('span', 'wb-star-dot');
      if (dot && dot.style) {
        dot.style.background = star.color;
        var size = Math.round(starProject(star, 100, 100).r * 4) + 'px';
        dot.style.width = size; dot.style.height = size;
      }
      append(head, dot);
      append(head, el('strong', null, star.name));
      append(card, head);
      append(card, el('p', 'wb-dim',
        star.constellation + ' · RA ' + star.ra + 'h · Dec ' + star.dec +
        '° · mag ' + star.mag + ' · ' + star.spectral + '-type · ' +
        fmt(star.temp) + ' K · ' + fmt(star.distLy) + ' ly (fictional)'));
      append(host, card);
    });
    if (pager) append(pager, pagerControls('stars', page));
  }

  var starfieldTimer = null;
  function drawStarfield() {
    var canvas = byId('starfield');
    if (!canvas || !canvas.getContext) return;
    var ctx;
    try { ctx = canvas.getContext('2d'); } catch (e) { return; }
    if (!ctx) return;
    var width = canvas.clientWidth || 960;
    var height = canvas.clientHeight || 420;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    ctx.clearRect(0, 0, width, height);
    var stars = WB.data.stars || [];
    var t = Date.now() / 1400;
    var limit = Math.min(stars.length, 1400);
    for (var i = 0; i < limit; i++) {
      var star = stars[i];
      var p = starProject(star, width, height);
      var twinkle = 0.65 + 0.35 * Math.sin(t + i * 1.7);
      ctx.globalAlpha = clamp(twinkle * (1.15 - star.mag / 8), 0.08, 1);
      ctx.fillStyle = star.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function startStarfield() {
    drawStarfield();
    var reduced = false;
    try {
      reduced = typeof matchMedia !== 'undefined' &&
        matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch (e) { reduced = false; }
    if (reduced || typeof setInterval === 'undefined') return;
    if (starfieldTimer) clearInterval(starfieldTimer);
    starfieldTimer = setInterval(drawStarfield, 900);
    if (starfieldTimer && starfieldTimer.unref) starfieldTimer.unref();
  }

  /* --- Help + glossary -------------------------------------------------- */
  function renderHelp() {
    var host = clearNode(byId('help-results'));
    if (!host) return;
    if (!WB.data.faq) { append(host, loadingNote()); return; }
    WB.data.faq.forEach(function (item) {
      var details = el('details', 'wb-faq');
      append(details, el('summary', null, item.q));
      append(details, el('p', null, item.a));
      append(host, details);
    });
  }

  function renderGlossary(query) {
    var host = clearNode(byId('glossary-results'));
    if (!host) return;
    if (!WB.data.glossary) { append(host, loadingNote()); return; }
    var items = searchCatalog(WB.data.glossary, query, ['term', 'def']);
    items.slice(0, 40).forEach(function (entry) {
      var row = el('div', 'wb-gloss-row');
      append(row, el('strong', null, entry.term));
      append(row, el('span', 'wb-dim', ' — ' + entry.def));
      append(host, row);
    });
    if (!items.length) {
      append(host, el('p', 'wb-dim', 'No glossary terms match.'));
    }
  }

  /* --- Wiring ---------------------------------------------------------- */
  function populateFilters() {
    var worldOptions = WB.worldList().map(function (w) {
      return { value: w.id, label: w.name };
    }).concat([{ value: 'beyond', label: 'WhiskyBoss Beyond (hub)' }]);
    fillSelect(byId('codex-world'), worldOptions, 'All worlds');
    fillSelect(byId('quests-world'), worldOptions, 'All worlds');
    fillSelect(byId('chron-world'), worldOptions, 'All worlds');
    fillSelect(byId('vault-world'), worldOptions, 'All worlds');
    if (WB.data.codex) {
      fillSelect(byId('codex-cat'), uniqueValues(WB.data.codex, 'cat'),
        'All categories');
    }
    if (WB.data.quests) {
      fillSelect(byId('quests-tier'), uniqueValues(WB.data.quests, 'tier'),
        'All tiers');
    }
    if (WB.data.chronicle) {
      fillSelect(byId('chron-era'), uniqueValues(WB.data.chronicle, 'era'),
        'All eras');
    }
    if (WB.data.relics) {
      fillSelect(byId('vault-rarity'), uniqueValues(WB.data.relics, 'rarity'),
        'All rarities');
    }
    if (WB.data.lexicon) {
      fillSelect(byId('lex-domain'), uniqueValues(WB.data.lexicon, 'domain'),
        'All domains');
    }
    if (WB.data.stars) {
      fillSelect(byId('stars-con'),
        uniqueValues(WB.data.stars, 'constellation'), 'All constellations');
    }
    if (WB.data.palettes) {
      fillSelect(byId('palette-mood'), uniqueValues(WB.data.palettes, 'mood'),
        'All moods');
    }
  }

  function bindControls() {
    function bind(id, evt, fn) {
      var node = byId(id);
      if (node) on(node, evt, fn);
    }
    bind('codex-q', 'input', function (e) {
      ui.codex.q = e.target.value; ui.codex.page = 1; renderCodex();
    });
    bind('codex-world', 'change', function (e) {
      ui.codex.world = e.target.value; ui.codex.page = 1; renderCodex();
    });
    bind('codex-cat', 'change', function (e) {
      ui.codex.cat = e.target.value; ui.codex.page = 1; renderCodex();
    });
    bind('codex-sort', 'change', function (e) {
      ui.codex.sort = e.target.value; ui.codex.page = 1; renderCodex();
    });
    bind('quests-world', 'change', function (e) {
      ui.quests.world = e.target.value; ui.quests.page = 1; renderQuests();
    });
    bind('quests-tier', 'change', function (e) {
      ui.quests.tier = e.target.value; ui.quests.page = 1; renderQuests();
    });
    bind('quests-filter', 'change', function (e) {
      ui.quests.filter = e.target.value; ui.quests.page = 1; renderQuests();
    });
    bind('ach-filter', 'change', function (e) {
      ui.ach.filter = e.target.value; renderAchievements();
    });
    bind('chron-q', 'input', function (e) {
      ui.chron.q = e.target.value; ui.chron.page = 1; renderChronicle();
    });
    bind('chron-world', 'change', function (e) {
      ui.chron.world = e.target.value; ui.chron.page = 1; renderChronicle();
    });
    bind('chron-era', 'change', function (e) {
      ui.chron.era = e.target.value; ui.chron.page = 1; renderChronicle();
    });
    bind('chron-sort', 'change', function (e) {
      ui.chron.sort = e.target.value; ui.chron.page = 1; renderChronicle();
    });
    bind('vault-world', 'change', function (e) {
      ui.vault.world = e.target.value; ui.vault.page = 1; renderVault();
    });
    bind('vault-rarity', 'change', function (e) {
      ui.vault.rarity = e.target.value; ui.vault.page = 1; renderVault();
    });
    bind('vault-filter', 'change', function (e) {
      ui.vault.filter = e.target.value; ui.vault.page = 1; renderVault();
    });
    bind('palette-q', 'input', function (e) {
      ui.palette.q = e.target.value; renderPalettes();
    });
    bind('palette-mood', 'change', function (e) {
      ui.palette.mood = e.target.value; renderPalettes();
    });
    bind('lex-q', 'input', function (e) {
      ui.lex.q = e.target.value; ui.lex.page = 1; renderLexicon();
    });
    bind('lex-domain', 'change', function (e) {
      ui.lex.domain = e.target.value; ui.lex.page = 1; renderLexicon();
    });
    bind('stars-q', 'input', function (e) {
      ui.stars.q = e.target.value; ui.stars.page = 1; renderStars();
    });
    bind('stars-con', 'change', function (e) {
      ui.stars.con = e.target.value; ui.stars.page = 1; renderStars();
    });
    bind('memory-search', 'input', function (e) {
      ui.memory.q = e.target.value; renderMemory();
    });
    bind('glossary-q', 'input', function (e) {
      renderGlossary(e.target.value);
    });
    bind('analyzer-run', 'click', runAnalyzer);
    bind('stage-back', 'click', function () { WB.router.goHub(); });
    bind('soul-name-save', 'click', function () {
      var input = byId('soul-name-input');
      if (!input) return;
      var name = soul.setName(input.value);
      toast(name ? 'The hub will remember you as ' + name + '.'
                 : 'Name cleared.');
      renderSoul(); checkAchievements();
    });
    bind('soul-export', 'click', function () {
      var area = byId('soul-io');
      if (area) { area.value = soul.exportJSON(); area.select(); }
      setText('soul-io-msg',
        'Soul exported below. Keep it private — it contains your memories.');
    });
    bind('soul-import', 'click', function () {
      var area = byId('soul-io');
      if (!area || !area.value.trim()) {
        setText('soul-io-msg', 'Paste a soul export first.');
        return;
      }
      var result = soul.importJSON(area.value);
      setText('soul-io-msg', result.ok
        ? 'Soul imported: ' + result.visits + ' visits, ' +
          result.memories + ' memories.'
        : 'Import failed: ' + result.error);
      if (result.ok) { renderAll(); checkAchievements(); }
    });
    bind('soul-reset', 'click', function () {
      var sure = true;
      if (typeof confirm !== 'undefined') {
        sure = confirm('Reset your soul? Profile, DNA, vocabulary and ' +
          'memories will start over. This cannot be undone.');
      }
      if (!sure) return;
      soul.reset();
      soul.touchVisit();
      soul.remember('beyond', 'Began again with a fresh soul.');
      setText('soul-io-msg', 'Soul reset. A new strand has been spun.');
      renderAll();
    });
    bind('soul-mutate', 'click', function () {
      soul.mutate(8, 'hub:manual-mutation');
      soul.remember('beyond', 'Asked the hub to mutate the strand directly.');
      renderSoul(); checkAchievements();
    });

    /* Delegated actions for dynamically rendered cards/pagers. */
    on(document, 'click', function (event) {
      var target = event.target;
      while (target && !(target.dataset && target.dataset.action)) {
        target = target.parentNode;
      }
      if (!target || !target.dataset) return;
      var action = target.dataset.action;
      var id = target.dataset.id;
      var pageActions = {
        'codex-prev': ['codex', -1, renderCodex],
        'codex-next': ['codex', 1, renderCodex],
        'quests-prev': ['quests', -1, renderQuests],
        'quests-next': ['quests', 1, renderQuests],
        'chron-prev': ['chron', -1, renderChronicle],
        'chron-next': ['chron', 1, renderChronicle],
        'vault-prev': ['vault', -1, renderVault],
        'vault-next': ['vault', 1, renderVault],
        'lex-prev': ['lex', -1, renderLexicon],
        'lex-next': ['lex', 1, renderLexicon],
        'stars-prev': ['stars', -1, renderStars],
        'stars-next': ['stars', 1, renderStars]
      };
      if (pageActions[action]) {
        var spec = pageActions[action];
        ui[spec[0]].page = Math.max(1, ui[spec[0]].page + spec[1]);
        spec[2]();
        return;
      }
      if (action === 'open-world') WB.router.goWorld(id);
      else if (action === 'codex-read') readCodexEntry(id);
      else if (action === 'quest-claim') claimQuest(id);
      else if (action === 'relic-collect') collectRelic(id);
      else if (action === 'dna-cell') showByteGenes(Number(id));
      else if (action === 'genes-top') renderGenes();
      else if (action === 'palette-apply') {
        var palette = (WB.data.palettes || []).filter(function (p) {
          return p.id === id;
        })[0];
        if (palette) {
          applyPalette(palette, true);
          renderPalettes(); renderMemory();
          toast('Palette applied: ' + palette.name);
        }
      }
    });

    /* Keyboard shortcuts (paused while typing). */
    on(document, 'keydown', function (event) {
      var tag = event.target && event.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' ||
          event.metaKey || event.ctrlKey || event.altKey) return;
      var key = String(event.key || '').toLowerCase();
      if (/^[0-9]$/.test(key)) {
        var idx = key === '0' ? 9 : Number(key) - 1;
        var world = WB.worldList()[idx];
        if (world && world.loaded) WB.router.goWorld(world.id);
        else if (world) toast(world.name + ' has not loaded yet.');
      } else if (key === 'h') WB.router.goHub();
      else if (key === 's') scrollToSection('soul');
      else if (key === 'c') scrollToSection('codex');
      else if (key === 'q') scrollToSection('quests');
      else if (key === '?') scrollToSection('help');
      else if (key === 'escape' && WB.router.current()) WB.router.goHub();
    });

    if (typeof addEventListener !== 'undefined') {
      addEventListener('hashchange', function () {
        WB.router.handleHash();
        renderWorldGrid();
      });
      addEventListener('resize', drawStarfield);
    }

    /* Live soul updates from worlds refresh the dashboard quietly. */
    WB.bus.on('soul:mutate', function () { if (uiReady) renderHeroStats(); });
    WB.bus.on('memory:add', function () { if (uiReady) renderMemory(); });
    WB.bus.on('world:open', function () { if (uiReady) renderWorldGrid(); });
  }

  function renderAll() {
    renderWorldGrid();
    renderSoul();
    renderCodex();
    renderQuests();
    renderAchievements();
    renderChronicle();
    renderVault();
    renderPalettes();
    renderLexicon();
    renderStars();
    renderHelp();
    renderGlossary('');
    drawStarfield();
  }

  /* --- Catalogue loader -------------------------------------------------
     index.html loads only core.css + core.js; the coordinator appends
     world scripts. Core catalogues therefore self-load here, in order,
     skipping any the coordinator already wired in. Failure is graceful:
     the hub, soul and router work with empty catalogues. */
  var DATA_FILES = [
    ['codex', 'js/core-data-codex.js'],
    ['quests', 'js/core-data-quests.js'],
    ['chronicle', 'js/core-data-chronicle.js'],
    ['lexicon', 'js/core-data-lexicon.js'],
    ['genes', 'js/core-data-genes.js'],
    ['achievements', 'js/core-data-achievements.js'],
    ['palettes', 'js/core-data-palettes.js'],
    ['stars', 'js/core-data-stars.js'],
    ['relics', 'js/core-data-relics.js'],
    ['faq', 'js/core-data-help.js'],
    ['glossary', 'js/core-data-glossary.js'],
    ['titles', 'js/core-data-titles.js']
  ];
  WB.DATA_FILES = DATA_FILES;

  function loadCatalogues(done) {
    if (typeof document === 'undefined' || !document.createElement ||
        !document.head || !document.head.appendChild) {
      if (done) done(0);
      return;
    }
    var queue = DATA_FILES.filter(function (pair) {
      return !WB.data[pair[0]];
    });
    var loaded = 0;
    function next() {
      if (!queue.length) { if (done) done(loaded); return; }
      var pair = queue.shift();
      var script = document.createElement('script');
      script.src = pair[1];
      script.async = false;
      script.onload = function () { loaded++; next(); };
      script.onerror = function () {
        if (typeof console !== 'undefined') {
          console.warn('[WB] catalogue failed to load:', pair[1]);
        }
        next();
      };
      document.head.appendChild(script);
    }
    next();
  }
  WB.loadCatalogues = loadCatalogues;

  function restorePalette() {
    var id = soul.get('palette', null);
    if (!id || !WB.data.palettes) return;
    var palette = WB.data.palettes.filter(function (p) {
      return p.id === id;
    })[0];
    if (palette) applyPalette(palette, false);
  }

  /* --- Init ------------------------------------------------------------- */
  function init() {
    if (uiReady) return;
    if (!byId('app')) return;
    uiReady = true;
    soul.touchVisit();
    if (state.profile.visits === 1) {
      soul.remember('beyond',
        'Arrived at WhiskyBoss Beyond for the first time.');
      soul.mutate(4, 'hub:first-arrival');
    }
    populateFilters();
    bindControls();
    renderAll();
    startStarfield();
    WB.router.handleHash();
    loadCatalogues(function () {
      populateFilters();
      restorePalette();
      renderAll();
      checkAchievements();
      startStarfield();
    });
  }
  WB.init = init;

  if (typeof document !== 'undefined' && document.getElementById &&
      document.getElementById('app')) {
    if (document.readyState === 'loading' && document.addEventListener) {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
  }

  g.__app = WB;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WB;
  }
})(typeof window !== 'undefined' ? window : globalThis);
