// WhiskyBoss Beyond — Ocean of Data (site #1004)
// Copyright © WhiskyBoss, All Rights Reserved.
// ocean-logic.js — pure, headless-testable logic: layout, search, currents,
// route planning, treasure hunts, storms, tides, day/night, sailing physics,
// logbook/achievements, minimap projection, weather forecast, encounters.
// Island/creature/lore flavour is fictional world-building (虛構/示意);
// the 1,003 sites themselves (repo/title/category/desc/URL) are real.
'use strict';
(function () {
  var root = (typeof window !== 'undefined' ? window : globalThis);
  var WB = root.WB || {};
  root.WB = WB;
  WB.logic = WB.logic || {};

  // ---------- deterministic helpers (prefer core's, fall back locally) ----
  function hash(str) {
    if (typeof WB.hash === 'function') return WB.hash(String(str)) >>> 0;
    var h = 2166136261;
    var s = String(str);
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }
  function rng(seed) {
    if (typeof WB.rng === 'function') return WB.rng(seed >>> 0);
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function dist(ax, ay, bx, by) { var dx = bx - ax, dy = by - ay; return Math.sqrt(dx * dx + dy * dy); }
  function bearing(ax, ay, bx, by) {
    var deg = Math.atan2(bx - ax, -(by - ay)) * 180 / Math.PI;
    return (deg + 360) % 360;
  }
  var COMPASS = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'];
  function compassName(deg) { return COMPASS[Math.round(((deg % 360) + 360) % 360 / 45) % 8]; }

  // ---------- index: merge every data table by repo -----------------------
  var cache = null;
  function data() { return WB.oceanData || {}; }
  function buildIndex(force) {
    if (cache && !force) return cache;
    var d = data();
    var sites = d.sites || [];
    function byRepo(list) {
      var m = {};
      (list || []).forEach(function (e) { if (e && e.repo) m[e.repo] = e; });
      return m;
    }
    var islands = byRepo(d.islands), creatures = byRepo(d.creatures),
        routes = byRepo(d.routes), hunts = byRepo(d.hunts),
        lore = byRepo(d.lore), facilities = byRepo(d.facilities);
    var regions = {}, seasons = {};
    (d.regions || []).forEach(function (r) { regions[r.cat] = r; });
    (d.seasons || []).forEach(function (s) { seasons[s.cat] = s.months; });
    var entries = [], byRepoMap = {}, cats = [], catCount = {};
    sites.forEach(function (row, i) {
      var repo = row[0], cat = row[3];
      if (!catCount[cat]) { catCount[cat] = 0; cats.push(cat); }
      catCount[cat]++;
      var e = {
        index: i, repo: repo, title: row[1], emoji: row[2], cat: cat,
        desc: row[4], url: 'https://whiskyboss.github.io/' + repo + '/',
        island: islands[repo] || null, creature: creatures[repo] || null,
        route: routes[repo] || null, hunt: hunts[repo] || null,
        lore: lore[repo] || null, facilities: facilities[repo] || null,
        region: regions[cat] || null
      };
      e.x = e.island ? e.island.x : 0;
      e.y = e.island ? e.island.y : 0;
      e.r = e.island ? e.island.r : 20;
      e.searchText = buildSearchText(e);
      entries.push(e);
      byRepoMap[repo] = e;
    });
    cache = {
      entries: entries, byRepo: byRepoMap, cats: cats, catCount: catCount,
      regions: regions, seasons: seasons,
      achievements: d.achievements || [],
      worldSize: d.worldSize || 14000
    };
    return cache;
  }
  function buildSearchText(e) {
    var parts = [e.repo, e.title, e.cat, e.desc, e.emoji];
    if (e.island) parts.push(e.island.terrain, e.island.beach, e.island.harbor,
      e.island.landmark, e.island.resource, e.island.motto,
      e.island.flora.join(' '), e.island.fauna.join(' '));
    if (e.creature) parts.push(e.creature.name, e.creature.species, e.creature.rarity);
    if (e.lore) parts.push(e.lore.festival, e.lore.export, e.lore.greeting);
    if (e.facilities) e.facilities.list.forEach(function (f) { parts.push(f.type, f.name); });
    if (e.region) parts.push(e.region.sea);
    return parts.join(' ').toLowerCase();
  }
  function siteCount() { return buildIndex().entries.length; }
  function get(repo) { return buildIndex().byRepo[repo] || null; }
  function categories() {
    var ix = buildIndex();
    return ix.cats.map(function (c) {
      return { cat: c, count: ix.catCount[c], region: ix.regions[c] || null };
    });
  }

  // ---------- layout queries ----------------------------------------------
  function islandAt(x, y, pad) {
    var ix = buildIndex(), best = null, bestD = Infinity;
    pad = pad || 0;
    for (var i = 0; i < ix.entries.length; i++) {
      var e = ix.entries[i];
      var d = dist(x, y, e.x, e.y);
      if (d <= e.r + pad && d < bestD) { best = e; bestD = d; }
    }
    return best;
  }
  function nearest(x, y, n, filterFn) {
    var ix = buildIndex(), out = [];
    ix.entries.forEach(function (e) {
      if (filterFn && !filterFn(e)) return;
      out.push({ entry: e, dist: dist(x, y, e.x, e.y) });
    });
    out.sort(function (a, b) { return a.dist - b.dist; });
    return out.slice(0, n || 1);
  }
  function inViewport(view) { // view {x,y,w,h} world rect (centre-based w/h)
    var ix = buildIndex(), out = [];
    var x0 = view.x - view.w / 2, x1 = view.x + view.w / 2;
    var y0 = view.y - view.h / 2, y1 = view.y + view.h / 2;
    ix.entries.forEach(function (e) {
      if (e.x + e.r >= x0 && e.x - e.r <= x1 && e.y + e.r >= y0 && e.y - e.r <= y1) out.push(e);
    });
    return out;
  }
  function regionAt(x, y) {
    var ix = buildIndex(), best = null, bestD = Infinity;
    Object.keys(ix.regions).forEach(function (c) {
      var r = ix.regions[c], d = dist(x, y, r.cx, r.cy);
      if (d < bestD) { bestD = d; best = r; }
    });
    return best;
  }
  function layoutStats() {
    var ix = buildIndex(), minD = Infinity, maxR = 0, sumR = 0;
    ix.entries.forEach(function (e) { maxR = Math.max(maxR, e.r); sumR += e.r; });
    for (var i = 0; i < ix.entries.length; i++) {
      for (var j = i + 1; j < ix.entries.length; j++) {
        var a = ix.entries[i], b = ix.entries[j];
        var d = dist(a.x, a.y, b.x, b.y);
        if (d < minD) minD = d;
      }
    }
    return { count: ix.entries.length, cats: ix.cats.length, worldSize: ix.worldSize,
             minSeparation: Math.round(minD * 10) / 10, maxRadius: maxR,
             avgRadius: Math.round(sumR / ix.entries.length * 10) / 10 };
  }

  // ---------- search & filter ---------------------------------------------
  function search(query, opts) {
    opts = opts || {};
    var ix = buildIndex();
    var q = String(query || '').trim().toLowerCase();
    var terms = q ? q.split(/\s+/) : [];
    var out = [];
    ix.entries.forEach(function (e) {
      if (opts.cat && opts.cat !== '全部' && e.cat !== opts.cat) return;
      if (opts.visitedOnly && !(opts.visited && opts.visited[e.repo])) return;
      if (opts.unvisitedOnly && opts.visited && opts.visited[e.repo]) return;
      if (opts.service && !hasService(e, opts.service)) return;
      if (opts.rarity && (!e.creature || e.creature.rarity !== opts.rarity)) return;
      var score = 0;
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (e.repo.toLowerCase() === term) score += 100;
        else if (e.repo.toLowerCase().indexOf(term) >= 0) score += 40;
        if (e.title.toLowerCase().indexOf(term) >= 0) score += 30;
        if (e.cat.toLowerCase().indexOf(term) >= 0) score += 15;
        if (e.desc.toLowerCase().indexOf(term) >= 0) score += 10;
        if (e.searchText.indexOf(term) >= 0) score += 3;
        else if (terms.length) return; // every term must match somewhere
      }
      out.push({ entry: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score || a.entry.index - b.entry.index; });
    var limit = opts.limit || 60;
    return out.slice(0, limit).map(function (r) { return r.entry; });
  }
  function hasService(entry, type) {
    return !!(entry.facilities && entry.facilities.list.some(function (f) { return f.type === type; }));
  }
  function findService(type, x, y, n) {
    return nearest(x, y, 1003, function (e) { return hasService(e, type); }).slice(0, n || 5);
  }
  function harborFee(entry, nights) {
    if (!entry || !entry.island) return 0;
    var base = entry.island.docks * 2 + Math.round(entry.island.harborDepth * 3);
    var svc = 0;
    if (entry.facilities) entry.facilities.list.forEach(function (f) { svc += f.level * 4; });
    return (base + svc) * Math.max(1, nights || 1);
  }

  // ---------- currents -----------------------------------------------------
  // Category seas are linked in a ring (region.currentTo); the vector field
  // blends flow toward the next sea with a rotational eddy around each sea.
  function currentAt(x, y, t) {
    var ix = buildIndex(), vx = 0, vy = 0, wsum = 0;
    Object.keys(ix.regions).forEach(function (c) {
      var r = ix.regions[c];
      var d = dist(x, y, r.cx, r.cy);
      var w = 1 / (1 + (d / 1400) * (d / 1400));
      var nxt = ix.regions[r.currentTo];
      if (nxt) {
        var dd = Math.max(1, dist(r.cx, r.cy, nxt.cx, nxt.cy));
        vx += w * r.currentSpeed * (nxt.cx - r.cx) / dd;
        vy += w * r.currentSpeed * (nxt.cy - r.cy) / dd;
      }
      // eddy: tangential swirl, phase drifts with time
      var ang = Math.atan2(y - r.cy, x - r.cx) + Math.PI / 2;
      var swirl = 0.35 * r.currentSpeed * Math.sin((t || 0) / 9000 + hash(c) % 6);
      vx += w * swirl * Math.cos(ang);
      vy += w * swirl * Math.sin(ang);
      wsum += w;
    });
    if (wsum > 0) { vx /= wsum; vy /= wsum; }
    return { vx: vx, vy: vy, speed: Math.sqrt(vx * vx + vy * vy),
             dir: bearing(0, 0, vx, vy) };
  }
  function currentLinks() {
    var ix = buildIndex(), out = [];
    Object.keys(ix.regions).forEach(function (c) {
      var r = ix.regions[c], nxt = ix.regions[r.currentTo];
      if (nxt) out.push({ from: r, to: nxt, speed: r.currentSpeed, temp: r.currentTemp });
    });
    return out;
  }

  // ---------- route planning (Dijkstra over sailing legs) -----------------
  function legCost(leg, opts) {
    opts = opts || {};
    var cost = leg.dist;
    cost *= 1 - clamp(leg.current, -1.8, 1.8) * 0.08;      // favourable current helps
    if (opts.avoidDanger) cost *= 1 + leg.danger / 60;
    return Math.max(1, cost);
  }
  function planRoute(fromRepo, toRepo, opts) {
    var ix = buildIndex();
    if (!ix.byRepo[fromRepo] || !ix.byRepo[toRepo]) return null;
    if (fromRepo === toRepo) return { path: [fromRepo], legs: [], totalDist: 0, totalDays: 0, maxDanger: 0 };
    var distMap = {}, prev = {}, prevLeg = {}, visited = {};
    distMap[fromRepo] = 0;
    // simple priority by linear scan; graph is 1003 nodes / ~3009 legs
    while (true) {
      var u = null, best = Infinity;
      Object.keys(distMap).forEach(function (k) {
        if (!visited[k] && distMap[k] < best) { best = distMap[k]; u = k; }
      });
      if (u === null || u === toRepo) break;
      visited[u] = true;
      var entry = ix.byRepo[u];
      var legs = entry && entry.route ? entry.route.legs : [];
      legs.forEach(function (leg) {
        var nd = distMap[u] + legCost(leg, opts);
        if (distMap[leg.to] === undefined || nd < distMap[leg.to]) {
          distMap[leg.to] = nd; prev[leg.to] = u; prevLeg[leg.to] = leg;
        }
      });
    }
    if (distMap[toRepo] === undefined) return null;
    var path = [], legsOut = [], cur = toRepo;
    while (cur !== fromRepo) {
      path.unshift(cur);
      if (prevLeg[cur]) legsOut.unshift(prevLeg[cur]);
      cur = prev[cur];
      if (!cur) return null;
    }
    path.unshift(fromRepo);
    var totalDist = 0, totalDays = 0, maxDanger = 0;
    legsOut.forEach(function (l) {
      totalDist += l.dist; totalDays += l.days; maxDanger = Math.max(maxDanger, l.danger);
    });
    return { path: path, legs: legsOut, totalDist: Math.round(totalDist),
             totalDays: Math.round(totalDays * 100) / 100, maxDanger: maxDanger,
             cost: Math.round(distMap[toRepo]) };
  }

  // ---------- treasure hunts ----------------------------------------------
  function huntFor(repo) { var e = get(repo); return e ? e.hunt : null; }
  function generateHunt(seed, opts) {
    opts = opts || {};
    var ix = buildIndex();
    var pool = ix.entries.filter(function (e) {
      if (opts.cat && e.cat !== opts.cat) return false;
      if (opts.minDifficulty && e.hunt && e.hunt.difficulty < opts.minDifficulty) return false;
      if (opts.exclude && opts.exclude[e.repo]) return false;
      return !!e.hunt;
    });
    if (!pool.length) pool = ix.entries;
    var r = rng(typeof seed === 'number' ? seed : hash(String(seed || 'hunt')));
    var target = pool[Math.floor(r() * pool.length) % pool.length];
    return {
      target: target.repo, entry: target, clues: [target.hunt.clue1, target.hunt.clue2, target.hunt.clue3],
      digHint: target.hunt.digHint, chest: target.hunt.chest,
      difficulty: target.hunt.difficulty, reward: target.hunt.reward,
      revealed: 1, guesses: 0, solved: false, startedAt: opts.now || 0
    };
  }
  function dailyHunt(dateStr) { return generateHunt('daily-' + dateStr); }
  function revealClue(hunt) {
    if (hunt && hunt.revealed < 3) hunt.revealed++;
    return hunt ? hunt.clues.slice(0, hunt.revealed) : [];
  }
  function guessHunt(hunt, repo) {
    if (!hunt || hunt.solved) return { correct: false, done: true };
    hunt.guesses++;
    var target = get(hunt.target), guess = get(repo);
    var d = (target && guess) ? Math.round(dist(target.x, target.y, guess.x, guess.y)) : -1;
    if (repo === hunt.target) {
      hunt.solved = true;
      var penalty = (hunt.revealed - 1) * 0.2 + Math.max(0, hunt.guesses - 1) * 0.05;
      hunt.score = Math.max(10, Math.round(hunt.reward * hunt.difficulty * (1 - Math.min(0.8, penalty))));
      return { correct: true, done: true, score: hunt.score, distance: 0 };
    }
    var hint = d < 400 ? '非常接近！就在同一片海域。' :
               d < 1200 ? '很近了，往' + compassName(bearing(guess.x, guess.y, target.x, target.y)) + '找。' :
               d < 3000 ? '還有段距離，方向是' + compassName(bearing(guess.x, guess.y, target.x, target.y)) + '。' :
               '遠在天邊，朝' + compassName(bearing(guess.x, guess.y, target.x, target.y)) + '航行吧。';
    return { correct: false, done: false, distance: d, hint: hint,
             bearing: guess && target ? Math.round(bearing(guess.x, guess.y, target.x, target.y)) : 0 };
  }
  function digSpot(entry) {
    if (!entry || !entry.hunt) return null;
    return { x: entry.x + entry.hunt.digDx, y: entry.y + entry.hunt.digDy };
  }
  function digCheck(hunt, x, y, radius) {
    if (!hunt) return false;
    var spot = digSpot(get(hunt.target));
    return !!spot && dist(x, y, spot.x, spot.y) <= (radius || 90);
  }

  // ---------- storms, weather, tides, day/night ----------------------------
  function seasonFor(cat, month) {
    var ix = buildIndex(), months = ix.seasons[cat];
    if (!months) return null;
    return months[clamp((month || 1) - 1, 0, 11)];
  }
  function forecast(cat, month) {
    var s = seasonFor(cat, month), region = buildIndex().regions[cat];
    if (!s || !region) return null;
    return { cat: cat, sea: region.sea, month: s.month, temp: s.temp, rain: s.rain,
             windDir: s.windDir, windCompass: compassName(s.windDir),
             windSpeed: s.windSpeed, stormChance: s.stormChance,
             seaState: s.seaState, climate: region.climate, hazard: region.hazard };
  }
  function generateStorms(seed, count, month) {
    var ix = buildIndex(), r = rng(typeof seed === 'number' ? seed : hash(String(seed)));
    var cats = ix.cats, storms = [];
    for (var i = 0; i < (count || 6); i++) {
      var cat = cats[Math.floor(r() * cats.length) % cats.length];
      var region = ix.regions[cat], season = seasonFor(cat, month || 7);
      var chance = season ? season.stormChance : 0.2;
      storms.push({
        id: 'storm-' + i, cat: cat,
        x: region.cx + (r() - 0.5) * 1600, y: region.cy + (r() - 0.5) * 1600,
        radius: 380 + r() * 900,
        intensity: clamp(0.25 + r() * chance * 1.6 * region.stormBias, 0.1, 1),
        vx: (r() - 0.5) * 26, vy: (r() - 0.5) * 26,
        born: Math.floor(r() * 3600), life: 1800 + Math.floor(r() * 5400)
      });
    }
    return storms;
  }
  function stepStorms(storms, dt) {
    var size = buildIndex().worldSize;
    storms.forEach(function (s) {
      s.x = clamp(s.x + s.vx * dt, 0, size);
      s.y = clamp(s.y + s.vy * dt, 0, size);
      if (s.x <= 0 || s.x >= size) s.vx = -s.vx;
      if (s.y <= 0 || s.y >= size) s.vy = -s.vy;
      s.age = (s.age || 0) + dt;
    });
    return storms;
  }
  function stormAt(storms, x, y) {
    var worst = null, worstI = 0;
    (storms || []).forEach(function (s) {
      var d = dist(x, y, s.x, s.y);
      if (d < s.radius) {
        var i = s.intensity * (1 - d / s.radius);
        if (i > worstI) { worstI = i; worst = s; }
      }
    });
    return worst ? { storm: worst, intensity: Math.round(worstI * 1000) / 1000 } : null;
  }
  function dayNight(hour) { // hour 0..24 float
    var h = ((hour % 24) + 24) % 24;
    var sunAlt = Math.sin((h - 6) / 12 * Math.PI); // peak at noon
    var phase = h < 4.5 ? '深夜' : h < 6.5 ? '黎明' : h < 11 ? '上午' :
                h < 14 ? '正午' : h < 17.5 ? '下午' : h < 19.5 ? '黃昏' : '夜晚';
    return { hour: h, phase: phase, sunAlt: Math.round(sunAlt * 1000) / 1000,
             darkness: clamp(0.85 - Math.max(0, sunAlt) * 0.85, 0, 0.85),
             isNight: sunAlt < 0.05,
             beaconVisible: sunAlt < 0.35 };
  }
  function tideHeight(entry, tHours) {
    if (!entry || !entry.island || !entry.region) return 0;
    var amp = entry.region.tideAmp;
    return Math.round(amp * Math.sin(tHours / 12.42 * 2 * Math.PI + entry.island.tidePhase) * 100) / 100;
  }
  function beaconOn(entry, tSeconds) {
    if (!entry || !entry.island) return false;
    var period = entry.island.beaconPeriod || 6;
    return ((tSeconds + hash(entry.repo) % 7) % period) < period * 0.22;
  }

  // ---------- sailing -------------------------------------------------------
  function newShip(x, y) {
    var ix = buildIndex();
    return { x: x === undefined ? ix.worldSize / 2 : x,
             y: y === undefined ? ix.worldSize / 2 : y,
             heading: 0, speed: 0, hull: 100, dockedAt: null, distanceSailed: 0 };
  }
  function stepShip(ship, input, dt, env) {
    input = input || {}; env = env || {};
    var turn = clamp(input.turn || 0, -1, 1);
    var throttle = clamp(input.throttle || 0, -0.4, 1);
    ship.heading = (ship.heading + turn * 55 * dt + 360) % 360;
    var storm = env.stormIntensity || 0;
    var maxSpeed = 260 * (1 - storm * 0.45);
    var target = throttle * maxSpeed;
    ship.speed += clamp(target - ship.speed, -140 * dt, 90 * dt);
    var rad = ship.heading * Math.PI / 180;
    var vx = Math.sin(rad) * ship.speed, vy = -Math.cos(rad) * ship.speed;
    var cur = env.current || currentAt(ship.x, ship.y, env.t || 0);
    vx += cur.vx * 22; vy += cur.vy * 22;
    if (env.wind) { // wind pushes sideways-ish; simple drift
      var wrad = env.wind.dir * Math.PI / 180;
      vx += Math.sin(wrad) * env.wind.speed * 0.9;
      vy += -Math.cos(wrad) * env.wind.speed * 0.9;
    }
    var nx = ship.x + vx * dt, ny = ship.y + vy * dt;
    var size = buildIndex().worldSize;
    nx = clamp(nx, 30, size - 30); ny = clamp(ny, 30, size - 30);
    // island collision: slide/stop at the shore unless docking slowly
    var hit = islandAt(nx, ny, -6);
    ship.collided = null;
    if (hit && Math.abs(ship.speed) > 55) {
      ship.hull = clamp(ship.hull - Math.round(Math.abs(ship.speed) / 18), 0, 100);
      ship.speed *= 0.25;
      ship.collided = hit.repo;
      nx = ship.x; ny = ship.y;
    }
    ship.distanceSailed += dist(ship.x, ship.y, nx, ny);
    ship.x = nx; ship.y = ny;
    var near = islandAt(ship.x, ship.y, 46);
    ship.dockedAt = (near && Math.abs(ship.speed) < 28) ? near.repo : null;
    if (storm > 0.55) ship.hull = clamp(ship.hull - storm * dt * 1.6, 0, 100);
    return ship;
  }
  function sailTowards(ship, tx, ty) {
    var want = bearing(ship.x, ship.y, tx, ty);
    var diff = ((want - ship.heading + 540) % 360) - 180;
    return { turn: clamp(diff / 45, -1, 1),
             throttle: Math.abs(diff) > 120 ? 0.25 : 1,
             distance: dist(ship.x, ship.y, tx, ty), headingError: diff };
  }

  // ---------- creatures -----------------------------------------------------
  function encounterChance(entry, hour, stormIntensity) {
    if (!entry || !entry.creature) return 0;
    var base = { '常見': 0.55, '少見': 0.32, '稀有': 0.16, '傳說': 0.05 }[entry.creature.rarity] || 0.3;
    var dn = dayNight(hour === undefined ? 12 : hour);
    if (dn.isNight) base *= 1.35;
    if (entry.creature.temper === '害羞') base *= 0.6;
    if (entry.creature.temper === '好奇') base *= 1.3;
    if (stormIntensity) base *= (1 - stormIntensity * 0.7);
    return clamp(Math.round(base * 1000) / 1000, 0, 0.95);
  }
  function creatureOrbit(entry, tSeconds) {
    // guardian circles its island; radius/speed from size & speed fields
    var c = entry.creature;
    var radius = entry.r + 34 + Math.min(60, c.size * 1.6);
    var ang = tSeconds * (0.05 + c.speed / 900) + (hash(entry.repo) % 628) / 100;
    return { x: entry.x + Math.cos(ang) * radius, y: entry.y + Math.sin(ang) * radius,
             angle: ang, radius: radius };
  }

  // ---------- logbook / achievements ---------------------------------------
  function logbookStats(visited, huntsDone) {
    var ix = buildIndex();
    visited = visited || {};
    var total = ix.entries.length, seen = 0, byCat = {};
    ix.cats.forEach(function (c) { byCat[c] = { seen: 0, total: ix.catCount[c] }; });
    ix.entries.forEach(function (e) {
      if (visited[e.repo]) { seen++; byCat[e.cat].seen++; }
    });
    var seasComplete = ix.cats.filter(function (c) { return byCat[c].seen === byCat[c].total; });
    return { seen: seen, total: total,
             percent: total ? Math.round(seen / total * 1000) / 10 : 0,
             byCat: byCat, seasComplete: seasComplete,
             huntsDone: huntsDone || 0,
             remaining: total - seen };
  }
  function evaluateAchievements(visited, huntsDone) {
    var stats = logbookStats(visited, huntsDone);
    return buildIndex().achievements.map(function (a) {
      var progress = a.kind === 'sea' ? (stats.byCat[a.cat] ? stats.byCat[a.cat].seen : 0)
                   : a.kind === 'hunt' ? stats.huntsDone : stats.seen;
      return { id: a.id, name: a.name, desc: a.desc, kind: a.kind, cat: a.cat,
               target: a.target, points: a.points, progress: Math.min(progress, a.target),
               unlocked: progress >= a.target };
    });
  }
  function achievementPoints(visited, huntsDone) {
    return evaluateAchievements(visited, huntsDone)
      .filter(function (a) { return a.unlocked; })
      .reduce(function (s, a) { return s + a.points; }, 0);
  }

  // ---------- minimap projection -------------------------------------------
  function worldToMap(x, y, mapW, mapH) {
    var size = buildIndex().worldSize;
    return { x: x / size * mapW, y: y / size * mapH };
  }
  function mapToWorld(mx, my, mapW, mapH) {
    var size = buildIndex().worldSize;
    return { x: clamp(mx / mapW, 0, 1) * size, y: clamp(my / mapH, 0, 1) * size };
  }

  // ---------- random / daily picks ------------------------------------------
  function randomSite(seed) {
    var ix = buildIndex();
    var r = rng(typeof seed === 'number' ? seed : hash(String(seed || Math.random())));
    return ix.entries[Math.floor(r() * ix.entries.length) % ix.entries.length];
  }
  function siteOfTheDay(dateStr) { return randomSite('sotd-' + dateStr); }

  WB.logic.ocean = {
    hash: hash, rng: rng, clamp: clamp, lerp: lerp, dist: dist,
    bearing: bearing, compassName: compassName,
    buildIndex: buildIndex, siteCount: siteCount, get: get,
    categories: categories, islandAt: islandAt, nearest: nearest,
    inViewport: inViewport, regionAt: regionAt, layoutStats: layoutStats,
    search: search, hasService: hasService, findService: findService,
    harborFee: harborFee, currentAt: currentAt, currentLinks: currentLinks,
    legCost: legCost, planRoute: planRoute,
    huntFor: huntFor, generateHunt: generateHunt, dailyHunt: dailyHunt,
    revealClue: revealClue, guessHunt: guessHunt, digSpot: digSpot, digCheck: digCheck,
    seasonFor: seasonFor, forecast: forecast, generateStorms: generateStorms,
    stepStorms: stepStorms, stormAt: stormAt, dayNight: dayNight,
    tideHeight: tideHeight, beaconOn: beaconOn,
    newShip: newShip, stepShip: stepShip, sailTowards: sailTowards,
    encounterChance: encounterChance, creatureOrbit: creatureOrbit,
    logbookStats: logbookStats, evaluateAchievements: evaluateAchievements,
    achievementPoints: achievementPoints,
    worldToMap: worldToMap, mapToWorld: mapToWorld,
    randomSite: randomSite, siteOfTheDay: siteOfTheDay
  };
})();
