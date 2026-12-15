/* WhiskyBoss Beyond — Digital Archaeology excavation engine. Copyright © WhiskyBoss, All Rights Reserved.
   Fictional 虛構. Pure logic; merges into WB.logic.archaeology. */
(function (g) {
'use strict';
g.WB = g.WB || {}; var WB = g.WB;
WB.logic = WB.logic || {}; WB._arch = WB._arch || {};
function L() { return WB.logic.archaeology; }
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

var TOOLS = {
  brush:    { id: 'brush', name: 'Brush', zh: '毛刷', icon: '🖌', power: 0.35, precision: 0.97, energy: 1, damageRisk: 0.02, desc: 'Slow, almost never damages fragile finds.' },
  trowel:   { id: 'trowel', name: 'Trowel', zh: '手鏟', icon: '🥄', power: 0.8, precision: 0.86, energy: 2, damageRisk: 0.08, desc: 'The archaeologist\u2019s standard tool.' },
  pick:     { id: 'pick', name: 'Pick', zh: '十字鎬', icon: '⛏', power: 1.6, precision: 0.62, energy: 3, damageRisk: 0.22, desc: 'Breaks hard strata; risky near artifacts.' },
  shovel:   { id: 'shovel', name: 'Shovel', zh: '鐵鍬', icon: '🪏', power: 2.6, precision: 0.38, energy: 4, damageRisk: 0.42, desc: 'Fast bulk removal. Fragile finds beware.' },
  sieve:    { id: 'sieve', name: 'Sieve', zh: '篩網', icon: '🕸', power: 0.5, precision: 0.9, energy: 2, damageRisk: 0.03, desc: 'Recovers small finds from spoil heaps.' },
  scanner:  { id: 'scanner', name: 'Ground Scanner', zh: '探地掃描', icon: '📡', power: 0, precision: 1, energy: 3, damageRisk: 0, desc: 'Non-invasive hint: density & depth anomaly (示意).' }
};
var FEATURES = ['hearth','posthole','storage pit','refuse pit','burial','wall foundation','floor surface','kiln','forge','well','cistern','drain','road surface','mosaic floor','painted plaster','ash lens','charcoal lens','shell midden','bone concentration','pottery concentration','coin hoard','foundation deposit','votive deposit','ancestor shrine','altar base','column base','door threshold','staircase','ramp','terrace wall','retaining wall','moat fill','rampart core','tower base','gate socket','dock post','fishpond','salt pan','dye vat','oil press','wine press','grain silo','stable floor','latrine','bath hypocaust','aqueduct channel','canal cut','dam core','reservoir lining','quarry face','mine shaft','tunnel','cave entrance','rock art panel','standing stone socket','cairn','tumulus core','chamber tomb','shaft grave','cremation pit','ossuary','cenotaph','boundary ditch','field boundary','plough marks','trackway','causeway','bridge pier','harbor mole','breakwater','lighthouse base','observatory platform','archive niche','treasury vault','arsenal store','mint workshop','glass workshop','pottery workshop','metal workshop','bone workshop','ivory workshop','jade workshop','obsidian workshop','flint knapping floor','textile workshop','tannery pit','fulling mill','paper mill','ink workshop','brush workshop'];
var WEATHER = [
  { id: 'clear', name: 'Clear', energyMult: 1, collapseMult: 1, note: 'Perfect digging weather.' },
  { id: 'heat', name: 'Heatwave', energyMult: 1.5, collapseMult: 1, note: 'Crew tires quickly; shade cloths up.' },
  { id: 'rain', name: 'Rain', energyMult: 1.25, collapseMult: 1.8, note: 'Sections slump; inscriptions wash clean.' },
  { id: 'storm', name: 'Storm', energyMult: 2, collapseMult: 2.6, note: 'Dangerous trench walls. Consider resting.' },
  { id: 'wind', name: 'Dust wind', energyMult: 1.2, collapseMult: 1.1, note: 'Visibility poor; sieving is miserable.' },
  { id: 'frost', name: 'Frost', energyMult: 1.3, collapseMult: 0.7, note: 'Ground hard but sections stand firm.' },
  { id: 'humid', name: 'Humid', energyMult: 1.35, collapseMult: 1.3, note: 'Organic finds decay fast once exposed.' },
  { id: 'perfect', name: 'Golden light', energyMult: 0.8, collapseMult: 0.8, note: 'Photographers rejoice; crew energised.' }
];

function toolCatalogMatch(toolId) {
  var base = { brush: 'brush', trowel: 'trowel', pick: 'pick', shovel: 'shovel', sieve: 'sieve', scanner: 'ground radar' }[toolId];
  return L().catalog('tools').filter(function (t) { return t[1] === base; }).slice(0, 6)
    .map(function (t) { return { name: t[0], power: t[4], precision: t[5], cost: t[6], durability: t[8] }; });
}
function createExpedition(seed, opts) {
  opts = opts || {};
  var logic = L();
  var rng = logic.rngFor(seed == null ? 'expedition' : seed);
  var civ = opts.civ || logic.generateCivilization(String(seed) + '-civ');
  var site = opts.site || logic.offerSites(rng, 1)[0];
  var width = opts.width || 10, height = opts.height || 10;
  var layers = logic.stratigraphyForSite(rng, site.row, civ);
  var maxDepth = layers[layers.length - 1].bottomDepthM;
  var cells = [];
  var buried = 0;
  for (var y = 0; y < height; y++) for (var x = 0; x < width; x++) {
    var hasArtifact = rng() < site.density * 0.85;
    var artifactDepth = hasArtifact ? 0.4 + rng() * (maxDepth - 0.6) : null;
    var layer = artifactDepth != null ? logic.layerAtDepth(layers, artifactDepth) : null;
    var artifact = null;
    if (hasArtifact) {
      buried++;
      artifact = logic.generateArtifactInstance(rng, civ, {
        eraIndex: layer.eraIndex, preservation: site.preservation,
        dynastyAffinity: Math.floor(rng() * Math.max(1, civ.dynastyCount))
      });
      artifact.buriedDepthM = Math.round(artifactDepth * 100) / 100;
      artifact.layerName = layer.name;
    }
    cells.push({
      x: x, y: y, depthM: 0, maxDepthM: Math.round(maxDepth * 100) / 100,
      artifact: artifact, artifactDepthM: artifactDepth == null ? null : Math.round(artifactDepth * 100) / 100,
      feature: rng() < 0.16 ? logic.pick(rng, FEATURES) : null,
      featureRevealed: false, scanned: false, scanHint: null, collapsed: false,
      spoil: 0, dugCount: 0, exhausted: false
    });
  }
  return {
    fictional: true, seed: String(seed), civ: civ, site: site, layers: layers,
    width: width, height: height, cells: cells, buriedCount: buried,
    day: 1, energy: opts.energy || 60, maxEnergy: opts.energy || 60,
    coins: opts.coins == null ? 500 : opts.coins, reputation: 0,
    collection: [], log: ['Expedition opened at ' + site.name + ' (' + site.kind + ', ' + site.biome + '). 虛構 fictional site.'],
    weather: WEATHER[0], skill: opts.skill || 0.5, finished: false,
    stats: { digs: 0, scans: 0, sieves: 0, damaged: 0, destroyed: 0, featuresFound: 0, collapses: 0, smallFinds: 0 }
  };
}
function cellAt(state, x, y) {
  if (x < 0 || y < 0 || x >= state.width || y >= state.height) return null;
  return state.cells[y * state.width + x];
}
function neighbours(state, x, y) {
  return [[1,0],[-1,0],[0,1],[0,-1]].map(function (d) { return cellAt(state, x + d[0], y + d[1]); }).filter(Boolean);
}
function currentLayer(state, cell) { return L().layerAtDepth(state.layers, Math.max(0.01, cell.depthM)); }
function dig(state, x, y, toolId, rng) {
  var logic = L();
  rng = rng || logic.rngFor(state.seed + '-' + state.stats.digs + '-' + x + '-' + y);
  var tool = TOOLS[toolId] || TOOLS.trowel;
  var cell = cellAt(state, x, y);
  if (!cell) return { ok: false, reason: 'out of bounds' };
  if (state.finished) return { ok: false, reason: 'expedition finished' };
  var energyCost = Math.ceil(tool.energy * state.weather.energyMult);
  if (state.energy < energyCost) return { ok: false, reason: 'not enough energy — advance the day', energyCost: energyCost };
  state.energy -= energyCost;
  var events = [];
  if (toolId === 'scanner') {
    state.stats.scans++;
    cell.scanned = true;
    var density = cell.artifact ? 0.55 + rng() * 0.45 : rng() * 0.35;
    var depthHint = cell.artifact ? cell.artifactDepthM + (rng() - 0.5) * 0.8 : null;
    cell.scanHint = { density: Math.round(density * 100) / 100, depthHintM: depthHint == null ? null : Math.max(0.1, Math.round(depthHint * 100) / 100),
      label: density > 0.7 ? 'strong anomaly' : density > 0.45 ? 'moderate anomaly' : density > 0.25 ? 'weak anomaly' : 'background noise' };
    events.push('Scan (' + x + ',' + y + '): ' + cell.scanHint.label + (cell.scanHint.depthHintM ? ' near ' + cell.scanHint.depthHintM + ' m' : '') + '.');
    state.log.push(events[0]);
    return { ok: true, tool: tool, cell: cell, events: events, scanHint: cell.scanHint };
  }
  if (toolId === 'sieve') {
    state.stats.sieves++;
    if (cell.spoil <= 0) { events.push('No spoil heap here to sieve. Dig first.'); state.log.push(events[0]); return { ok: true, tool: tool, cell: cell, events: events }; }
    cell.spoil = Math.max(0, cell.spoil - 1);
    var small = null;
    if (rng() < 0.45) {
      small = logic.generateArtifactInstance(rng, state.civ, { eraIndex: currentLayer(state, cell).eraIndex, preservation: state.site.preservation });
      small.sizeCm = Math.min(small.sizeCm, 6); small.integrity = clamp(small.integrity, 0.1, 0.8);
      small.value = logic.artifactValue(small); small.smallFind = true;
      state.collection.push(small); state.stats.smallFinds++;
      events.push('Sieve recovered a small find: ' + small.name + ' (' + small.rarityName + ', value ' + small.value + ').');
    } else events.push('Sieve found only pebbles, charcoal flecks and a modern bottle cap (intrusive).');
    state.log.push.apply(state.log, events);
    return { ok: true, tool: tool, cell: cell, events: events, collected: small };
  }
  state.stats.digs++; cell.dugCount++;
  var layer = currentLayer(state, cell);
  var hardnessFactor = clamp(1.25 - layer.hardness / 14, 0.35, 1.25);
  var advance = tool.power * hardnessFactor * (0.75 + rng() * 0.5);
  var before = cell.depthM;
  cell.depthM = Math.min(cell.maxDepthM, Math.round((cell.depthM + advance) * 100) / 100);
  cell.spoil += 1;
  events.push(tool.name + ' at (' + x + ',' + y + '): ' + before.toFixed(2) + ' m → ' + cell.depthM.toFixed(2) + ' m through ' + layer.name + ' (' + layer.era + ').');
  /* feature reveal */
  if (cell.feature && !cell.featureRevealed && cell.depthM > 0.5 && rng() < 0.75) {
    cell.featureRevealed = true; state.stats.featuresFound++; state.reputation += 2;
    events.push('Feature recognised: ' + cell.feature + '. Photographed, planned, context sheet filled (+2 reputation).');
  }
  /* collapse risk: deep + dangerous site + bad weather + unsupported neighbours */
  var unsupported = neighbours(state, x, y).filter(function (n) { return n.depthM < cell.depthM - 1.6; }).length;
  var collapseP = clamp((cell.depthM / cell.maxDepthM) * 0.05 * state.weather.collapseMult * (0.5 + state.site.danger / 5) + unsupported * 0.012, 0, 0.4);
  if (cell.depthM > 2.2 && rng() < collapseP) {
    cell.collapsed = true; state.stats.collapses++;
    cell.depthM = Math.max(0, Math.round((cell.depthM - 0.7 - rng() * 0.8) * 100) / 100);
    state.energy = Math.max(0, state.energy - 4);
    events.push('⚠ Section collapse! Loose ' + layer.color + ' ' + layer.mineral + ' slumped back in. Nobody hurt (虛構), but depth lost and crew shaken (-4 energy). Shore the trench next time.');
  }
  var collected = null, damaged = false;
  if (cell.artifact && cell.depthM >= cell.artifactDepthM - 0.25) {
    var art = cell.artifact;
    var proximity = clamp(1 - Math.abs(cell.depthM - cell.artifactDepthM), 0.2, 1);
    var damageP = clamp(tool.damageRisk * (0.35 + art.fragility) * proximity * (1.25 - state.skill * 0.6) * (1.3 - tool.precision * 0.5), 0, 0.92);
    if (rng() < damageP) {
      var loss = 0.12 + rng() * 0.45 * art.fragility;
      art.integrity = clamp(art.integrity - loss, 0, 1);
      damaged = true; state.stats.damaged++;
      events.push('💥 ' + tool.name + ' struck the ' + art.name + '! Integrity fell to ' + Math.round(art.integrity * 100) + '%.');
      if (art.integrity <= 0.05) {
        state.stats.destroyed++;
        events.push('The find disintegrated into unidentifiable fragments. Recorded as a loss; the context sheet is all that remains.');
        cell.artifact = null;
      }
    }
    if (cell.artifact && cell.depthM >= cell.artifactDepthM) {
      collected = cell.artifact; cell.artifact = null;
      collected.value = logic.artifactValue(collected);
      collected.foundAt = { x: x, y: y, depthM: cell.artifactDepthM, layer: layer.name, day: state.day, tool: toolId };
      state.collection.push(collected);
      state.reputation += [1, 2, 4, 9, 20][collected.rarity] + (collected.hasInscription ? 3 : 0);
      events.push('🏺 Recovered: ' + collected.name + ' — ' + collected.rarityName + ', ' + collected.era + ', integrity ' + Math.round(collected.integrity * 100) + '%, value ' + collected.value + ' coins' + (collected.hasInscription ? ', bearing an inscription in the dead language!' : '.'));
      if (collected.clue) events.push('🔍 Clue: ' + collected.clue.text);
    } else if (cell.artifact) {
      events.push('Something is emerging in the section… (' + cell.artifact.material + ' glint). Switch to brush/trowel to lift it safely.');
    }
  }
  if (cell.depthM >= cell.maxDepthM) { cell.exhausted = true; events.push('Sterile natural reached — this square is exhausted.'); }
  state.log.push.apply(state.log, events);
  return { ok: true, tool: tool, cell: cell, events: events, collected: collected, damaged: damaged, layer: layer };
}
function advanceDay(state, rng) {
  rng = rng || L().rngFor(state.seed + '-day-' + state.day);
  state.day++;
  state.weather = L().pick(rng, WEATHER);
  state.energy = state.maxEnergy;
  var upkeep = 18 + state.site.danger * 6 + Math.floor(state.collection.length * 1.5);
  state.coins -= upkeep;
  var msg = 'Day ' + state.day + ': ' + state.weather.name + ' — ' + state.weather.note + ' Crew upkeep -' + upkeep + ' coins.';
  state.log.push(msg);
  if (state.coins < 0) { state.finished = true; state.log.push('Funding exhausted. The expedition packs up; publish what you have.'); }
  return { day: state.day, weather: state.weather, upkeep: upkeep, coins: state.coins, finished: state.finished };
}
function sellArtifact(state, artifactId) {
  var i = state.collection.findIndex(function (a) { return a.id === artifactId; });
  if (i < 0) return { ok: false, reason: 'not in collection' };
  var art = state.collection.splice(i, 1)[0];
  var price = Math.round(art.value * 0.82);
  state.coins += price;
  state.log.push('Sold ' + art.name + ' to a dealer for ' + price + ' coins (museum would pay more in reputation).');
  return { ok: true, price: price, artifact: art };
}
function donateArtifact(state, artifactId) {
  var i = state.collection.findIndex(function (a) { return a.id === artifactId; });
  if (i < 0) return { ok: false, reason: 'not in collection' };
  var art = state.collection.splice(i, 1)[0];
  var best = L().bestExhibitFor(art);
  var rep = Math.round(best.value / 90) + [1,3,7,16,40][art.rarity];
  var coins = Math.round(best.value * 0.25);
  state.reputation += rep; state.coins += coins;
  state.log.push('Donated ' + art.name + ' to ' + best.exhibit.title + ' (+' + rep + ' reputation, +' + coins + ' coins grant).');
  return { ok: true, exhibit: best.exhibit, exhibitValue: best.value, reputation: rep, coins: coins, artifact: art };
}
function restoreArtifact(state, artifactId, rng) {
  rng = rng || L().rngFor(state.seed + '-restore-' + artifactId);
  var art = state.collection.filter(function (a) { return a.id === artifactId; })[0];
  if (!art) return { ok: false, reason: 'not in collection' };
  var cost = Math.round(30 + art.baseValue * 0.35 * (1 - art.integrity));
  if (state.coins < cost) return { ok: false, reason: 'not enough coins', cost: cost };
  state.coins -= cost;
  var gain = (1 - art.integrity) * (0.35 + rng() * 0.45);
  art.integrity = clamp(art.integrity + gain, 0, 1);
  art.condition = 'restored';
  art.value = L().artifactValue(art);
  state.log.push('Conservators restored ' + art.name + ' to ' + Math.round(art.integrity * 100) + '% integrity (-' + cost + ' coins).');
  return { ok: true, cost: cost, artifact: art };
}
function expeditionScore(state) {
  var stats = L().collectionStats(state.collection);
  var recovered = state.collection.length;
  var coverage = state.buriedCount ? recovered / state.buriedCount : 0;
  var score = Math.round(stats.museumScore + state.reputation * 2 + coverage * 220
    + state.stats.featuresFound * 18 - state.stats.destroyed * 90 - state.stats.damaged * 12 - state.stats.collapses * 25);
  return { score: score, recovered: recovered, buried: state.buriedCount,
    coveragePct: Math.round(coverage * 100), collection: stats, reputation: state.reputation,
    coins: state.coins, day: state.day,
    grade: score >= 1600 ? 'S — legendary season' : score >= 1100 ? 'A — outstanding' : score >= 750 ? 'B — strong'
      : score >= 450 ? 'C — respectable' : score >= 220 ? 'D — thin' : 'E — mostly backfill' };
}
function serializeExpedition(state) {
  return JSON.stringify({
    seed: state.seed, day: state.day, energy: state.energy, coins: state.coins,
    reputation: state.reputation, skill: state.skill, stats: state.stats,
    siteName: state.site.name, civName: state.civ.name,
    collectionIds: state.collection.map(function (a) { return a.id; }),
    cells: state.cells.map(function (c) { return { x: c.x, y: c.y, depthM: c.depthM, scanned: c.scanned, featureRevealed: c.featureRevealed, exhausted: c.exhausted }; }),
    logTail: state.log.slice(-30)
  });
}
function gridSummary(state) {
  var dug = state.cells.filter(function (c) { return c.depthM > 0; }).length;
  var scanned = state.cells.filter(function (c) { return c.scanned; }).length;
  var exhausted = state.cells.filter(function (c) { return c.exhausted; }).length;
  var remaining = state.cells.filter(function (c) { return c.artifact; }).length;
  var maxDepth = Math.max.apply(null, state.cells.map(function (c) { return c.depthM; }).concat([0]));
  return { squares: state.cells.length, dug: dug, scanned: scanned, exhausted: exhausted,
    artifactsRemaining: remaining, artifactsRecovered: state.collection.length, maxDepthM: maxDepth };
}

WB.logic.archaeology = Object.assign(WB.logic.archaeology || {}, {
  TOOLS: TOOLS, FEATURES: FEATURES, WEATHER: WEATHER,
  toolCatalogMatch: toolCatalogMatch, createExpedition: createExpedition,
  cellAt: cellAt, neighbours: neighbours, currentLayer: currentLayer, dig: dig,
  advanceDay: advanceDay, sellArtifact: sellArtifact, donateArtifact: donateArtifact,
  restoreArtifact: restoreArtifact, expeditionScore: expeditionScore,
  serializeExpedition: serializeExpedition, gridSummary: gridSummary
});
})(typeof window !== 'undefined' ? window : globalThis);
