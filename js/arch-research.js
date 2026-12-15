/* WhiskyBoss Beyond — Digital Archaeology research lab.
   Copyright © WhiskyBoss, All Rights Reserved. Fictional 虛構 analyses (示意). */
(function (g) {
'use strict';
g.WB = g.WB || {};
var WB = g.WB;
WB.logic = WB.logic || {};
WB._arch = WB._arch || {};
function L() { return WB.logic.archaeology; }
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function round2(v) { return Math.round(v * 100) / 100; }

var CREW_ROLES = [
  { id: 'director', name: 'Field Director', skill: 'stratigraphy', wage: 90, bonus: 'collapse risk down' },
  { id: 'epigrapher', name: 'Epigrapher', skill: 'decipherment', wage: 70, bonus: 'inscription hints' },
  { id: 'conservator', name: 'Conservator', skill: 'restoration', wage: 65, bonus: 'cheaper restoration' },
  { id: 'surveyor', name: 'Surveyor', skill: 'mapping', wage: 55, bonus: 'scanner precision' },
  { id: 'geologist', name: 'Geoarchaeologist', skill: 'strata', wage: 60, bonus: 'layer dating' },
  { id: 'botanist', name: 'Archaeobotanist', skill: 'seeds', wage: 50, bonus: 'staple crop clues' },
  { id: 'zoologist', name: 'Zooarchaeologist', skill: 'bone', wage: 50, bonus: 'diet clues' },
  { id: 'osteologist', name: 'Osteologist', skill: 'burial', wage: 55, bonus: 'burial practice clues' },
  { id: 'ceramicist', name: 'Ceramicist', skill: 'pottery', wage: 48, bonus: 'typology dating' },
  { id: 'metallurgist', name: 'Archaeometallurgist', skill: 'metal', wage: 62, bonus: 'alloy sourcing' },
  { id: 'photographer', name: 'Site Photographer', skill: 'record', wage: 42, bonus: 'reputation per feature' },
  { id: 'cook', name: 'Camp Cook', skill: 'morale', wage: 35, bonus: 'energy recovery' },
  { id: 'guard', name: 'Site Guard', skill: 'security', wage: 40, bonus: 'looting prevention' },
  { id: 'driver', name: 'Driver / Logistics', skill: 'transport', wage: 38, bonus: 'lower upkeep' },
  { id: 'student', name: 'Graduate Student', skill: 'enthusiasm', wage: 18, bonus: 'cheap, learns fast' },
  { id: 'volunteer', name: 'Volunteer', skill: 'sieving', wage: 0, bonus: 'free sieve labour' }
];
function hireCrew(rng, budget) {
  var crew = [];
  var spent = 0;
  var shuffled = L().shuffle(rng, CREW_ROLES);
  for (var i = 0; i < shuffled.length; i++) {
    var role = shuffled[i];
    if (spent + role.wage <= budget && rng() < 0.75) {
      var person = L().pick(rng, L().catalog('provenance'));
      crew.push({
        roleId: role.id,
        role: role.name,
        skill: role.skill,
        wagePerDay: role.wage,
        bonus: role.bonus,
        name: person[0],
        experienceYears: 1 + Math.floor(rng() * 34),
        morale: Math.round(45 + rng() * 55)
      });
      spent += role.wage;
    }
  }
  return { crew: crew, dailyWages: spent, headcount: crew.length };
}
function crewEffects(crew) {
  var ids = {};
  (crew || []).forEach(function (c) { ids[c.roleId] = c; });
  return {
    skillBonus: clamp(((ids.director ? 0.12 : 0) + (ids.student ? 0.03 : 0)), 0, 0.2),
    decipherBonus: ids.epigrapher ? 0.18 : 0,
    restorationDiscount: ids.conservator ? 0.35 : 0,
    scannerPrecision: ids.surveyor ? 0.9 : 0.55,
    energyBonus: ids.cook ? 12 : 0,
    upkeepDiscount: ids.driver ? 0.2 : 0,
    featureReputation: ids.photographer ? 4 : 2,
    lootingRisk: ids.guard ? 0.01 : 0.06,
    dailyWages: (crew || []).reduce(function (s, c) { return s + c.wagePerDay; }, 0)
  };
}

var GRANT_BODIES = [
  'River Heritage Foundation', 'Mountain Antiquities Trust', 'Sea Peoples Research Council',
  'Capital University Senate', 'Merchant Guild Endowment', 'Temple Archive Fund',
  'Island Studies Institute', 'Desert Survey Commission', 'Forest Heritage Alliance',
  'National Museum Research Board', 'Epigraphy Society Grants', 'Cartographic Society Fund'
];
function applyForGrant(rng, proposal) {
  proposal = proposal || {};
  var body = L().pick(rng, GRANT_BODIES);
  var novelty = clamp(proposal.novelty == null ? rng() : proposal.novelty, 0, 1);
  var feasibility = clamp(proposal.feasibility == null ? rng() : proposal.feasibility, 0, 1);
  var reputation = clamp((proposal.reputation || 0) / 220, 0, 0.35);
  var score = novelty * 0.42 + feasibility * 0.4 + reputation + rng() * 0.18;
  var funded = score >= 0.58;
  var amount = funded ? Math.round(400 + score * 3600) : 0;
  return {
    body: body,
    score: round2(score),
    funded: funded,
    amount: amount,
    reviewerComments: funded
      ? ['Compelling research design.', 'Budget is realistic.', 'Please publish open-access (虛構).']
      : ['Interesting, but feasibility is unproven.', 'Revise and resubmit next season.', 'Consider a pilot trench first.'],
    fictional: true
  };
}

var SURVEY_METHODS = {
  fieldwalking: { name: 'Fieldwalking transects', costPerHa: 18, detection: 0.55, destructive: false },
  shovelTest: { name: 'Shovel-test pits', costPerHa: 64, detection: 0.78, destructive: true },
  magnetometry: { name: 'Magnetometry (示意)', costPerHa: 95, detection: 0.82, destructive: false },
  resistivity: { name: 'Earth resistivity (示意)', costPerHa: 88, detection: 0.76, destructive: false },
  gpr: { name: 'Ground-penetrating radar (示意)', costPerHa: 150, detection: 0.9, destructive: false },
  lidar: { name: 'LiDAR canopy survey (示意)', costPerHa: 210, detection: 0.93, destructive: false },
  aerial: { name: 'Aerial photography', costPerHa: 45, detection: 0.62, destructive: false },
  coring: { name: 'Sediment coring', costPerHa: 72, detection: 0.7, destructive: true }
};
function surveySite(rng, site, methodId, hectares) {
  var method = SURVEY_METHODS[methodId] || SURVEY_METHODS.fieldwalking;
  hectares = hectares || 4;
  var trueFeatures = Math.round(site.density * 60 * hectares / 4);
  var detected = 0;
  for (var i = 0; i < trueFeatures; i++) if (rng() < method.detection) detected++;
  var falsePositives = Math.round(rng() * hectares * 2.2);
  return {
    method: method.name,
    methodId: methodId,
    hectares: hectares,
    cost: Math.round(method.costPerHa * hectares),
    destructive: method.destructive,
    anomalies: detected + falsePositives,
    likelyFeatures: detected,
    falsePositives: falsePositives,
    detectionRate: method.detection,
    recommendation: detected > 18 ? 'Open-area excavation justified.'
      : detected > 8 ? 'Targeted trenches over strongest anomalies.'
      : 'Low potential — consider another site or method.',
    fictional: true
  };
}

var CONSERVATION = {
  bronze: ['desalination bath', 'benzotriazole stabilisation (示意)', 'microcrystalline wax'],
  copper: ['desalination bath', 'patina consolidation', 'wax coating'],
  iron: ['chloride extraction', 'tannic acid conversion (示意)', 'dry storage'],
  steel: ['chloride extraction', 'oil film', 'dry storage'],
  gold: ['gentle washing', 'no abrasives', 'padded mount'],
  silver: ['tarnish reduction', 'anti-tarnish cloth', 'sealed case'],
  glass: ['consolidation of crizzling', 'humidity control', 'padded mount'],
  clay: ['desalination', 'join bonding', 'gap filling'],
  terracotta: ['desalination', 'join bonding', 'surface consolidation'],
  wood: ['freeze-drying (示意)', 'consolidant impregnation', 'humidity control'],
  bone: ['consolidation', 'join bonding', 'padded mount'],
  ivory: ['humidity control', 'surface consolidation', 'padded mount'],
  textile: ['surface cleaning', 'support mount', 'low light'],
  linen: ['surface cleaning', 'support mount', 'low light'],
  silk: ['surface cleaning', 'support mount', 'very low light'],
  papyrus: ['humidity flattening', 'mounting between glass', 'low light'],
  marble: ['poultice cleaning', 'join pinning', 'shelter from rain'],
  limestone: ['poultice cleaning', 'consolidation', 'shelter from rain'],
  jade: ['gentle washing', 'padded mount', 'handling with gloves'],
  obsidian: ['edge protection', 'padded mount', 'handling with gloves']
};
function conservationPlan(artifact) {
  var steps = CONSERVATION[artifact.material] || ['documentation photography', 'gentle surface cleaning', 'stable storage'];
  var urgency = artifact.fragility > 0.7 ? 'urgent' : artifact.fragility > 0.45 ? 'soon' : 'routine';
  var cost = Math.round(25 + artifact.baseValue * 0.22 * artifact.fragility + steps.length * 14);
  return {
    artifact: artifact.name,
    material: artifact.material,
    steps: steps.slice(),
    urgency: urgency,
    estimatedCost: cost,
    storageHumidityPct: artifact.material === 'iron' || artifact.material === 'steel' ? 25 : 45,
    lightLuxMax: ['silk','linen','papyrus'].indexOf(artifact.material) >= 0 ? 50 : 200,
    fictional: true
  };
}

function labAnalysis(rng, artifact, civ) {
  var logic = L();
  var materialRow = logic.materialInfo(artifact.material);
  var motifRow = logic.motifInfo(artifact.motif);
  var trueYear = logic.ERAS[artifact.eraIndex].start + 400;
  var dating = logic.estimateAge(rng, trueYear,
    artifact.material === 'wood' ? 'dendrochronology'
    : artifact.hasInscription ? 'epigraphic'
    : artifact.material === 'obsidian' ? 'obsidianHydration'
    : artifact.material === 'clay' || artifact.material === 'terracotta' ? 'thermoluminescence'
    : 'radiocarbon', artifact.integrity);
  var residue = logic.pick(rng, ['grain starch', 'wine tartaric traces (示意)', 'oil lipids (示意)',
    'resin', 'beeswax', 'milk proteins (示意)', 'pigment binder', 'no residue detected']);
  var sourcing = materialRow
    ? 'Consistent with ' + materialRow[3] + ' ' + materialRow[2] + ' ' + materialRow[1] + ' sources.'
    : 'Source undetermined.';
  return {
    artifact: artifact.name,
    typology: logic.classifyTypology(artifact),
    dating: dating,
    residue: residue,
    sourcing: sourcing,
    motifMeaning: motifRow ? motifRow[7] : 'unknown',
    conservation: conservationPlan(artifact),
    researchValue: Math.round((artifact.rarity + 1) * 22 + (artifact.hasInscription ? 40 : 0) + artifact.integrity * 30),
    civLink: civ ? ('Compare ' + civ.name + ' dynasty-affinity ' + artifact.dynastyAffinity + ' assemblages.') : null,
    fictional: true
  };
}
function archaeobotany(rng, civ) {
  var seeds = L().sample(rng, L().filterLexicon({ field: 'plant' }), 8)
    .map(function (r) { return { taxon: r[2], count: Math.round(rng() * 420), charred: rng() < 0.8 }; });
  var total = seeds.reduce(function (s, x) { return s + x.count; }, 0) || 1;
  seeds.forEach(function (s) { s.sharePct = Math.round(s.count / total * 1000) / 10; });
  return {
    fictional: true,
    assemblage: seeds.sort(function (a, b) { return b.count - a.count; }),
    dominantStapleGuess: civ && rng() < 0.8 ? civ.staple : L().pick(rng, L().STAPLES),
    note: 'Flotation samples (示意); charred assemblage biases toward processed crops.'
  };
}
function zooarchaeology(rng, civ) {
  var animals = ['cattle', 'sheep', 'goat', 'pig', 'horse', 'dog', 'chicken', 'duck', 'fish', 'shellfish', 'deer', 'hare'];
  var assemblage = animals.map(function (a) {
    return { taxon: a, nisp: Math.round(rng() * rng() * 900), butcheryMarksPct: Math.round(rng() * 60) };
  }).sort(function (a, b) { return b.nisp - a.nisp; });
  return {
    fictional: true,
    assemblage: assemblage,
    interpretation: assemblage[0].taxon + '-dominant economy with ' + assemblage[1].taxon + ' secondary.',
    civName: civ ? civ.name : null
  };
}
function osteology(rng, civ) {
  var individuals = 4 + Math.floor(rng() * 40);
  return {
    fictional: true,
    individuals: individuals,
    meanAgeAtDeath: Math.round(24 + rng() * 22),
    childMortalityPct: Math.round(12 + rng() * 30),
    traumaPct: Math.round(rng() * 28),
    burialPracticeGuess: civ && rng() < 0.78 ? civ.burialPractice : L().pick(rng, L().BURIAL),
    note: 'Handled respectfully; fictional remains 虛構, no real human data.'
  };
}
function taphonomy(rng, site) {
  var processes = ['bioturbation', 'root action', 'freeze-thaw', 'water sorting', 'trampling',
    'plough damage', 'looting pits', 'animal burrowing', 'sediment compaction', 'chemical dissolution',
    'salt crystallisation', 'fire reddening', 'flood redeposition', 'slope wash', 'termite action'];
  var active = L().sample(rng, processes, 4 + Math.floor(rng() * 4)).map(function (p) {
    return { process: p, severity: Math.round(rng() * 100) };
  }).sort(function (a, b) { return b.severity - a.severity; });
  return {
    fictional: true,
    site: site ? site.name : null,
    processes: active,
    integrityWarning: active[0].severity > 70
      ? 'Contexts may be mixed — treat associations cautiously.'
      : 'Stratigraphic integrity broadly trustworthy.'
  };
}
function heritageRisk(rng, site) {
  var threats = ['development pressure', 'looting', 'erosion', 'flooding', 'sea-level rise',
    'agriculture', 'tourism wear', 'vegetation roots', 'climate extremes', 'neglect'];
  var assessed = threats.map(function (t) {
    var likelihood = Math.round(rng() * 100);
    var impact = Math.round(20 + rng() * 80);
    return { threat: t, likelihood: likelihood, impact: impact, risk: Math.round(likelihood * impact / 100) };
  }).sort(function (a, b) { return b.risk - a.risk; });
  return {
    fictional: true,
    site: site ? site.name : null,
    threats: assessed,
    priority: assessed[0].threat,
    recommendation: assessed[0].risk > 55 ? 'Rescue excavation / urgent recording advised.'
      : assessed[0].risk > 30 ? 'Monitor annually; protect in situ where possible.'
      : 'Preservation in situ preferred.'
  };
}
function researchDesign(rng, question) {
  var methods = L().sample(rng, Object.keys(SURVEY_METHODS), 3);
  return {
    fictional: true,
    question: question || 'How did this civilization organise production and belief?',
    hypotheses: L().sample(rng, L().catalog('claims'), 4).map(function (c) { return c[6]; }),
    surveyMethods: methods.map(function (m) { return SURVEY_METHODS[m].name; }),
    datingMethods: Object.keys(L().DATING_METHODS).slice(0, 4),
    sampleSizeNote: 'Power analysis (示意): 30+ sealed contexts recommended for seriation.',
    ethics: ['Permits before digging', 'Local community consultation', 'Human remains protocol',
      'No sale of antiquities', 'Open publication of results', 'Backfill and restore the site']
  };
}
function peerReview(rng, theoryScore) {
  var reviewers = L().sample(rng, L().catalog('provenance'), 3).map(function (p, i) {
    var harshness = rng();
    var verdict = theoryScore.total >= 80 ? 'accept'
      : theoryScore.total >= 60 ? (harshness < 0.7 ? 'minor revisions' : 'major revisions')
      : theoryScore.total >= 40 ? 'major revisions' : 'reject';
    return {
      reviewer: 'Reviewer ' + (i + 1) + ' (' + p[1] + ')',
      verdict: verdict,
      comment: verdict === 'accept' ? 'A model of evidence-led argument.'
        : verdict === 'minor revisions' ? 'Tighten the chronology discussion.'
        : verdict === 'major revisions' ? 'Alternative explanations are not excluded.'
        : 'Claims outrun the evidence; more fieldwork needed.'
    };
  });
  var accepts = reviewers.filter(function (r) { return r.verdict === 'accept' || r.verdict === 'minor revisions'; }).length;
  return {
    fictional: true,
    reviewers: reviewers,
    decision: accepts >= 2 ? 'publish' : accepts === 1 ? 'revise & resubmit' : 'reject',
    journal: L().pick(rng, ['Journal of Buried Worlds (虛構)', 'Antiquity of the Beyond (虛構)',
      'Strata & Script (虛構)', 'The Trowel Review (虛構)'])
  };
}
function museumLayout(collection, exhibits) {
  exhibits = exhibits || L().parsedExhibits().slice(0, 24);
  var assignments = exhibits.map(function (ex) { return { exhibit: ex, items: [], value: 0 }; });
  var sorted = (collection || []).slice().sort(function (a, b) { return b.value - a.value; });
  sorted.forEach(function (art) {
    var best = null, bestGain = -1;
    assignments.forEach(function (slot) {
      if (slot.items.length >= slot.exhibit.capacity) return;
      var gain = L().artifactValue(art, slot.exhibit);
      if (gain > bestGain) { bestGain = gain; best = slot; }
    });
    if (best) { best.items.push(art); best.value += bestGain; }
  });
  return assignments.filter(function (s) { return s.items.length; })
    .map(function (s) {
      return { exhibit: s.exhibit.title, items: s.items.length, displayValue: Math.round(s.value),
        starPiece: s.items[0] ? s.items[0].name : null };
    })
    .sort(function (a, b) { return b.displayValue - a.displayValue; });
}
function fieldSeasonReport(state) {
  var score = L().expeditionScore(state);
  var grid = L().gridSummary(state);
  return {
    fictional: true,
    title: 'Field season report — ' + state.site.name + ' (虛構)',
    civ: state.civ.name,
    days: state.day,
    grid: grid,
    score: score,
    highlights: state.collection.slice().sort(function (a, b) { return b.value - a.value; })
      .slice(0, 5).map(function (a) { return a.name + ' (' + a.rarityName + ', ' + a.value + ' coins)'; }),
    losses: { damaged: state.stats.damaged, destroyed: state.stats.destroyed, collapses: state.stats.collapses },
    recommendation: score.coveragePct < 35 ? 'Return next season; most of the site remains buried.'
      : score.coveragePct < 70 ? 'Targeted follow-up trenches recommended.'
      : 'Site substantially excavated; focus on publication and conservation.'
  };
}

WB.logic.archaeology = Object.assign(WB.logic.archaeology || {}, {
  CREW_ROLES: CREW_ROLES, SURVEY_METHODS: SURVEY_METHODS, CONSERVATION: CONSERVATION,
  hireCrew: hireCrew, crewEffects: crewEffects, applyForGrant: applyForGrant,
  surveySite: surveySite, conservationPlan: conservationPlan, labAnalysis: labAnalysis,
  archaeobotany: archaeobotany, zooarchaeology: zooarchaeology, osteology: osteology,
  taphonomy: taphonomy, heritageRisk: heritageRisk, researchDesign: researchDesign,
  peerReview: peerReview, museumLayout: museumLayout, fieldSeasonReport: fieldSeasonReport
});
})(typeof window !== 'undefined' ? window : globalThis);
