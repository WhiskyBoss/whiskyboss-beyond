/* WhiskyBoss Beyond — Digital Archaeology UI.
   Copyright © WhiskyBoss, All Rights Reserved. Fictional 虛構. */
(function (g) {
'use strict';
g.WB = g.WB || {};
var WB = g.WB;
WB.logic = WB.logic || {};

function L() { return WB.logic.archaeology; }
function soulGet(key, def) {
  try { if (WB.soul && WB.soul.get) return WB.soul.get(key, def); } catch (e) {}
  return def;
}
function soulSet(key, val) {
  try { if (WB.soul && WB.soul.set) WB.soul.set(key, val); } catch (e) {}
}
function remember(text) {
  try { if (WB.soul && WB.soul.remember) WB.soul.remember('archaeology', text); } catch (e) {}
}
function mutate(amount, source) {
  try { if (WB.soul && WB.soul.mutate) WB.soul.mutate(amount, source); } catch (e) {}
}
function h(tag, cls, text) {
  var el;
  if (WB.el) {
    try { el = WB.el(tag, cls, text); if (el) return el; } catch (e) {}
  }
  el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text != null) el.textContent = text;
  return el;
}
function btn(label, cls, onClick) {
  var b = h('button', 'arch-btn ' + (cls || ''), label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}
function section(parent, title, zh) {
  var s = h('section', 'arch-section');
  var head = h('h3', 'arch-h3', title + (zh ? ' · ' + zh : ''));
  s.appendChild(head);
  parent.appendChild(s);
  return s;
}
function para(parent, text, cls) {
  var p = h('p', cls || 'arch-p', text);
  parent.appendChild(p);
  return p;
}
function badge(parent, text, cls) {
  var b = h('span', 'arch-badge ' + (cls || ''), text);
  parent.appendChild(b);
  return b;
}
function selectEl(options, value, onChange) {
  var sel = document.createElement('select');
  sel.className = 'arch-select';
  options.forEach(function (opt) {
    var o = document.createElement('option');
    o.value = String(opt.value != null ? opt.value : opt);
    o.textContent = String(opt.label != null ? opt.label : opt);
    if (String(value) === o.value) o.selected = true;
    sel.appendChild(o);
  });
  sel.value = String(value);
  sel.addEventListener('change', function () { onChange(sel.value); });
  return sel;
}
function injectStyles() {
  if (typeof document === 'undefined' || !document.head) return;
  if (document.getElementById && document.getElementById('arch-styles')) return;
  var style = document.createElement('style');
  style.id = 'arch-styles';
  style.textContent = [
    '.arch-wrap{font-family:Georgia,serif;color:#2b2118;background:linear-gradient(180deg,#f6ecd9,#efe0c4);padding:18px;border-radius:16px}',
    '.arch-title{font-size:30px;margin:0 0 4px;color:#5b3a1a}',
    '.arch-sub{opacity:.85;margin:0 0 12px}',
    '.arch-stats{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}',
    '.arch-badge{display:inline-block;background:#fff8ea;border:1px solid #c9a86a;border-radius:999px;padding:3px 10px;margin:2px;font-size:13px}',
    '.arch-badge.rare{background:#ffe9a8}.arch-badge.epic{background:#e6ccff}.arch-badge.legendary{background:#ffd1dc;font-weight:bold}',
    '.arch-section{background:rgba(255,252,244,.82);border:1px solid #d8bf8f;border-radius:14px;padding:14px;margin:14px 0}',
    '.arch-h3{margin:0 0 10px;color:#6b4420}',
    '.arch-p{line-height:1.55;margin:6px 0}',
    '.arch-btn{background:#8a5a2b;color:#fff;border:0;border-radius:9px;padding:7px 12px;margin:3px;cursor:pointer;font-family:inherit}',
    '.arch-btn:hover{background:#a06a33}.arch-btn.active{background:#4e7a3a}.arch-btn:disabled{opacity:.45;cursor:default}',
    '.arch-btn.ghost{background:#e8d9b8;color:#4a3319}.arch-btn.danger{background:#9c3d2e}',
    '.arch-grid{display:grid;grid-template-columns:repeat(10,1fr);gap:4px;max-width:640px}',
    '.arch-cell{aspect-ratio:1;border:1px solid #b99b67;border-radius:7px;cursor:pointer;font-size:12px;padding:2px;color:#3a2a16}',
    '.arch-cell.selected{outline:3px solid #4e7a3a}',
    '.arch-cards{display:flex;flex-wrap:wrap;gap:10px}',
    '.arch-card{background:#fffdf6;border:1px solid #d8bf8f;border-radius:12px;padding:11px;min-width:210px;flex:1}',
    '.arch-log{background:#2e2418;color:#f3e5c3;border-radius:10px;padding:10px 14px;font-size:13px;line-height:1.6;max-height:260px;overflow:auto}',
    '.arch-select,.arch-input{padding:6px;border-radius:8px;border:1px solid #b99b67;background:#fffdf6;margin:3px;font-family:inherit;max-width:100%}',
    '.arch-table{width:100%;border-collapse:collapse;font-size:13px}',
    '.arch-table td,.arch-table th{border-bottom:1px solid #e2d0a8;padding:5px;text-align:left;vertical-align:top}',
    '.arch-glyph{font-size:26px;letter-spacing:2px}',
    '.arch-bar{height:10px;background:#c9a86a;border-radius:5px;margin:2px 0}',
    '.arch-two{display:grid;grid-template-columns:1fr 1fr;gap:14px}',
    '@media(max-width:760px){.arch-two{grid-template-columns:1fr}.arch-grid{grid-template-columns:repeat(10,1fr)}}'
  ].join('\n');
  document.head.appendChild(style);
}

var S = null;
function newSession(seed) {
  var logic = L();
  var rng = logic.rngFor(seed);
  var offers = logic.offerSites(rng, 3);
  var civ = logic.generateCivilization(seed + '-civ');
  var expedition = logic.createExpedition(seed, { civ: civ, site: offers[0], coins: 650 });
  return {
    seed: seed,
    offers: offers,
    expedition: expedition,
    tool: 'trowel',
    selected: { x: 0, y: 0 },
    tab: 'dig',
    decipher: null,
    decipherGuesses: [],
    decipherResult: null,
    timeline: logic.timelinePuzzle(logic.rngFor(seed + '-timeline'), civ, 8),
    timelineOrder: null,
    timelineResult: null,
    theory: {},
    theoryResult: null,
    peerReview: null,
    contracts: logic.offerContracts(logic.rngFor(seed + '-contracts'), 5),
    crew: null,
    labOutput: '',
    catalogName: 'artifacts',
    catalogQuery: '',
    catalogResults: [],
    clues: []
  };
}
function ensureSession() {
  if (!S) {
    var savedSeed = soulGet('arch:seed', null);
    var seed = savedSeed || ('beyond-' + Math.floor(Math.random() * 1e9).toString(36));
    soulSet('arch:seed', seed);
    S = newSession(seed);
    S.timelineOrder = S.timeline.events.map(function (e) { return e.id; });
  }
  return S;
}
function persistProgress() {
  var ex = S.expedition;
  soulSet('arch:progress', {
    seed: S.seed,
    civName: ex.civ.name,
    siteName: ex.site.name,
    day: ex.day,
    coins: ex.coins,
    reputation: ex.reputation,
    recovered: ex.collection.length,
    score: L().expeditionScore(ex).score
  });
}

function renderHeader(root, rerender) {
  var ex = S.expedition;
  var logic = L();
  root.appendChild(h('h2', 'arch-title', '⛏ Digital Archaeology 數位考古'));
  para(root, 'Excavate a procedurally buried civilization: dig strata, lift artifacts, ' +
    'decipher a dead language, stock a museum, reconstruct the timeline, and publish ' +
    'theories scored against hidden ground truth.', 'arch-sub');
  var badges = h('div', 'arch-stats');
  badge(badges, '虛構 fictional civilization', 'rare');
  badge(badges, '示意 simulated excavation');
  badge(badges, ex.civ.name);
  badge(badges, ex.site.name + ' · ' + ex.site.kind);
  badge(badges, ex.site.biome);
  root.appendChild(badges);
  var stats = h('div', 'arch-stats');
  var score = logic.expeditionScore(ex);
  badge(stats, '📅 Day ' + ex.day);
  badge(stats, '⚡ Energy ' + ex.energy + '/' + ex.maxEnergy);
  badge(stats, '🪙 Coins ' + ex.coins);
  badge(stats, '⭐ Reputation ' + ex.reputation);
  badge(stats, '🏺 Recovered ' + ex.collection.length + '/' + ex.buriedCount);
  badge(stats, '🌦 ' + ex.weather.name);
  badge(stats, 'Score ' + score.score + ' · ' + score.grade);
  root.appendChild(stats);
  var actions = h('div');
  actions.appendChild(btn('🌅 Advance day', '', function () {
    logic.advanceDay(ex);
    persistProgress();
    rerender();
  }));
  actions.appendChild(btn('🗺 New expedition (new civilization)', 'ghost', function () {
    var seed = 'beyond-' + Math.floor(Math.random() * 1e9).toString(36);
    soulSet('arch:seed', seed);
    S = newSession(seed);
    S.timelineOrder = S.timeline.events.map(function (e) { return e.id; });
    remember('Began a new excavation of ' + S.expedition.civ.name + ' at ' + S.expedition.site.name + ' (虛構).');
    persistProgress();
    rerender();
  }));
  actions.appendChild(btn('📋 Field season report', 'ghost', function () {
    S.labOutput = JSON.stringify(logic.fieldSeasonReport(ex), null, 2);
    S.tab = 'lab';
    rerender();
  }));
  root.appendChild(actions);
  var tabs = h('div', 'arch-stats');
  [['dig', '⛏ Dig 挖掘'], ['museum', '🏛 Museum 博物館'], ['decipher', '𓂀 Decipher 破譯'],
   ['timeline', '🕰 Timeline 年表'], ['theory', '📜 Theory 理論'], ['civ', '🏺 Civilization 文明'],
   ['catalog', '🗂 Catalogs 目錄'], ['lab', '🔬 Lab & Contracts 研究']]
    .forEach(function (t) {
      tabs.appendChild(btn(t[1], S.tab === t[0] ? 'active' : 'ghost', function () {
        S.tab = t[0];
        rerender();
      }));
    });
  root.appendChild(tabs);
}

function renderSites(root, rerender) {
  var logic = L();
  var s = section(root, 'Expedition sites', '遺址選擇');
  para(s, 'Three surveyed sites (from a catalog of ' + logic.catalog('sites').length +
    ' fictional sites). Permit cost, danger, density and preservation differ. ' +
    'Choosing a site starts a fresh trench grid there with the same buried civilization.');
  var cards = h('div', 'arch-cards');
  S.offers.forEach(function (site) {
    var card = h('div', 'arch-card');
    card.appendChild(h('h4', '', site.name));
    para(card, site.kind + ' · ' + site.biome + ' · ' + site.era);
    para(card, 'Density ' + Math.round(site.density * 100) + '% · Danger ' + site.danger + '/5 · Access ' +
      site.access + '/5 · Preservation ' + Math.round(site.preservation * 100) + '%');
    para(card, 'Strata ' + site.strataCount + ' layers · max depth ' + site.maxDepthM + ' m · elevation ' + site.elevationM + ' m');
    para(card, 'Permit ' + site.permitCost + ' coins');
    var isCurrent = S.expedition.site.name === site.name;
    var b = btn(isCurrent ? 'Current site' : 'Excavate here', isCurrent ? 'active' : '', function () {
      if (isCurrent) return;
      var civ = S.expedition.civ;
      var coins = Math.max(0, S.expedition.coins - site.permitCost);
      S.expedition = logic.createExpedition(S.seed + '-' + site.name, { civ: civ, site: site, coins: coins });
      S.selected = { x: 0, y: 0 };
      remember('Moved excavation to ' + site.name + ' (' + site.kind + ').');
      persistProgress();
      rerender();
    });
    if (isCurrent) b.disabled = true;
    card.appendChild(b);
    cards.appendChild(card);
  });
  s.appendChild(cards);
}

function cellColor(cell) {
  var t = Math.min(1, cell.depthM / Math.max(0.1, cell.maxDepthM));
  var hue = 42 - t * 24;
  var light = 88 - t * 48;
  return 'hsl(' + hue + ',55%,' + light + '%)';
}
function renderDig(root, rerender) {
  var logic = L();
  var ex = S.expedition;
  renderSites(root, rerender);
  var s = section(root, 'Excavation grid', '挖掘格');
  para(s, 'Pick a tool, then click a square. Brush is safe and slow; shovel is fast and ' +
    'can smash fragile finds. Scanner hints at buried anomalies. Sieve spoil heaps for small finds. ' +
    'Deeper = older strata. Watch trench collapse in bad weather.');
  var tools = h('div');
  Object.keys(logic.TOOLS).forEach(function (id) {
    var tool = logic.TOOLS[id];
    var b = btn(tool.icon + ' ' + tool.name + ' ' + tool.zh + ' (⚡' + tool.energy + ')',
      S.tool === id ? 'active' : 'ghost', function () { S.tool = id; rerender(); });
    b.title = tool.desc;
    tools.appendChild(b);
  });
  s.appendChild(tools);
  para(s, logic.TOOLS[S.tool].desc + ' Power ' + logic.TOOLS[S.tool].power +
    ' · precision ' + Math.round(logic.TOOLS[S.tool].precision * 100) + '% · damage risk ' +
    Math.round(logic.TOOLS[S.tool].damageRisk * 100) + '%');
  var wrap = h('div', 'arch-two');
  var grid = h('div', 'arch-grid');
  ex.cells.forEach(function (cell) {
    var label = cell.exhausted ? '▦'
      : cell.featureRevealed ? '◆'
      : cell.scanned && cell.scanHint && cell.scanHint.density > 0.6 ? '◎'
      : cell.scanned && cell.scanHint && cell.scanHint.density > 0.4 ? '○'
      : cell.depthM > 0 ? '·' : '';
    var b = h('button', 'arch-cell' +
      (S.selected.x === cell.x && S.selected.y === cell.y ? ' selected' : ''),
      label + '\n' + (cell.depthM ? cell.depthM.toFixed(1) : ''));
    b.type = 'button';
    b.style.background = cellColor(cell);
    b.title = '(' + cell.x + ',' + cell.y + ') depth ' + cell.depthM.toFixed(2) + ' m';
    b.addEventListener('click', function () {
      S.selected = { x: cell.x, y: cell.y };
      var result = logic.dig(ex, cell.x, cell.y, S.tool);
      if (result && result.collected) {
        if (result.collected.clue) S.clues.push(result.collected.clue);
        if (result.collected.rarity >= 3) {
          remember('Recovered a ' + result.collected.rarityName + ' find: ' + result.collected.name + ' (虛構).');
          mutate(3, 'archaeology-rare-find');
        }
        if (result.collected.hasInscription && !S.decipher) {
          S.decipher = result.collected.inscription;
          S.decipherGuesses = result.collected.inscription.tokens.map(function () { return ''; });
        }
      }
      persistProgress();
      rerender();
    });
    grid.appendChild(b);
  });
  wrap.appendChild(grid);
  var side = h('div');
  var cell = logic.cellAt(ex, S.selected.x, S.selected.y);
  var layer = logic.currentLayer(ex, cell);
  side.appendChild(h('h4', '', 'Square (' + cell.x + ', ' + cell.y + ')'));
  para(side, 'Depth ' + cell.depthM.toFixed(2) + ' / ' + cell.maxDepthM.toFixed(2) + ' m · dug ' +
    cell.dugCount + '× · spoil heaps ' + cell.spoil + (cell.collapsed ? ' · collapsed once' : ''));
  para(side, 'Current stratum: ' + layer.name + ' (' + layer.era + ', ~' + layer.estimatedYear +
    ', hardness ' + layer.hardness + ')');
  if (cell.scanHint) {
    para(side, 'Scan: ' + cell.scanHint.label + ' (density ' + cell.scanHint.density + ')' +
      (cell.scanHint.depthHintM ? ', anomaly near ' + cell.scanHint.depthHintM + ' m' : ''));
  }
  if (cell.featureRevealed) para(side, 'Feature: ' + cell.feature);
  if (cell.exhausted) para(side, 'Sterile natural — exhausted.');
  side.appendChild(h('h4', '', 'Stratigraphy 地層'));
  var table = h('table', 'arch-table');
  ex.layers.forEach(function (l) {
    var tr = h('tr');
    var marker = l === layer ? '▶ ' : '';
    tr.appendChild(h('td', '', marker + l.topDepthM.toFixed(2) + '–' + l.bottomDepthM.toFixed(2) + ' m'));
    tr.appendChild(h('td', '', l.name));
    tr.appendChild(h('td', '', l.era + ' ~' + l.estimatedYear));
    table.appendChild(tr);
  });
  side.appendChild(table);
  var gridStats = logic.gridSummary(ex);
  para(side, 'Squares dug ' + gridStats.dug + '/' + gridStats.squares + ' · scanned ' + gridStats.scanned +
    ' · exhausted ' + gridStats.exhausted + ' · deepest ' + gridStats.maxDepthM.toFixed(2) + ' m');
  wrap.appendChild(side);
  s.appendChild(wrap);
  var logSection = section(root, 'Field log', '田野日誌');
  var log = h('div', 'arch-log');
  ex.log.slice(-14).forEach(function (line) {
    log.appendChild(h('div', '', line));
  });
  logSection.appendChild(log);
}

function renderMuseum(root, rerender) {
  var logic = L();
  var ex = S.expedition;
  var s = section(root, 'Museum collection', '博物館收藏');
  var stats = logic.collectionStats(ex.collection);
  para(s, 'Collection value ' + stats.totalValue + ' coins · museum score ' + stats.museumScore +
    ' · distinct types ' + stats.distinctTypes + ' · materials ' + stats.distinctMaterials +
    ' · motifs ' + stats.distinctMotifs + ' · inscriptions ' + stats.inscriptions);
  var rarityLine = h('div');
  logic.RARITY_NAMES.forEach(function (name, i) {
    badge(rarityLine, name + ' × ' + stats.byRarity[i], name);
  });
  s.appendChild(rarityLine);
  var eraLine = h('div');
  logic.ERAS.forEach(function (era, i) {
    badge(eraLine, era.name + ' × ' + stats.byEra[i]);
  });
  s.appendChild(eraLine);
  if (!ex.collection.length) {
    para(s, 'Nothing recovered yet — go dig. Brush near scanner anomalies to lift fragile pieces intact.');
  }
  var cards = h('div', 'arch-cards');
  ex.collection.slice().sort(function (a, b) { return b.value - a.value; }).forEach(function (art) {
    var card = h('div', 'arch-card');
    card.appendChild(h('h4', '', art.name));
    var bline = h('div');
    badge(bline, art.rarityName, art.rarityName);
    badge(bline, art.era);
    badge(bline, art.value + ' coins');
    card.appendChild(bline);
    para(card, art.type + ' · ' + art.material + ' · motif: ' + art.motif);
    para(card, 'Integrity ' + Math.round(art.integrity * 100) + '% · fragility ' +
      Math.round(art.fragility * 100) + '% · ' + art.sizeCm + ' cm · ' + art.condition);
    if (art.foundAt) {
      para(card, 'Found day ' + art.foundAt.day + ' at (' + art.foundAt.x + ',' + art.foundAt.y +
        '), ' + art.foundAt.depthM + ' m, in ' + art.foundAt.layer);
    }
    if (art.provenance && art.provenance.length) {
      para(card, 'Provenance: ' + art.provenance.map(function (p) {
        return p.owner + ' (' + p.acquiredYear + ')';
      }).join(' → '));
    }
    if (art.hasInscription) para(card, '𓂀 Inscription: ' + art.inscription.glyphText, 'arch-glyph');
    if (art.clue) para(card, '🔍 ' + art.clue.text);
    var best = logic.bestExhibitFor(art);
    para(card, 'Best exhibit: ' + best.exhibit.title + ' (display value ' + best.value + ')');
    var actions = h('div');
    actions.appendChild(btn('Sell', 'ghost', function () {
      logic.sellArtifact(ex, art.id);
      persistProgress(); rerender();
    }));
    actions.appendChild(btn('Donate to museum', '', function () {
      var r = logic.donateArtifact(ex, art.id);
      if (r.ok) remember('Donated ' + art.name + ' to ' + r.exhibit.title + '.');
      persistProgress(); rerender();
    }));
    actions.appendChild(btn('Restore', 'ghost', function () {
      logic.restoreArtifact(ex, art.id);
      persistProgress(); rerender();
    }));
    actions.appendChild(btn('🔬 Lab analysis', 'ghost', function () {
      S.labOutput = JSON.stringify(logic.labAnalysis(logic.rngFor(art.id), art, ex.civ), null, 2);
      S.tab = 'lab';
      rerender();
    }));
    if (art.hasInscription) {
      actions.appendChild(btn('𓂀 Decipher this', '', function () {
        S.decipher = art.inscription;
        S.decipherGuesses = art.inscription.tokens.map(function () { return ''; });
        S.decipherResult = null;
        S.tab = 'decipher';
        rerender();
      }));
    }
    card.appendChild(actions);
    cards.appendChild(card);
  });
  s.appendChild(cards);
  var layoutSection = section(root, 'Gallery layout', '展廳規劃');
  var layout = logic.museumLayout(ex.collection);
  if (!layout.length) para(layoutSection, 'Recover artifacts to auto-plan gallery assignments by type/material/motif/era fit.');
  layout.forEach(function (slot) {
    para(layoutSection, '🏛 ' + slot.exhibit + ' — ' + slot.items + ' pieces, display value ' +
      slot.displayValue + ', star piece: ' + slot.starPiece);
  });
  var exhibitSection = section(root, 'Exhibit catalog sample', '展覽目錄');
  para(exhibitSection, logic.catalog('exhibits').length + ' fictional exhibits; donation value rises when type, material, motif and era match.');
  logic.catalog('exhibits').slice(0, 8).forEach(function (e) {
    para(exhibitSection, '• ' + e[0] + ' — focus ' + e[6] + ' / ' + e[7] + ' / ' + e[8] + ', prestige ' + e[9]);
  });
}

function ensureDecipher() {
  var logic = L();
  if (!S.decipher) {
    var rng = logic.rngFor(S.seed + '-practice-' + Math.floor(Math.random() * 1e6));
    S.decipher = logic.generateInscription(rng, S.expedition.civ, {});
    S.decipherGuesses = S.decipher.tokens.map(function () { return ''; });
    S.decipherResult = null;
  }
  return S.decipher;
}
function renderDecipher(root, rerender) {
  var logic = L();
  var ins = ensureDecipher();
  var s = section(root, 'Decipher the dead language', '破譯失落語言');
  para(s, 'Each glyph is a word of ' + S.expedition.civ.name + ' (虛構). Use cognate notes, ' +
    'part of speech, semantic-field hints and the ' + logic.catalog('lexicon').length +
    '-word lexicon. Exact gloss = full marks; shared word or right semantic field = partial credit.');
  para(s, ins.glyphText, 'arch-glyph');
  para(s, 'Theme field: ' + ins.themeField + ' · difficulty ' + ins.difficulty + '/100 · radicals: ' +
    ins.radicals.map(function (r) { return r.glyph + ' ' + r.shape + ' (' + r.meaning + ')'; }).join(' · '));
  var rng = logic.rngFor(ins.id);
  var table = h('table', 'arch-table');
  ins.tokens.forEach(function (token, i) {
    var tr = h('tr');
    tr.appendChild(h('td', 'arch-glyph', token.glyph));
    tr.appendChild(h('td', '', token.pos + ' · field hint: ' + token.field + ' · ' + token.cognate));
    var td = h('td');
    var options = logic.decipherOptions(rng, S.expedition.civ, token, 4);
    if (S.decipherGuesses[i] && options.indexOf(S.decipherGuesses[i]) < 0) {
      options.push(S.decipherGuesses[i]);
    }
    var sel = selectEl([{ value: '', label: '— choose gloss —' }].concat(options),
      S.decipherGuesses[i] || '', function (v) { S.decipherGuesses[i] = v; });
    td.appendChild(sel);
    var candidates = logic.glyphCandidates(token.glyph, 3);
    if (candidates.length) {
      td.appendChild(h('div', '', 'lexicon glyph matches: ' +
        candidates.map(function (c) { return c.gloss; }).join(' / ')));
    }
    tr.appendChild(td);
    if (S.decipherResult) {
      var per = S.decipherResult.perToken[i];
      tr.appendChild(h('td', '', per.verdict + ' — truth: ' + per.truth));
    }
    table.appendChild(tr);
  });
  s.appendChild(table);
  var actions = h('div');
  actions.appendChild(btn('Submit reading', '', function () {
    S.decipherResult = logic.scoreDecipherment(ins, S.decipherGuesses);
    S.expedition.reputation += S.decipherResult.reputation;
    S.expedition.coins += S.decipherResult.coins;
    if (S.decipherResult.percent >= 70) {
      remember('Deciphered an inscription at ' + S.decipherResult.percent + '%: "' + ins.translation + '" (虛構).');
      mutate(2, 'archaeology-decipher');
    }
    persistProgress();
    rerender();
  }));
  actions.appendChild(btn('New practice inscription', 'ghost', function () {
    S.decipher = null;
    S.decipherResult = null;
    ensureDecipher();
    rerender();
  }));
  s.appendChild(actions);
  if (S.decipherResult) {
    para(s, 'Score ' + S.decipherResult.percent + '% — ' + S.decipherResult.grade +
      ' (+' + S.decipherResult.reputation + ' reputation, +' + S.decipherResult.coins + ' coins)');
    para(s, 'Full translation: ' + ins.translation);
  }
  var freqSection = section(root, 'Glyph frequency analysis', '字頻分析');
  var sampleInscriptions = [];
  var frng = logic.rngFor(S.seed + '-corpus');
  for (var i = 0; i < 24; i++) sampleInscriptions.push(logic.generateInscription(frng, S.expedition.civ, {}));
  var freq = logic.frequencyAnalysis(sampleInscriptions);
  var zipf = logic.zipfFit(freq.ranked);
  para(freqSection, 'Corpus: ' + freq.totalTokens + ' tokens · ' + freq.distinctGlyphs +
    ' distinct glyphs · entropy ' + freq.entropyBits + ' bits · hapax ' + freq.hapaxLegomena +
    ' · Zipf slope ' + zipf.slope + ' (R² ' + zipf.r2 + ')');
  freq.ranked.slice(0, 12).forEach(function (r) {
    var row = h('div', '', r.glyph + ' × ' + r.count);
    var bar = h('div', 'arch-bar');
    bar.style.width = Math.max(2, r.share * 420) + 'px';
    freqSection.appendChild(row);
    freqSection.appendChild(bar);
  });
  var vocabSection = section(root, 'Known vocabulary sample', '已知詞彙');
  para(vocabSection, 'The civilization\u2019s working vocabulary (glosses hidden in real play would be earned; shown here as a study aid 示意):');
  S.expedition.civ.vocabulary.slice(0, 18).forEach(function (v) {
    badge(vocabSection, v.glyph + ' ' + v.transliteration + ' = ' + v.gloss);
  });
}

function renderTimeline(root, rerender) {
  var logic = L();
  var s = section(root, 'Reconstruct the timeline', '重建年表');
  para(s, 'Order these chronicle events from earliest to latest. Scored by Kendall tau ' +
    'against the hidden true order, plus exact-position credit in the report.');
  if (!S.timelineOrder) S.timelineOrder = S.timeline.events.map(function (e) { return e.id; });
  var byId = {};
  S.timeline.events.forEach(function (e) { byId[e.id] = e; });
  S.timelineOrder.forEach(function (id, idx) {
    var ev = byId[id];
    var row = h('div', 'arch-card');
    para(row, (idx + 1) + '. ' + ev.text + ' (importance ' + ev.importance + ')');
    var actions = h('div');
    actions.appendChild(btn('↑ Earlier', 'ghost', function () {
      if (idx === 0) return;
      var t = S.timelineOrder[idx - 1];
      S.timelineOrder[idx - 1] = S.timelineOrder[idx];
      S.timelineOrder[idx] = t;
      rerender();
    }));
    actions.appendChild(btn('↓ Later', 'ghost', function () {
      if (idx >= S.timelineOrder.length - 1) return;
      var t = S.timelineOrder[idx + 1];
      S.timelineOrder[idx + 1] = S.timelineOrder[idx];
      S.timelineOrder[idx] = t;
      rerender();
    }));
    row.appendChild(actions);
    s.appendChild(row);
  });
  var actions = h('div');
  actions.appendChild(btn('Submit chronology', '', function () {
    S.timelineResult = logic.scoreTimeline(S.timeline, S.timelineOrder);
    S.expedition.reputation += S.timelineResult.reputation;
    S.expedition.coins += S.timelineResult.coins;
    remember('Reconstructed a timeline at ' + S.timelineResult.percent + '% (τ=' + S.timelineResult.kendallTau + ').');
    persistProgress();
    rerender();
  }));
  actions.appendChild(btn('New puzzle', 'ghost', function () {
    S.timeline = logic.timelinePuzzle(logic.rngFor(S.seed + '-tl-' + Math.random()), S.expedition.civ, 8);
    S.timelineOrder = S.timeline.events.map(function (e) { return e.id; });
    S.timelineResult = null;
    rerender();
  }));
  s.appendChild(actions);
  if (S.timelineResult) {
    var r = S.timelineResult;
    para(s, 'Score ' + r.percent + '% · grade ' + r.grade + ' · exact positions ' +
      r.exactPositions + '/' + r.total + ' · Kendall τ ' + r.kendallTau +
      ' (+' + r.reputation + ' reputation, +' + r.coins + ' coins)');
    para(s, 'True order: ' + S.timeline.truthOrder.map(function (id) {
      return byId[id].year + ' ' + byId[id].text;
    }).join(' → '));
  }
}

function renderTheory(root, rerender) {
  var logic = L();
  var ex = S.expedition;
  var s = section(root, 'Publish a theory', '發表理論');
  para(s, 'Commit to claims about ' + ex.civ.name + '. Scoring compares each field with the ' +
    'hidden ground truth used to generate this civilization, plus an evidence bonus from ' +
    'artifacts, inscriptions and clues you actually recovered. Peer review follows.');
  if (S.clues.length) {
    para(s, 'Clues gathered (' + S.clues.length + '):');
    S.clues.slice(-8).forEach(function (c) { para(s, '🔍 ' + c.text); });
  } else {
    para(s, 'No clues yet — some recovered artifacts carry clue notes. Digging first improves your odds.');
  }
  var table = h('table', 'arch-table');
  logic.THEORY_FIELDS.forEach(function (field) {
    var tr = h('tr');
    tr.appendChild(h('td', '', field.label + ' (weight ' + field.weight + ')'));
    var td = h('td');
    var options = logic.theoryOptions(ex.civ, field.id);
    var labelled = options.map(function (o) {
      if (field.id === 'foundingEra') return { value: o, label: o + ' — ' + logic.ERAS[o].name };
      return { value: o, label: String(o) };
    });
    var current = S.theory[field.id] != null ? S.theory[field.id] : '';
    var sel = selectEl([{ value: '', label: '— abstain —' }].concat(labelled), current, function (v) {
      S.theory[field.id] = field.id === 'dynastyCount' || field.id === 'foundingEra' ? Number(v) : v;
    });
    td.appendChild(sel);
    tr.appendChild(td);
    if (S.theoryResult) {
      var per = S.theoryResult.perField.filter(function (p) { return p.field === field.id; })[0];
      tr.appendChild(h('td', '', per.score + '/' + per.weight + ' — ' + per.verdict));
    }
    table.appendChild(tr);
  });
  s.appendChild(table);
  var actions = h('div');
  actions.appendChild(btn('📜 Publish & face peer review', '', function () {
    var evidence = {
      artifacts: ex.collection.length,
      inscriptions: ex.collection.filter(function (a) { return a.hasInscription; }).length,
      clues: S.clues.length
    };
    S.theoryResult = logic.scoreTheory(ex.civ, S.theory, evidence);
    S.peerReview = logic.peerReview(logic.rngFor(S.seed + '-review-' + Math.random()), S.theoryResult);
    ex.reputation += S.theoryResult.reputation;
    ex.coins += S.theoryResult.coins;
    remember('Published a theory of ' + ex.civ.name + ' scoring ' + S.theoryResult.total +
      '/112 (' + S.theoryResult.grade + '); ' + S.peerReview.decision + ' at ' + S.peerReview.journal + '.');
    mutate(4, 'archaeology-theory');
    persistProgress();
    rerender();
  }));
  s.appendChild(actions);
  if (S.theoryResult) {
    var r = S.theoryResult;
    para(s, 'Total ' + r.total + '/112 (base ' + r.baseScore + ' + evidence ' + r.evidenceBonus +
      ') — ' + r.grade + ' (+' + r.reputation + ' reputation, +' + r.coins + ' coins)');
    para(s, 'Rival claims in the literature:');
    r.peerClaims.forEach(function (c) { para(s, '• ' + c.text + ' (prior confidence ' + c.priorConfidence + ')'); });
  }
  if (S.peerReview) {
    para(s, 'Peer review at ' + S.peerReview.journal + ': ' + S.peerReview.decision);
    S.peerReview.reviewers.forEach(function (rev) {
      para(s, '• ' + rev.reviewer + ': ' + rev.verdict + ' — ' + rev.comment);
    });
  }
  var claimsSection = section(root, 'Theory claims catalog sample', '理論主張');
  logic.catalog('claims').slice(0, 8).forEach(function (c) {
    para(claimsSection, '• ' + c[6] + ' [evidence: ' + c[4] + ', field: ' + c[5] + ']');
  });
}

function renderCivilization(root) {
  var logic = L();
  var civ = S.expedition.civ;
  var summary = logic.civSummary(civ);
  var s = section(root, 'The buried civilization', '埋葬的文明');
  para(s, civ.name + ' (虛構) · founded ' + summary.foundingYear + ' · fell ' + summary.fallYear +
    ' · lifespan ' + summary.lifespanYears + ' years · ' + summary.dynastyCount + ' dynasties · capital ' +
    summary.capital + ' · peak population ~' + summary.peakPopulation.toLocaleString());
  para(s, 'Ground-truth fields (fall cause, primary deity domain, peak tech…) stay hidden until you publish a theory.');
  var popSection = section(root, 'Population curve', '人口曲線');
  var maxPop = Math.max.apply(null, civ.populationCurve.map(function (p) { return p.population; }));
  civ.populationCurve.filter(function (_, i) { return i % 2 === 0; }).forEach(function (p) {
    var row = h('div', '', p.year + ' · ' + p.population.toLocaleString());
    var bar = h('div', 'arch-bar');
    bar.style.width = Math.max(2, p.population / maxPop * 420) + 'px';
    popSection.appendChild(row);
    popSection.appendChild(bar);
  });
  var dynSection = section(root, 'Dynasties & rulers', '王朝與統治者');
  civ.dynasties.forEach(function (d) {
    para(dynSection, '👑 ' + d.name + ' (' + d.startYear + '–' + d.endYear + ', ' + d.era +
      ', capital ' + d.capital + ') — stability ' + d.stability + ', wealth ' + d.wealth +
      ', military ' + d.military + ', scholarship ' + d.scholarship + ', piety ' + d.piety);
    d.rulers.forEach(function (r) {
      para(dynSection, '   · ' + r.title + ' ' + r.name + ' ' + r.epithet + ' — reigned ' +
        r.reignYears + 'y, ' + r.trait + ' but ' + r.flaw + '; ' + r.achievement + '.');
    });
  });
  var panSection = section(root, 'Pantheon', '神系');
  civ.pantheon.forEach(function (d) {
    para(panSection, '#' + d.rank + ' ' + d.name + ' — ' + d.domain + ' & ' + d.secondDomain +
      ' · symbol ' + d.symbol + ' · sacred ' + d.animal + ' · offering: ' + d.offering +
      ' · popularity ' + d.popularity);
  });
  var lawSection = section(root, 'Law code excerpts', '法典');
  civ.laws.forEach(function (l) {
    para(lawSection, '⚖ ' + l.text + ' (severity ' + l.severity + ')');
  });
  var chronSection = section(root, 'Chronicle fragments', '編年史');
  civ.chronicle.slice(0, 16).forEach(function (c) {
    para(chronSection, c.year + ' — ' + c.text + ' [importance ' + c.importance + ']');
  });
  var tradeSection = section(root, 'Trade network', '貿易網絡');
  para(tradeSection, civ.trade.nodes.length + ' nodes · ' + civ.trade.edges.length + ' routes');
  civ.trade.nodes.forEach(function (n) {
    para(tradeSection, '• ' + n.name + ' (' + n.kind + ', ' + n.biome + ') exports ' + n.good);
  });
  civ.trade.edges.slice(0, 12).forEach(function (e) {
    para(tradeSection, '↔ ' + civ.trade.nodes[e.from].name + ' — ' + civ.trade.nodes[e.to].name +
      ' · ' + e.distanceDeg + '° · volume ' + e.volume);
  });
  var eraSection = section(root, 'Eras', '時代');
  logic.ERAS.forEach(function (era, i) {
    para(eraSection, i + '. ' + era.name + ' ' + era.zh + ' (' + era.start + '–' + era.end + ') — ' + era.tech);
  });
}

function renderCatalog(root, rerender) {
  var logic = L();
  var s = section(root, 'Research catalogs', '研究目錄');
  var stats = logic.catalogStats();
  para(s, 'Every catalog below is consumed by generation, excavation, decipherment, ' +
    'museum valuation, contracts or theory scoring. Total rows: ' + stats.total.toLocaleString() + '.');
  var table = h('table', 'arch-table');
  logic.CATALOGS.forEach(function (name) {
    var tr = h('tr');
    tr.appendChild(h('td', '', name));
    tr.appendChild(h('td', '', String(stats[name])));
    var summary = logic.catalogSummary(name);
    tr.appendChild(h('td', '', summary.columns + ' columns'));
    table.appendChild(tr);
  });
  s.appendChild(table);
  var controls = h('div');
  controls.appendChild(selectEl(logic.CATALOGS, S.catalogName, function (v) {
    S.catalogName = v;
  }));
  var input = document.createElement('input');
  input.className = 'arch-input';
  input.placeholder = 'search terms, e.g. bronze mask';
  input.value = S.catalogQuery;
  input.addEventListener('input', function () { S.catalogQuery = input.value; });
  controls.appendChild(input);
  controls.appendChild(btn('Search', '', function () {
    S.catalogResults = logic.searchCatalog(S.catalogName, S.catalogQuery, 30);
    rerender();
  }));
  controls.appendChild(btn('Search all catalogs', 'ghost', function () {
    var all = logic.searchAllCatalogs(S.catalogQuery, 4);
    S.labOutput = Object.keys(all).map(function (name) {
      return name + ': ' + all[name].length + ' shown\n' +
        all[name].map(function (r) { return '  ' + r.row.join(' · '); }).join('\n');
    }).join('\n\n');
    S.tab = 'lab';
    rerender();
  }));
  s.appendChild(controls);
  var results = S.catalogResults.length
    ? S.catalogResults
    : logic.searchCatalog(S.catalogName, '', 15);
  para(s, 'Showing ' + results.length + ' rows from ' + S.catalogName + ':');
  var rtable = h('table', 'arch-table');
  results.forEach(function (r) {
    var tr = h('tr');
    tr.appendChild(h('td', '', '#' + r.index));
    tr.appendChild(h('td', '', r.row.join(' · ')));
    rtable.appendChild(tr);
  });
  s.appendChild(rtable);
}

function renderLab(root, rerender) {
  var logic = L();
  var ex = S.expedition;
  var s = section(root, 'Research lab, crew & contracts', '研究與合約');
  var actions = h('div');
  function show(title, obj) {
    S.labOutput = title + '\n' + JSON.stringify(obj, null, 2);
    rerender();
  }
  actions.appendChild(btn('👥 Hire crew', 'ghost', function () {
    S.crew = logic.hireCrew(logic.rngFor(S.seed + '-crew-' + Math.random()), 320);
    show('Crew hired', { crew: S.crew, effects: logic.crewEffects(S.crew.crew) });
  }));
  actions.appendChild(btn('💰 Apply for grant', 'ghost', function () {
    var grant = logic.applyForGrant(logic.rngFor(Math.random()), {
      reputation: ex.reputation, novelty: 0.55 + Math.random() * 0.4, feasibility: 0.5 + Math.random() * 0.45
    });
    if (grant.funded) ex.coins += grant.amount;
    persistProgress();
    show('Grant application', grant);
  }));
  Object.keys(logic.SURVEY_METHODS).forEach(function (methodId) {
    actions.appendChild(btn('🛰 ' + logic.SURVEY_METHODS[methodId].name, 'ghost', function () {
      var survey = logic.surveySite(logic.rngFor(Math.random()), ex.site, methodId, 4);
      ex.coins -= survey.cost;
      persistProgress();
      show('Survey', survey);
    }));
  });
  actions.appendChild(btn('🌾 Archaeobotany', 'ghost', function () {
    show('Archaeobotany', logic.archaeobotany(logic.rngFor(Math.random()), ex.civ));
  }));
  actions.appendChild(btn('🦴 Zooarchaeology', 'ghost', function () {
    show('Zooarchaeology', logic.zooarchaeology(logic.rngFor(Math.random()), ex.civ));
  }));
  actions.appendChild(btn('💀 Osteology', 'ghost', function () {
    show('Osteology', logic.osteology(logic.rngFor(Math.random()), ex.civ));
  }));
  actions.appendChild(btn('🪨 Taphonomy', 'ghost', function () {
    show('Taphonomy', logic.taphonomy(logic.rngFor(Math.random()), ex.site));
  }));
  actions.appendChild(btn('⚠ Heritage risk', 'ghost', function () {
    show('Heritage risk', logic.heritageRisk(logic.rngFor(Math.random()), ex.site));
  }));
  actions.appendChild(btn('🧭 Research design', 'ghost', function () {
    show('Research design', logic.researchDesign(logic.rngFor(Math.random()),
      'How did ' + ex.civ.name + ' organise production, belief and exchange?'));
  }));
  actions.appendChild(btn('🧪 Date a find', 'ghost', function () {
    var art = ex.collection[0];
    if (!art) { show('Dating', { note: 'Recover an artifact first.' }); return; }
    show('Dating ' + art.name, Object.keys(logic.DATING_METHODS).map(function (m) {
      return logic.estimateAge(logic.rngFor(art.id + m), logic.ERAS[art.eraIndex].start + 400, m, art.integrity);
    }));
  }));
  s.appendChild(actions);
  if (S.crew) {
    para(s, 'Crew: ' + S.crew.headcount + ' people · wages ' + S.crew.dailyWages + '/day · ' +
      S.crew.crew.map(function (c) { return c.name + ' (' + c.role + ')'; }).join(', '));
  }
  var contractSection = section(root, 'Contracts', '委託');
  S.contracts.forEach(function (contract) {
    var progress = {
      artifacts: ex.collection.length,
      inscriptions: ex.collection.filter(function (a) { return a.hasInscription; }).length,
      eraIndex: ex.site.eraIndex,
      siteKind: ex.site.kind
    };
    var match = logic.matchContract(contract.row, progress);
    var card = h('div', 'arch-card');
    para(card, '📋 ' + contract.text);
    para(card, 'Era ' + logic.ERAS[contract.eraIndex].name + ' · difficulty ' + contract.difficulty +
      ' · reward ' + contract.rewardCoins + ' coins + ' + contract.reputation + ' reputation · ' +
      contract.days + ' days');
    para(card, 'Progress: ' + match.haveArtifacts + '/' + match.needArtifacts + ' artifacts (' +
      match.progressPct + '%)' + (match.complete ? ' — COMPLETE' : ''));
    var claim = btn(match.complete && !contract.claimed ? 'Claim reward' : contract.claimed ? 'Claimed' : 'Not yet complete',
      match.complete && !contract.claimed ? '' : 'ghost', function () {
        if (!match.complete || contract.claimed) return;
        contract.claimed = true;
        ex.coins += contract.rewardCoins;
        ex.reputation += contract.reputation;
        remember('Completed a contract for ' + contract.client + ': ' + contract.objective + '.');
        persistProgress();
        rerender();
      });
    if (!match.complete || contract.claimed) claim.disabled = true;
    card.appendChild(claim);
    contractSection.appendChild(card);
  });
  var outSection = section(root, 'Lab output', '研究輸出');
  var pre = h('pre', 'arch-log', S.labOutput || 'Run a lab action, survey, grant application or analysis to see structured output here.');
  outSection.appendChild(pre);
  var toolsSection = section(root, 'Tool catalog', '工具目錄');
  Object.keys(logic.TOOLS).forEach(function (id) {
    var matches = logic.toolCatalogMatch(id);
    para(toolsSection, logic.TOOLS[id].icon + ' ' + logic.TOOLS[id].name + ': ' +
      (matches.length ? matches.map(function (m) { return m.name + ' (' + m.cost + 'c)'; }).join(' · ') : 'catalog variants pending'));
  });
}

function open(el, ctx) {
  injectStyles();
  ensureSession();
  function rerender() {
    el.innerHTML = '';
    var root = h('div', 'arch-wrap');
    el.appendChild(root);
    renderHeader(root, rerender);
    if (S.tab === 'dig') renderDig(root, rerender);
    else if (S.tab === 'museum') renderMuseum(root, rerender);
    else if (S.tab === 'decipher') renderDecipher(root, rerender);
    else if (S.tab === 'timeline') renderTimeline(root, rerender);
    else if (S.tab === 'theory') renderTheory(root, rerender);
    else if (S.tab === 'civ') renderCivilization(root);
    else if (S.tab === 'catalog') renderCatalog(root, rerender);
    else if (S.tab === 'lab') renderLab(root, rerender);
    var footer = section(root, 'About this world', '關於');
    para(footer, 'Digital Archaeology is a fictional simulation (虛構/示意). The civilization, ' +
      'language, sites, people and analyses are procedurally generated; dating and survey ' +
      'methods are simplified teaching models, not real archaeological advice. ' +
      'Copyright © WhiskyBoss, All Rights Reserved.');
    var stats = L().catalogStats();
    para(footer, 'Catalog rows powering this world: ' + stats.total.toLocaleString() +
      ' across ' + L().CATALOGS.length + ' catalogs.');
  }
  rerender();
  persistProgress();
  return function destroy() {
    el.innerHTML = '';
  };
}

WB._archUI = { open: open, _session: function () { return S; }, _reset: function () { S = null; } };
})(typeof window !== 'undefined' ? window : globalThis);
