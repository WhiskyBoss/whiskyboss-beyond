/* Copyright © WhiskyBoss, All Rights Reserved.
   WhiskyBoss Beyond #1004 — Prophecy Engine logic.
   WHISKYBOSS-BEYOND-1004-PROPHECY
   Fictional / entertainment only. 虛構 / 僅供娛樂。
   Every catalog row in proph-01..05 is consumed here: events are filtered
   by age and applied to stats, careers/arcs drive working life, people and
   places populate relationships and homes, butterfly rules are the fork
   choices and their delayed consequences, templates become the biography,
   obituary, epilogue and fate reading. */
(function (root) {
  'use strict';
  var WB = root.WB || (root.WB = {});
  WB.logic = WB.logic || {};
  var STATS = ['health', 'wealth', 'love', 'fame', 'wisdom', 'happiness', 'luck', 'creativity'];
  var STAT_ZH = ['健康', '財富', '愛情', '名聲', '智慧', '快樂', '運氣', '創意'];
  var FORK_AGES = [12, 18, 24, 31, 38, 46, 55, 65, 76, 86];
  var PHASES = [
    { id: 'childhood', label: 'Childhood 童年', lo: 0, hi: 17 },
    { id: 'youth', label: 'Youth 青春', lo: 18, hi: 29 },
    { id: 'prime', label: 'Prime 壯年', lo: 30, hi: 54 },
    { id: 'maturity', label: 'Maturity 成熟', lo: 55, hi: 74 },
    { id: 'elder', label: 'Elder 晚年', lo: 75, hi: 110 }
  ];
  var KEEPSAKES = [
    'a brass compass with a cracked face', 'a notebook of unfinished maps',
    'a chipped blue teapot', 'a key that fits no known lock',
    'a wooden abacus', 'a ticket stub from a cancelled concert',
    'a hand-cranked radio', 'a glass marble with a galaxy inside',
    'a pocket watch running backwards', 'a jar of beach sand',
    'a miniature lighthouse model', 'a bundle of unsent letters',
    'a chess knight carved from driftwood', 'a harmonica in a velvet pouch',
    'a red umbrella with one bent rib', 'a ceramic bowl repaired with gold',
    'a spool of indigo thread', 'a music box playing half a tune',
    'a kaleidoscope of bottle glass', 'a lucky coin worn smooth'
  ];

  function data() {
    return root.__WB_PROPH_DATA__ || {};
  }
  function hash(str) {
    if (WB.hash) {
      var h = WB.hash(String(str));
      if (typeof h === 'number' && isFinite(h)) return h >>> 0;
    }
    var x = 2166136261;
    var s = String(str);
    for (var i = 0; i < s.length; i++) {
      x ^= s.charCodeAt(i);
      x = Math.imul(x, 16777619);
    }
    return x >>> 0;
  }
  function rng(seed) {
    if (WB.rng) {
      var r = WB.rng(seed >>> 0);
      if (typeof r === 'function') return r;
    }
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, lo, hi) {
    return v < lo ? lo : (v > hi ? hi : v);
  }
  function clampStat(v) {
    return clamp(Math.round(v * 10) / 10, 0, 100);
  }
  function pickIdx(r, n) {
    return Math.min(n - 1, Math.floor(r() * n));
  }
  function pick(r, arr) {
    return arr[pickIdx(r, arr.length)];
  }
  function shufflePick(r, arr, k) {
    var idx = arr.map(function (_, i) { return i; });
    for (var i = idx.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var t = idx[i]; idx[i] = idx[j]; idx[j] = t;
    }
    return idx.slice(0, k).map(function (i) { return arr[i]; });
  }

  var _index = null;
  function index() {
    if (_index) return _index;
    var D = data();
    var byAge = [];
    var a, i;
    for (a = 0; a <= 110; a++) byAge.push([]);
    var events = D.events || [];
    for (i = 0; i < events.length; i++) {
      var lo = clamp(events[i][0], 0, 110);
      var hi = clamp(events[i][1], lo, 110);
      for (a = lo; a <= hi; a++) byAge[a].push(i);
    }
    var bioByPhase = {};
    (D.bioTemplates || []).forEach(function (t, j) {
      (bioByPhase[t[1]] = bioByPhase[t[1]] || []).push(j);
    });
    var fateByStat = STATS.map(function () { return []; });
    (D.fateReadings || []).forEach(function (f, j) {
      if (fateByStat[f[2]]) fateByStat[f[2]].push(j);
    });
    var traitRows = [], hobbyRows = [];
    (D.traits || []).forEach(function (t, j) {
      if (t[1] === 'hobby') hobbyRows.push(j); else traitRows.push(j);
    });
    _index = {
      byAge: byAge, bioByPhase: bioByPhase, fateByStat: fateByStat,
      traitRows: traitRows, hobbyRows: hobbyRows
    };
    return _index;
  }
  function catalogCounts() {
    var D = data();
    var out = {};
    Object.keys(D).forEach(function (k) {
      out[k] = Array.isArray(D[k]) ? D[k].length : 0;
    });
    out.total = Object.keys(out).reduce(function (s, k) { return s + out[k]; }, 0);
    return out;
  }
  function validateCatalogs() {
    var D = data();
    var errors = [];
    function need(name, min) {
      if (!Array.isArray(D[name]) || D[name].length < min) {
        errors.push(name + ' missing or below ' + min);
      }
    }
    need('events', 20000); need('careers', 8000); need('arcs', 8000);
    need('relationships', 6000); need('places', 4000); need('mentors', 4000);
    need('butterfly', 12000); need('bioTemplates', 6000);
    need('obitTemplates', 2000); need('epiTemplates', 2000);
    need('fateReadings', 2000); need('traits', 1200);
    var titles = {}, dup = 0;
    (D.events || []).forEach(function (e, i) {
      if (titles[e[3]]) dup++;
      titles[e[3]] = 1;
      if (!(e[0] >= 0 && e[1] >= e[0] && e[1] <= 110)) errors.push('event age ' + i);
      if (e.length !== 15) errors.push('event shape ' + i);
    });
    if (dup) errors.push('duplicate event titles: ' + dup);
    var rules = {}, rdup = 0;
    (D.butterfly || []).forEach(function (b, i) {
      var key = b[0] + '|' + b[1];
      if (rules[key]) rdup++;
      rules[key] = 1;
      if (!(b[2] >= 1 && b[2] <= 40)) errors.push('butterfly delay ' + i);
      if (!(b[5] >= 0 && b[5] < 8)) errors.push('butterfly stat ' + i);
    });
    if (rdup) errors.push('duplicate butterfly rules: ' + rdup);
    (D.careers || []).forEach(function (c, i) {
      if (c.length !== 11) errors.push('career shape ' + i);
    });
    (D.bioTemplates || []).forEach(function (t, i) {
      if (t[0].indexOf('{age}') < 0) errors.push('bio template slot ' + i);
    });
    var idx = index();
    for (var a = 0; a <= 100; a++) {
      if (idx.byAge[a].length < (a > 90 ? 20 : 100)) errors.push('thin event pool at age ' + a);
    }
    return { ok: errors.length === 0, errors: errors.slice(0, 50), counts: catalogCounts() };
  }

  function profileInfluence(profile) {
    var tastes = (profile && profile.tastes) || {};
    var vocab = (profile && profile.vocab) || {};
    var tasteKeys = Object.keys(tastes).sort(function (x, y) {
      return (tastes[y] || 0) - (tastes[x] || 0);
    });
    var vocabKeys = Object.keys(vocab).sort(function (x, y) {
      return (vocab[y] || 0) - (vocab[x] || 0);
    });
    var boosts = STATS.map(function () { return 0; });
    tasteKeys.slice(0, 8).forEach(function (k, i) {
      boosts[hash('taste:' + k) % 8] += Math.min(9, 3 + i);
    });
    vocabKeys.slice(0, 8).forEach(function (k) {
      boosts[hash('vocab:' + k) % 8] += 2;
    });
    return {
      tastes: tasteKeys.slice(0, 5),
      vocab: vocabKeys.slice(0, 5),
      boosts: boosts,
      visits: (profile && profile.visits) || 0
    };
  }

  function createPerson(seed, profile, opts) {
    opts = opts || {};
    var D = data();
    var idx = index();
    var r = rng(hash('person:' + seed));
    var influence = profileInfluence(profile || (WB.soul && WB.soul.profile));
    var name = opts.name || (profile && profile.name) ||
      (WB.soul && WB.soul.profile && WB.soul.profile.name) || '';
    if (!name && D.relationships && D.relationships.length) {
      name = D.relationships[pickIdx(r, D.relationships.length)][0];
    }
    if (!name) name = 'A. Traveller';
    var tasteOffset = influence.tastes.length
      ? hash(influence.tastes.join(',')) % 997 : 0;
    var occIdx = (pickIdx(r, (D.occupations || ['teacher']).length) + tasteOffset) %
      (D.occupations || ['teacher']).length;
    var sectorIdx = pickIdx(r, (D.sectors || ['education']).length);
    var career = (D.careers || [])[occIdx * 30 + sectorIdx] || null;
    var arc = (D.arcs || [])[occIdx * 30 + pickIdx(r, 30)] || null;
    var partnerIdx = pickIdx(r, (D.relationships || [[]]).length);
    var partner2Idx = pickIdx(r, (D.relationships || [[]]).length);
    var mentorIdx = pickIdx(r, (D.mentors || [[]]).length);
    var placeIdx = pickIdx(r, (D.places || [[]]).length);
    var traits = shufflePick(r, idx.traitRows, 3).map(function (j) {
      var t = D.traits[j];
      return { name: t[0], stat: STATS[t[2]], delta: t[3], text: t[4] };
    });
    var hobbies = shufflePick(r, idx.hobbyRows, 2).map(function (j) {
      var t = D.traits[j];
      return { name: t[0], stat: STATS[t[2]], delta: t[3], text: t[4] };
    });
    var base = [62, 34, 48, 22, 44, 56, 50, 46];
    var stats = base.map(function (v, i) {
      return clampStat(v + influence.boosts[i] + Math.floor(r() * 17) - 8);
    });
    traits.concat(hobbies).forEach(function (t) {
      var si = STATS.indexOf(t.stat);
      if (si >= 0) stats[si] = clampStat(stats[si] + t.delta / 2);
    });
    if (influence.visits > 0) {
      stats[6] = clampStat(stats[6] + Math.min(8, influence.visits));
    }
    var epithetWord = influence.vocab[0] || influence.tastes[0] ||
      pick(r, ['harbour', 'notebook', 'tide', 'garden', 'lantern', 'compass']);
    return {
      name: name,
      epithet: 'the ' + epithetWord + ' keeper',
      birthYear: opts.birthYear || 2026,
      seed: String(seed),
      stats: stats,
      traits: traits,
      hobbies: hobbies,
      keepsake: pick(r, KEEPSAKES),
      careerIndex: occIdx * 30 + sectorIdx,
      occupation: career ? career[1] : 'teacher',
      sector: career ? career[2] : 'education',
      careerTitle: career ? career[0] : 'Teacher',
      careerDesc: career ? career[10] : '',
      salaryK: career ? career[4] : 60,
      prestige: career ? career[5] : 50,
      stress: career ? career[6] : 50,
      skill: career ? career[8] : 'patient listening',
      skill2: career ? career[9] : 'storytelling',
      arcType: arc ? arc[1] : 'slow rise',
      arcStart: arc ? arc[2] : 22,
      arcPeak: arc ? arc[3] : 45,
      arcTurn: arc ? arc[4] : '',
      arcLegacy: arc ? arc[5] : '',
      partnerIndex: partnerIdx,
      partner2Index: partner2Idx,
      partnerMeetAge: 19 + Math.floor(r() * 20),
      mentorIndex: mentorIdx,
      mentorAge: 10 + Math.floor(r() * 18),
      homeIndex: placeIdx,
      influence: influence
    };
  }

  function fillTemplate(tpl, ctx) {
    return String(tpl).replace(/\{(name|age|place|career|partner|object|skill)\}/g,
      function (_, k) {
        return ctx[k] != null ? String(ctx[k]) : _;
      });
  }
  function templateCtx(person, age, place, partner) {
    return {
      name: person.name, age: age,
      place: place ? place[0] : 'Taipei',
      career: person.occupation,
      partner: partner ? partner[0] : 'a dear friend',
      object: person.keepsake,
      skill: person.skill
    };
  }
  function decodeEvent(row, idxNum) {
    return {
      index: idxNum, ageLo: row[0], ageHi: row[1], category: row[2],
      title: row[3], text: row[4],
      effects: row.slice(5, 13), tag: row[13], rarity: row[14]
    };
  }
  function pickEvent(age, r, used) {
    var D = data();
    var pool = index().byAge[clamp(age, 0, 110)] || [];
    for (var back = 1; !pool.length && back <= 110; back++) {
      pool = index().byAge[clamp(age - back, 0, 110)] || [];
    }
    if (!pool.length) return null;
    for (var tries = 0; tries < 24; tries++) {
      var j = pool[pickIdx(r, pool.length)];
      if (!used[j]) {
        used[j] = 1;
        return decodeEvent(D.events[j], j);
      }
    }
    var k = pool[pickIdx(r, pool.length)];
    used[k] = 1;
    return decodeEvent(D.events[k], k);
  }
  function forkOptions(seed, age, path) {
    var D = data();
    var r = rng(hash('fork:' + seed + ':' + age + ':' + path));
    var rules = D.butterfly || [];
    var seen = {}, out = [];
    var guard = 0;
    while (out.length < 3 && guard++ < 200) {
      var j = pickIdx(r, rules.length);
      if (seen[j]) continue;
      seen[j] = 1;
      var b = rules[j];
      out.push({
        ruleIndex: j, trigger: b[0], consequence: b[1], delay: b[2],
        magnitude: b[3], probability: b[4], stat: STATS[b[5]],
        statIndex: b[5], delta: b[6], tag: b[7]
      });
    }
    return out;
  }
  function applyEffects(stats, effects, scale) {
    var applied = effects.map(function (e) {
      return Math.round(e * (scale == null ? 1 : scale) * 10) / 10;
    });
    applied.forEach(function (e, i) {
      stats[i] = clampStat(stats[i] + e);
    });
    return applied;
  }
  function phaseForAge(age) {
    for (var i = 0; i < PHASES.length; i++) {
      if (age >= PHASES[i].lo && age <= PHASES[i].hi) return PHASES[i];
    }
    return PHASES[PHASES.length - 1];
  }

  function generateLife(seed, opts) {
    opts = opts || {};
    var D = data();
    var profile = opts.profile || (WB.soul && WB.soul.profile) || null;
    var person = createPerson(seed, profile, opts);
    var choices = {};
    Object.keys(opts.choices || {}).forEach(function (k) {
      choices[k] = opts.choices[k];
    });
    var stats = person.stats.slice();
    var used = {};
    var scheduled = [];
    var years = [];
    var path = '';
    var partner = null;
    var partnerUntil = -1;
    var place = (D.places || [])[person.homeIndex] || null;
    var mentor = (D.mentors || [])[person.mentorIndex] || null;
    var peak = stats.slice();
    var deathAge = 104;
    var careerStarted = false;
    var arcTurned = false;

    for (var age = 0; age <= 104; age++) {
      var r = rng(hash('year:' + seed + ':' + age + ':' + path));
      var notes = [];
      var event = pickEvent(age, r, used);
      var applied = event ? applyEffects(stats, event.effects, 0.28) : STATS.map(function () { return 0; });

      if (age === person.mentorAge && mentor) {
        notes.push(mentor[5]);
        stats[4] = clampStat(stats[4] + mentor[6] / 2);
      }
      if (age >= person.arcStart && !careerStarted) {
        careerStarted = true;
        notes.push('Working life begins: ' + person.careerDesc +
          ' Arc: ' + person.arcType + '.');
        stats[1] = clampStat(stats[1] + person.salaryK / 18);
        stats[3] = clampStat(stats[3] + person.prestige / 14);
      }
      if (careerStarted && age <= 68) {
        var drift = (person.salaryK - 90) / 90;
        stats[1] = clampStat(stats[1] + drift);
        stats[0] = clampStat(stats[0] - person.stress / 220);
        if (age === person.arcPeak && !arcTurned) {
          arcTurned = true;
          notes.push(person.arcTurn + ' ' + person.arcLegacy);
          stats[3] = clampStat(stats[3] + 5);
          stats[4] = clampStat(stats[4] + 4);
        }
      }
      if (age === 68 && careerStarted) {
        notes.push('Retirement, of a sort: the work becomes mentoring, ' +
          person.hobbies.map(function (h) { return h.name; }).join(' and ') +
          ', and a table that keeps expanding.');
        stats[5] = clampStat(stats[5] + 4);
      }
      if (age === person.partnerMeetAge) {
        partner = (D.relationships || [])[person.partnerIndex] || null;
        if (partner) {
          partnerUntil = age + partner[7];
          notes.push('You meet ' + partner[0] + ' at ' + partner[3] + '. ' + partner[4]);
          stats[2] = clampStat(stats[2] + partner[5] / 2);
          stats[5] = clampStat(stats[5] + partner[6] / 2);
        }
      }
      if (partner && age === partnerUntil && age < 78) {
        var second = (D.relationships || [])[person.partner2Index] || null;
        notes.push('A chapter with ' + partner[0] + ' closes with gratitude more than bitterness.');
        partner = second;
        if (partner) {
          partnerUntil = age + partner[7];
          notes.push('Later, ' + partner[0] + ' enters the story at ' + partner[3] + '. ' + partner[4]);
          stats[2] = clampStat(stats[2] + partner[5] / 3);
        }
      }
      if (age > 0 && age % 13 === 0 && D.places && D.places.length) {
        place = D.places[pickIdx(r, D.places.length)];
        notes.push('Home moves. ' + place[7]);
        stats[5] = clampStat(stats[5] + (place[6] - 5) / 3);
        stats[1] = clampStat(stats[1] - place[4] / 4);
      }
      if (age % 9 === 4) {
        var hobby = person.hobbies[age % person.hobbies.length];
        if (hobby) {
          var hs = STATS.indexOf(hobby.stat);
          if (hs >= 0) stats[hs] = clampStat(stats[hs] + hobby.delta / 3);
          notes.push('A season of ' + hobby.name + ' restores what work spends.');
        }
      }
      var due = scheduled.filter(function (s) { return s.dueAge === age; });
      scheduled = scheduled.filter(function (s) { return s.dueAge !== age; });
      var butterflies = due.map(function (s) {
        var roll = rng(hash('bf:' + seed + ':' + s.ruleIndex + ':' + age))() * 100;
        var fired = roll < s.probability;
        if (fired) {
          stats[s.statIndex] = clampStat(stats[s.statIndex] + s.delta * 0.7);
        }
        return {
          ruleIndex: s.ruleIndex, chosenAtAge: s.chosenAtAge,
          trigger: s.trigger, consequence: s.consequence,
          fired: fired, stat: STATS[s.statIndex],
          delta: fired ? Math.round(s.delta * 0.7 * 10) / 10 : 0
        };
      });
      if (r() < 0.16 && D.butterfly && D.butterfly.length) {
        var bj = pickIdx(r, D.butterfly.length);
        var bb = D.butterfly[bj];
        scheduled.push({
          ruleIndex: bj, chosenAtAge: age, dueAge: Math.min(104, age + bb[2]),
          trigger: bb[0], consequence: bb[1], probability: bb[4],
          statIndex: bb[5], delta: bb[6]
        });
      }
      var fork = null;
      if (FORK_AGES.indexOf(age) >= 0) {
        var options = forkOptions(seed, age, path);
        var chosen = choices[age] != null ? clamp(choices[age], 0, options.length - 1)
          : pickIdx(r, options.length);
        var opt = options[chosen];
        if (opt) {
          stats[opt.statIndex] = clampStat(stats[opt.statIndex] + opt.delta * 0.22);
          scheduled.push({
            ruleIndex: opt.ruleIndex, chosenAtAge: age,
            dueAge: Math.min(104, age + opt.delay), trigger: opt.trigger,
            consequence: opt.consequence, probability: opt.probability,
            statIndex: opt.statIndex, delta: opt.delta
          });
        }
        fork = { age: age, options: options, chosen: chosen };
        path += age + ':' + chosen + ';';
      }
      for (var si2 = 0; si2 < 8; si2++) {
        var target = si2 === 0 && age > 70 ? 36 : 45;
        stats[si2] = clampStat(stats[si2] + (target - stats[si2]) * 0.085);
      }
      if (age > 62) stats[0] = clampStat(stats[0] - (age - 62) / 16);
      if (age > 80) stats[0] = clampStat(stats[0] - (age - 80) / 9);
      stats.forEach(function (v, i) { if (v > peak[i]) peak[i] = v; });
      years.push({
        age: age, year: person.birthYear + age,
        phase: phaseForAge(age).id,
        event: event, appliedEffects: applied, notes: notes,
        butterflies: butterflies, fork: fork,
        partner: partner ? partner[0] : null,
        place: place ? place[0] : null,
        stats: stats.slice()
      });
      if (age >= 55) {
        var hazard = 0.002 + Math.pow(Math.max(0, age - 55) / 50, 3) * 0.55 +
          Math.max(0, 55 - stats[0]) / 900;
        if (age >= 104 || r() < hazard) {
          deathAge = age;
          break;
        }
      }
    }
    var timeline = {
      version: 1, fictional: true,
      disclaimer: 'Fictional / entertainment only. 虛構 / 僅供娛樂。',
      seed: String(seed), name: person.name, birthYear: person.birthYear,
      choices: choices, person: person, years: years,
      deathAge: deathAge, deathYear: person.birthYear + deathAge,
      finalStats: stats.slice(), peakStats: peak,
      finalPartner: partner ? partner[0] : null,
      finalPlace: place ? place[0] : null,
      path: path
    };
    timeline.fate = fateStats(timeline);
    timeline.chapters = buildChapters(timeline);
    timeline.biography = generateBiography(timeline);
    timeline.obituary = generateObituary(timeline);
    timeline.epilogue = generateEpilogue(timeline);
    return timeline;
  }

  function highlightYears(timeline, lo, hi, k) {
    return timeline.years.filter(function (y) {
      return y.age >= lo && y.age <= hi && y.event;
    }).sort(function (a, b) {
      var sa = a.appliedEffects.reduce(function (s, e) { return s + Math.abs(e); }, 0);
      var sb = b.appliedEffects.reduce(function (s, e) { return s + Math.abs(e); }, 0);
      return sb - sa;
    }).slice(0, k).sort(function (a, b) { return a.age - b.age; });
  }
  function buildChapters(timeline) {
    var D = data();
    var idx = index();
    return PHASES.filter(function (p) { return p.lo <= timeline.deathAge; })
      .map(function (p) {
        var r = rng(hash('chapter:' + timeline.seed + ':' + p.id + ':' + timeline.path));
        var pool = idx.bioByPhase[p.id] || [];
        var yearsIn = timeline.years.filter(function (y) {
          return y.age >= p.lo && y.age <= Math.min(p.hi, timeline.deathAge);
        });
        var last = yearsIn[yearsIn.length - 1] || timeline.years[timeline.years.length - 1];
        var ctx = templateCtx(timeline.person,
          clamp(Math.round((p.lo + Math.min(p.hi, timeline.deathAge)) / 2), 0, 110),
          last && last.place ? [last.place] : null,
          last && last.partner ? [last.partner] : null);
        var sentences = [];
        var usedT = {};
        for (var i = 0; i < 3 && pool.length; i++) {
          var j = pool[pickIdx(r, pool.length)];
          if (usedT[j]) continue;
          usedT[j] = 1;
          sentences.push(fillTemplate(D.bioTemplates[j][0], ctx));
        }
        var highlights = highlightYears(timeline, p.lo, p.hi, 3).map(function (y) {
          return { age: y.age, year: y.year, title: y.event.title, text: y.event.text };
        });
        return {
          id: p.id, label: p.label, lo: p.lo,
          hi: Math.min(p.hi, timeline.deathAge),
          sentences: sentences, highlights: highlights
        };
      });
  }
  function generateBiography(timeline) {
    var p = timeline.person;
    var head = p.name + ', ' + p.epithet + ' — a fictional future biography ' +
      '(虛構傳記，僅供娛樂). Born ' + p.birthYear + ' in this telling; ' +
      p.occupation + ' in ' + p.sector + '; keeper of ' + p.keepsake + '. ' +
      'Traits: ' + p.traits.map(function (t) { return t.name; }).join('; ') + '. ' +
      'Hobbies: ' + p.hobbies.map(function (t) { return t.name; }).join('; ') + '.';
    if (p.influence.tastes.length || p.influence.vocab.length) {
      head += ' The oracle borrowed from your tastes (' +
        (p.influence.tastes.join(', ') || '—') + ') and vocabulary (' +
        (p.influence.vocab.join(', ') || '—') + ').';
    }
    var body = timeline.chapters.map(function (c) {
      return c.label + ' (' + c.lo + '–' + c.hi + ')\n' + c.sentences.join(' ') +
        (c.highlights.length
          ? '\nHighlights: ' + c.highlights.map(function (h) {
              return 'at ' + h.age + ', ' + h.title.toLowerCase();
            }).join('; ') + '.'
          : '');
    }).join('\n\n');
    return head + '\n\n' + body;
  }
  function pickTemplate(rows, seedKey) {
    if (!rows || !rows.length) return '';
    var r = rng(hash(seedKey));
    return rows[pickIdx(r, rows.length)][0];
  }
  function finalCtx(timeline) {
    return templateCtx(timeline.person, timeline.deathAge,
      timeline.finalPlace ? [timeline.finalPlace] : null,
      timeline.finalPartner ? [timeline.finalPartner] : null);
  }
  function generateObituary(timeline) {
    var tpl = pickTemplate(data().obitTemplates,
      'obit:' + timeline.seed + ':' + timeline.path);
    return fillTemplate(tpl, finalCtx(timeline)) +
      ' [Fictional obituary 虛構訃聞 — entertainment only 僅供娛樂.]';
  }
  function generateEpilogue(timeline) {
    var tpl = pickTemplate(data().epiTemplates,
      'epi:' + timeline.seed + ':' + timeline.path);
    return fillTemplate(tpl, finalCtx(timeline));
  }
  function normalCdf(z) {
    var t = 1 / (1 + 0.2316419 * Math.abs(z));
    var d = 0.3989423 * Math.exp(-z * z / 2);
    var p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 +
      t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - p : p;
  }
  function fateStats(timeline) {
    var weights = [0.16, 0.12, 0.15, 0.09, 0.15, 0.17, 0.06, 0.10];
    var score = timeline.finalStats.reduce(function (s, v, i) {
      return s + v * weights[i];
    }, 0);
    var peakScore = timeline.peakStats.reduce(function (s, v, i) {
      return s + v * weights[i];
    }, 0);
    var maxIdx = 0, minIdx = 0;
    timeline.finalStats.forEach(function (v, i) {
      if (v > timeline.finalStats[maxIdx]) maxIdx = i;
      if (v < timeline.finalStats[minIdx]) minIdx = i;
    });
    var butterfliesFired = 0, butterfliesTotal = 0, forks = 0;
    timeline.years.forEach(function (y) {
      if (y.fork) forks++;
      y.butterflies.forEach(function (b) {
        butterfliesTotal++;
        if (b.fired) butterfliesFired++;
      });
    });
    var D = data();
    var pool = index().fateByStat[maxIdx] || [];
    var reading = null;
    if (pool.length && D.fateReadings) {
      var r = rng(hash('fate:' + timeline.seed + ':' + timeline.path));
      var best = null;
      for (var i = 0; i < 24; i++) {
        var row = D.fateReadings[pool[pickIdx(r, pool.length)]];
        if (!best || Math.abs(row[3] - timeline.finalStats[maxIdx]) <
            Math.abs(best[3] - timeline.finalStats[maxIdx])) best = row;
      }
      reading = { title: best[0], text: best[1], stat: STATS[best[2]], threshold: best[3] };
    }
    var grade = score >= 78 ? 'S' : score >= 68 ? 'A' : score >= 58 ? 'B'
      : score >= 48 ? 'C' : score >= 38 ? 'D' : 'E';
    return {
      score: Math.round(score * 10) / 10,
      peakScore: Math.round(peakScore * 10) / 10,
      grade: grade,
      percentile: Math.round(normalCdf((score - 52) / 13) * 1000) / 10,
      lifespan: timeline.deathAge,
      strongest: STATS[maxIdx], weakest: STATS[minIdx],
      luckIndex: timeline.finalStats[6],
      forks: forks, butterfliesFired: butterfliesFired,
      butterfliesTotal: butterfliesTotal,
      reading: reading,
      perStat: STATS.map(function (s, i) {
        return {
          stat: s, zh: STAT_ZH[i], final: timeline.finalStats[i],
          peak: timeline.peakStats[i],
          percentile: Math.round(normalCdf((timeline.finalStats[i] - 52) / 16) * 1000) / 10
        };
      })
    };
  }
  function branchTimeline(timeline, atAge, choiceIdx, opts) {
    var choices = {};
    Object.keys(timeline.choices || {}).forEach(function (k) {
      choices[k] = timeline.choices[k];
    });
    choices[atAge] = choiceIdx;
    var merged = {
      name: timeline.name, birthYear: timeline.birthYear, choices: choices,
      profile: (opts && opts.profile) || null
    };
    return generateLife(timeline.seed, merged);
  }
  function compareTimelines(a, b) {
    var n = Math.min(a.years.length, b.years.length);
    var same = 0, divergenceAge = null;
    for (var i = 0; i < n; i++) {
      var ta = a.years[i].event ? a.years[i].event.title : '';
      var tb = b.years[i].event ? b.years[i].event.title : '';
      if (ta === tb) same++;
      else if (divergenceAge === null) divergenceAge = a.years[i].age;
    }
    var diffs = STATS.map(function (s, j) {
      return {
        stat: s, zh: STAT_ZH[j], a: a.finalStats[j], b: b.finalStats[j],
        delta: Math.round((b.finalStats[j] - a.finalStats[j]) * 10) / 10
      };
    });
    var biggest = diffs.slice().sort(function (x, y) {
      return Math.abs(y.delta) - Math.abs(x.delta);
    })[0];
    return {
      divergenceAge: divergenceAge,
      similarity: n ? Math.round(same / n * 1000) / 10 : 100,
      lifespanDelta: b.deathAge - a.deathAge,
      scoreDelta: Math.round((b.fate.score - a.fate.score) * 10) / 10,
      diffs: diffs, biggestShift: biggest,
      verdict: divergenceAge === null
        ? 'These timelines never truly part; the loom kept one thread.'
        : 'The lives part at age ' + divergenceAge + '; the largest shift is ' +
          biggest.stat + ' (' + (biggest.delta >= 0 ? '+' : '') + biggest.delta +
          '), and lifespan moves by ' + (b.deathAge - a.deathAge) + ' years. ' +
          'A small choice, compounding. [Fictional 虛構]'
    };
  }
  function lifeTree(timelines) {
    var nodes = [], edges = [];
    nodes.push({ id: 'root', label: 'Birth 出生', age: 0, x: 0, y: 0, kind: 'root' });
    (timelines || []).forEach(function (tl, ti) {
      var prev = 'root';
      tl.years.forEach(function (y) {
        if (!y.fork) return;
        var id = 't' + ti + '-fork-' + y.age;
        nodes.push({
          id: id, timeline: ti, age: y.age, kind: 'fork',
          label: 'Age ' + y.age + ': ' + y.fork.options[y.fork.chosen].trigger,
          chosen: y.fork.chosen,
          alternatives: y.fork.options.map(function (o) { return o.trigger; }),
          x: ti, y: y.age
        });
        edges.push({ from: prev, to: id, timeline: ti });
        y.fork.options.forEach(function (o, oi) {
          if (oi === y.fork.chosen) return;
          var gid = id + '-alt-' + oi;
          nodes.push({
            id: gid, timeline: ti, age: y.age, kind: 'ghost',
            label: o.trigger, x: ti + (oi - 1) * 0.34, y: y.age
          });
          edges.push({ from: id, to: gid, timeline: ti, ghost: true });
        });
        prev = id;
      });
      var leaf = 't' + ti + '-leaf';
      nodes.push({
        id: leaf, timeline: ti, age: tl.deathAge, kind: 'leaf',
        label: 'Age ' + tl.deathAge + ' · score ' + tl.fate.score +
          ' (' + tl.fate.grade + ')',
        x: ti, y: tl.deathAge
      });
      edges.push({ from: prev, to: leaf, timeline: ti });
    });
    return { nodes: nodes, edges: edges };
  }
  function serializeTimeline(timeline) {
    return JSON.stringify({
      version: 1, seed: timeline.seed, name: timeline.name,
      birthYear: timeline.birthYear, choices: timeline.choices,
      deathAge: timeline.deathAge, score: timeline.fate.score,
      savedAt: null
    });
  }
  function deserializeTimeline(json, opts) {
    var obj = typeof json === 'string' ? JSON.parse(json) : json;
    if (!obj || obj.seed == null) throw new Error('invalid saved timeline');
    return generateLife(obj.seed, {
      name: obj.name, birthYear: obj.birthYear, choices: obj.choices || {},
      profile: (opts && opts.profile) || null
    });
  }
  function createSimulation(seed, opts) {
    opts = opts || {};
    var sim = {
      seed: String(seed), opts: opts, choices: {},
      revealedAge: -1, pendingFork: null, done: false, timeline: null
    };
    sim.timeline = generateLife(seed, {
      name: opts.name, birthYear: opts.birthYear,
      profile: opts.profile, choices: sim.choices
    });
    return sim;
  }
  function stepSimulation(sim) {
    if (sim.done) return { done: true, year: null, fork: null };
    if (sim.pendingFork) {
      return { done: false, year: null, fork: sim.pendingFork, waiting: true };
    }
    sim.revealedAge++;
    var year = sim.timeline.years[sim.revealedAge] || null;
    if (!year) {
      sim.done = true;
      return { done: true, year: null, fork: null };
    }
    if (year.fork && sim.choices[year.age] == null && sim.opts.interactive !== false) {
      sim.pendingFork = year.fork;
      return { done: false, year: year, fork: year.fork, waiting: true };
    }
    if (sim.revealedAge >= sim.timeline.years.length - 1) sim.done = true;
    return { done: sim.done, year: year, fork: null };
  }
  function chooseFork(sim, choiceIdx) {
    if (!sim.pendingFork) throw new Error('no pending fork');
    sim.choices[sim.pendingFork.age] = choiceIdx;
    sim.pendingFork = null;
    sim.timeline = generateLife(sim.seed, {
      name: sim.opts.name, birthYear: sim.opts.birthYear,
      profile: sim.opts.profile, choices: sim.choices
    });
    return sim.timeline;
  }
  function exportText(timeline) {
    var lines = [];
    lines.push('WHISKYBOSS BEYOND — PROPHECY ENGINE');
    lines.push(timeline.disclaimer);
    lines.push('Seed: ' + timeline.seed + '  Path: ' + (timeline.path || '(auto)'));
    lines.push('');
    lines.push(timeline.biography);
    lines.push('');
    lines.push('FATE 命運: score ' + timeline.fate.score + ' (' + timeline.fate.grade +
      '), percentile ' + timeline.fate.percentile + ', lifespan ' + timeline.deathAge +
      ', strongest ' + timeline.fate.strongest + ', weakest ' + timeline.fate.weakest + '.');
    if (timeline.fate.reading) {
      lines.push(timeline.fate.reading.title + ' — ' + timeline.fate.reading.text);
    }
    lines.push('');
    lines.push('YEAR BY YEAR 逐年');
    timeline.years.forEach(function (y) {
      lines.push(y.year + ' · age ' + y.age + ' · ' +
        (y.event ? y.event.title : '—'));
      if (y.fork) {
        lines.push('  Fork 抉擇: ' + y.fork.options[y.fork.chosen].trigger);
      }
      y.butterflies.forEach(function (b) {
        if (b.fired) lines.push('  Butterfly 蝴蝶效應: ' + b.consequence);
      });
      y.notes.forEach(function (n) { lines.push('  ' + n); });
    });
    lines.push('');
    lines.push('OBITUARY 訃聞 (fictional 虛構)');
    lines.push(timeline.obituary);
    lines.push('');
    lines.push('EPILOGUE 尾聲');
    lines.push(timeline.epilogue);
    return lines.join('\n');
  }

  WB.logic.prophecy = {
    STATS: STATS, STAT_ZH: STAT_ZH, FORK_AGES: FORK_AGES, PHASES: PHASES,
    data: data, hash: hash, rng: rng, clamp: clamp,
    catalogCounts: catalogCounts, validateCatalogs: validateCatalogs,
    profileInfluence: profileInfluence, createPerson: createPerson,
    fillTemplate: fillTemplate, decodeEvent: decodeEvent,
    pickEvent: pickEvent, forkOptions: forkOptions,
    phaseForAge: phaseForAge, generateLife: generateLife,
    buildChapters: buildChapters, generateBiography: generateBiography,
    generateObituary: generateObituary, generateEpilogue: generateEpilogue,
    fateStats: fateStats, branchTimeline: branchTimeline,
    compareTimelines: compareTimelines, lifeTree: lifeTree,
    serializeTimeline: serializeTimeline,
    deserializeTimeline: deserializeTimeline,
    createSimulation: createSimulation, stepSimulation: stepSimulation,
    chooseFork: chooseFork, exportText: exportText,
    highlightYears: highlightYears
  };
})(typeof window !== 'undefined' ? window : globalThis);
