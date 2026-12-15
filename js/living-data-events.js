/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   Events (1,200), journal templates (500), dreams (300), illnesses (240), names (600). Catalog data genuinely consumed by living-logic.js / living-ui.js. Fictional 示意/虛構. */
(function (g) {
  var WB = g.WB = g.WB || {};
  var D = WB.dataLiving = WB.dataLiving || {};
  D.events = [
    {
      id:"ev-0000",cat:"discovery",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:21,moodMax:64,healthMin:49,ageMin:116},
      effects:{satiety:8,satiety:-5,xp:2},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0001",cat:"weather",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:23,moodMax:72,healthMin:19,ageMin:0},
      effects:{strength:3,curiosity:-4,xp:1},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0002",cat:"visitor",weight:4,minStage:"juvenile",season:"summer",
      cond:{moodMin:37,moodMax:82,healthMin:27,ageMin:16},
      effects:{mood:-7,discipline:-4,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0003",cat:"dream-echo",weight:4,minStage:"adolescent",season:"autumn",
      cond:{moodMin:8,moodMax:76,healthMin:21,ageMin:30},
      effects:{creativity:0,creativity:-1,xp:7},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0004",cat:"ecosystem",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:2,moodMax:91,healthMin:16,ageMin:70},
      effects:{hygiene:-2,agility:-4,xp:8},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0005",cat:"milestone",weight:7,minStage:"elder",season:"any",
      cond:{moodMin:37,moodMax:70,healthMin:27,ageMin:48},
      effects:{curiosity:0,strength:-5,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0006",cat:"mischief",weight:10,minStage:"egg",season:"spring",
      cond:{moodMin:8,moodMax:73,healthMin:22,ageMin:74},
      effects:{intelligence:0,intelligence:8,xp:7},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0007",cat:"illness-onset",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:32,moodMax:99,healthMin:8,ageMin:18},
      effects:{energy:-2,bond:-4,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0008",cat:"gift",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:6,moodMax:90,healthMin:4,ageMin:80},
      effects:{agility:-8,hygiene:-5,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0009",cat:"memory",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:30,moodMax:98,healthMin:37,ageMin:80},
      effects:{health:-8,health:5,xp:10},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0010",cat:"mutation",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:7,moodMax:63,healthMin:2,ageMin:109},
      effects:{discipline:4,mood:-2,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0011",cat:"season",weight:6,minStage:"elder",season:"spring",
      cond:{moodMin:12,moodMax:89,healthMin:30,ageMin:93},
      effects:{bond:-5,energy:-6,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0012",cat:"discovery",weight:3,minStage:"egg",season:"summer",
      cond:{moodMin:36,moodMax:73,healthMin:22,ageMin:103},
      effects:{satiety:-3,satiety:2,xp:9},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0013",cat:"weather",weight:2,minStage:"hatchling",season:"autumn",
      cond:{moodMin:24,moodMax:91,healthMin:26,ageMin:40},
      effects:{strength:-4,curiosity:1,xp:8},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0014",cat:"visitor",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:16,moodMax:69,healthMin:9,ageMin:115},
      effects:{mood:12,discipline:5,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0015",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:21,moodMax:95,healthMin:46,ageMin:1},
      effects:{creativity:-8,creativity:2,xp:7},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0016",cat:"ecosystem",weight:4,minStage:"adult",season:"spring",
      cond:{moodMin:32,moodMax:60,healthMin:36,ageMin:49},
      effects:{hygiene:11,agility:0,xp:2},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0017",cat:"milestone",weight:7,minStage:"elder",season:"summer",
      cond:{moodMin:19,moodMax:86,healthMin:26,ageMin:114},
      effects:{curiosity:11,strength:5,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0018",cat:"mischief",weight:5,minStage:"egg",season:"autumn",
      cond:{moodMin:5,moodMax:92,healthMin:12,ageMin:5},
      effects:{intelligence:7,intelligence:4,xp:7},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0019",cat:"illness-onset",weight:1,minStage:"hatchling",season:"winter",
      cond:{moodMin:2,moodMax:68,healthMin:3,ageMin:71},
      effects:{energy:1,bond:3,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0020",cat:"gift",weight:3,minStage:"juvenile",season:"any",
      cond:{moodMin:6,moodMax:98,healthMin:2,ageMin:63},
      effects:{agility:8,hygiene:-1,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0021",cat:"memory",weight:4,minStage:"adolescent",season:"spring",
      cond:{moodMin:0,moodMax:89,healthMin:11,ageMin:107},
      effects:{health:8,health:3,xp:0},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0022",cat:"mutation",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:35,moodMax:81,healthMin:28,ageMin:94},
      effects:{discipline:7,mood:4,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0023",cat:"season",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:1,moodMax:79,healthMin:7,ageMin:42},
      effects:{bond:0,energy:1,xp:10},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0024",cat:"discovery",weight:10,minStage:"egg",season:"winter",
      cond:{moodMin:19,moodMax:89,healthMin:21,ageMin:92},
      effects:{satiety:8,satiety:10,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0025",cat:"weather",weight:10,minStage:"hatchling",season:"any",
      cond:{moodMin:34,moodMax:74,healthMin:40,ageMin:8},
      effects:{strength:0,curiosity:6,xp:3},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0026",cat:"visitor",weight:7,minStage:"juvenile",season:"spring",
      cond:{moodMin:19,moodMax:68,healthMin:4,ageMin:91},
      effects:{mood:1,discipline:2,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0027",cat:"dream-echo",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:26,moodMax:76,healthMin:43,ageMin:9},
      effects:{creativity:6,creativity:-4,xp:3},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0028",cat:"ecosystem",weight:7,minStage:"adult",season:"autumn",
      cond:{moodMin:39,moodMax:62,healthMin:47,ageMin:98},
      effects:{hygiene:5,agility:-4,xp:0},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0029",cat:"milestone",weight:7,minStage:"elder",season:"winter",
      cond:{moodMin:10,moodMax:75,healthMin:4,ageMin:110},
      effects:{curiosity:-3,strength:0,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0030",cat:"mischief",weight:3,minStage:"egg",season:"any",
      cond:{moodMin:23,moodMax:73,healthMin:2,ageMin:49},
      effects:{intelligence:3,intelligence:-6,xp:7},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0031",cat:"illness-onset",weight:7,minStage:"hatchling",season:"spring",
      cond:{moodMin:16,moodMax:65,healthMin:10,ageMin:85},
      effects:{energy:1,bond:7,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0032",cat:"gift",weight:1,minStage:"juvenile",season:"summer",
      cond:{moodMin:26,moodMax:92,healthMin:8,ageMin:22},
      effects:{agility:12,hygiene:4,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0033",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:2,moodMax:62,healthMin:12,ageMin:112},
      effects:{health:4,health:1,xp:0},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0034",cat:"mutation",weight:8,minStage:"adult",season:"winter",
      cond:{moodMin:29,moodMax:80,healthMin:31,ageMin:38},
      effects:{discipline:10,mood:-3,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0035",cat:"season",weight:3,minStage:"elder",season:"any",
      cond:{moodMin:7,moodMax:99,healthMin:9,ageMin:79},
      effects:{bond:3,energy:-3,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0036",cat:"discovery",weight:7,minStage:"egg",season:"spring",
      cond:{moodMin:27,moodMax:90,healthMin:16,ageMin:89},
      effects:{satiety:7,satiety:-1,xp:9},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0037",cat:"weather",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:10,moodMax:96,healthMin:29,ageMin:26},
      effects:{strength:4,curiosity:4,xp:9},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0038",cat:"visitor",weight:5,minStage:"juvenile",season:"autumn",
      cond:{moodMin:17,moodMax:61,healthMin:0,ageMin:76},
      effects:{mood:4,discipline:-5,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0039",cat:"dream-echo",weight:1,minStage:"adolescent",season:"winter",
      cond:{moodMin:7,moodMax:98,healthMin:4,ageMin:62},
      effects:{creativity:9,creativity:1,xp:10},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0040",cat:"ecosystem",weight:4,minStage:"adult",season:"any",
      cond:{moodMin:39,moodMax:75,healthMin:3,ageMin:113},
      effects:{hygiene:0,agility:5,xp:10},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0041",cat:"milestone",weight:8,minStage:"elder",season:"spring",
      cond:{moodMin:20,moodMax:83,healthMin:9,ageMin:29},
      effects:{curiosity:-1,strength:-5,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0042",cat:"mischief",weight:4,minStage:"egg",season:"summer",
      cond:{moodMin:10,moodMax:83,healthMin:27,ageMin:43},
      effects:{intelligence:11,intelligence:-6,xp:0},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0043",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:29,moodMax:98,healthMin:42,ageMin:100},
      effects:{energy:7,bond:10,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0044",cat:"gift",weight:2,minStage:"juvenile",season:"winter",
      cond:{moodMin:0,moodMax:99,healthMin:36,ageMin:112},
      effects:{agility:-2,hygiene:0,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0045",cat:"memory",weight:1,minStage:"adolescent",season:"any",
      cond:{moodMin:31,moodMax:93,healthMin:19,ageMin:55},
      effects:{health:-6,health:-3,xp:7},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0046",cat:"mutation",weight:3,minStage:"adult",season:"spring",
      cond:{moodMin:0,moodMax:63,healthMin:20,ageMin:100},
      effects:{discipline:10,mood:9,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0047",cat:"season",weight:3,minStage:"elder",season:"summer",
      cond:{moodMin:15,moodMax:66,healthMin:45,ageMin:47},
      effects:{bond:8,energy:-3,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0048",cat:"discovery",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:3,moodMax:82,healthMin:1,ageMin:91},
      effects:{satiety:6,satiety:-2,xp:2},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0049",cat:"weather",weight:7,minStage:"hatchling",season:"winter",
      cond:{moodMin:16,moodMax:84,healthMin:37,ageMin:68},
      effects:{strength:-4,curiosity:-4,xp:6},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0050",cat:"visitor",weight:3,minStage:"juvenile",season:"any",
      cond:{moodMin:10,moodMax:87,healthMin:39,ageMin:85},
      effects:{mood:-7,discipline:-5,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0051",cat:"dream-echo",weight:9,minStage:"adolescent",season:"spring",
      cond:{moodMin:10,moodMax:89,healthMin:35,ageMin:94},
      effects:{creativity:8,creativity:-5,xp:7},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0052",cat:"ecosystem",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:29,moodMax:62,healthMin:46,ageMin:3},
      effects:{hygiene:10,agility:9,xp:1},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0053",cat:"milestone",weight:6,minStage:"elder",season:"autumn",
      cond:{moodMin:39,moodMax:98,healthMin:9,ageMin:92},
      effects:{curiosity:-6,strength:2,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0054",cat:"mischief",weight:4,minStage:"egg",season:"winter",
      cond:{moodMin:24,moodMax:96,healthMin:20,ageMin:92},
      effects:{intelligence:8,intelligence:-5,xp:11},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0055",cat:"illness-onset",weight:6,minStage:"hatchling",season:"any",
      cond:{moodMin:20,moodMax:70,healthMin:13,ageMin:22},
      effects:{energy:-5,bond:-4,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0056",cat:"gift",weight:7,minStage:"juvenile",season:"spring",
      cond:{moodMin:33,moodMax:71,healthMin:5,ageMin:56},
      effects:{agility:-6,hygiene:-3,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0057",cat:"memory",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:37,moodMax:69,healthMin:6,ageMin:81},
      effects:{health:-7,health:2,xp:0},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0058",cat:"mutation",weight:1,minStage:"adult",season:"autumn",
      cond:{moodMin:13,moodMax:80,healthMin:14,ageMin:67},
      effects:{discipline:4,mood:-2,xp:8},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0059",cat:"season",weight:1,minStage:"elder",season:"winter",
      cond:{moodMin:20,moodMax:81,healthMin:27,ageMin:3},
      effects:{bond:-4,energy:-1,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0060",cat:"discovery",weight:8,minStage:"egg",season:"any",
      cond:{moodMin:24,moodMax:65,healthMin:1,ageMin:62},
      effects:{satiety:7,satiety:0,xp:7},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0061",cat:"weather",weight:6,minStage:"hatchling",season:"spring",
      cond:{moodMin:2,moodMax:74,healthMin:6,ageMin:51},
      effects:{strength:2,curiosity:-6,xp:1},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0062",cat:"visitor",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:14,moodMax:76,healthMin:3,ageMin:59},
      effects:{mood:-8,discipline:2,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0063",cat:"dream-echo",weight:6,minStage:"adolescent",season:"autumn",
      cond:{moodMin:38,moodMax:82,healthMin:49,ageMin:6},
      effects:{creativity:0,creativity:5,xp:2},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0064",cat:"ecosystem",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:14,moodMax:71,healthMin:7,ageMin:49},
      effects:{hygiene:-7,agility:1,xp:4},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0065",cat:"milestone",weight:3,minStage:"elder",season:"any",
      cond:{moodMin:20,moodMax:63,healthMin:40,ageMin:27},
      effects:{curiosity:6,strength:-4,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0066",cat:"mischief",weight:8,minStage:"egg",season:"spring",
      cond:{moodMin:16,moodMax:72,healthMin:27,ageMin:27},
      effects:{intelligence:4,intelligence:-3,xp:8},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0067",cat:"illness-onset",weight:7,minStage:"hatchling",season:"summer",
      cond:{moodMin:28,moodMax:82,healthMin:4,ageMin:101},
      effects:{energy:-4,bond:4,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0068",cat:"gift",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:39,moodMax:65,healthMin:27,ageMin:118},
      effects:{agility:-4,hygiene:3,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0069",cat:"memory",weight:9,minStage:"adolescent",season:"winter",
      cond:{moodMin:29,moodMax:71,healthMin:28,ageMin:89},
      effects:{health:-4,health:5,xp:6},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0070",cat:"mutation",weight:9,minStage:"adult",season:"any",
      cond:{moodMin:33,moodMax:99,healthMin:26,ageMin:10},
      effects:{discipline:9,mood:2,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0071",cat:"season",weight:2,minStage:"elder",season:"spring",
      cond:{moodMin:17,moodMax:95,healthMin:0,ageMin:50},
      effects:{bond:-7,energy:6,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0072",cat:"discovery",weight:3,minStage:"egg",season:"summer",
      cond:{moodMin:27,moodMax:62,healthMin:47,ageMin:27},
      effects:{satiety:6,satiety:3,xp:4},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0073",cat:"weather",weight:1,minStage:"hatchling",season:"autumn",
      cond:{moodMin:6,moodMax:72,healthMin:3,ageMin:104},
      effects:{strength:2,curiosity:9,xp:9},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0074",cat:"visitor",weight:7,minStage:"juvenile",season:"winter",
      cond:{moodMin:2,moodMax:78,healthMin:34,ageMin:63},
      effects:{mood:2,discipline:1,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0075",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:2,moodMax:99,healthMin:36,ageMin:109},
      effects:{creativity:10,creativity:-4,xp:3},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0076",cat:"ecosystem",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:24,moodMax:72,healthMin:17,ageMin:22},
      effects:{hygiene:4,agility:9,xp:11},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0077",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:6,moodMax:87,healthMin:29,ageMin:46},
      effects:{curiosity:11,strength:10,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0078",cat:"mischief",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:37,moodMax:86,healthMin:12,ageMin:69},
      effects:{intelligence:-3,intelligence:9,xp:7},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0079",cat:"illness-onset",weight:8,minStage:"hatchling",season:"winter",
      cond:{moodMin:20,moodMax:98,healthMin:25,ageMin:109},
      effects:{energy:-5,bond:0,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0080",cat:"gift",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:25,moodMax:69,healthMin:43,ageMin:95},
      effects:{agility:2,hygiene:7,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0081",cat:"memory",weight:10,minStage:"adolescent",season:"spring",
      cond:{moodMin:3,moodMax:64,healthMin:6,ageMin:70},
      effects:{health:0,health:-1,xp:8},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0082",cat:"mutation",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:18,moodMax:65,healthMin:38,ageMin:54},
      effects:{discipline:9,mood:-4,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0083",cat:"season",weight:3,minStage:"elder",season:"autumn",
      cond:{moodMin:21,moodMax:66,healthMin:0,ageMin:52},
      effects:{bond:2,energy:3,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0084",cat:"discovery",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:26,moodMax:79,healthMin:2,ageMin:46},
      effects:{satiety:10,satiety:7,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0085",cat:"weather",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:13,moodMax:96,healthMin:30,ageMin:60},
      effects:{strength:9,curiosity:1,xp:10},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0086",cat:"visitor",weight:2,minStage:"juvenile",season:"spring",
      cond:{moodMin:19,moodMax:95,healthMin:18,ageMin:81},
      effects:{mood:-4,discipline:-6,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0087",cat:"dream-echo",weight:3,minStage:"adolescent",season:"summer",
      cond:{moodMin:20,moodMax:67,healthMin:48,ageMin:2},
      effects:{creativity:12,creativity:9,xp:10},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0088",cat:"ecosystem",weight:7,minStage:"adult",season:"autumn",
      cond:{moodMin:34,moodMax:83,healthMin:31,ageMin:58},
      effects:{hygiene:-2,agility:8,xp:9},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0089",cat:"milestone",weight:1,minStage:"elder",season:"winter",
      cond:{moodMin:38,moodMax:72,healthMin:24,ageMin:66},
      effects:{curiosity:9,strength:-5,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0090",cat:"mischief",weight:7,minStage:"egg",season:"any",
      cond:{moodMin:23,moodMax:97,healthMin:46,ageMin:110},
      effects:{intelligence:-4,intelligence:7,xp:5},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0091",cat:"illness-onset",weight:3,minStage:"hatchling",season:"spring",
      cond:{moodMin:2,moodMax:70,healthMin:48,ageMin:93},
      effects:{energy:12,bond:4,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0092",cat:"gift",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:38,moodMax:75,healthMin:45,ageMin:54},
      effects:{agility:5,hygiene:-3,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0093",cat:"memory",weight:6,minStage:"adolescent",season:"autumn",
      cond:{moodMin:26,moodMax:99,healthMin:28,ageMin:106},
      effects:{health:4,health:2,xp:11},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0094",cat:"mutation",weight:9,minStage:"adult",season:"winter",
      cond:{moodMin:8,moodMax:77,healthMin:24,ageMin:22},
      effects:{discipline:2,mood:9,xp:8},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0095",cat:"season",weight:5,minStage:"elder",season:"any",
      cond:{moodMin:19,moodMax:77,healthMin:35,ageMin:27},
      effects:{bond:-8,energy:6,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0096",cat:"discovery",weight:2,minStage:"egg",season:"spring",
      cond:{moodMin:18,moodMax:76,healthMin:42,ageMin:67},
      effects:{satiety:-4,satiety:10,xp:0},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0097",cat:"weather",weight:10,minStage:"hatchling",season:"summer",
      cond:{moodMin:2,moodMax:62,healthMin:32,ageMin:47},
      effects:{strength:11,curiosity:-4,xp:7},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0098",cat:"visitor",weight:2,minStage:"juvenile",season:"autumn",
      cond:{moodMin:32,moodMax:67,healthMin:36,ageMin:28},
      effects:{mood:-6,discipline:-2,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0099",cat:"dream-echo",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:27,moodMax:83,healthMin:11,ageMin:78},
      effects:{creativity:11,creativity:-1,xp:6},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0100",cat:"ecosystem",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:39,moodMax:70,healthMin:31,ageMin:86},
      effects:{hygiene:12,agility:10,xp:7},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0101",cat:"milestone",weight:7,minStage:"elder",season:"spring",
      cond:{moodMin:16,moodMax:88,healthMin:20,ageMin:2},
      effects:{curiosity:-3,strength:4,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0102",cat:"mischief",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:17,moodMax:88,healthMin:11,ageMin:10},
      effects:{intelligence:10,intelligence:4,xp:9},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0103",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:30,moodMax:68,healthMin:47,ageMin:35},
      effects:{energy:1,bond:-3,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0104",cat:"gift",weight:4,minStage:"juvenile",season:"winter",
      cond:{moodMin:19,moodMax:73,healthMin:23,ageMin:73},
      effects:{agility:7,hygiene:8,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0105",cat:"memory",weight:10,minStage:"adolescent",season:"any",
      cond:{moodMin:35,moodMax:91,healthMin:24,ageMin:105},
      effects:{health:-4,health:8,xp:8},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0106",cat:"mutation",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:21,moodMax:85,healthMin:15,ageMin:81},
      effects:{discipline:12,mood:9,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0107",cat:"season",weight:1,minStage:"elder",season:"summer",
      cond:{moodMin:14,moodMax:83,healthMin:46,ageMin:16},
      effects:{bond:6,energy:-4,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0108",cat:"discovery",weight:9,minStage:"egg",season:"autumn",
      cond:{moodMin:24,moodMax:73,healthMin:41,ageMin:117},
      effects:{satiety:10,satiety:-5,xp:8},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0109",cat:"weather",weight:9,minStage:"hatchling",season:"winter",
      cond:{moodMin:23,moodMax:96,healthMin:18,ageMin:54},
      effects:{strength:10,curiosity:10,xp:7},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0110",cat:"visitor",weight:10,minStage:"juvenile",season:"any",
      cond:{moodMin:6,moodMax:80,healthMin:28,ageMin:27},
      effects:{mood:1,discipline:-1,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0111",cat:"dream-echo",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:11,moodMax:83,healthMin:38,ageMin:72},
      effects:{creativity:1,creativity:6,xp:8},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0112",cat:"ecosystem",weight:2,minStage:"adult",season:"summer",
      cond:{moodMin:20,moodMax:65,healthMin:10,ageMin:92},
      effects:{hygiene:-5,agility:4,xp:11},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0113",cat:"milestone",weight:1,minStage:"elder",season:"autumn",
      cond:{moodMin:0,moodMax:71,healthMin:43,ageMin:0},
      effects:{curiosity:-5,strength:8,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0114",cat:"mischief",weight:5,minStage:"egg",season:"winter",
      cond:{moodMin:35,moodMax:82,healthMin:6,ageMin:1},
      effects:{intelligence:5,intelligence:4,xp:4},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0115",cat:"illness-onset",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:12,moodMax:96,healthMin:49,ageMin:103},
      effects:{energy:-5,bond:-5,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0116",cat:"gift",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:26,moodMax:79,healthMin:11,ageMin:90},
      effects:{agility:3,hygiene:7,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0117",cat:"memory",weight:10,minStage:"adolescent",season:"summer",
      cond:{moodMin:29,moodMax:62,healthMin:12,ageMin:24},
      effects:{health:6,health:-3,xp:10},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0118",cat:"mutation",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:15,moodMax:75,healthMin:46,ageMin:60},
      effects:{discipline:-3,mood:5,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0119",cat:"season",weight:9,minStage:"elder",season:"winter",
      cond:{moodMin:3,moodMax:78,healthMin:0,ageMin:11},
      effects:{bond:5,energy:-2,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0120",cat:"discovery",weight:1,minStage:"egg",season:"any",
      cond:{moodMin:28,moodMax:97,healthMin:34,ageMin:105},
      effects:{satiety:8,satiety:6,xp:3},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0121",cat:"weather",weight:10,minStage:"hatchling",season:"spring",
      cond:{moodMin:36,moodMax:87,healthMin:20,ageMin:17},
      effects:{strength:12,curiosity:-1,xp:10},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0122",cat:"visitor",weight:3,minStage:"juvenile",season:"summer",
      cond:{moodMin:6,moodMax:64,healthMin:35,ageMin:30},
      effects:{mood:7,discipline:-6,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0123",cat:"dream-echo",weight:6,minStage:"adolescent",season:"autumn",
      cond:{moodMin:27,moodMax:81,healthMin:16,ageMin:5},
      effects:{creativity:2,creativity:4,xp:1},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0124",cat:"ecosystem",weight:4,minStage:"adult",season:"winter",
      cond:{moodMin:9,moodMax:62,healthMin:12,ageMin:28},
      effects:{hygiene:12,agility:6,xp:3},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0125",cat:"milestone",weight:4,minStage:"elder",season:"any",
      cond:{moodMin:18,moodMax:93,healthMin:12,ageMin:18},
      effects:{curiosity:11,strength:-4,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0126",cat:"mischief",weight:1,minStage:"egg",season:"spring",
      cond:{moodMin:11,moodMax:95,healthMin:19,ageMin:23},
      effects:{intelligence:-5,intelligence:-4,xp:7},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0127",cat:"illness-onset",weight:9,minStage:"hatchling",season:"summer",
      cond:{moodMin:27,moodMax:68,healthMin:30,ageMin:93},
      effects:{energy:2,bond:4,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0128",cat:"gift",weight:2,minStage:"juvenile",season:"autumn",
      cond:{moodMin:16,moodMax:80,healthMin:45,ageMin:0},
      effects:{agility:0,hygiene:-3,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0129",cat:"memory",weight:10,minStage:"adolescent",season:"winter",
      cond:{moodMin:2,moodMax:61,healthMin:46,ageMin:6},
      effects:{health:3,health:10,xp:2},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0130",cat:"mutation",weight:3,minStage:"adult",season:"any",
      cond:{moodMin:9,moodMax:78,healthMin:24,ageMin:117},
      effects:{discipline:6,mood:4,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0131",cat:"season",weight:6,minStage:"elder",season:"spring",
      cond:{moodMin:17,moodMax:83,healthMin:4,ageMin:79},
      effects:{bond:-6,energy:-2,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0132",cat:"discovery",weight:1,minStage:"egg",season:"summer",
      cond:{moodMin:18,moodMax:84,healthMin:8,ageMin:81},
      effects:{satiety:7,satiety:5,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0133",cat:"weather",weight:10,minStage:"hatchling",season:"autumn",
      cond:{moodMin:1,moodMax:78,healthMin:30,ageMin:87},
      effects:{strength:2,curiosity:6,xp:4},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0134",cat:"visitor",weight:9,minStage:"juvenile",season:"winter",
      cond:{moodMin:13,moodMax:79,healthMin:17,ageMin:32},
      effects:{mood:5,discipline:9,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0135",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:28,moodMax:83,healthMin:2,ageMin:27},
      effects:{creativity:-5,creativity:0,xp:5},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0136",cat:"ecosystem",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:0,moodMax:91,healthMin:39,ageMin:63},
      effects:{hygiene:0,agility:10,xp:6},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0137",cat:"milestone",weight:1,minStage:"elder",season:"summer",
      cond:{moodMin:2,moodMax:61,healthMin:11,ageMin:27},
      effects:{curiosity:11,strength:6,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0138",cat:"mischief",weight:2,minStage:"egg",season:"autumn",
      cond:{moodMin:13,moodMax:97,healthMin:37,ageMin:68},
      effects:{intelligence:-6,intelligence:5,xp:4},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0139",cat:"illness-onset",weight:8,minStage:"hatchling",season:"winter",
      cond:{moodMin:17,moodMax:61,healthMin:15,ageMin:23},
      effects:{energy:-3,bond:-2,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0140",cat:"gift",weight:10,minStage:"juvenile",season:"any",
      cond:{moodMin:18,moodMax:79,healthMin:46,ageMin:108},
      effects:{agility:-8,hygiene:10,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0141",cat:"memory",weight:4,minStage:"adolescent",season:"spring",
      cond:{moodMin:33,moodMax:79,healthMin:23,ageMin:7},
      effects:{health:-5,health:0,xp:9},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0142",cat:"mutation",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:17,moodMax:65,healthMin:35,ageMin:76},
      effects:{discipline:1,mood:1,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0143",cat:"season",weight:10,minStage:"elder",season:"autumn",
      cond:{moodMin:30,moodMax:65,healthMin:49,ageMin:2},
      effects:{bond:-4,energy:5,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0144",cat:"discovery",weight:8,minStage:"egg",season:"winter",
      cond:{moodMin:11,moodMax:64,healthMin:3,ageMin:20},
      effects:{satiety:10,satiety:10,xp:8},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0145",cat:"weather",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:5,moodMax:86,healthMin:15,ageMin:24},
      effects:{strength:7,curiosity:8,xp:5},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0146",cat:"visitor",weight:4,minStage:"juvenile",season:"spring",
      cond:{moodMin:33,moodMax:84,healthMin:32,ageMin:44},
      effects:{mood:-2,discipline:4,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0147",cat:"dream-echo",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:19,moodMax:70,healthMin:2,ageMin:16},
      effects:{creativity:-6,creativity:-4,xp:5},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0148",cat:"ecosystem",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:5,moodMax:61,healthMin:45,ageMin:34},
      effects:{hygiene:12,agility:2,xp:9},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0149",cat:"milestone",weight:7,minStage:"elder",season:"winter",
      cond:{moodMin:31,moodMax:76,healthMin:4,ageMin:118},
      effects:{curiosity:9,strength:7,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0150",cat:"mischief",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:2,moodMax:71,healthMin:18,ageMin:106},
      effects:{intelligence:-8,intelligence:6,xp:1},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0151",cat:"illness-onset",weight:9,minStage:"hatchling",season:"spring",
      cond:{moodMin:3,moodMax:90,healthMin:7,ageMin:68},
      effects:{energy:8,bond:6,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0152",cat:"gift",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:27,moodMax:93,healthMin:10,ageMin:116},
      effects:{agility:4,hygiene:1,xp:10},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0153",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:11,moodMax:82,healthMin:27,ageMin:43},
      effects:{health:5,health:-3,xp:5},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0154",cat:"mutation",weight:9,minStage:"adult",season:"winter",
      cond:{moodMin:31,moodMax:60,healthMin:11,ageMin:33},
      effects:{discipline:1,mood:-5,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0155",cat:"season",weight:8,minStage:"elder",season:"any",
      cond:{moodMin:19,moodMax:67,healthMin:13,ageMin:100},
      effects:{bond:-6,energy:-6,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0156",cat:"discovery",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:7,moodMax:65,healthMin:8,ageMin:88},
      effects:{satiety:-3,satiety:-3,xp:4},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0157",cat:"weather",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:15,moodMax:66,healthMin:0,ageMin:70},
      effects:{strength:5,curiosity:2,xp:2},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0158",cat:"visitor",weight:7,minStage:"juvenile",season:"autumn",
      cond:{moodMin:18,moodMax:66,healthMin:20,ageMin:32},
      effects:{mood:7,discipline:9,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0159",cat:"dream-echo",weight:10,minStage:"adolescent",season:"winter",
      cond:{moodMin:21,moodMax:72,healthMin:23,ageMin:50},
      effects:{creativity:9,creativity:6,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0160",cat:"ecosystem",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:38,moodMax:88,healthMin:46,ageMin:34},
      effects:{hygiene:7,agility:3,xp:7},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0161",cat:"milestone",weight:4,minStage:"elder",season:"spring",
      cond:{moodMin:25,moodMax:99,healthMin:25,ageMin:59},
      effects:{curiosity:-1,strength:5,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0162",cat:"mischief",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:6,moodMax:81,healthMin:26,ageMin:45},
      effects:{intelligence:-1,intelligence:3,xp:3},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0163",cat:"illness-onset",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:20,moodMax:83,healthMin:42,ageMin:83},
      effects:{energy:-6,bond:-1,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0164",cat:"gift",weight:6,minStage:"juvenile",season:"winter",
      cond:{moodMin:15,moodMax:98,healthMin:20,ageMin:40},
      effects:{agility:6,hygiene:-4,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0165",cat:"memory",weight:1,minStage:"adolescent",season:"any",
      cond:{moodMin:28,moodMax:69,healthMin:49,ageMin:37},
      effects:{health:5,health:-2,xp:11},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0166",cat:"mutation",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:38,moodMax:76,healthMin:38,ageMin:47},
      effects:{discipline:11,mood:-1,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0167",cat:"season",weight:9,minStage:"elder",season:"summer",
      cond:{moodMin:34,moodMax:97,healthMin:46,ageMin:41},
      effects:{bond:11,energy:2,xp:3},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0168",cat:"discovery",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:5,moodMax:69,healthMin:21,ageMin:117},
      effects:{satiety:2,satiety:3,xp:3},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0169",cat:"weather",weight:8,minStage:"hatchling",season:"winter",
      cond:{moodMin:12,moodMax:90,healthMin:16,ageMin:100},
      effects:{strength:11,curiosity:7,xp:7},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0170",cat:"visitor",weight:3,minStage:"juvenile",season:"any",
      cond:{moodMin:18,moodMax:91,healthMin:29,ageMin:84},
      effects:{mood:-2,discipline:4,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0171",cat:"dream-echo",weight:6,minStage:"adolescent",season:"spring",
      cond:{moodMin:7,moodMax:87,healthMin:24,ageMin:52},
      effects:{creativity:2,creativity:10,xp:4},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0172",cat:"ecosystem",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:0,moodMax:96,healthMin:45,ageMin:48},
      effects:{hygiene:2,agility:4,xp:6},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0173",cat:"milestone",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:21,moodMax:72,healthMin:34,ageMin:76},
      effects:{curiosity:7,strength:1,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0174",cat:"mischief",weight:10,minStage:"egg",season:"winter",
      cond:{moodMin:37,moodMax:72,healthMin:7,ageMin:12},
      effects:{intelligence:-2,intelligence:10,xp:5},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0175",cat:"illness-onset",weight:7,minStage:"hatchling",season:"any",
      cond:{moodMin:24,moodMax:74,healthMin:44,ageMin:73},
      effects:{energy:-5,bond:-5,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0176",cat:"gift",weight:10,minStage:"juvenile",season:"spring",
      cond:{moodMin:0,moodMax:69,healthMin:20,ageMin:25},
      effects:{agility:10,hygiene:-1,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0177",cat:"memory",weight:3,minStage:"adolescent",season:"summer",
      cond:{moodMin:4,moodMax:79,healthMin:30,ageMin:17},
      effects:{health:1,health:4,xp:4},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0178",cat:"mutation",weight:3,minStage:"adult",season:"autumn",
      cond:{moodMin:10,moodMax:64,healthMin:13,ageMin:102},
      effects:{discipline:7,mood:-6,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0179",cat:"season",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:30,moodMax:61,healthMin:23,ageMin:107},
      effects:{bond:-7,energy:8,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0180",cat:"discovery",weight:10,minStage:"egg",season:"any",
      cond:{moodMin:10,moodMax:94,healthMin:8,ageMin:81},
      effects:{satiety:7,satiety:3,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0181",cat:"weather",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:5,moodMax:64,healthMin:20,ageMin:86},
      effects:{strength:0,curiosity:8,xp:2},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0182",cat:"visitor",weight:6,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:66,healthMin:15,ageMin:19},
      effects:{mood:-5,discipline:10,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0183",cat:"dream-echo",weight:9,minStage:"adolescent",season:"autumn",
      cond:{moodMin:16,moodMax:71,healthMin:13,ageMin:93},
      effects:{creativity:-3,creativity:10,xp:8},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0184",cat:"ecosystem",weight:1,minStage:"adult",season:"winter",
      cond:{moodMin:5,moodMax:75,healthMin:19,ageMin:11},
      effects:{hygiene:-8,agility:-1,xp:7},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0185",cat:"milestone",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:25,moodMax:98,healthMin:26,ageMin:76},
      effects:{curiosity:2,strength:5,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0186",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:21,moodMax:99,healthMin:49,ageMin:7},
      effects:{intelligence:5,intelligence:7,xp:6},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0187",cat:"illness-onset",weight:10,minStage:"hatchling",season:"summer",
      cond:{moodMin:28,moodMax:99,healthMin:40,ageMin:22},
      effects:{energy:-3,bond:2,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0188",cat:"gift",weight:5,minStage:"juvenile",season:"autumn",
      cond:{moodMin:19,moodMax:73,healthMin:23,ageMin:77},
      effects:{agility:10,hygiene:-5,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0189",cat:"memory",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:37,moodMax:95,healthMin:27,ageMin:57},
      effects:{health:0,health:-6,xp:0},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0190",cat:"mutation",weight:9,minStage:"adult",season:"any",
      cond:{moodMin:32,moodMax:98,healthMin:11,ageMin:115},
      effects:{discipline:10,mood:9,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0191",cat:"season",weight:10,minStage:"elder",season:"spring",
      cond:{moodMin:14,moodMax:94,healthMin:36,ageMin:110},
      effects:{bond:12,energy:8,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0192",cat:"discovery",weight:5,minStage:"egg",season:"summer",
      cond:{moodMin:25,moodMax:70,healthMin:23,ageMin:2},
      effects:{satiety:-4,satiety:3,xp:3},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0193",cat:"weather",weight:10,minStage:"hatchling",season:"autumn",
      cond:{moodMin:33,moodMax:66,healthMin:15,ageMin:93},
      effects:{strength:7,curiosity:8,xp:7},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0194",cat:"visitor",weight:10,minStage:"juvenile",season:"winter",
      cond:{moodMin:31,moodMax:81,healthMin:35,ageMin:44},
      effects:{mood:-3,discipline:9,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0195",cat:"dream-echo",weight:8,minStage:"adolescent",season:"any",
      cond:{moodMin:30,moodMax:91,healthMin:46,ageMin:49},
      effects:{creativity:9,creativity:-2,xp:11},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0196",cat:"ecosystem",weight:4,minStage:"adult",season:"spring",
      cond:{moodMin:10,moodMax:73,healthMin:44,ageMin:45},
      effects:{hygiene:7,agility:-4,xp:4},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0197",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:19,moodMax:97,healthMin:11,ageMin:11},
      effects:{curiosity:0,strength:7,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0198",cat:"mischief",weight:7,minStage:"egg",season:"autumn",
      cond:{moodMin:36,moodMax:64,healthMin:0,ageMin:14},
      effects:{intelligence:-2,intelligence:-6,xp:11},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0199",cat:"illness-onset",weight:9,minStage:"hatchling",season:"winter",
      cond:{moodMin:24,moodMax:71,healthMin:26,ageMin:110},
      effects:{energy:0,bond:8,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0200",cat:"gift",weight:10,minStage:"juvenile",season:"any",
      cond:{moodMin:26,moodMax:71,healthMin:14,ageMin:67},
      effects:{agility:7,hygiene:-1,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0201",cat:"memory",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:1,moodMax:77,healthMin:31,ageMin:64},
      effects:{health:-7,health:0,xp:6},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0202",cat:"mutation",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:23,moodMax:90,healthMin:5,ageMin:43},
      effects:{discipline:-7,mood:-5,xp:8},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0203",cat:"season",weight:3,minStage:"elder",season:"autumn",
      cond:{moodMin:21,moodMax:65,healthMin:48,ageMin:52},
      effects:{bond:3,energy:-5,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0204",cat:"discovery",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:27,moodMax:97,healthMin:2,ageMin:73},
      effects:{satiety:-8,satiety:-5,xp:9},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0205",cat:"weather",weight:2,minStage:"hatchling",season:"any",
      cond:{moodMin:34,moodMax:61,healthMin:29,ageMin:16},
      effects:{strength:-3,curiosity:1,xp:3},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0206",cat:"visitor",weight:4,minStage:"juvenile",season:"spring",
      cond:{moodMin:27,moodMax:94,healthMin:0,ageMin:79},
      effects:{mood:12,discipline:3,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0207",cat:"dream-echo",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:5,moodMax:65,healthMin:36,ageMin:14},
      effects:{creativity:12,creativity:-5,xp:8},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0208",cat:"ecosystem",weight:4,minStage:"adult",season:"autumn",
      cond:{moodMin:16,moodMax:97,healthMin:38,ageMin:69},
      effects:{hygiene:-6,agility:4,xp:1},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0209",cat:"milestone",weight:5,minStage:"elder",season:"winter",
      cond:{moodMin:22,moodMax:71,healthMin:5,ageMin:108},
      effects:{curiosity:2,strength:2,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0210",cat:"mischief",weight:1,minStage:"egg",season:"any",
      cond:{moodMin:7,moodMax:63,healthMin:22,ageMin:46},
      effects:{intelligence:-7,intelligence:8,xp:0},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0211",cat:"illness-onset",weight:1,minStage:"hatchling",season:"spring",
      cond:{moodMin:12,moodMax:62,healthMin:38,ageMin:43},
      effects:{energy:9,bond:10,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0212",cat:"gift",weight:6,minStage:"juvenile",season:"summer",
      cond:{moodMin:3,moodMax:74,healthMin:11,ageMin:12},
      effects:{agility:6,hygiene:-4,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0213",cat:"memory",weight:9,minStage:"adolescent",season:"autumn",
      cond:{moodMin:39,moodMax:79,healthMin:36,ageMin:9},
      effects:{health:4,health:6,xp:9},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0214",cat:"mutation",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:4,moodMax:69,healthMin:42,ageMin:78},
      effects:{discipline:0,mood:3,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0215",cat:"season",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:15,moodMax:78,healthMin:45,ageMin:59},
      effects:{bond:-4,energy:-2,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0216",cat:"discovery",weight:4,minStage:"egg",season:"spring",
      cond:{moodMin:18,moodMax:61,healthMin:16,ageMin:107},
      effects:{satiety:10,satiety:5,xp:8},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0217",cat:"weather",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:2,moodMax:91,healthMin:42,ageMin:37},
      effects:{strength:-6,curiosity:4,xp:7},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0218",cat:"visitor",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:33,moodMax:72,healthMin:0,ageMin:18},
      effects:{mood:6,discipline:6,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0219",cat:"dream-echo",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:4,moodMax:62,healthMin:3,ageMin:14},
      effects:{creativity:-6,creativity:0,xp:11},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0220",cat:"ecosystem",weight:8,minStage:"adult",season:"any",
      cond:{moodMin:33,moodMax:68,healthMin:31,ageMin:13},
      effects:{hygiene:-6,agility:-3,xp:6},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0221",cat:"milestone",weight:5,minStage:"elder",season:"spring",
      cond:{moodMin:11,moodMax:88,healthMin:34,ageMin:112},
      effects:{curiosity:1,strength:5,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0222",cat:"mischief",weight:2,minStage:"egg",season:"summer",
      cond:{moodMin:28,moodMax:77,healthMin:30,ageMin:106},
      effects:{intelligence:3,intelligence:6,xp:10},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0223",cat:"illness-onset",weight:3,minStage:"hatchling",season:"autumn",
      cond:{moodMin:18,moodMax:90,healthMin:9,ageMin:17},
      effects:{energy:-6,bond:-1,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0224",cat:"gift",weight:3,minStage:"juvenile",season:"winter",
      cond:{moodMin:13,moodMax:89,healthMin:31,ageMin:9},
      effects:{agility:4,hygiene:2,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0225",cat:"memory",weight:8,minStage:"adolescent",season:"any",
      cond:{moodMin:20,moodMax:90,healthMin:33,ageMin:111},
      effects:{health:-5,health:6,xp:1},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0226",cat:"mutation",weight:5,minStage:"adult",season:"spring",
      cond:{moodMin:22,moodMax:60,healthMin:28,ageMin:7},
      effects:{discipline:1,mood:7,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0227",cat:"season",weight:4,minStage:"elder",season:"summer",
      cond:{moodMin:26,moodMax:87,healthMin:3,ageMin:55},
      effects:{bond:7,energy:4,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0228",cat:"discovery",weight:10,minStage:"egg",season:"autumn",
      cond:{moodMin:1,moodMax:81,healthMin:0,ageMin:83},
      effects:{satiety:-6,satiety:1,xp:5},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0229",cat:"weather",weight:4,minStage:"hatchling",season:"winter",
      cond:{moodMin:3,moodMax:66,healthMin:40,ageMin:96},
      effects:{strength:1,curiosity:9,xp:5},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0230",cat:"visitor",weight:10,minStage:"juvenile",season:"any",
      cond:{moodMin:16,moodMax:95,healthMin:25,ageMin:81},
      effects:{mood:-5,discipline:5,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0231",cat:"dream-echo",weight:6,minStage:"adolescent",season:"spring",
      cond:{moodMin:22,moodMax:77,healthMin:35,ageMin:117},
      effects:{creativity:-5,creativity:2,xp:0},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0232",cat:"ecosystem",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:15,moodMax:98,healthMin:34,ageMin:93},
      effects:{hygiene:-1,agility:1,xp:6},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0233",cat:"milestone",weight:6,minStage:"elder",season:"autumn",
      cond:{moodMin:8,moodMax:62,healthMin:8,ageMin:7},
      effects:{curiosity:-3,strength:3,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0234",cat:"mischief",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:26,moodMax:68,healthMin:40,ageMin:73},
      effects:{intelligence:-1,intelligence:-1,xp:9},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0235",cat:"illness-onset",weight:8,minStage:"hatchling",season:"any",
      cond:{moodMin:37,moodMax:88,healthMin:30,ageMin:63},
      effects:{energy:-4,bond:2,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0236",cat:"gift",weight:4,minStage:"juvenile",season:"spring",
      cond:{moodMin:16,moodMax:68,healthMin:8,ageMin:24},
      effects:{agility:9,hygiene:-1,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0237",cat:"memory",weight:6,minStage:"adolescent",season:"summer",
      cond:{moodMin:11,moodMax:63,healthMin:43,ageMin:17},
      effects:{health:12,health:5,xp:0},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0238",cat:"mutation",weight:1,minStage:"adult",season:"autumn",
      cond:{moodMin:18,moodMax:61,healthMin:35,ageMin:43},
      effects:{discipline:-6,mood:1,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0239",cat:"season",weight:9,minStage:"elder",season:"winter",
      cond:{moodMin:27,moodMax:75,healthMin:1,ageMin:45},
      effects:{bond:2,energy:-1,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0240",cat:"discovery",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:18,moodMax:81,healthMin:2,ageMin:82},
      effects:{satiety:9,satiety:10,xp:4},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0241",cat:"weather",weight:5,minStage:"hatchling",season:"spring",
      cond:{moodMin:21,moodMax:68,healthMin:36,ageMin:21},
      effects:{strength:-2,curiosity:9,xp:5},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0242",cat:"visitor",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:91,healthMin:19,ageMin:82},
      effects:{mood:12,discipline:2,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0243",cat:"dream-echo",weight:10,minStage:"adolescent",season:"autumn",
      cond:{moodMin:25,moodMax:88,healthMin:29,ageMin:73},
      effects:{creativity:12,creativity:3,xp:3},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0244",cat:"ecosystem",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:23,moodMax:71,healthMin:47,ageMin:33},
      effects:{hygiene:3,agility:4,xp:8},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0245",cat:"milestone",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:34,moodMax:76,healthMin:7,ageMin:97},
      effects:{curiosity:1,strength:0,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0246",cat:"mischief",weight:3,minStage:"egg",season:"spring",
      cond:{moodMin:27,moodMax:65,healthMin:13,ageMin:86},
      effects:{intelligence:8,intelligence:0,xp:1},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0247",cat:"illness-onset",weight:6,minStage:"hatchling",season:"summer",
      cond:{moodMin:20,moodMax:73,healthMin:6,ageMin:108},
      effects:{energy:2,bond:1,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0248",cat:"gift",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:18,moodMax:69,healthMin:3,ageMin:98},
      effects:{agility:6,hygiene:10,xp:10},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0249",cat:"memory",weight:5,minStage:"adolescent",season:"winter",
      cond:{moodMin:13,moodMax:82,healthMin:7,ageMin:13},
      effects:{health:2,health:-6,xp:9},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0250",cat:"mutation",weight:3,minStage:"adult",season:"any",
      cond:{moodMin:29,moodMax:73,healthMin:23,ageMin:38},
      effects:{discipline:4,mood:-2,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0251",cat:"season",weight:3,minStage:"elder",season:"spring",
      cond:{moodMin:34,moodMax:71,healthMin:46,ageMin:74},
      effects:{bond:8,energy:5,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0252",cat:"discovery",weight:1,minStage:"egg",season:"summer",
      cond:{moodMin:28,moodMax:71,healthMin:34,ageMin:7},
      effects:{satiety:-6,satiety:7,xp:5},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0253",cat:"weather",weight:2,minStage:"hatchling",season:"autumn",
      cond:{moodMin:19,moodMax:85,healthMin:19,ageMin:68},
      effects:{strength:8,curiosity:-5,xp:7},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0254",cat:"visitor",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:22,moodMax:65,healthMin:8,ageMin:94},
      effects:{mood:-3,discipline:7,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0255",cat:"dream-echo",weight:2,minStage:"adolescent",season:"any",
      cond:{moodMin:0,moodMax:78,healthMin:45,ageMin:39},
      effects:{creativity:-3,creativity:-2,xp:9},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0256",cat:"ecosystem",weight:10,minStage:"adult",season:"spring",
      cond:{moodMin:31,moodMax:98,healthMin:39,ageMin:34},
      effects:{hygiene:1,agility:-6,xp:7},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0257",cat:"milestone",weight:6,minStage:"elder",season:"summer",
      cond:{moodMin:27,moodMax:81,healthMin:30,ageMin:104},
      effects:{curiosity:7,strength:-4,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0258",cat:"mischief",weight:2,minStage:"egg",season:"autumn",
      cond:{moodMin:8,moodMax:85,healthMin:32,ageMin:119},
      effects:{intelligence:8,intelligence:8,xp:8},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0259",cat:"illness-onset",weight:2,minStage:"hatchling",season:"winter",
      cond:{moodMin:0,moodMax:70,healthMin:14,ageMin:32},
      effects:{energy:-6,bond:4,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0260",cat:"gift",weight:5,minStage:"juvenile",season:"any",
      cond:{moodMin:11,moodMax:82,healthMin:47,ageMin:22},
      effects:{agility:1,hygiene:6,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0261",cat:"memory",weight:10,minStage:"adolescent",season:"spring",
      cond:{moodMin:4,moodMax:90,healthMin:18,ageMin:64},
      effects:{health:10,health:-3,xp:9},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0262",cat:"mutation",weight:5,minStage:"adult",season:"summer",
      cond:{moodMin:35,moodMax:73,healthMin:11,ageMin:83},
      effects:{discipline:-4,mood:6,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0263",cat:"season",weight:2,minStage:"elder",season:"autumn",
      cond:{moodMin:3,moodMax:76,healthMin:42,ageMin:61},
      effects:{bond:-8,energy:9,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0264",cat:"discovery",weight:6,minStage:"egg",season:"winter",
      cond:{moodMin:15,moodMax:95,healthMin:23,ageMin:73},
      effects:{satiety:8,satiety:4,xp:11},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0265",cat:"weather",weight:2,minStage:"hatchling",season:"any",
      cond:{moodMin:29,moodMax:89,healthMin:4,ageMin:55},
      effects:{strength:-1,curiosity:2,xp:7},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0266",cat:"visitor",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:10,moodMax:95,healthMin:37,ageMin:65},
      effects:{mood:1,discipline:5,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0267",cat:"dream-echo",weight:6,minStage:"adolescent",season:"summer",
      cond:{moodMin:29,moodMax:92,healthMin:34,ageMin:21},
      effects:{creativity:0,creativity:-3,xp:8},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0268",cat:"ecosystem",weight:9,minStage:"adult",season:"autumn",
      cond:{moodMin:27,moodMax:67,healthMin:40,ageMin:19},
      effects:{hygiene:12,agility:1,xp:5},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0269",cat:"milestone",weight:5,minStage:"elder",season:"winter",
      cond:{moodMin:35,moodMax:94,healthMin:39,ageMin:116},
      effects:{curiosity:0,strength:1,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0270",cat:"mischief",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:34,moodMax:61,healthMin:11,ageMin:64},
      effects:{intelligence:5,intelligence:0,xp:10},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0271",cat:"illness-onset",weight:5,minStage:"hatchling",season:"spring",
      cond:{moodMin:3,moodMax:61,healthMin:30,ageMin:97},
      effects:{energy:12,bond:-5,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0272",cat:"gift",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:15,moodMax:67,healthMin:8,ageMin:9},
      effects:{agility:11,hygiene:4,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0273",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:6,moodMax:71,healthMin:37,ageMin:29},
      effects:{health:7,health:-4,xp:3},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0274",cat:"mutation",weight:1,minStage:"adult",season:"winter",
      cond:{moodMin:35,moodMax:85,healthMin:33,ageMin:41},
      effects:{discipline:2,mood:8,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0275",cat:"season",weight:5,minStage:"elder",season:"any",
      cond:{moodMin:21,moodMax:73,healthMin:48,ageMin:76},
      effects:{bond:-1,energy:-6,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0276",cat:"discovery",weight:4,minStage:"egg",season:"spring",
      cond:{moodMin:35,moodMax:60,healthMin:48,ageMin:3},
      effects:{satiety:-2,satiety:6,xp:6},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0277",cat:"weather",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:6,moodMax:76,healthMin:11,ageMin:104},
      effects:{strength:3,curiosity:6,xp:5},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0278",cat:"visitor",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:12,moodMax:62,healthMin:3,ageMin:69},
      effects:{mood:-5,discipline:7,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0279",cat:"dream-echo",weight:4,minStage:"adolescent",season:"winter",
      cond:{moodMin:19,moodMax:75,healthMin:14,ageMin:53},
      effects:{creativity:5,creativity:-6,xp:2},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0280",cat:"ecosystem",weight:10,minStage:"adult",season:"any",
      cond:{moodMin:13,moodMax:62,healthMin:13,ageMin:55},
      effects:{hygiene:12,agility:-5,xp:8},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0281",cat:"milestone",weight:10,minStage:"elder",season:"spring",
      cond:{moodMin:8,moodMax:77,healthMin:9,ageMin:112},
      effects:{curiosity:7,strength:-6,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0282",cat:"mischief",weight:2,minStage:"egg",season:"summer",
      cond:{moodMin:38,moodMax:68,healthMin:43,ageMin:32},
      effects:{intelligence:12,intelligence:4,xp:9},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0283",cat:"illness-onset",weight:4,minStage:"hatchling",season:"autumn",
      cond:{moodMin:36,moodMax:82,healthMin:39,ageMin:87},
      effects:{energy:12,bond:2,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0284",cat:"gift",weight:9,minStage:"juvenile",season:"winter",
      cond:{moodMin:8,moodMax:65,healthMin:45,ageMin:48},
      effects:{agility:-4,hygiene:10,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0285",cat:"memory",weight:7,minStage:"adolescent",season:"any",
      cond:{moodMin:17,moodMax:89,healthMin:4,ageMin:38},
      effects:{health:2,health:2,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0286",cat:"mutation",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:29,moodMax:87,healthMin:34,ageMin:25},
      effects:{discipline:1,mood:6,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0287",cat:"season",weight:4,minStage:"elder",season:"summer",
      cond:{moodMin:15,moodMax:92,healthMin:47,ageMin:5},
      effects:{bond:-2,energy:2,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0288",cat:"discovery",weight:4,minStage:"egg",season:"autumn",
      cond:{moodMin:39,moodMax:62,healthMin:20,ageMin:46},
      effects:{satiety:7,satiety:6,xp:11},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0289",cat:"weather",weight:5,minStage:"hatchling",season:"winter",
      cond:{moodMin:35,moodMax:96,healthMin:0,ageMin:78},
      effects:{strength:-1,curiosity:-4,xp:2},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0290",cat:"visitor",weight:8,minStage:"juvenile",season:"any",
      cond:{moodMin:36,moodMax:64,healthMin:17,ageMin:27},
      effects:{mood:-4,discipline:4,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0291",cat:"dream-echo",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:32,moodMax:89,healthMin:15,ageMin:13},
      effects:{creativity:12,creativity:-1,xp:3},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0292",cat:"ecosystem",weight:6,minStage:"adult",season:"summer",
      cond:{moodMin:25,moodMax:65,healthMin:39,ageMin:29},
      effects:{hygiene:9,agility:9,xp:4},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0293",cat:"milestone",weight:6,minStage:"elder",season:"autumn",
      cond:{moodMin:36,moodMax:88,healthMin:41,ageMin:50},
      effects:{curiosity:-5,strength:-1,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0294",cat:"mischief",weight:9,minStage:"egg",season:"winter",
      cond:{moodMin:18,moodMax:96,healthMin:30,ageMin:17},
      effects:{intelligence:-8,intelligence:8,xp:7},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0295",cat:"illness-onset",weight:8,minStage:"hatchling",season:"any",
      cond:{moodMin:20,moodMax:82,healthMin:16,ageMin:99},
      effects:{energy:-4,bond:-6,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0296",cat:"gift",weight:2,minStage:"juvenile",season:"spring",
      cond:{moodMin:24,moodMax:86,healthMin:25,ageMin:44},
      effects:{agility:4,hygiene:4,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0297",cat:"memory",weight:5,minStage:"adolescent",season:"summer",
      cond:{moodMin:2,moodMax:72,healthMin:16,ageMin:5},
      effects:{health:-4,health:5,xp:11},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0298",cat:"mutation",weight:7,minStage:"adult",season:"autumn",
      cond:{moodMin:5,moodMax:83,healthMin:19,ageMin:73},
      effects:{discipline:12,mood:4,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0299",cat:"season",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:33,moodMax:83,healthMin:6,ageMin:115},
      effects:{bond:-8,energy:4,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0300",cat:"discovery",weight:7,minStage:"egg",season:"any",
      cond:{moodMin:2,moodMax:93,healthMin:31,ageMin:54},
      effects:{satiety:-8,satiety:1,xp:10},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0301",cat:"weather",weight:10,minStage:"hatchling",season:"spring",
      cond:{moodMin:29,moodMax:81,healthMin:35,ageMin:99},
      effects:{strength:9,curiosity:5,xp:7},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0302",cat:"visitor",weight:6,minStage:"juvenile",season:"summer",
      cond:{moodMin:11,moodMax:84,healthMin:43,ageMin:6},
      effects:{mood:9,discipline:-6,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0303",cat:"dream-echo",weight:8,minStage:"adolescent",season:"autumn",
      cond:{moodMin:15,moodMax:60,healthMin:21,ageMin:60},
      effects:{creativity:9,creativity:-1,xp:6},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0304",cat:"ecosystem",weight:10,minStage:"adult",season:"winter",
      cond:{moodMin:10,moodMax:90,healthMin:19,ageMin:53},
      effects:{hygiene:5,agility:5,xp:10},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0305",cat:"milestone",weight:5,minStage:"elder",season:"any",
      cond:{moodMin:31,moodMax:67,healthMin:42,ageMin:90},
      effects:{curiosity:-1,strength:0,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0306",cat:"mischief",weight:4,minStage:"egg",season:"spring",
      cond:{moodMin:18,moodMax:80,healthMin:17,ageMin:94},
      effects:{intelligence:-8,intelligence:3,xp:10},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0307",cat:"illness-onset",weight:8,minStage:"hatchling",season:"summer",
      cond:{moodMin:31,moodMax:84,healthMin:5,ageMin:64},
      effects:{energy:-8,bond:7,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0308",cat:"gift",weight:3,minStage:"juvenile",season:"autumn",
      cond:{moodMin:10,moodMax:85,healthMin:15,ageMin:4},
      effects:{agility:3,hygiene:4,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0309",cat:"memory",weight:10,minStage:"adolescent",season:"winter",
      cond:{moodMin:29,moodMax:62,healthMin:15,ageMin:110},
      effects:{health:0,health:-6,xp:8},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0310",cat:"mutation",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:5,moodMax:89,healthMin:23,ageMin:72},
      effects:{discipline:11,mood:-3,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0311",cat:"season",weight:4,minStage:"elder",season:"spring",
      cond:{moodMin:10,moodMax:83,healthMin:46,ageMin:37},
      effects:{bond:-3,energy:-5,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0312",cat:"discovery",weight:3,minStage:"egg",season:"summer",
      cond:{moodMin:30,moodMax:89,healthMin:30,ageMin:114},
      effects:{satiety:12,satiety:-5,xp:4},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0313",cat:"weather",weight:10,minStage:"hatchling",season:"autumn",
      cond:{moodMin:35,moodMax:69,healthMin:19,ageMin:13},
      effects:{strength:-2,curiosity:2,xp:1},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0314",cat:"visitor",weight:7,minStage:"juvenile",season:"winter",
      cond:{moodMin:34,moodMax:99,healthMin:18,ageMin:106},
      effects:{mood:11,discipline:-3,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0315",cat:"dream-echo",weight:7,minStage:"adolescent",season:"any",
      cond:{moodMin:38,moodMax:96,healthMin:28,ageMin:116},
      effects:{creativity:8,creativity:8,xp:1},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0316",cat:"ecosystem",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:6,moodMax:88,healthMin:48,ageMin:113},
      effects:{hygiene:-8,agility:4,xp:6},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0317",cat:"milestone",weight:7,minStage:"elder",season:"summer",
      cond:{moodMin:15,moodMax:80,healthMin:3,ageMin:61},
      effects:{curiosity:-8,strength:4,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0318",cat:"mischief",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:28,moodMax:72,healthMin:44,ageMin:53},
      effects:{intelligence:-5,intelligence:-6,xp:10},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0319",cat:"illness-onset",weight:7,minStage:"hatchling",season:"winter",
      cond:{moodMin:14,moodMax:65,healthMin:23,ageMin:43},
      effects:{energy:9,bond:-3,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0320",cat:"gift",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:32,moodMax:78,healthMin:34,ageMin:97},
      effects:{agility:7,hygiene:6,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0321",cat:"memory",weight:8,minStage:"adolescent",season:"spring",
      cond:{moodMin:13,moodMax:70,healthMin:34,ageMin:109},
      effects:{health:-2,health:-3,xp:5},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0322",cat:"mutation",weight:5,minStage:"adult",season:"summer",
      cond:{moodMin:21,moodMax:70,healthMin:42,ageMin:13},
      effects:{discipline:-8,mood:-1,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0323",cat:"season",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:5,moodMax:79,healthMin:22,ageMin:108},
      effects:{bond:10,energy:3,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0324",cat:"discovery",weight:10,minStage:"egg",season:"winter",
      cond:{moodMin:18,moodMax:75,healthMin:43,ageMin:19},
      effects:{satiety:2,satiety:0,xp:0},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0325",cat:"weather",weight:8,minStage:"hatchling",season:"any",
      cond:{moodMin:21,moodMax:70,healthMin:3,ageMin:68},
      effects:{strength:8,curiosity:9,xp:5},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0326",cat:"visitor",weight:10,minStage:"juvenile",season:"spring",
      cond:{moodMin:21,moodMax:60,healthMin:16,ageMin:11},
      effects:{mood:9,discipline:0,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0327",cat:"dream-echo",weight:4,minStage:"adolescent",season:"summer",
      cond:{moodMin:0,moodMax:81,healthMin:14,ageMin:22},
      effects:{creativity:6,creativity:-6,xp:10},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0328",cat:"ecosystem",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:2,moodMax:76,healthMin:23,ageMin:22},
      effects:{hygiene:7,agility:-1,xp:6},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0329",cat:"milestone",weight:9,minStage:"elder",season:"winter",
      cond:{moodMin:0,moodMax:99,healthMin:39,ageMin:104},
      effects:{curiosity:-7,strength:-3,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0330",cat:"mischief",weight:2,minStage:"egg",season:"any",
      cond:{moodMin:39,moodMax:77,healthMin:38,ageMin:19},
      effects:{intelligence:3,intelligence:0,xp:7},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0331",cat:"illness-onset",weight:1,minStage:"hatchling",season:"spring",
      cond:{moodMin:13,moodMax:71,healthMin:20,ageMin:80},
      effects:{energy:11,bond:6,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0332",cat:"gift",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:14,moodMax:70,healthMin:27,ageMin:107},
      effects:{agility:-8,hygiene:6,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0333",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:26,moodMax:75,healthMin:23,ageMin:8},
      effects:{health:-1,health:2,xp:3},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0334",cat:"mutation",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:21,moodMax:96,healthMin:41,ageMin:63},
      effects:{discipline:-6,mood:5,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0335",cat:"season",weight:5,minStage:"elder",season:"any",
      cond:{moodMin:33,moodMax:61,healthMin:40,ageMin:70},
      effects:{bond:-1,energy:-2,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0336",cat:"discovery",weight:3,minStage:"egg",season:"spring",
      cond:{moodMin:24,moodMax:96,healthMin:31,ageMin:117},
      effects:{satiety:1,satiety:1,xp:7},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0337",cat:"weather",weight:6,minStage:"hatchling",season:"summer",
      cond:{moodMin:16,moodMax:95,healthMin:29,ageMin:87},
      effects:{strength:3,curiosity:-1,xp:5},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0338",cat:"visitor",weight:4,minStage:"juvenile",season:"autumn",
      cond:{moodMin:4,moodMax:63,healthMin:40,ageMin:107},
      effects:{mood:6,discipline:7,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0339",cat:"dream-echo",weight:1,minStage:"adolescent",season:"winter",
      cond:{moodMin:14,moodMax:98,healthMin:22,ageMin:40},
      effects:{creativity:12,creativity:-5,xp:7},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0340",cat:"ecosystem",weight:7,minStage:"adult",season:"any",
      cond:{moodMin:31,moodMax:71,healthMin:10,ageMin:117},
      effects:{hygiene:-4,agility:1,xp:3},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0341",cat:"milestone",weight:10,minStage:"elder",season:"spring",
      cond:{moodMin:27,moodMax:95,healthMin:4,ageMin:101},
      effects:{curiosity:-5,strength:-1,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0342",cat:"mischief",weight:4,minStage:"egg",season:"summer",
      cond:{moodMin:6,moodMax:87,healthMin:32,ageMin:30},
      effects:{intelligence:-5,intelligence:6,xp:8},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0343",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:31,moodMax:74,healthMin:7,ageMin:103},
      effects:{energy:7,bond:7,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0344",cat:"gift",weight:2,minStage:"juvenile",season:"winter",
      cond:{moodMin:4,moodMax:83,healthMin:27,ageMin:48},
      effects:{agility:-7,hygiene:-1,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0345",cat:"memory",weight:2,minStage:"adolescent",season:"any",
      cond:{moodMin:29,moodMax:95,healthMin:17,ageMin:81},
      effects:{health:2,health:7,xp:0},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0346",cat:"mutation",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:14,moodMax:68,healthMin:18,ageMin:9},
      effects:{discipline:-4,mood:5,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0347",cat:"season",weight:8,minStage:"elder",season:"summer",
      cond:{moodMin:34,moodMax:61,healthMin:47,ageMin:93},
      effects:{bond:-6,energy:-6,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0348",cat:"discovery",weight:4,minStage:"egg",season:"autumn",
      cond:{moodMin:8,moodMax:98,healthMin:34,ageMin:69},
      effects:{satiety:-6,satiety:-1,xp:6},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0349",cat:"weather",weight:4,minStage:"hatchling",season:"winter",
      cond:{moodMin:39,moodMax:89,healthMin:19,ageMin:103},
      effects:{strength:6,curiosity:-5,xp:5},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0350",cat:"visitor",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:19,moodMax:90,healthMin:12,ageMin:32},
      effects:{mood:6,discipline:8,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0351",cat:"dream-echo",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:16,moodMax:77,healthMin:11,ageMin:11},
      effects:{creativity:-6,creativity:0,xp:11},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0352",cat:"ecosystem",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:17,moodMax:64,healthMin:20,ageMin:22},
      effects:{hygiene:-1,agility:1,xp:0},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0353",cat:"milestone",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:13,moodMax:65,healthMin:4,ageMin:52},
      effects:{curiosity:4,strength:2,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0354",cat:"mischief",weight:8,minStage:"egg",season:"winter",
      cond:{moodMin:32,moodMax:73,healthMin:29,ageMin:12},
      effects:{intelligence:8,intelligence:3,xp:4},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0355",cat:"illness-onset",weight:7,minStage:"hatchling",season:"any",
      cond:{moodMin:11,moodMax:69,healthMin:40,ageMin:10},
      effects:{energy:-6,bond:7,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0356",cat:"gift",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:31,moodMax:71,healthMin:19,ageMin:103},
      effects:{agility:6,hygiene:-5,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0357",cat:"memory",weight:3,minStage:"adolescent",season:"summer",
      cond:{moodMin:18,moodMax:67,healthMin:7,ageMin:10},
      effects:{health:-6,health:6,xp:3},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0358",cat:"mutation",weight:1,minStage:"adult",season:"autumn",
      cond:{moodMin:11,moodMax:68,healthMin:1,ageMin:64},
      effects:{discipline:-3,mood:-3,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0359",cat:"season",weight:5,minStage:"elder",season:"winter",
      cond:{moodMin:14,moodMax:92,healthMin:32,ageMin:86},
      effects:{bond:-6,energy:-1,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0360",cat:"discovery",weight:10,minStage:"egg",season:"any",
      cond:{moodMin:23,moodMax:84,healthMin:31,ageMin:113},
      effects:{satiety:-3,satiety:5,xp:9},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0361",cat:"weather",weight:6,minStage:"hatchling",season:"spring",
      cond:{moodMin:27,moodMax:89,healthMin:9,ageMin:10},
      effects:{strength:-3,curiosity:2,xp:2},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0362",cat:"visitor",weight:3,minStage:"juvenile",season:"summer",
      cond:{moodMin:32,moodMax:66,healthMin:1,ageMin:22},
      effects:{mood:-8,discipline:-1,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0363",cat:"dream-echo",weight:9,minStage:"adolescent",season:"autumn",
      cond:{moodMin:1,moodMax:87,healthMin:25,ageMin:10},
      effects:{creativity:7,creativity:-5,xp:4},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0364",cat:"ecosystem",weight:6,minStage:"adult",season:"winter",
      cond:{moodMin:6,moodMax:74,healthMin:25,ageMin:8},
      effects:{hygiene:8,agility:2,xp:9},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0365",cat:"milestone",weight:8,minStage:"elder",season:"any",
      cond:{moodMin:16,moodMax:63,healthMin:35,ageMin:55},
      effects:{curiosity:-5,strength:7,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0366",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:28,moodMax:84,healthMin:39,ageMin:70},
      effects:{intelligence:-3,intelligence:-6,xp:1},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0367",cat:"illness-onset",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:19,moodMax:70,healthMin:21,ageMin:83},
      effects:{energy:7,bond:-5,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0368",cat:"gift",weight:3,minStage:"juvenile",season:"autumn",
      cond:{moodMin:23,moodMax:92,healthMin:40,ageMin:6},
      effects:{agility:3,hygiene:8,xp:10},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0369",cat:"memory",weight:1,minStage:"adolescent",season:"winter",
      cond:{moodMin:10,moodMax:66,healthMin:22,ageMin:7},
      effects:{health:-1,health:-2,xp:5},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0370",cat:"mutation",weight:2,minStage:"adult",season:"any",
      cond:{moodMin:15,moodMax:92,healthMin:24,ageMin:101},
      effects:{discipline:0,mood:1,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0371",cat:"season",weight:2,minStage:"elder",season:"spring",
      cond:{moodMin:16,moodMax:87,healthMin:10,ageMin:42},
      effects:{bond:8,energy:-4,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0372",cat:"discovery",weight:8,minStage:"egg",season:"summer",
      cond:{moodMin:6,moodMax:74,healthMin:7,ageMin:87},
      effects:{satiety:-5,satiety:7,xp:0},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0373",cat:"weather",weight:3,minStage:"hatchling",season:"autumn",
      cond:{moodMin:39,moodMax:93,healthMin:33,ageMin:117},
      effects:{strength:-6,curiosity:8,xp:4},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0374",cat:"visitor",weight:5,minStage:"juvenile",season:"winter",
      cond:{moodMin:36,moodMax:85,healthMin:31,ageMin:21},
      effects:{mood:-3,discipline:-1,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0375",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:27,moodMax:75,healthMin:14,ageMin:57},
      effects:{creativity:-8,creativity:2,xp:6},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0376",cat:"ecosystem",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:14,moodMax:60,healthMin:45,ageMin:107},
      effects:{hygiene:-7,agility:4,xp:8},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0377",cat:"milestone",weight:3,minStage:"elder",season:"summer",
      cond:{moodMin:1,moodMax:67,healthMin:48,ageMin:29},
      effects:{curiosity:-4,strength:3,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0378",cat:"mischief",weight:7,minStage:"egg",season:"autumn",
      cond:{moodMin:30,moodMax:76,healthMin:20,ageMin:51},
      effects:{intelligence:7,intelligence:9,xp:11},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0379",cat:"illness-onset",weight:9,minStage:"hatchling",season:"winter",
      cond:{moodMin:38,moodMax:75,healthMin:20,ageMin:107},
      effects:{energy:6,bond:-2,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0380",cat:"gift",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:18,moodMax:75,healthMin:37,ageMin:60},
      effects:{agility:9,hygiene:0,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0381",cat:"memory",weight:4,minStage:"adolescent",season:"spring",
      cond:{moodMin:25,moodMax:97,healthMin:38,ageMin:5},
      effects:{health:5,health:-4,xp:8},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0382",cat:"mutation",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:17,moodMax:84,healthMin:36,ageMin:55},
      effects:{discipline:7,mood:-3,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0383",cat:"season",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:32,moodMax:74,healthMin:44,ageMin:43},
      effects:{bond:-6,energy:9,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0384",cat:"discovery",weight:8,minStage:"egg",season:"winter",
      cond:{moodMin:37,moodMax:92,healthMin:19,ageMin:91},
      effects:{satiety:-1,satiety:8,xp:1},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0385",cat:"weather",weight:9,minStage:"hatchling",season:"any",
      cond:{moodMin:31,moodMax:86,healthMin:20,ageMin:76},
      effects:{strength:6,curiosity:0,xp:0},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0386",cat:"visitor",weight:10,minStage:"juvenile",season:"spring",
      cond:{moodMin:4,moodMax:89,healthMin:12,ageMin:86},
      effects:{mood:-5,discipline:-4,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0387",cat:"dream-echo",weight:4,minStage:"adolescent",season:"summer",
      cond:{moodMin:32,moodMax:84,healthMin:48,ageMin:24},
      effects:{creativity:5,creativity:-4,xp:5},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0388",cat:"ecosystem",weight:4,minStage:"adult",season:"autumn",
      cond:{moodMin:19,moodMax:76,healthMin:1,ageMin:118},
      effects:{hygiene:0,agility:-2,xp:0},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0389",cat:"milestone",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:34,moodMax:61,healthMin:44,ageMin:76},
      effects:{curiosity:3,strength:-5,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0390",cat:"mischief",weight:8,minStage:"egg",season:"any",
      cond:{moodMin:18,moodMax:75,healthMin:4,ageMin:56},
      effects:{intelligence:1,intelligence:5,xp:7},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0391",cat:"illness-onset",weight:1,minStage:"hatchling",season:"spring",
      cond:{moodMin:27,moodMax:88,healthMin:34,ageMin:109},
      effects:{energy:-7,bond:-6,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0392",cat:"gift",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:7,moodMax:91,healthMin:7,ageMin:118},
      effects:{agility:1,hygiene:5,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0393",cat:"memory",weight:1,minStage:"adolescent",season:"autumn",
      cond:{moodMin:36,moodMax:79,healthMin:19,ageMin:11},
      effects:{health:5,health:5,xp:3},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0394",cat:"mutation",weight:10,minStage:"adult",season:"winter",
      cond:{moodMin:24,moodMax:72,healthMin:27,ageMin:74},
      effects:{discipline:-7,mood:3,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0395",cat:"season",weight:3,minStage:"elder",season:"any",
      cond:{moodMin:38,moodMax:82,healthMin:25,ageMin:76},
      effects:{bond:5,energy:-4,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0396",cat:"discovery",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:1,moodMax:72,healthMin:29,ageMin:104},
      effects:{satiety:12,satiety:1,xp:1},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0397",cat:"weather",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:21,moodMax:67,healthMin:2,ageMin:74},
      effects:{strength:-4,curiosity:1,xp:10},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0398",cat:"visitor",weight:4,minStage:"juvenile",season:"autumn",
      cond:{moodMin:26,moodMax:69,healthMin:10,ageMin:15},
      effects:{mood:10,discipline:6,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0399",cat:"dream-echo",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:3,moodMax:88,healthMin:13,ageMin:99},
      effects:{creativity:1,creativity:4,xp:8},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0400",cat:"ecosystem",weight:6,minStage:"adult",season:"any",
      cond:{moodMin:3,moodMax:62,healthMin:20,ageMin:87},
      effects:{hygiene:7,agility:-4,xp:9},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0401",cat:"milestone",weight:1,minStage:"elder",season:"spring",
      cond:{moodMin:6,moodMax:65,healthMin:36,ageMin:22},
      effects:{curiosity:8,strength:9,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0402",cat:"mischief",weight:10,minStage:"egg",season:"summer",
      cond:{moodMin:27,moodMax:93,healthMin:13,ageMin:93},
      effects:{intelligence:-7,intelligence:9,xp:3},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0403",cat:"illness-onset",weight:2,minStage:"hatchling",season:"autumn",
      cond:{moodMin:19,moodMax:90,healthMin:37,ageMin:93},
      effects:{energy:4,bond:-2,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0404",cat:"gift",weight:5,minStage:"juvenile",season:"winter",
      cond:{moodMin:0,moodMax:82,healthMin:46,ageMin:2},
      effects:{agility:-7,hygiene:-5,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0405",cat:"memory",weight:7,minStage:"adolescent",season:"any",
      cond:{moodMin:17,moodMax:89,healthMin:38,ageMin:109},
      effects:{health:-3,health:7,xp:5},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0406",cat:"mutation",weight:3,minStage:"adult",season:"spring",
      cond:{moodMin:11,moodMax:72,healthMin:44,ageMin:116},
      effects:{discipline:6,mood:1,xp:8},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0407",cat:"season",weight:9,minStage:"elder",season:"summer",
      cond:{moodMin:6,moodMax:83,healthMin:2,ageMin:59},
      effects:{bond:7,energy:1,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0408",cat:"discovery",weight:10,minStage:"egg",season:"autumn",
      cond:{moodMin:36,moodMax:67,healthMin:11,ageMin:42},
      effects:{satiety:-8,satiety:5,xp:3},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0409",cat:"weather",weight:10,minStage:"hatchling",season:"winter",
      cond:{moodMin:24,moodMax:74,healthMin:17,ageMin:31},
      effects:{strength:-1,curiosity:1,xp:1},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0410",cat:"visitor",weight:1,minStage:"juvenile",season:"any",
      cond:{moodMin:11,moodMax:69,healthMin:12,ageMin:8},
      effects:{mood:4,discipline:9,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0411",cat:"dream-echo",weight:9,minStage:"adolescent",season:"spring",
      cond:{moodMin:38,moodMax:86,healthMin:40,ageMin:109},
      effects:{creativity:2,creativity:-3,xp:1},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0412",cat:"ecosystem",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:24,moodMax:61,healthMin:29,ageMin:3},
      effects:{hygiene:-1,agility:-5,xp:4},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0413",cat:"milestone",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:7,moodMax:81,healthMin:34,ageMin:108},
      effects:{curiosity:-4,strength:1,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0414",cat:"mischief",weight:6,minStage:"egg",season:"winter",
      cond:{moodMin:31,moodMax:89,healthMin:19,ageMin:24},
      effects:{intelligence:1,intelligence:-2,xp:8},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0415",cat:"illness-onset",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:19,moodMax:73,healthMin:25,ageMin:108},
      effects:{energy:11,bond:-2,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0416",cat:"gift",weight:8,minStage:"juvenile",season:"spring",
      cond:{moodMin:25,moodMax:79,healthMin:40,ageMin:93},
      effects:{agility:10,hygiene:-5,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0417",cat:"memory",weight:1,minStage:"adolescent",season:"summer",
      cond:{moodMin:13,moodMax:86,healthMin:11,ageMin:30},
      effects:{health:-8,health:-2,xp:1},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0418",cat:"mutation",weight:1,minStage:"adult",season:"autumn",
      cond:{moodMin:12,moodMax:88,healthMin:21,ageMin:104},
      effects:{discipline:3,mood:-1,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0419",cat:"season",weight:8,minStage:"elder",season:"winter",
      cond:{moodMin:8,moodMax:88,healthMin:16,ageMin:42},
      effects:{bond:5,energy:6,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0420",cat:"discovery",weight:10,minStage:"egg",season:"any",
      cond:{moodMin:19,moodMax:78,healthMin:28,ageMin:114},
      effects:{satiety:12,satiety:3,xp:9},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0421",cat:"weather",weight:5,minStage:"hatchling",season:"spring",
      cond:{moodMin:21,moodMax:83,healthMin:44,ageMin:1},
      effects:{strength:11,curiosity:-6,xp:7},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0422",cat:"visitor",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:35,moodMax:98,healthMin:40,ageMin:105},
      effects:{mood:7,discipline:0,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0423",cat:"dream-echo",weight:3,minStage:"adolescent",season:"autumn",
      cond:{moodMin:17,moodMax:98,healthMin:23,ageMin:31},
      effects:{creativity:11,creativity:-3,xp:2},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0424",cat:"ecosystem",weight:7,minStage:"adult",season:"winter",
      cond:{moodMin:13,moodMax:81,healthMin:5,ageMin:10},
      effects:{hygiene:-5,agility:5,xp:5},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0425",cat:"milestone",weight:10,minStage:"elder",season:"any",
      cond:{moodMin:34,moodMax:63,healthMin:10,ageMin:44},
      effects:{curiosity:2,strength:6,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0426",cat:"mischief",weight:2,minStage:"egg",season:"spring",
      cond:{moodMin:19,moodMax:67,healthMin:29,ageMin:18},
      effects:{intelligence:5,intelligence:-6,xp:9},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0427",cat:"illness-onset",weight:2,minStage:"hatchling",season:"summer",
      cond:{moodMin:30,moodMax:77,healthMin:33,ageMin:49},
      effects:{energy:5,bond:5,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0428",cat:"gift",weight:2,minStage:"juvenile",season:"autumn",
      cond:{moodMin:39,moodMax:61,healthMin:35,ageMin:87},
      effects:{agility:-6,hygiene:9,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0429",cat:"memory",weight:4,minStage:"adolescent",season:"winter",
      cond:{moodMin:8,moodMax:75,healthMin:17,ageMin:63},
      effects:{health:-4,health:6,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0430",cat:"mutation",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:26,moodMax:71,healthMin:26,ageMin:14},
      effects:{discipline:-1,mood:-3,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0431",cat:"season",weight:5,minStage:"elder",season:"spring",
      cond:{moodMin:31,moodMax:90,healthMin:27,ageMin:4},
      effects:{bond:11,energy:5,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0432",cat:"discovery",weight:2,minStage:"egg",season:"summer",
      cond:{moodMin:19,moodMax:98,healthMin:33,ageMin:105},
      effects:{satiety:2,satiety:-6,xp:1},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0433",cat:"weather",weight:3,minStage:"hatchling",season:"autumn",
      cond:{moodMin:1,moodMax:68,healthMin:15,ageMin:57},
      effects:{strength:2,curiosity:3,xp:3},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0434",cat:"visitor",weight:9,minStage:"juvenile",season:"winter",
      cond:{moodMin:10,moodMax:77,healthMin:32,ageMin:15},
      effects:{mood:3,discipline:4,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0435",cat:"dream-echo",weight:9,minStage:"adolescent",season:"any",
      cond:{moodMin:11,moodMax:88,healthMin:22,ageMin:71},
      effects:{creativity:4,creativity:10,xp:10},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0436",cat:"ecosystem",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:2,moodMax:67,healthMin:32,ageMin:82},
      effects:{hygiene:-2,agility:0,xp:8},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0437",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:7,moodMax:67,healthMin:37,ageMin:50},
      effects:{curiosity:10,strength:8,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0438",cat:"mischief",weight:9,minStage:"egg",season:"autumn",
      cond:{moodMin:24,moodMax:73,healthMin:2,ageMin:86},
      effects:{intelligence:-4,intelligence:-4,xp:2},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0439",cat:"illness-onset",weight:1,minStage:"hatchling",season:"winter",
      cond:{moodMin:35,moodMax:81,healthMin:19,ageMin:97},
      effects:{energy:-5,bond:7,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0440",cat:"gift",weight:3,minStage:"juvenile",season:"any",
      cond:{moodMin:17,moodMax:68,healthMin:1,ageMin:20},
      effects:{agility:-2,hygiene:6,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0441",cat:"memory",weight:5,minStage:"adolescent",season:"spring",
      cond:{moodMin:16,moodMax:96,healthMin:40,ageMin:61},
      effects:{health:10,health:7,xp:11},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0442",cat:"mutation",weight:7,minStage:"adult",season:"summer",
      cond:{moodMin:21,moodMax:75,healthMin:38,ageMin:68},
      effects:{discipline:10,mood:10,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0443",cat:"season",weight:6,minStage:"elder",season:"autumn",
      cond:{moodMin:26,moodMax:95,healthMin:25,ageMin:39},
      effects:{bond:12,energy:-5,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0444",cat:"discovery",weight:9,minStage:"egg",season:"winter",
      cond:{moodMin:28,moodMax:96,healthMin:47,ageMin:75},
      effects:{satiety:0,satiety:10,xp:0},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0445",cat:"weather",weight:2,minStage:"hatchling",season:"any",
      cond:{moodMin:20,moodMax:96,healthMin:36,ageMin:110},
      effects:{strength:7,curiosity:2,xp:1},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0446",cat:"visitor",weight:2,minStage:"juvenile",season:"spring",
      cond:{moodMin:5,moodMax:73,healthMin:24,ageMin:53},
      effects:{mood:4,discipline:-6,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0447",cat:"dream-echo",weight:1,minStage:"adolescent",season:"summer",
      cond:{moodMin:11,moodMax:68,healthMin:19,ageMin:100},
      effects:{creativity:0,creativity:3,xp:3},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0448",cat:"ecosystem",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:0,moodMax:72,healthMin:24,ageMin:14},
      effects:{hygiene:1,agility:-5,xp:11},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0449",cat:"milestone",weight:3,minStage:"elder",season:"winter",
      cond:{moodMin:18,moodMax:76,healthMin:17,ageMin:20},
      effects:{curiosity:10,strength:8,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0450",cat:"mischief",weight:8,minStage:"egg",season:"any",
      cond:{moodMin:16,moodMax:81,healthMin:42,ageMin:60},
      effects:{intelligence:-4,intelligence:5,xp:3},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0451",cat:"illness-onset",weight:10,minStage:"hatchling",season:"spring",
      cond:{moodMin:25,moodMax:64,healthMin:17,ageMin:30},
      effects:{energy:-2,bond:-5,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0452",cat:"gift",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:76,healthMin:6,ageMin:45},
      effects:{agility:4,hygiene:2,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0453",cat:"memory",weight:10,minStage:"adolescent",season:"autumn",
      cond:{moodMin:2,moodMax:72,healthMin:12,ageMin:37},
      effects:{health:-5,health:2,xp:8},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0454",cat:"mutation",weight:7,minStage:"adult",season:"winter",
      cond:{moodMin:14,moodMax:89,healthMin:0,ageMin:23},
      effects:{discipline:-7,mood:-3,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0455",cat:"season",weight:8,minStage:"elder",season:"any",
      cond:{moodMin:28,moodMax:64,healthMin:45,ageMin:2},
      effects:{bond:-3,energy:0,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0456",cat:"discovery",weight:8,minStage:"egg",season:"spring",
      cond:{moodMin:28,moodMax:93,healthMin:47,ageMin:60},
      effects:{satiety:2,satiety:6,xp:9},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0457",cat:"weather",weight:6,minStage:"hatchling",season:"summer",
      cond:{moodMin:13,moodMax:72,healthMin:48,ageMin:99},
      effects:{strength:1,curiosity:7,xp:4},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0458",cat:"visitor",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:7,moodMax:90,healthMin:12,ageMin:87},
      effects:{mood:-5,discipline:8,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0459",cat:"dream-echo",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:17,moodMax:94,healthMin:35,ageMin:0},
      effects:{creativity:0,creativity:-1,xp:4},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0460",cat:"ecosystem",weight:6,minStage:"adult",season:"any",
      cond:{moodMin:20,moodMax:79,healthMin:18,ageMin:43},
      effects:{hygiene:9,agility:-2,xp:7},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0461",cat:"milestone",weight:3,minStage:"elder",season:"spring",
      cond:{moodMin:26,moodMax:65,healthMin:10,ageMin:43},
      effects:{curiosity:10,strength:7,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0462",cat:"mischief",weight:1,minStage:"egg",season:"summer",
      cond:{moodMin:16,moodMax:98,healthMin:33,ageMin:3},
      effects:{intelligence:-8,intelligence:0,xp:6},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0463",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:5,moodMax:63,healthMin:20,ageMin:65},
      effects:{energy:7,bond:9,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0464",cat:"gift",weight:6,minStage:"juvenile",season:"winter",
      cond:{moodMin:16,moodMax:86,healthMin:2,ageMin:110},
      effects:{agility:1,hygiene:4,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0465",cat:"memory",weight:6,minStage:"adolescent",season:"any",
      cond:{moodMin:33,moodMax:87,healthMin:1,ageMin:83},
      effects:{health:10,health:-4,xp:5},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0466",cat:"mutation",weight:9,minStage:"adult",season:"spring",
      cond:{moodMin:29,moodMax:82,healthMin:26,ageMin:73},
      effects:{discipline:-3,mood:2,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0467",cat:"season",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:5,moodMax:87,healthMin:21,ageMin:78},
      effects:{bond:6,energy:5,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0468",cat:"discovery",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:26,moodMax:68,healthMin:11,ageMin:64},
      effects:{satiety:12,satiety:10,xp:3},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0469",cat:"weather",weight:4,minStage:"hatchling",season:"winter",
      cond:{moodMin:10,moodMax:66,healthMin:40,ageMin:79},
      effects:{strength:9,curiosity:-6,xp:7},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0470",cat:"visitor",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:27,moodMax:89,healthMin:8,ageMin:113},
      effects:{mood:-2,discipline:9,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0471",cat:"dream-echo",weight:6,minStage:"adolescent",season:"spring",
      cond:{moodMin:33,moodMax:94,healthMin:3,ageMin:116},
      effects:{creativity:-8,creativity:-5,xp:8},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0472",cat:"ecosystem",weight:5,minStage:"adult",season:"summer",
      cond:{moodMin:28,moodMax:60,healthMin:33,ageMin:2},
      effects:{hygiene:3,agility:7,xp:3},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0473",cat:"milestone",weight:2,minStage:"elder",season:"autumn",
      cond:{moodMin:31,moodMax:65,healthMin:28,ageMin:22},
      effects:{curiosity:11,strength:2,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0474",cat:"mischief",weight:3,minStage:"egg",season:"winter",
      cond:{moodMin:1,moodMax:92,healthMin:13,ageMin:99},
      effects:{intelligence:2,intelligence:8,xp:2},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0475",cat:"illness-onset",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:33,moodMax:95,healthMin:37,ageMin:44},
      effects:{energy:10,bond:3,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0476",cat:"gift",weight:6,minStage:"juvenile",season:"spring",
      cond:{moodMin:1,moodMax:82,healthMin:4,ageMin:5},
      effects:{agility:8,hygiene:9,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0477",cat:"memory",weight:2,minStage:"adolescent",season:"summer",
      cond:{moodMin:24,moodMax:97,healthMin:40,ageMin:31},
      effects:{health:-4,health:-3,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0478",cat:"mutation",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:27,moodMax:66,healthMin:12,ageMin:65},
      effects:{discipline:-3,mood:1,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0479",cat:"season",weight:2,minStage:"elder",season:"winter",
      cond:{moodMin:34,moodMax:98,healthMin:15,ageMin:32},
      effects:{bond:-8,energy:1,xp:3},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0480",cat:"discovery",weight:7,minStage:"egg",season:"any",
      cond:{moodMin:4,moodMax:70,healthMin:29,ageMin:10},
      effects:{satiety:-4,satiety:5,xp:7},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0481",cat:"weather",weight:3,minStage:"hatchling",season:"spring",
      cond:{moodMin:30,moodMax:84,healthMin:19,ageMin:88},
      effects:{strength:4,curiosity:4,xp:1},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0482",cat:"visitor",weight:2,minStage:"juvenile",season:"summer",
      cond:{moodMin:18,moodMax:60,healthMin:32,ageMin:72},
      effects:{mood:3,discipline:-6,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0483",cat:"dream-echo",weight:2,minStage:"adolescent",season:"autumn",
      cond:{moodMin:31,moodMax:78,healthMin:40,ageMin:114},
      effects:{creativity:9,creativity:2,xp:4},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0484",cat:"ecosystem",weight:7,minStage:"adult",season:"winter",
      cond:{moodMin:30,moodMax:80,healthMin:48,ageMin:59},
      effects:{hygiene:4,agility:2,xp:3},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0485",cat:"milestone",weight:10,minStage:"elder",season:"any",
      cond:{moodMin:25,moodMax:68,healthMin:27,ageMin:54},
      effects:{curiosity:4,strength:3,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0486",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:9,moodMax:75,healthMin:17,ageMin:56},
      effects:{intelligence:-6,intelligence:-4,xp:10},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0487",cat:"illness-onset",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:36,moodMax:67,healthMin:27,ageMin:1},
      effects:{energy:-5,bond:7,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0488",cat:"gift",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:26,moodMax:85,healthMin:31,ageMin:99},
      effects:{agility:0,hygiene:8,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0489",cat:"memory",weight:6,minStage:"adolescent",season:"winter",
      cond:{moodMin:5,moodMax:65,healthMin:6,ageMin:79},
      effects:{health:3,health:-4,xp:1},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0490",cat:"mutation",weight:6,minStage:"adult",season:"any",
      cond:{moodMin:34,moodMax:76,healthMin:48,ageMin:97},
      effects:{discipline:-4,mood:-6,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0491",cat:"season",weight:4,minStage:"elder",season:"spring",
      cond:{moodMin:24,moodMax:63,healthMin:22,ageMin:37},
      effects:{bond:3,energy:-4,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0492",cat:"discovery",weight:5,minStage:"egg",season:"summer",
      cond:{moodMin:35,moodMax:97,healthMin:36,ageMin:97},
      effects:{satiety:-6,satiety:-1,xp:4},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0493",cat:"weather",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:33,moodMax:63,healthMin:3,ageMin:88},
      effects:{strength:9,curiosity:10,xp:9},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0494",cat:"visitor",weight:10,minStage:"juvenile",season:"winter",
      cond:{moodMin:11,moodMax:90,healthMin:10,ageMin:33},
      effects:{mood:-8,discipline:6,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0495",cat:"dream-echo",weight:6,minStage:"adolescent",season:"any",
      cond:{moodMin:22,moodMax:72,healthMin:40,ageMin:34},
      effects:{creativity:-8,creativity:4,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0496",cat:"ecosystem",weight:9,minStage:"adult",season:"spring",
      cond:{moodMin:33,moodMax:95,healthMin:36,ageMin:32},
      effects:{hygiene:12,agility:4,xp:9},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0497",cat:"milestone",weight:8,minStage:"elder",season:"summer",
      cond:{moodMin:5,moodMax:74,healthMin:21,ageMin:110},
      effects:{curiosity:-1,strength:-3,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0498",cat:"mischief",weight:10,minStage:"egg",season:"autumn",
      cond:{moodMin:11,moodMax:81,healthMin:21,ageMin:48},
      effects:{intelligence:-6,intelligence:3,xp:6},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0499",cat:"illness-onset",weight:7,minStage:"hatchling",season:"winter",
      cond:{moodMin:33,moodMax:87,healthMin:3,ageMin:21},
      effects:{energy:-4,bond:7,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0500",cat:"gift",weight:1,minStage:"juvenile",season:"any",
      cond:{moodMin:28,moodMax:89,healthMin:19,ageMin:80},
      effects:{agility:9,hygiene:-6,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0501",cat:"memory",weight:9,minStage:"adolescent",season:"spring",
      cond:{moodMin:27,moodMax:85,healthMin:6,ageMin:68},
      effects:{health:-8,health:-3,xp:9},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0502",cat:"mutation",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:37,moodMax:64,healthMin:17,ageMin:90},
      effects:{discipline:10,mood:9,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0503",cat:"season",weight:7,minStage:"elder",season:"autumn",
      cond:{moodMin:23,moodMax:76,healthMin:29,ageMin:11},
      effects:{bond:11,energy:0,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0504",cat:"discovery",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:17,moodMax:88,healthMin:48,ageMin:69},
      effects:{satiety:12,satiety:-2,xp:10},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0505",cat:"weather",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:33,moodMax:94,healthMin:11,ageMin:6},
      effects:{strength:5,curiosity:4,xp:2},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0506",cat:"visitor",weight:2,minStage:"juvenile",season:"spring",
      cond:{moodMin:22,moodMax:91,healthMin:36,ageMin:41},
      effects:{mood:-6,discipline:9,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0507",cat:"dream-echo",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:28,moodMax:80,healthMin:36,ageMin:44},
      effects:{creativity:9,creativity:6,xp:7},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0508",cat:"ecosystem",weight:6,minStage:"adult",season:"autumn",
      cond:{moodMin:29,moodMax:79,healthMin:28,ageMin:70},
      effects:{hygiene:12,agility:5,xp:4},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0509",cat:"milestone",weight:1,minStage:"elder",season:"winter",
      cond:{moodMin:8,moodMax:93,healthMin:23,ageMin:95},
      effects:{curiosity:1,strength:-2,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0510",cat:"mischief",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:24,moodMax:73,healthMin:31,ageMin:64},
      effects:{intelligence:-3,intelligence:3,xp:4},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0511",cat:"illness-onset",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:7,moodMax:81,healthMin:18,ageMin:2},
      effects:{energy:0,bond:10,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0512",cat:"gift",weight:6,minStage:"juvenile",season:"summer",
      cond:{moodMin:28,moodMax:62,healthMin:25,ageMin:119},
      effects:{agility:8,hygiene:0,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0513",cat:"memory",weight:7,minStage:"adolescent",season:"autumn",
      cond:{moodMin:37,moodMax:84,healthMin:25,ageMin:88},
      effects:{health:5,health:-6,xp:7},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0514",cat:"mutation",weight:4,minStage:"adult",season:"winter",
      cond:{moodMin:22,moodMax:78,healthMin:39,ageMin:99},
      effects:{discipline:8,mood:9,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0515",cat:"season",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:11,moodMax:91,healthMin:17,ageMin:28},
      effects:{bond:2,energy:-3,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0516",cat:"discovery",weight:10,minStage:"egg",season:"spring",
      cond:{moodMin:26,moodMax:99,healthMin:9,ageMin:14},
      effects:{satiety:-8,satiety:5,xp:2},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0517",cat:"weather",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:28,moodMax:95,healthMin:37,ageMin:9},
      effects:{strength:3,curiosity:0,xp:8},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0518",cat:"visitor",weight:3,minStage:"juvenile",season:"autumn",
      cond:{moodMin:29,moodMax:61,healthMin:44,ageMin:11},
      effects:{mood:9,discipline:-3,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0519",cat:"dream-echo",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:0,moodMax:87,healthMin:31,ageMin:114},
      effects:{creativity:3,creativity:6,xp:4},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0520",cat:"ecosystem",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:3,moodMax:61,healthMin:35,ageMin:56},
      effects:{hygiene:0,agility:-5,xp:10},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0521",cat:"milestone",weight:1,minStage:"elder",season:"spring",
      cond:{moodMin:13,moodMax:91,healthMin:47,ageMin:94},
      effects:{curiosity:4,strength:0,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0522",cat:"mischief",weight:3,minStage:"egg",season:"summer",
      cond:{moodMin:16,moodMax:89,healthMin:29,ageMin:97},
      effects:{intelligence:2,intelligence:1,xp:11},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0523",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:13,moodMax:86,healthMin:7,ageMin:22},
      effects:{energy:-7,bond:-3,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0524",cat:"gift",weight:6,minStage:"juvenile",season:"winter",
      cond:{moodMin:3,moodMax:68,healthMin:6,ageMin:28},
      effects:{agility:-4,hygiene:-2,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0525",cat:"memory",weight:4,minStage:"adolescent",season:"any",
      cond:{moodMin:5,moodMax:76,healthMin:2,ageMin:108},
      effects:{health:-8,health:1,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0526",cat:"mutation",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:2,moodMax:81,healthMin:0,ageMin:70},
      effects:{discipline:1,mood:1,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0527",cat:"season",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:4,moodMax:79,healthMin:15,ageMin:102},
      effects:{bond:1,energy:-1,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0528",cat:"discovery",weight:2,minStage:"egg",season:"autumn",
      cond:{moodMin:30,moodMax:89,healthMin:39,ageMin:35},
      effects:{satiety:0,satiety:-1,xp:5},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0529",cat:"weather",weight:4,minStage:"hatchling",season:"winter",
      cond:{moodMin:30,moodMax:80,healthMin:24,ageMin:2},
      effects:{strength:5,curiosity:8,xp:1},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0530",cat:"visitor",weight:7,minStage:"juvenile",season:"any",
      cond:{moodMin:38,moodMax:99,healthMin:6,ageMin:96},
      effects:{mood:-5,discipline:6,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0531",cat:"dream-echo",weight:8,minStage:"adolescent",season:"spring",
      cond:{moodMin:18,moodMax:67,healthMin:40,ageMin:93},
      effects:{creativity:1,creativity:2,xp:10},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0532",cat:"ecosystem",weight:2,minStage:"adult",season:"summer",
      cond:{moodMin:23,moodMax:61,healthMin:29,ageMin:116},
      effects:{hygiene:7,agility:7,xp:3},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0533",cat:"milestone",weight:2,minStage:"elder",season:"autumn",
      cond:{moodMin:8,moodMax:97,healthMin:7,ageMin:116},
      effects:{curiosity:-6,strength:-6,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0534",cat:"mischief",weight:6,minStage:"egg",season:"winter",
      cond:{moodMin:6,moodMax:94,healthMin:8,ageMin:68},
      effects:{intelligence:-4,intelligence:0,xp:2},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0535",cat:"illness-onset",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:4,moodMax:66,healthMin:17,ageMin:70},
      effects:{energy:6,bond:-3,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0536",cat:"gift",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:29,moodMax:77,healthMin:40,ageMin:114},
      effects:{agility:-3,hygiene:5,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0537",cat:"memory",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:10,moodMax:72,healthMin:25,ageMin:98},
      effects:{health:8,health:0,xp:9},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0538",cat:"mutation",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:5,moodMax:69,healthMin:35,ageMin:101},
      effects:{discipline:6,mood:-5,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0539",cat:"season",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:38,moodMax:70,healthMin:44,ageMin:20},
      effects:{bond:0,energy:0,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0540",cat:"discovery",weight:6,minStage:"egg",season:"any",
      cond:{moodMin:4,moodMax:60,healthMin:5,ageMin:101},
      effects:{satiety:9,satiety:2,xp:7},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0541",cat:"weather",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:30,moodMax:78,healthMin:25,ageMin:108},
      effects:{strength:9,curiosity:-3,xp:0},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0542",cat:"visitor",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:23,moodMax:60,healthMin:24,ageMin:20},
      effects:{mood:1,discipline:3,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0543",cat:"dream-echo",weight:8,minStage:"adolescent",season:"autumn",
      cond:{moodMin:27,moodMax:69,healthMin:28,ageMin:117},
      effects:{creativity:-6,creativity:4,xp:0},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0544",cat:"ecosystem",weight:10,minStage:"adult",season:"winter",
      cond:{moodMin:20,moodMax:86,healthMin:17,ageMin:29},
      effects:{hygiene:-8,agility:0,xp:11},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0545",cat:"milestone",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:16,moodMax:82,healthMin:42,ageMin:86},
      effects:{curiosity:-7,strength:9,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0546",cat:"mischief",weight:3,minStage:"egg",season:"spring",
      cond:{moodMin:22,moodMax:94,healthMin:44,ageMin:66},
      effects:{intelligence:-8,intelligence:7,xp:5},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0547",cat:"illness-onset",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:2,moodMax:73,healthMin:2,ageMin:6},
      effects:{energy:10,bond:3,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0548",cat:"gift",weight:5,minStage:"juvenile",season:"autumn",
      cond:{moodMin:29,moodMax:93,healthMin:32,ageMin:118},
      effects:{agility:6,hygiene:8,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0549",cat:"memory",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:15,moodMax:61,healthMin:42,ageMin:77},
      effects:{health:5,health:-3,xp:6},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0550",cat:"mutation",weight:7,minStage:"adult",season:"any",
      cond:{moodMin:5,moodMax:86,healthMin:49,ageMin:96},
      effects:{discipline:8,mood:1,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0551",cat:"season",weight:4,minStage:"elder",season:"spring",
      cond:{moodMin:15,moodMax:67,healthMin:35,ageMin:82},
      effects:{bond:7,energy:1,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0552",cat:"discovery",weight:8,minStage:"egg",season:"summer",
      cond:{moodMin:7,moodMax:72,healthMin:33,ageMin:60},
      effects:{satiety:1,satiety:7,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0553",cat:"weather",weight:2,minStage:"hatchling",season:"autumn",
      cond:{moodMin:6,moodMax:74,healthMin:39,ageMin:114},
      effects:{strength:-6,curiosity:-2,xp:8},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0554",cat:"visitor",weight:3,minStage:"juvenile",season:"winter",
      cond:{moodMin:12,moodMax:71,healthMin:47,ageMin:16},
      effects:{mood:7,discipline:9,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0555",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:13,moodMax:83,healthMin:48,ageMin:106},
      effects:{creativity:-2,creativity:-5,xp:8},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0556",cat:"ecosystem",weight:10,minStage:"adult",season:"spring",
      cond:{moodMin:1,moodMax:70,healthMin:38,ageMin:37},
      effects:{hygiene:10,agility:-3,xp:2},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0557",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:21,moodMax:87,healthMin:3,ageMin:97},
      effects:{curiosity:8,strength:2,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0558",cat:"mischief",weight:5,minStage:"egg",season:"autumn",
      cond:{moodMin:9,moodMax:63,healthMin:41,ageMin:82},
      effects:{intelligence:1,intelligence:2,xp:1},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0559",cat:"illness-onset",weight:2,minStage:"hatchling",season:"winter",
      cond:{moodMin:31,moodMax:91,healthMin:49,ageMin:80},
      effects:{energy:8,bond:6,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0560",cat:"gift",weight:10,minStage:"juvenile",season:"any",
      cond:{moodMin:12,moodMax:67,healthMin:6,ageMin:91},
      effects:{agility:8,hygiene:0,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0561",cat:"memory",weight:6,minStage:"adolescent",season:"spring",
      cond:{moodMin:25,moodMax:96,healthMin:5,ageMin:38},
      effects:{health:12,health:7,xp:2},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0562",cat:"mutation",weight:2,minStage:"adult",season:"summer",
      cond:{moodMin:33,moodMax:82,healthMin:17,ageMin:35},
      effects:{discipline:-8,mood:-3,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0563",cat:"season",weight:10,minStage:"elder",season:"autumn",
      cond:{moodMin:17,moodMax:63,healthMin:22,ageMin:6},
      effects:{bond:-8,energy:8,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0564",cat:"discovery",weight:9,minStage:"egg",season:"winter",
      cond:{moodMin:13,moodMax:68,healthMin:33,ageMin:41},
      effects:{satiety:9,satiety:7,xp:4},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0565",cat:"weather",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:39,moodMax:89,healthMin:41,ageMin:49},
      effects:{strength:-6,curiosity:5,xp:4},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0566",cat:"visitor",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:5,moodMax:86,healthMin:27,ageMin:39},
      effects:{mood:-8,discipline:-3,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0567",cat:"dream-echo",weight:2,minStage:"adolescent",season:"summer",
      cond:{moodMin:12,moodMax:81,healthMin:34,ageMin:78},
      effects:{creativity:3,creativity:-2,xp:1},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0568",cat:"ecosystem",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:7,moodMax:71,healthMin:9,ageMin:26},
      effects:{hygiene:10,agility:-1,xp:10},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0569",cat:"milestone",weight:8,minStage:"elder",season:"winter",
      cond:{moodMin:33,moodMax:66,healthMin:12,ageMin:65},
      effects:{curiosity:2,strength:-3,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0570",cat:"mischief",weight:6,minStage:"egg",season:"any",
      cond:{moodMin:12,moodMax:74,healthMin:25,ageMin:118},
      effects:{intelligence:10,intelligence:-1,xp:3},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0571",cat:"illness-onset",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:32,moodMax:75,healthMin:5,ageMin:31},
      effects:{energy:-8,bond:9,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0572",cat:"gift",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:35,moodMax:93,healthMin:36,ageMin:84},
      effects:{agility:-6,hygiene:-2,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0573",cat:"memory",weight:10,minStage:"adolescent",season:"autumn",
      cond:{moodMin:0,moodMax:97,healthMin:17,ageMin:110},
      effects:{health:3,health:1,xp:5},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0574",cat:"mutation",weight:2,minStage:"adult",season:"winter",
      cond:{moodMin:30,moodMax:90,healthMin:22,ageMin:90},
      effects:{discipline:9,mood:-3,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0575",cat:"season",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:25,moodMax:85,healthMin:21,ageMin:66},
      effects:{bond:-8,energy:2,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0576",cat:"discovery",weight:5,minStage:"egg",season:"spring",
      cond:{moodMin:37,moodMax:65,healthMin:39,ageMin:26},
      effects:{satiety:7,satiety:-5,xp:4},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0577",cat:"weather",weight:9,minStage:"hatchling",season:"summer",
      cond:{moodMin:4,moodMax:68,healthMin:22,ageMin:3},
      effects:{strength:-2,curiosity:-1,xp:9},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0578",cat:"visitor",weight:1,minStage:"juvenile",season:"autumn",
      cond:{moodMin:23,moodMax:72,healthMin:46,ageMin:13},
      effects:{mood:-4,discipline:10,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0579",cat:"dream-echo",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:12,moodMax:94,healthMin:45,ageMin:0},
      effects:{creativity:6,creativity:0,xp:5},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0580",cat:"ecosystem",weight:8,minStage:"adult",season:"any",
      cond:{moodMin:25,moodMax:94,healthMin:31,ageMin:104},
      effects:{hygiene:5,agility:3,xp:5},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0581",cat:"milestone",weight:8,minStage:"elder",season:"spring",
      cond:{moodMin:30,moodMax:97,healthMin:6,ageMin:3},
      effects:{curiosity:-2,strength:1,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0582",cat:"mischief",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:33,moodMax:90,healthMin:32,ageMin:64},
      effects:{intelligence:10,intelligence:8,xp:1},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0583",cat:"illness-onset",weight:4,minStage:"hatchling",season:"autumn",
      cond:{moodMin:27,moodMax:82,healthMin:33,ageMin:18},
      effects:{energy:8,bond:-3,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0584",cat:"gift",weight:4,minStage:"juvenile",season:"winter",
      cond:{moodMin:0,moodMax:69,healthMin:30,ageMin:29},
      effects:{agility:0,hygiene:-3,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0585",cat:"memory",weight:7,minStage:"adolescent",season:"any",
      cond:{moodMin:7,moodMax:70,healthMin:27,ageMin:55},
      effects:{health:10,health:10,xp:0},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0586",cat:"mutation",weight:5,minStage:"adult",season:"spring",
      cond:{moodMin:13,moodMax:94,healthMin:40,ageMin:51},
      effects:{discipline:-7,mood:3,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0587",cat:"season",weight:6,minStage:"elder",season:"summer",
      cond:{moodMin:28,moodMax:87,healthMin:1,ageMin:57},
      effects:{bond:-5,energy:4,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0588",cat:"discovery",weight:5,minStage:"egg",season:"autumn",
      cond:{moodMin:10,moodMax:74,healthMin:15,ageMin:47},
      effects:{satiety:-4,satiety:10,xp:5},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0589",cat:"weather",weight:2,minStage:"hatchling",season:"winter",
      cond:{moodMin:35,moodMax:70,healthMin:29,ageMin:78},
      effects:{strength:0,curiosity:-6,xp:5},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0590",cat:"visitor",weight:2,minStage:"juvenile",season:"any",
      cond:{moodMin:38,moodMax:64,healthMin:13,ageMin:66},
      effects:{mood:11,discipline:0,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0591",cat:"dream-echo",weight:6,minStage:"adolescent",season:"spring",
      cond:{moodMin:21,moodMax:76,healthMin:14,ageMin:41},
      effects:{creativity:10,creativity:-5,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0592",cat:"ecosystem",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:14,moodMax:71,healthMin:10,ageMin:34},
      effects:{hygiene:3,agility:2,xp:11},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0593",cat:"milestone",weight:10,minStage:"elder",season:"autumn",
      cond:{moodMin:30,moodMax:99,healthMin:32,ageMin:100},
      effects:{curiosity:2,strength:-5,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0594",cat:"mischief",weight:8,minStage:"egg",season:"winter",
      cond:{moodMin:36,moodMax:68,healthMin:26,ageMin:117},
      effects:{intelligence:-2,intelligence:3,xp:8},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0595",cat:"illness-onset",weight:10,minStage:"hatchling",season:"any",
      cond:{moodMin:5,moodMax:99,healthMin:37,ageMin:26},
      effects:{energy:-3,bond:10,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0596",cat:"gift",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:5,moodMax:60,healthMin:23,ageMin:51},
      effects:{agility:-6,hygiene:-3,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0597",cat:"memory",weight:1,minStage:"adolescent",season:"summer",
      cond:{moodMin:2,moodMax:75,healthMin:34,ageMin:43},
      effects:{health:-6,health:1,xp:1},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0598",cat:"mutation",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:21,moodMax:64,healthMin:2,ageMin:22},
      effects:{discipline:-3,mood:5,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0599",cat:"season",weight:4,minStage:"elder",season:"winter",
      cond:{moodMin:5,moodMax:83,healthMin:37,ageMin:28},
      effects:{bond:2,energy:3,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0600",cat:"discovery",weight:3,minStage:"egg",season:"any",
      cond:{moodMin:6,moodMax:82,healthMin:0,ageMin:8},
      effects:{satiety:9,satiety:-4,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0601",cat:"weather",weight:7,minStage:"hatchling",season:"spring",
      cond:{moodMin:0,moodMax:64,healthMin:18,ageMin:64},
      effects:{strength:-2,curiosity:1,xp:4},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0602",cat:"visitor",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:0,moodMax:97,healthMin:16,ageMin:10},
      effects:{mood:2,discipline:-4,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0603",cat:"dream-echo",weight:3,minStage:"adolescent",season:"autumn",
      cond:{moodMin:12,moodMax:91,healthMin:35,ageMin:32},
      effects:{creativity:12,creativity:2,xp:0},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0604",cat:"ecosystem",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:4,moodMax:83,healthMin:5,ageMin:60},
      effects:{hygiene:-1,agility:5,xp:10},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0605",cat:"milestone",weight:3,minStage:"elder",season:"any",
      cond:{moodMin:12,moodMax:82,healthMin:5,ageMin:89},
      effects:{curiosity:8,strength:6,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0606",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:34,moodMax:87,healthMin:35,ageMin:81},
      effects:{intelligence:5,intelligence:-5,xp:9},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0607",cat:"illness-onset",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:6,moodMax:88,healthMin:18,ageMin:54},
      effects:{energy:-3,bond:-3,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0608",cat:"gift",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:8,moodMax:77,healthMin:35,ageMin:28},
      effects:{agility:-6,hygiene:-1,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0609",cat:"memory",weight:1,minStage:"adolescent",season:"winter",
      cond:{moodMin:15,moodMax:95,healthMin:28,ageMin:39},
      effects:{health:-2,health:8,xp:6},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0610",cat:"mutation",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:3,moodMax:77,healthMin:8,ageMin:75},
      effects:{discipline:7,mood:9,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0611",cat:"season",weight:6,minStage:"elder",season:"spring",
      cond:{moodMin:37,moodMax:80,healthMin:35,ageMin:13},
      effects:{bond:4,energy:5,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0612",cat:"discovery",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:31,moodMax:99,healthMin:7,ageMin:73},
      effects:{satiety:4,satiety:-2,xp:9},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0613",cat:"weather",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:20,moodMax:96,healthMin:43,ageMin:69},
      effects:{strength:10,curiosity:0,xp:9},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0614",cat:"visitor",weight:7,minStage:"juvenile",season:"winter",
      cond:{moodMin:2,moodMax:75,healthMin:15,ageMin:106},
      effects:{mood:-1,discipline:3,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0615",cat:"dream-echo",weight:5,minStage:"adolescent",season:"any",
      cond:{moodMin:30,moodMax:78,healthMin:36,ageMin:111},
      effects:{creativity:-1,creativity:2,xp:3},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0616",cat:"ecosystem",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:15,moodMax:70,healthMin:37,ageMin:47},
      effects:{hygiene:-5,agility:-3,xp:6},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0617",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:37,moodMax:97,healthMin:40,ageMin:102},
      effects:{curiosity:9,strength:0,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0618",cat:"mischief",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:4,moodMax:84,healthMin:8,ageMin:102},
      effects:{intelligence:-8,intelligence:5,xp:5},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0619",cat:"illness-onset",weight:10,minStage:"hatchling",season:"winter",
      cond:{moodMin:10,moodMax:76,healthMin:23,ageMin:18},
      effects:{energy:-5,bond:6,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0620",cat:"gift",weight:5,minStage:"juvenile",season:"any",
      cond:{moodMin:28,moodMax:95,healthMin:48,ageMin:101},
      effects:{agility:-4,hygiene:10,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0621",cat:"memory",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:14,moodMax:65,healthMin:5,ageMin:52},
      effects:{health:8,health:-2,xp:11},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0622",cat:"mutation",weight:6,minStage:"adult",season:"summer",
      cond:{moodMin:16,moodMax:73,healthMin:11,ageMin:30},
      effects:{discipline:11,mood:5,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0623",cat:"season",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:0,moodMax:67,healthMin:49,ageMin:118},
      effects:{bond:10,energy:1,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0624",cat:"discovery",weight:3,minStage:"egg",season:"winter",
      cond:{moodMin:27,moodMax:77,healthMin:3,ageMin:83},
      effects:{satiety:10,satiety:6,xp:3},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0625",cat:"weather",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:1,moodMax:62,healthMin:12,ageMin:11},
      effects:{strength:6,curiosity:-5,xp:11},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0626",cat:"visitor",weight:2,minStage:"juvenile",season:"spring",
      cond:{moodMin:39,moodMax:93,healthMin:19,ageMin:68},
      effects:{mood:-2,discipline:10,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0627",cat:"dream-echo",weight:4,minStage:"adolescent",season:"summer",
      cond:{moodMin:24,moodMax:82,healthMin:10,ageMin:58},
      effects:{creativity:8,creativity:7,xp:4},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0628",cat:"ecosystem",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:7,moodMax:92,healthMin:48,ageMin:2},
      effects:{hygiene:8,agility:-5,xp:3},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0629",cat:"milestone",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:32,moodMax:93,healthMin:7,ageMin:78},
      effects:{curiosity:12,strength:-5,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0630",cat:"mischief",weight:9,minStage:"egg",season:"any",
      cond:{moodMin:35,moodMax:74,healthMin:2,ageMin:119},
      effects:{intelligence:2,intelligence:-6,xp:4},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0631",cat:"illness-onset",weight:10,minStage:"hatchling",season:"spring",
      cond:{moodMin:35,moodMax:80,healthMin:8,ageMin:43},
      effects:{energy:8,bond:-1,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0632",cat:"gift",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:31,moodMax:73,healthMin:14,ageMin:92},
      effects:{agility:4,hygiene:-6,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0633",cat:"memory",weight:7,minStage:"adolescent",season:"autumn",
      cond:{moodMin:2,moodMax:95,healthMin:48,ageMin:88},
      effects:{health:-2,health:-5,xp:0},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0634",cat:"mutation",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:9,moodMax:61,healthMin:1,ageMin:112},
      effects:{discipline:4,mood:4,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0635",cat:"season",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:36,moodMax:92,healthMin:26,ageMin:70},
      effects:{bond:12,energy:6,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0636",cat:"discovery",weight:7,minStage:"egg",season:"spring",
      cond:{moodMin:10,moodMax:98,healthMin:32,ageMin:110},
      effects:{satiety:5,satiety:1,xp:9},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0637",cat:"weather",weight:6,minStage:"hatchling",season:"summer",
      cond:{moodMin:16,moodMax:97,healthMin:14,ageMin:55},
      effects:{strength:0,curiosity:-5,xp:9},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0638",cat:"visitor",weight:1,minStage:"juvenile",season:"autumn",
      cond:{moodMin:39,moodMax:89,healthMin:11,ageMin:90},
      effects:{mood:4,discipline:10,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0639",cat:"dream-echo",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:12,moodMax:92,healthMin:34,ageMin:7},
      effects:{creativity:-2,creativity:-2,xp:9},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0640",cat:"ecosystem",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:23,moodMax:76,healthMin:14,ageMin:80},
      effects:{hygiene:0,agility:7,xp:0},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0641",cat:"milestone",weight:9,minStage:"elder",season:"spring",
      cond:{moodMin:1,moodMax:77,healthMin:29,ageMin:45},
      effects:{curiosity:-6,strength:2,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0642",cat:"mischief",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:31,moodMax:60,healthMin:21,ageMin:36},
      effects:{intelligence:8,intelligence:2,xp:3},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0643",cat:"illness-onset",weight:7,minStage:"hatchling",season:"autumn",
      cond:{moodMin:22,moodMax:79,healthMin:45,ageMin:105},
      effects:{energy:-7,bond:-5,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0644",cat:"gift",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:15,moodMax:75,healthMin:44,ageMin:106},
      effects:{agility:-2,hygiene:4,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0645",cat:"memory",weight:5,minStage:"adolescent",season:"any",
      cond:{moodMin:32,moodMax:90,healthMin:39,ageMin:48},
      effects:{health:3,health:-3,xp:9},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0646",cat:"mutation",weight:4,minStage:"adult",season:"spring",
      cond:{moodMin:1,moodMax:92,healthMin:37,ageMin:44},
      effects:{discipline:10,mood:-6,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0647",cat:"season",weight:7,minStage:"elder",season:"summer",
      cond:{moodMin:39,moodMax:85,healthMin:11,ageMin:86},
      effects:{bond:-8,energy:8,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0648",cat:"discovery",weight:9,minStage:"egg",season:"autumn",
      cond:{moodMin:17,moodMax:70,healthMin:43,ageMin:33},
      effects:{satiety:7,satiety:6,xp:8},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0649",cat:"weather",weight:5,minStage:"hatchling",season:"winter",
      cond:{moodMin:33,moodMax:60,healthMin:43,ageMin:105},
      effects:{strength:-2,curiosity:3,xp:8},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0650",cat:"visitor",weight:8,minStage:"juvenile",season:"any",
      cond:{moodMin:0,moodMax:76,healthMin:6,ageMin:8},
      effects:{mood:-3,discipline:9,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0651",cat:"dream-echo",weight:10,minStage:"adolescent",season:"spring",
      cond:{moodMin:12,moodMax:95,healthMin:48,ageMin:107},
      effects:{creativity:-6,creativity:-2,xp:2},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0652",cat:"ecosystem",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:0,moodMax:79,healthMin:10,ageMin:111},
      effects:{hygiene:12,agility:-3,xp:6},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0653",cat:"milestone",weight:2,minStage:"elder",season:"autumn",
      cond:{moodMin:3,moodMax:66,healthMin:13,ageMin:110},
      effects:{curiosity:-6,strength:-4,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0654",cat:"mischief",weight:7,minStage:"egg",season:"winter",
      cond:{moodMin:11,moodMax:94,healthMin:35,ageMin:103},
      effects:{intelligence:-2,intelligence:10,xp:2},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0655",cat:"illness-onset",weight:6,minStage:"hatchling",season:"any",
      cond:{moodMin:18,moodMax:64,healthMin:6,ageMin:26},
      effects:{energy:9,bond:6,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0656",cat:"gift",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:24,moodMax:60,healthMin:20,ageMin:62},
      effects:{agility:1,hygiene:3,xp:10},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0657",cat:"memory",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:37,moodMax:83,healthMin:0,ageMin:66},
      effects:{health:1,health:-3,xp:0},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0658",cat:"mutation",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:23,moodMax:86,healthMin:42,ageMin:116},
      effects:{discipline:-2,mood:7,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0659",cat:"season",weight:3,minStage:"elder",season:"winter",
      cond:{moodMin:8,moodMax:94,healthMin:34,ageMin:8},
      effects:{bond:10,energy:2,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0660",cat:"discovery",weight:7,minStage:"egg",season:"any",
      cond:{moodMin:29,moodMax:91,healthMin:40,ageMin:72},
      effects:{satiety:-1,satiety:10,xp:3},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0661",cat:"weather",weight:6,minStage:"hatchling",season:"spring",
      cond:{moodMin:24,moodMax:62,healthMin:4,ageMin:28},
      effects:{strength:10,curiosity:5,xp:8},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0662",cat:"visitor",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:31,moodMax:61,healthMin:8,ageMin:18},
      effects:{mood:9,discipline:-1,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0663",cat:"dream-echo",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:18,moodMax:91,healthMin:49,ageMin:30},
      effects:{creativity:6,creativity:-3,xp:1},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0664",cat:"ecosystem",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:21,moodMax:86,healthMin:41,ageMin:82},
      effects:{hygiene:0,agility:2,xp:0},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0665",cat:"milestone",weight:4,minStage:"elder",season:"any",
      cond:{moodMin:25,moodMax:99,healthMin:19,ageMin:39},
      effects:{curiosity:-8,strength:6,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0666",cat:"mischief",weight:8,minStage:"egg",season:"spring",
      cond:{moodMin:26,moodMax:79,healthMin:35,ageMin:81},
      effects:{intelligence:7,intelligence:3,xp:11},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0667",cat:"illness-onset",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:6,moodMax:95,healthMin:17,ageMin:96},
      effects:{energy:-5,bond:6,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0668",cat:"gift",weight:10,minStage:"juvenile",season:"autumn",
      cond:{moodMin:30,moodMax:74,healthMin:24,ageMin:53},
      effects:{agility:-1,hygiene:1,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0669",cat:"memory",weight:3,minStage:"adolescent",season:"winter",
      cond:{moodMin:18,moodMax:83,healthMin:43,ageMin:13},
      effects:{health:0,health:-2,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0670",cat:"mutation",weight:3,minStage:"adult",season:"any",
      cond:{moodMin:35,moodMax:69,healthMin:11,ageMin:116},
      effects:{discipline:4,mood:-5,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0671",cat:"season",weight:9,minStage:"elder",season:"spring",
      cond:{moodMin:12,moodMax:99,healthMin:23,ageMin:95},
      effects:{bond:10,energy:-4,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0672",cat:"discovery",weight:4,minStage:"egg",season:"summer",
      cond:{moodMin:24,moodMax:75,healthMin:42,ageMin:95},
      effects:{satiety:-3,satiety:1,xp:3},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0673",cat:"weather",weight:7,minStage:"hatchling",season:"autumn",
      cond:{moodMin:28,moodMax:60,healthMin:24,ageMin:66},
      effects:{strength:3,curiosity:2,xp:0},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0674",cat:"visitor",weight:2,minStage:"juvenile",season:"winter",
      cond:{moodMin:22,moodMax:63,healthMin:45,ageMin:43},
      effects:{mood:5,discipline:2,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0675",cat:"dream-echo",weight:5,minStage:"adolescent",season:"any",
      cond:{moodMin:8,moodMax:89,healthMin:26,ageMin:71},
      effects:{creativity:0,creativity:1,xp:8},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0676",cat:"ecosystem",weight:9,minStage:"adult",season:"spring",
      cond:{moodMin:3,moodMax:90,healthMin:42,ageMin:62},
      effects:{hygiene:2,agility:-3,xp:6},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0677",cat:"milestone",weight:4,minStage:"elder",season:"summer",
      cond:{moodMin:20,moodMax:62,healthMin:10,ageMin:13},
      effects:{curiosity:-7,strength:1,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0678",cat:"mischief",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:26,moodMax:64,healthMin:28,ageMin:18},
      effects:{intelligence:-7,intelligence:-2,xp:1},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0679",cat:"illness-onset",weight:2,minStage:"hatchling",season:"winter",
      cond:{moodMin:3,moodMax:86,healthMin:14,ageMin:111},
      effects:{energy:0,bond:8,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0680",cat:"gift",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:10,moodMax:66,healthMin:35,ageMin:78},
      effects:{agility:4,hygiene:7,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0681",cat:"memory",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:3,moodMax:68,healthMin:26,ageMin:0},
      effects:{health:2,health:3,xp:9},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0682",cat:"mutation",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:38,moodMax:60,healthMin:19,ageMin:84},
      effects:{discipline:-2,mood:-3,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0683",cat:"season",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:22,moodMax:74,healthMin:22,ageMin:15},
      effects:{bond:7,energy:-6,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0684",cat:"discovery",weight:9,minStage:"egg",season:"winter",
      cond:{moodMin:27,moodMax:93,healthMin:9,ageMin:43},
      effects:{satiety:8,satiety:-2,xp:11},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0685",cat:"weather",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:6,moodMax:72,healthMin:47,ageMin:16},
      effects:{strength:1,curiosity:9,xp:1},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0686",cat:"visitor",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:28,moodMax:79,healthMin:29,ageMin:6},
      effects:{mood:-7,discipline:-5,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0687",cat:"dream-echo",weight:3,minStage:"adolescent",season:"summer",
      cond:{moodMin:27,moodMax:89,healthMin:31,ageMin:62},
      effects:{creativity:-5,creativity:-4,xp:6},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0688",cat:"ecosystem",weight:3,minStage:"adult",season:"autumn",
      cond:{moodMin:27,moodMax:67,healthMin:38,ageMin:65},
      effects:{hygiene:-2,agility:5,xp:5},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0689",cat:"milestone",weight:8,minStage:"elder",season:"winter",
      cond:{moodMin:23,moodMax:89,healthMin:32,ageMin:24},
      effects:{curiosity:4,strength:0,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0690",cat:"mischief",weight:2,minStage:"egg",season:"any",
      cond:{moodMin:38,moodMax:67,healthMin:14,ageMin:58},
      effects:{intelligence:0,intelligence:3,xp:8},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0691",cat:"illness-onset",weight:4,minStage:"hatchling",season:"spring",
      cond:{moodMin:36,moodMax:76,healthMin:10,ageMin:2},
      effects:{energy:11,bond:-4,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0692",cat:"gift",weight:2,minStage:"juvenile",season:"summer",
      cond:{moodMin:18,moodMax:79,healthMin:47,ageMin:108},
      effects:{agility:3,hygiene:8,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0693",cat:"memory",weight:4,minStage:"adolescent",season:"autumn",
      cond:{moodMin:26,moodMax:67,healthMin:22,ageMin:22},
      effects:{health:-2,health:2,xp:6},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0694",cat:"mutation",weight:4,minStage:"adult",season:"winter",
      cond:{moodMin:21,moodMax:73,healthMin:36,ageMin:2},
      effects:{discipline:-1,mood:5,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0695",cat:"season",weight:6,minStage:"elder",season:"any",
      cond:{moodMin:22,moodMax:81,healthMin:11,ageMin:40},
      effects:{bond:12,energy:8,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0696",cat:"discovery",weight:7,minStage:"egg",season:"spring",
      cond:{moodMin:36,moodMax:70,healthMin:5,ageMin:82},
      effects:{satiety:3,satiety:10,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0697",cat:"weather",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:34,moodMax:74,healthMin:22,ageMin:71},
      effects:{strength:-2,curiosity:-3,xp:2},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0698",cat:"visitor",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:17,moodMax:82,healthMin:33,ageMin:53},
      effects:{mood:-8,discipline:-4,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0699",cat:"dream-echo",weight:1,minStage:"adolescent",season:"winter",
      cond:{moodMin:6,moodMax:89,healthMin:16,ageMin:57},
      effects:{creativity:-7,creativity:0,xp:6},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0700",cat:"ecosystem",weight:7,minStage:"adult",season:"any",
      cond:{moodMin:6,moodMax:91,healthMin:7,ageMin:89},
      effects:{hygiene:0,agility:-5,xp:9},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0701",cat:"milestone",weight:3,minStage:"elder",season:"spring",
      cond:{moodMin:38,moodMax:75,healthMin:30,ageMin:91},
      effects:{curiosity:1,strength:-3,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0702",cat:"mischief",weight:4,minStage:"egg",season:"summer",
      cond:{moodMin:15,moodMax:89,healthMin:28,ageMin:61},
      effects:{intelligence:5,intelligence:2,xp:0},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0703",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:12,moodMax:68,healthMin:35,ageMin:69},
      effects:{energy:11,bond:-2,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0704",cat:"gift",weight:7,minStage:"juvenile",season:"winter",
      cond:{moodMin:17,moodMax:77,healthMin:32,ageMin:78},
      effects:{agility:9,hygiene:5,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0705",cat:"memory",weight:8,minStage:"adolescent",season:"any",
      cond:{moodMin:39,moodMax:75,healthMin:27,ageMin:29},
      effects:{health:3,health:-2,xp:3},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0706",cat:"mutation",weight:5,minStage:"adult",season:"spring",
      cond:{moodMin:21,moodMax:85,healthMin:26,ageMin:36},
      effects:{discipline:0,mood:3,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0707",cat:"season",weight:7,minStage:"elder",season:"summer",
      cond:{moodMin:32,moodMax:60,healthMin:38,ageMin:26},
      effects:{bond:-4,energy:-4,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0708",cat:"discovery",weight:10,minStage:"egg",season:"autumn",
      cond:{moodMin:28,moodMax:76,healthMin:34,ageMin:11},
      effects:{satiety:7,satiety:2,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0709",cat:"weather",weight:5,minStage:"hatchling",season:"winter",
      cond:{moodMin:34,moodMax:62,healthMin:44,ageMin:7},
      effects:{strength:9,curiosity:-6,xp:11},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0710",cat:"visitor",weight:2,minStage:"juvenile",season:"any",
      cond:{moodMin:20,moodMax:93,healthMin:4,ageMin:24},
      effects:{mood:-1,discipline:3,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0711",cat:"dream-echo",weight:3,minStage:"adolescent",season:"spring",
      cond:{moodMin:37,moodMax:92,healthMin:1,ageMin:104},
      effects:{creativity:-8,creativity:0,xp:0},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0712",cat:"ecosystem",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:1,moodMax:76,healthMin:4,ageMin:71},
      effects:{hygiene:9,agility:-6,xp:4},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0713",cat:"milestone",weight:3,minStage:"elder",season:"autumn",
      cond:{moodMin:32,moodMax:68,healthMin:25,ageMin:16},
      effects:{curiosity:3,strength:8,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0714",cat:"mischief",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:12,moodMax:71,healthMin:36,ageMin:93},
      effects:{intelligence:12,intelligence:0,xp:4},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0715",cat:"illness-onset",weight:9,minStage:"hatchling",season:"any",
      cond:{moodMin:20,moodMax:93,healthMin:45,ageMin:71},
      effects:{energy:-5,bond:9,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0716",cat:"gift",weight:4,minStage:"juvenile",season:"spring",
      cond:{moodMin:36,moodMax:71,healthMin:23,ageMin:58},
      effects:{agility:3,hygiene:7,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0717",cat:"memory",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:4,moodMax:77,healthMin:45,ageMin:110},
      effects:{health:-7,health:-4,xp:4},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0718",cat:"mutation",weight:7,minStage:"adult",season:"autumn",
      cond:{moodMin:17,moodMax:77,healthMin:35,ageMin:91},
      effects:{discipline:-7,mood:-3,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0719",cat:"season",weight:7,minStage:"elder",season:"winter",
      cond:{moodMin:6,moodMax:88,healthMin:20,ageMin:1},
      effects:{bond:9,energy:-2,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0720",cat:"discovery",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:13,moodMax:93,healthMin:31,ageMin:9},
      effects:{satiety:8,satiety:8,xp:7},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0721",cat:"weather",weight:8,minStage:"hatchling",season:"spring",
      cond:{moodMin:13,moodMax:65,healthMin:26,ageMin:38},
      effects:{strength:5,curiosity:7,xp:1},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0722",cat:"visitor",weight:10,minStage:"juvenile",season:"summer",
      cond:{moodMin:2,moodMax:86,healthMin:48,ageMin:107},
      effects:{mood:5,discipline:-2,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0723",cat:"dream-echo",weight:1,minStage:"adolescent",season:"autumn",
      cond:{moodMin:3,moodMax:69,healthMin:45,ageMin:102},
      effects:{creativity:-5,creativity:6,xp:9},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0724",cat:"ecosystem",weight:9,minStage:"adult",season:"winter",
      cond:{moodMin:2,moodMax:71,healthMin:38,ageMin:14},
      effects:{hygiene:-1,agility:0,xp:0},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0725",cat:"milestone",weight:4,minStage:"elder",season:"any",
      cond:{moodMin:35,moodMax:74,healthMin:1,ageMin:90},
      effects:{curiosity:-8,strength:-4,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0726",cat:"mischief",weight:1,minStage:"egg",season:"spring",
      cond:{moodMin:24,moodMax:96,healthMin:41,ageMin:114},
      effects:{intelligence:11,intelligence:9,xp:4},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0727",cat:"illness-onset",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:21,moodMax:73,healthMin:47,ageMin:48},
      effects:{energy:2,bond:-4,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0728",cat:"gift",weight:7,minStage:"juvenile",season:"autumn",
      cond:{moodMin:1,moodMax:69,healthMin:12,ageMin:21},
      effects:{agility:2,hygiene:8,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0729",cat:"memory",weight:9,minStage:"adolescent",season:"winter",
      cond:{moodMin:5,moodMax:88,healthMin:46,ageMin:94},
      effects:{health:-2,health:2,xp:7},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0730",cat:"mutation",weight:4,minStage:"adult",season:"any",
      cond:{moodMin:0,moodMax:90,healthMin:33,ageMin:52},
      effects:{discipline:0,mood:-5,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0731",cat:"season",weight:9,minStage:"elder",season:"spring",
      cond:{moodMin:37,moodMax:87,healthMin:45,ageMin:1},
      effects:{bond:3,energy:9,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0732",cat:"discovery",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:4,moodMax:99,healthMin:44,ageMin:88},
      effects:{satiety:6,satiety:10,xp:1},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0733",cat:"weather",weight:7,minStage:"hatchling",season:"autumn",
      cond:{moodMin:31,moodMax:90,healthMin:15,ageMin:84},
      effects:{strength:8,curiosity:-1,xp:5},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0734",cat:"visitor",weight:4,minStage:"juvenile",season:"winter",
      cond:{moodMin:17,moodMax:86,healthMin:22,ageMin:94},
      effects:{mood:-6,discipline:1,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0735",cat:"dream-echo",weight:2,minStage:"adolescent",season:"any",
      cond:{moodMin:36,moodMax:92,healthMin:8,ageMin:38},
      effects:{creativity:4,creativity:5,xp:0},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0736",cat:"ecosystem",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:0,moodMax:68,healthMin:4,ageMin:46},
      effects:{hygiene:-7,agility:9,xp:0},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0737",cat:"milestone",weight:2,minStage:"elder",season:"summer",
      cond:{moodMin:22,moodMax:74,healthMin:29,ageMin:76},
      effects:{curiosity:11,strength:10,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0738",cat:"mischief",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:18,moodMax:84,healthMin:29,ageMin:39},
      effects:{intelligence:8,intelligence:5,xp:2},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0739",cat:"illness-onset",weight:6,minStage:"hatchling",season:"winter",
      cond:{moodMin:20,moodMax:78,healthMin:2,ageMin:58},
      effects:{energy:-2,bond:10,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0740",cat:"gift",weight:1,minStage:"juvenile",season:"any",
      cond:{moodMin:28,moodMax:90,healthMin:15,ageMin:10},
      effects:{agility:12,hygiene:7,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0741",cat:"memory",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:35,moodMax:76,healthMin:32,ageMin:16},
      effects:{health:-2,health:-1,xp:1},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0742",cat:"mutation",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:26,moodMax:99,healthMin:48,ageMin:29},
      effects:{discipline:-6,mood:1,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0743",cat:"season",weight:10,minStage:"elder",season:"autumn",
      cond:{moodMin:22,moodMax:96,healthMin:5,ageMin:95},
      effects:{bond:2,energy:-4,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0744",cat:"discovery",weight:2,minStage:"egg",season:"winter",
      cond:{moodMin:15,moodMax:98,healthMin:4,ageMin:70},
      effects:{satiety:12,satiety:2,xp:8},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0745",cat:"weather",weight:10,minStage:"hatchling",season:"any",
      cond:{moodMin:27,moodMax:91,healthMin:49,ageMin:98},
      effects:{strength:8,curiosity:3,xp:3},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0746",cat:"visitor",weight:8,minStage:"juvenile",season:"spring",
      cond:{moodMin:37,moodMax:90,healthMin:35,ageMin:34},
      effects:{mood:-7,discipline:3,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0747",cat:"dream-echo",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:32,moodMax:74,healthMin:34,ageMin:11},
      effects:{creativity:-4,creativity:6,xp:5},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0748",cat:"ecosystem",weight:3,minStage:"adult",season:"autumn",
      cond:{moodMin:37,moodMax:86,healthMin:19,ageMin:47},
      effects:{hygiene:-7,agility:5,xp:10},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0749",cat:"milestone",weight:1,minStage:"elder",season:"winter",
      cond:{moodMin:25,moodMax:79,healthMin:36,ageMin:62},
      effects:{curiosity:11,strength:3,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0750",cat:"mischief",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:20,moodMax:71,healthMin:18,ageMin:100},
      effects:{intelligence:4,intelligence:10,xp:11},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0751",cat:"illness-onset",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:6,moodMax:98,healthMin:30,ageMin:107},
      effects:{energy:2,bond:6,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0752",cat:"gift",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:18,moodMax:80,healthMin:6,ageMin:87},
      effects:{agility:10,hygiene:-5,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0753",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:29,moodMax:60,healthMin:43,ageMin:16},
      effects:{health:2,health:0,xp:3},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0754",cat:"mutation",weight:4,minStage:"adult",season:"winter",
      cond:{moodMin:11,moodMax:81,healthMin:33,ageMin:28},
      effects:{discipline:6,mood:8,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0755",cat:"season",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:33,moodMax:69,healthMin:35,ageMin:56},
      effects:{bond:-4,energy:-5,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0756",cat:"discovery",weight:4,minStage:"egg",season:"spring",
      cond:{moodMin:22,moodMax:64,healthMin:7,ageMin:110},
      effects:{satiety:4,satiety:3,xp:8},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0757",cat:"weather",weight:8,minStage:"hatchling",season:"summer",
      cond:{moodMin:11,moodMax:75,healthMin:24,ageMin:43},
      effects:{strength:8,curiosity:1,xp:8},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0758",cat:"visitor",weight:4,minStage:"juvenile",season:"autumn",
      cond:{moodMin:23,moodMax:98,healthMin:14,ageMin:112},
      effects:{mood:-2,discipline:-3,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0759",cat:"dream-echo",weight:7,minStage:"adolescent",season:"winter",
      cond:{moodMin:7,moodMax:80,healthMin:37,ageMin:54},
      effects:{creativity:3,creativity:4,xp:8},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0760",cat:"ecosystem",weight:10,minStage:"adult",season:"any",
      cond:{moodMin:27,moodMax:67,healthMin:22,ageMin:95},
      effects:{hygiene:-5,agility:6,xp:7},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0761",cat:"milestone",weight:2,minStage:"elder",season:"spring",
      cond:{moodMin:16,moodMax:76,healthMin:20,ageMin:115},
      effects:{curiosity:-2,strength:9,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0762",cat:"mischief",weight:2,minStage:"egg",season:"summer",
      cond:{moodMin:34,moodMax:72,healthMin:35,ageMin:48},
      effects:{intelligence:-5,intelligence:-4,xp:2},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0763",cat:"illness-onset",weight:8,minStage:"hatchling",season:"autumn",
      cond:{moodMin:22,moodMax:99,healthMin:32,ageMin:74},
      effects:{energy:9,bond:-5,xp:1},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0764",cat:"gift",weight:10,minStage:"juvenile",season:"winter",
      cond:{moodMin:6,moodMax:89,healthMin:47,ageMin:64},
      effects:{agility:0,hygiene:9,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0765",cat:"memory",weight:7,minStage:"adolescent",season:"any",
      cond:{moodMin:21,moodMax:76,healthMin:22,ageMin:37},
      effects:{health:12,health:4,xp:9},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0766",cat:"mutation",weight:4,minStage:"adult",season:"spring",
      cond:{moodMin:25,moodMax:72,healthMin:30,ageMin:45},
      effects:{discipline:-3,mood:6,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0767",cat:"season",weight:7,minStage:"elder",season:"summer",
      cond:{moodMin:18,moodMax:70,healthMin:22,ageMin:58},
      effects:{bond:-6,energy:4,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0768",cat:"discovery",weight:6,minStage:"egg",season:"autumn",
      cond:{moodMin:2,moodMax:98,healthMin:32,ageMin:74},
      effects:{satiety:-3,satiety:8,xp:11},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0769",cat:"weather",weight:9,minStage:"hatchling",season:"winter",
      cond:{moodMin:23,moodMax:68,healthMin:32,ageMin:86},
      effects:{strength:1,curiosity:-2,xp:2},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0770",cat:"visitor",weight:8,minStage:"juvenile",season:"any",
      cond:{moodMin:1,moodMax:89,healthMin:48,ageMin:52},
      effects:{mood:-7,discipline:1,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0771",cat:"dream-echo",weight:10,minStage:"adolescent",season:"spring",
      cond:{moodMin:10,moodMax:78,healthMin:35,ageMin:105},
      effects:{creativity:0,creativity:9,xp:0},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0772",cat:"ecosystem",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:39,moodMax:80,healthMin:25,ageMin:24},
      effects:{hygiene:5,agility:0,xp:8},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0773",cat:"milestone",weight:2,minStage:"elder",season:"autumn",
      cond:{moodMin:33,moodMax:86,healthMin:16,ageMin:37},
      effects:{curiosity:9,strength:6,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0774",cat:"mischief",weight:4,minStage:"egg",season:"winter",
      cond:{moodMin:22,moodMax:69,healthMin:12,ageMin:2},
      effects:{intelligence:-7,intelligence:2,xp:4},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0775",cat:"illness-onset",weight:7,minStage:"hatchling",season:"any",
      cond:{moodMin:2,moodMax:65,healthMin:12,ageMin:9},
      effects:{energy:10,bond:3,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0776",cat:"gift",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:36,moodMax:84,healthMin:27,ageMin:38},
      effects:{agility:6,hygiene:9,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0777",cat:"memory",weight:1,minStage:"adolescent",season:"summer",
      cond:{moodMin:28,moodMax:62,healthMin:11,ageMin:100},
      effects:{health:3,health:6,xp:4},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0778",cat:"mutation",weight:4,minStage:"adult",season:"autumn",
      cond:{moodMin:16,moodMax:99,healthMin:8,ageMin:86},
      effects:{discipline:-8,mood:0,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0779",cat:"season",weight:10,minStage:"elder",season:"winter",
      cond:{moodMin:35,moodMax:76,healthMin:38,ageMin:37},
      effects:{bond:0,energy:10,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0780",cat:"discovery",weight:6,minStage:"egg",season:"any",
      cond:{moodMin:15,moodMax:83,healthMin:17,ageMin:25},
      effects:{satiety:-1,satiety:6,xp:8},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0781",cat:"weather",weight:4,minStage:"hatchling",season:"spring",
      cond:{moodMin:21,moodMax:86,healthMin:34,ageMin:22},
      effects:{strength:-3,curiosity:6,xp:3},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0782",cat:"visitor",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:74,healthMin:6,ageMin:58},
      effects:{mood:9,discipline:0,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0783",cat:"dream-echo",weight:4,minStage:"adolescent",season:"autumn",
      cond:{moodMin:23,moodMax:63,healthMin:38,ageMin:55},
      effects:{creativity:0,creativity:-6,xp:3},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0784",cat:"ecosystem",weight:1,minStage:"adult",season:"winter",
      cond:{moodMin:35,moodMax:66,healthMin:25,ageMin:62},
      effects:{hygiene:-5,agility:0,xp:2},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0785",cat:"milestone",weight:2,minStage:"elder",season:"any",
      cond:{moodMin:18,moodMax:98,healthMin:48,ageMin:79},
      effects:{curiosity:6,strength:10,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0786",cat:"mischief",weight:3,minStage:"egg",season:"spring",
      cond:{moodMin:27,moodMax:76,healthMin:17,ageMin:4},
      effects:{intelligence:0,intelligence:-2,xp:6},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0787",cat:"illness-onset",weight:8,minStage:"hatchling",season:"summer",
      cond:{moodMin:13,moodMax:84,healthMin:6,ageMin:6},
      effects:{energy:8,bond:0,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0788",cat:"gift",weight:7,minStage:"juvenile",season:"autumn",
      cond:{moodMin:8,moodMax:63,healthMin:0,ageMin:37},
      effects:{agility:0,hygiene:3,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0789",cat:"memory",weight:9,minStage:"adolescent",season:"winter",
      cond:{moodMin:24,moodMax:83,healthMin:7,ageMin:50},
      effects:{health:1,health:6,xp:11},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0790",cat:"mutation",weight:10,minStage:"adult",season:"any",
      cond:{moodMin:32,moodMax:67,healthMin:49,ageMin:90},
      effects:{discipline:-1,mood:4,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0791",cat:"season",weight:7,minStage:"elder",season:"spring",
      cond:{moodMin:0,moodMax:72,healthMin:25,ageMin:57},
      effects:{bond:-1,energy:-3,xp:3},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0792",cat:"discovery",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:36,moodMax:87,healthMin:41,ageMin:15},
      effects:{satiety:-6,satiety:10,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0793",cat:"weather",weight:4,minStage:"hatchling",season:"autumn",
      cond:{moodMin:29,moodMax:71,healthMin:15,ageMin:84},
      effects:{strength:7,curiosity:6,xp:5},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0794",cat:"visitor",weight:7,minStage:"juvenile",season:"winter",
      cond:{moodMin:28,moodMax:70,healthMin:0,ageMin:42},
      effects:{mood:-5,discipline:3,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0795",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:11,moodMax:98,healthMin:10,ageMin:14},
      effects:{creativity:-1,creativity:5,xp:5},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0796",cat:"ecosystem",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:36,moodMax:79,healthMin:20,ageMin:51},
      effects:{hygiene:3,agility:-6,xp:3},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0797",cat:"milestone",weight:5,minStage:"elder",season:"summer",
      cond:{moodMin:29,moodMax:92,healthMin:43,ageMin:58},
      effects:{curiosity:5,strength:-6,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0798",cat:"mischief",weight:6,minStage:"egg",season:"autumn",
      cond:{moodMin:36,moodMax:75,healthMin:38,ageMin:82},
      effects:{intelligence:11,intelligence:9,xp:2},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0799",cat:"illness-onset",weight:10,minStage:"hatchling",season:"winter",
      cond:{moodMin:34,moodMax:81,healthMin:26,ageMin:11},
      effects:{energy:4,bond:3,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0800",cat:"gift",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:39,moodMax:96,healthMin:3,ageMin:111},
      effects:{agility:-2,hygiene:-2,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0801",cat:"memory",weight:10,minStage:"adolescent",season:"spring",
      cond:{moodMin:7,moodMax:91,healthMin:1,ageMin:65},
      effects:{health:-3,health:1,xp:2},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0802",cat:"mutation",weight:8,minStage:"adult",season:"summer",
      cond:{moodMin:23,moodMax:76,healthMin:33,ageMin:35},
      effects:{discipline:9,mood:4,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0803",cat:"season",weight:7,minStage:"elder",season:"autumn",
      cond:{moodMin:14,moodMax:61,healthMin:27,ageMin:15},
      effects:{bond:-3,energy:5,xp:10},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0804",cat:"discovery",weight:5,minStage:"egg",season:"winter",
      cond:{moodMin:6,moodMax:85,healthMin:39,ageMin:76},
      effects:{satiety:-3,satiety:-5,xp:8},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0805",cat:"weather",weight:9,minStage:"hatchling",season:"any",
      cond:{moodMin:15,moodMax:82,healthMin:18,ageMin:57},
      effects:{strength:-3,curiosity:5,xp:1},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0806",cat:"visitor",weight:1,minStage:"juvenile",season:"spring",
      cond:{moodMin:23,moodMax:76,healthMin:43,ageMin:60},
      effects:{mood:12,discipline:1,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0807",cat:"dream-echo",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:38,moodMax:69,healthMin:14,ageMin:105},
      effects:{creativity:-3,creativity:0,xp:1},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0808",cat:"ecosystem",weight:7,minStage:"adult",season:"autumn",
      cond:{moodMin:19,moodMax:70,healthMin:46,ageMin:115},
      effects:{hygiene:10,agility:-3,xp:4},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0809",cat:"milestone",weight:4,minStage:"elder",season:"winter",
      cond:{moodMin:13,moodMax:71,healthMin:14,ageMin:84},
      effects:{curiosity:-4,strength:-3,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0810",cat:"mischief",weight:3,minStage:"egg",season:"any",
      cond:{moodMin:29,moodMax:89,healthMin:29,ageMin:6},
      effects:{intelligence:5,intelligence:10,xp:3},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0811",cat:"illness-onset",weight:4,minStage:"hatchling",season:"spring",
      cond:{moodMin:15,moodMax:71,healthMin:23,ageMin:5},
      effects:{energy:12,bond:1,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0812",cat:"gift",weight:8,minStage:"juvenile",season:"summer",
      cond:{moodMin:19,moodMax:72,healthMin:9,ageMin:8},
      effects:{agility:-7,hygiene:-4,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0813",cat:"memory",weight:8,minStage:"adolescent",season:"autumn",
      cond:{moodMin:35,moodMax:83,healthMin:38,ageMin:13},
      effects:{health:2,health:-4,xp:1},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0814",cat:"mutation",weight:6,minStage:"adult",season:"winter",
      cond:{moodMin:18,moodMax:66,healthMin:22,ageMin:21},
      effects:{discipline:-3,mood:5,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0815",cat:"season",weight:4,minStage:"elder",season:"any",
      cond:{moodMin:23,moodMax:63,healthMin:25,ageMin:21},
      effects:{bond:7,energy:6,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0816",cat:"discovery",weight:7,minStage:"egg",season:"spring",
      cond:{moodMin:22,moodMax:75,healthMin:19,ageMin:31},
      effects:{satiety:-3,satiety:-6,xp:7},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0817",cat:"weather",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:36,moodMax:80,healthMin:45,ageMin:17},
      effects:{strength:11,curiosity:3,xp:8},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0818",cat:"visitor",weight:2,minStage:"juvenile",season:"autumn",
      cond:{moodMin:33,moodMax:78,healthMin:38,ageMin:78},
      effects:{mood:3,discipline:4,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0819",cat:"dream-echo",weight:7,minStage:"adolescent",season:"winter",
      cond:{moodMin:32,moodMax:80,healthMin:11,ageMin:35},
      effects:{creativity:11,creativity:8,xp:9},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0820",cat:"ecosystem",weight:8,minStage:"adult",season:"any",
      cond:{moodMin:37,moodMax:65,healthMin:37,ageMin:108},
      effects:{hygiene:8,agility:5,xp:7},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0821",cat:"milestone",weight:5,minStage:"elder",season:"spring",
      cond:{moodMin:15,moodMax:75,healthMin:43,ageMin:6},
      effects:{curiosity:6,strength:-3,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0822",cat:"mischief",weight:4,minStage:"egg",season:"summer",
      cond:{moodMin:8,moodMax:89,healthMin:22,ageMin:33},
      effects:{intelligence:0,intelligence:0,xp:10},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0823",cat:"illness-onset",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:21,moodMax:76,healthMin:46,ageMin:26},
      effects:{energy:-6,bond:2,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0824",cat:"gift",weight:5,minStage:"juvenile",season:"winter",
      cond:{moodMin:0,moodMax:83,healthMin:27,ageMin:112},
      effects:{agility:6,hygiene:0,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0825",cat:"memory",weight:1,minStage:"adolescent",season:"any",
      cond:{moodMin:1,moodMax:98,healthMin:21,ageMin:15},
      effects:{health:12,health:-5,xp:8},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0826",cat:"mutation",weight:5,minStage:"adult",season:"spring",
      cond:{moodMin:23,moodMax:74,healthMin:16,ageMin:81},
      effects:{discipline:-6,mood:0,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0827",cat:"season",weight:4,minStage:"elder",season:"summer",
      cond:{moodMin:8,moodMax:92,healthMin:10,ageMin:103},
      effects:{bond:-2,energy:1,xp:10},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0828",cat:"discovery",weight:10,minStage:"egg",season:"autumn",
      cond:{moodMin:17,moodMax:64,healthMin:44,ageMin:100},
      effects:{satiety:1,satiety:4,xp:10},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0829",cat:"weather",weight:6,minStage:"hatchling",season:"winter",
      cond:{moodMin:35,moodMax:67,healthMin:25,ageMin:35},
      effects:{strength:-6,curiosity:4,xp:9},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0830",cat:"visitor",weight:7,minStage:"juvenile",season:"any",
      cond:{moodMin:25,moodMax:68,healthMin:25,ageMin:24},
      effects:{mood:8,discipline:-5,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0831",cat:"dream-echo",weight:6,minStage:"adolescent",season:"spring",
      cond:{moodMin:5,moodMax:95,healthMin:20,ageMin:16},
      effects:{creativity:12,creativity:5,xp:8},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0832",cat:"ecosystem",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:26,moodMax:99,healthMin:9,ageMin:62},
      effects:{hygiene:9,agility:-5,xp:1},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0833",cat:"milestone",weight:10,minStage:"elder",season:"autumn",
      cond:{moodMin:36,moodMax:69,healthMin:43,ageMin:53},
      effects:{curiosity:-8,strength:4,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0834",cat:"mischief",weight:10,minStage:"egg",season:"winter",
      cond:{moodMin:18,moodMax:77,healthMin:30,ageMin:99},
      effects:{intelligence:9,intelligence:-4,xp:2},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0835",cat:"illness-onset",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:20,moodMax:76,healthMin:32,ageMin:64},
      effects:{energy:6,bond:9,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0836",cat:"gift",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:8,moodMax:61,healthMin:28,ageMin:24},
      effects:{agility:2,hygiene:2,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0837",cat:"memory",weight:10,minStage:"adolescent",season:"summer",
      cond:{moodMin:1,moodMax:68,healthMin:11,ageMin:92},
      effects:{health:0,health:0,xp:11},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0838",cat:"mutation",weight:9,minStage:"adult",season:"autumn",
      cond:{moodMin:21,moodMax:77,healthMin:1,ageMin:59},
      effects:{discipline:-2,mood:-5,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0839",cat:"season",weight:3,minStage:"elder",season:"winter",
      cond:{moodMin:15,moodMax:83,healthMin:22,ageMin:96},
      effects:{bond:12,energy:9,xp:10},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0840",cat:"discovery",weight:7,minStage:"egg",season:"any",
      cond:{moodMin:21,moodMax:70,healthMin:48,ageMin:10},
      effects:{satiety:4,satiety:-5,xp:3},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0841",cat:"weather",weight:7,minStage:"hatchling",season:"spring",
      cond:{moodMin:34,moodMax:76,healthMin:17,ageMin:95},
      effects:{strength:11,curiosity:6,xp:10},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0842",cat:"visitor",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:21,moodMax:89,healthMin:49,ageMin:65},
      effects:{mood:9,discipline:2,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0843",cat:"dream-echo",weight:2,minStage:"adolescent",season:"autumn",
      cond:{moodMin:26,moodMax:83,healthMin:19,ageMin:10},
      effects:{creativity:-8,creativity:-1,xp:8},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0844",cat:"ecosystem",weight:2,minStage:"adult",season:"winter",
      cond:{moodMin:8,moodMax:98,healthMin:37,ageMin:6},
      effects:{hygiene:0,agility:5,xp:0},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0845",cat:"milestone",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:31,moodMax:76,healthMin:45,ageMin:33},
      effects:{curiosity:-5,strength:-6,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0846",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:4,moodMax:84,healthMin:18,ageMin:59},
      effects:{intelligence:4,intelligence:5,xp:9},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0847",cat:"illness-onset",weight:7,minStage:"hatchling",season:"summer",
      cond:{moodMin:24,moodMax:99,healthMin:26,ageMin:31},
      effects:{energy:-2,bond:-1,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0848",cat:"gift",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:20,moodMax:80,healthMin:17,ageMin:48},
      effects:{agility:-5,hygiene:-3,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0849",cat:"memory",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:3,moodMax:99,healthMin:0,ageMin:93},
      effects:{health:10,health:4,xp:5},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0850",cat:"mutation",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:16,moodMax:71,healthMin:3,ageMin:117},
      effects:{discipline:-6,mood:-6,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0851",cat:"season",weight:6,minStage:"elder",season:"spring",
      cond:{moodMin:29,moodMax:68,healthMin:45,ageMin:37},
      effects:{bond:-5,energy:-4,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0852",cat:"discovery",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:25,moodMax:65,healthMin:41,ageMin:18},
      effects:{satiety:11,satiety:-5,xp:9},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0853",cat:"weather",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:0,moodMax:82,healthMin:45,ageMin:81},
      effects:{strength:12,curiosity:0,xp:0},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0854",cat:"visitor",weight:1,minStage:"juvenile",season:"winter",
      cond:{moodMin:33,moodMax:72,healthMin:43,ageMin:35},
      effects:{mood:10,discipline:-5,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0855",cat:"dream-echo",weight:8,minStage:"adolescent",season:"any",
      cond:{moodMin:24,moodMax:65,healthMin:24,ageMin:58},
      effects:{creativity:2,creativity:-4,xp:0},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0856",cat:"ecosystem",weight:9,minStage:"adult",season:"spring",
      cond:{moodMin:37,moodMax:93,healthMin:15,ageMin:117},
      effects:{hygiene:2,agility:7,xp:2},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0857",cat:"milestone",weight:4,minStage:"elder",season:"summer",
      cond:{moodMin:29,moodMax:67,healthMin:16,ageMin:89},
      effects:{curiosity:9,strength:2,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0858",cat:"mischief",weight:2,minStage:"egg",season:"autumn",
      cond:{moodMin:6,moodMax:94,healthMin:19,ageMin:3},
      effects:{intelligence:-1,intelligence:-5,xp:6},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0859",cat:"illness-onset",weight:6,minStage:"hatchling",season:"winter",
      cond:{moodMin:28,moodMax:79,healthMin:13,ageMin:27},
      effects:{energy:3,bond:-1,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0860",cat:"gift",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:20,moodMax:76,healthMin:27,ageMin:0},
      effects:{agility:0,hygiene:1,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0861",cat:"memory",weight:5,minStage:"adolescent",season:"spring",
      cond:{moodMin:20,moodMax:79,healthMin:1,ageMin:36},
      effects:{health:-2,health:6,xp:2},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0862",cat:"mutation",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:8,moodMax:90,healthMin:44,ageMin:85},
      effects:{discipline:9,mood:0,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0863",cat:"season",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:9,moodMax:77,healthMin:24,ageMin:53},
      effects:{bond:10,energy:0,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0864",cat:"discovery",weight:4,minStage:"egg",season:"winter",
      cond:{moodMin:38,moodMax:72,healthMin:14,ageMin:7},
      effects:{satiety:2,satiety:-4,xp:3},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0865",cat:"weather",weight:9,minStage:"hatchling",season:"any",
      cond:{moodMin:7,moodMax:62,healthMin:20,ageMin:80},
      effects:{strength:-2,curiosity:3,xp:7},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0866",cat:"visitor",weight:8,minStage:"juvenile",season:"spring",
      cond:{moodMin:13,moodMax:75,healthMin:3,ageMin:115},
      effects:{mood:-5,discipline:8,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0867",cat:"dream-echo",weight:7,minStage:"adolescent",season:"summer",
      cond:{moodMin:0,moodMax:60,healthMin:16,ageMin:12},
      effects:{creativity:-1,creativity:7,xp:5},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0868",cat:"ecosystem",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:5,moodMax:79,healthMin:41,ageMin:39},
      effects:{hygiene:7,agility:7,xp:6},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0869",cat:"milestone",weight:8,minStage:"elder",season:"winter",
      cond:{moodMin:27,moodMax:70,healthMin:28,ageMin:119},
      effects:{curiosity:-4,strength:9,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0870",cat:"mischief",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:31,moodMax:79,healthMin:34,ageMin:61},
      effects:{intelligence:12,intelligence:8,xp:10},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0871",cat:"illness-onset",weight:5,minStage:"hatchling",season:"spring",
      cond:{moodMin:23,moodMax:95,healthMin:25,ageMin:107},
      effects:{energy:4,bond:-4,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0872",cat:"gift",weight:3,minStage:"juvenile",season:"summer",
      cond:{moodMin:11,moodMax:77,healthMin:10,ageMin:46},
      effects:{agility:-3,hygiene:-5,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0873",cat:"memory",weight:1,minStage:"adolescent",season:"autumn",
      cond:{moodMin:10,moodMax:68,healthMin:23,ageMin:113},
      effects:{health:12,health:10,xp:2},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0874",cat:"mutation",weight:1,minStage:"adult",season:"winter",
      cond:{moodMin:16,moodMax:79,healthMin:6,ageMin:102},
      effects:{discipline:4,mood:2,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0875",cat:"season",weight:10,minStage:"elder",season:"any",
      cond:{moodMin:8,moodMax:99,healthMin:8,ageMin:4},
      effects:{bond:8,energy:10,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0876",cat:"discovery",weight:3,minStage:"egg",season:"spring",
      cond:{moodMin:22,moodMax:74,healthMin:29,ageMin:86},
      effects:{satiety:11,satiety:-1,xp:2},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0877",cat:"weather",weight:6,minStage:"hatchling",season:"summer",
      cond:{moodMin:13,moodMax:77,healthMin:29,ageMin:87},
      effects:{strength:10,curiosity:10,xp:3},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0878",cat:"visitor",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:28,moodMax:71,healthMin:34,ageMin:51},
      effects:{mood:0,discipline:-2,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0879",cat:"dream-echo",weight:6,minStage:"adolescent",season:"winter",
      cond:{moodMin:18,moodMax:95,healthMin:4,ageMin:112},
      effects:{creativity:0,creativity:-5,xp:7},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0880",cat:"ecosystem",weight:7,minStage:"adult",season:"any",
      cond:{moodMin:4,moodMax:88,healthMin:9,ageMin:8},
      effects:{hygiene:9,agility:-5,xp:8},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0881",cat:"milestone",weight:2,minStage:"elder",season:"spring",
      cond:{moodMin:18,moodMax:87,healthMin:45,ageMin:103},
      effects:{curiosity:0,strength:6,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0882",cat:"mischief",weight:1,minStage:"egg",season:"summer",
      cond:{moodMin:22,moodMax:71,healthMin:35,ageMin:110},
      effects:{intelligence:-2,intelligence:2,xp:4},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0883",cat:"illness-onset",weight:1,minStage:"hatchling",season:"autumn",
      cond:{moodMin:38,moodMax:70,healthMin:29,ageMin:10},
      effects:{energy:8,bond:0,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0884",cat:"gift",weight:10,minStage:"juvenile",season:"winter",
      cond:{moodMin:34,moodMax:73,healthMin:14,ageMin:117},
      effects:{agility:10,hygiene:5,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0885",cat:"memory",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:13,moodMax:91,healthMin:3,ageMin:112},
      effects:{health:-7,health:3,xp:0},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0886",cat:"mutation",weight:7,minStage:"adult",season:"spring",
      cond:{moodMin:2,moodMax:65,healthMin:8,ageMin:64},
      effects:{discipline:1,mood:8,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0887",cat:"season",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:36,moodMax:90,healthMin:44,ageMin:82},
      effects:{bond:-1,energy:-4,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0888",cat:"discovery",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:9,moodMax:63,healthMin:34,ageMin:18},
      effects:{satiety:7,satiety:9,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0889",cat:"weather",weight:6,minStage:"hatchling",season:"winter",
      cond:{moodMin:11,moodMax:70,healthMin:12,ageMin:78},
      effects:{strength:-7,curiosity:6,xp:10},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0890",cat:"visitor",weight:1,minStage:"juvenile",season:"any",
      cond:{moodMin:21,moodMax:79,healthMin:48,ageMin:16},
      effects:{mood:7,discipline:-4,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0891",cat:"dream-echo",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:27,moodMax:96,healthMin:9,ageMin:19},
      effects:{creativity:4,creativity:1,xp:5},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0892",cat:"ecosystem",weight:5,minStage:"adult",season:"summer",
      cond:{moodMin:29,moodMax:68,healthMin:5,ageMin:116},
      effects:{hygiene:-5,agility:-5,xp:10},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0893",cat:"milestone",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:32,moodMax:71,healthMin:27,ageMin:86},
      effects:{curiosity:-5,strength:7,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0894",cat:"mischief",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:2,moodMax:62,healthMin:32,ageMin:65},
      effects:{intelligence:-6,intelligence:1,xp:8},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0895",cat:"illness-onset",weight:2,minStage:"hatchling",season:"any",
      cond:{moodMin:22,moodMax:94,healthMin:10,ageMin:93},
      effects:{energy:8,bond:0,xp:1},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0896",cat:"gift",weight:3,minStage:"juvenile",season:"spring",
      cond:{moodMin:3,moodMax:95,healthMin:13,ageMin:105},
      effects:{agility:-3,hygiene:-5,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0897",cat:"memory",weight:2,minStage:"adolescent",season:"summer",
      cond:{moodMin:10,moodMax:81,healthMin:19,ageMin:92},
      effects:{health:-8,health:-2,xp:1},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0898",cat:"mutation",weight:1,minStage:"adult",season:"autumn",
      cond:{moodMin:6,moodMax:73,healthMin:43,ageMin:36},
      effects:{discipline:3,mood:-2,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0899",cat:"season",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:28,moodMax:88,healthMin:21,ageMin:34},
      effects:{bond:0,energy:-2,xp:4},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0900",cat:"discovery",weight:1,minStage:"egg",season:"any",
      cond:{moodMin:2,moodMax:79,healthMin:24,ageMin:70},
      effects:{satiety:4,satiety:-1,xp:8},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0901",cat:"weather",weight:1,minStage:"hatchling",season:"spring",
      cond:{moodMin:24,moodMax:99,healthMin:21,ageMin:119},
      effects:{strength:4,curiosity:4,xp:7},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0902",cat:"visitor",weight:1,minStage:"juvenile",season:"summer",
      cond:{moodMin:6,moodMax:79,healthMin:2,ageMin:60},
      effects:{mood:2,discipline:-4,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0903",cat:"dream-echo",weight:4,minStage:"adolescent",season:"autumn",
      cond:{moodMin:35,moodMax:72,healthMin:3,ageMin:35},
      effects:{creativity:7,creativity:-6,xp:5},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0904",cat:"ecosystem",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:36,moodMax:93,healthMin:43,ageMin:33},
      effects:{hygiene:1,agility:5,xp:1},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0905",cat:"milestone",weight:10,minStage:"elder",season:"any",
      cond:{moodMin:3,moodMax:92,healthMin:45,ageMin:25},
      effects:{curiosity:-8,strength:9,xp:5},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0906",cat:"mischief",weight:5,minStage:"egg",season:"spring",
      cond:{moodMin:25,moodMax:98,healthMin:32,ageMin:92},
      effects:{intelligence:1,intelligence:6,xp:0},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0907",cat:"illness-onset",weight:2,minStage:"hatchling",season:"summer",
      cond:{moodMin:38,moodMax:76,healthMin:23,ageMin:92},
      effects:{energy:2,bond:10,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0908",cat:"gift",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:35,moodMax:82,healthMin:15,ageMin:4},
      effects:{agility:1,hygiene:4,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0909",cat:"memory",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:6,moodMax:78,healthMin:28,ageMin:115},
      effects:{health:-5,health:7,xp:5},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0910",cat:"mutation",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:36,moodMax:78,healthMin:6,ageMin:28},
      effects:{discipline:-8,mood:3,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0911",cat:"season",weight:1,minStage:"elder",season:"spring",
      cond:{moodMin:30,moodMax:99,healthMin:49,ageMin:89},
      effects:{bond:8,energy:-1,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0912",cat:"discovery",weight:8,minStage:"egg",season:"summer",
      cond:{moodMin:12,moodMax:85,healthMin:23,ageMin:74},
      effects:{satiety:-3,satiety:7,xp:2},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0913",cat:"weather",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:26,moodMax:96,healthMin:40,ageMin:47},
      effects:{strength:1,curiosity:6,xp:8},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0914",cat:"visitor",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:14,moodMax:87,healthMin:29,ageMin:115},
      effects:{mood:-7,discipline:-3,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0915",cat:"dream-echo",weight:4,minStage:"adolescent",season:"any",
      cond:{moodMin:33,moodMax:86,healthMin:47,ageMin:19},
      effects:{creativity:-6,creativity:-5,xp:5},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0916",cat:"ecosystem",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:5,moodMax:93,healthMin:18,ageMin:74},
      effects:{hygiene:0,agility:2,xp:1},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0917",cat:"milestone",weight:4,minStage:"elder",season:"summer",
      cond:{moodMin:10,moodMax:85,healthMin:18,ageMin:16},
      effects:{curiosity:-3,strength:-5,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0918",cat:"mischief",weight:7,minStage:"egg",season:"autumn",
      cond:{moodMin:31,moodMax:82,healthMin:19,ageMin:65},
      effects:{intelligence:12,intelligence:5,xp:2},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0919",cat:"illness-onset",weight:4,minStage:"hatchling",season:"winter",
      cond:{moodMin:27,moodMax:90,healthMin:48,ageMin:12},
      effects:{energy:7,bond:1,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0920",cat:"gift",weight:7,minStage:"juvenile",season:"any",
      cond:{moodMin:23,moodMax:70,healthMin:0,ageMin:38},
      effects:{agility:8,hygiene:-5,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0921",cat:"memory",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:5,moodMax:62,healthMin:19,ageMin:10},
      effects:{health:12,health:6,xp:0},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0922",cat:"mutation",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:14,moodMax:75,healthMin:10,ageMin:108},
      effects:{discipline:3,mood:6,xp:6},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0923",cat:"season",weight:7,minStage:"elder",season:"autumn",
      cond:{moodMin:19,moodMax:82,healthMin:31,ageMin:26},
      effects:{bond:-3,energy:-1,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0924",cat:"discovery",weight:10,minStage:"egg",season:"winter",
      cond:{moodMin:28,moodMax:80,healthMin:12,ageMin:54},
      effects:{satiety:1,satiety:-5,xp:11},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0925",cat:"weather",weight:2,minStage:"hatchling",season:"any",
      cond:{moodMin:28,moodMax:94,healthMin:7,ageMin:32},
      effects:{strength:-4,curiosity:-3,xp:5},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0926",cat:"visitor",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:26,moodMax:89,healthMin:40,ageMin:58},
      effects:{mood:10,discipline:-1,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0927",cat:"dream-echo",weight:7,minStage:"adolescent",season:"summer",
      cond:{moodMin:20,moodMax:73,healthMin:48,ageMin:60},
      effects:{creativity:-5,creativity:7,xp:8},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0928",cat:"ecosystem",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:1,moodMax:99,healthMin:37,ageMin:94},
      effects:{hygiene:3,agility:10,xp:8},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0929",cat:"milestone",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:25,moodMax:80,healthMin:18,ageMin:115},
      effects:{curiosity:1,strength:-4,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0930",cat:"mischief",weight:6,minStage:"egg",season:"any",
      cond:{moodMin:36,moodMax:78,healthMin:24,ageMin:70},
      effects:{intelligence:6,intelligence:9,xp:5},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0931",cat:"illness-onset",weight:3,minStage:"hatchling",season:"spring",
      cond:{moodMin:16,moodMax:69,healthMin:1,ageMin:48},
      effects:{energy:-3,bond:5,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0932",cat:"gift",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:37,moodMax:89,healthMin:11,ageMin:46},
      effects:{agility:-4,hygiene:-1,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0933",cat:"memory",weight:10,minStage:"adolescent",season:"autumn",
      cond:{moodMin:12,moodMax:98,healthMin:15,ageMin:99},
      effects:{health:4,health:0,xp:7},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0934",cat:"mutation",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:12,moodMax:96,healthMin:1,ageMin:63},
      effects:{discipline:1,mood:-1,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0935",cat:"season",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:22,moodMax:94,healthMin:46,ageMin:107},
      effects:{bond:4,energy:4,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0936",cat:"discovery",weight:8,minStage:"egg",season:"spring",
      cond:{moodMin:32,moodMax:97,healthMin:12,ageMin:62},
      effects:{satiety:11,satiety:-4,xp:0},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0937",cat:"weather",weight:9,minStage:"hatchling",season:"summer",
      cond:{moodMin:23,moodMax:74,healthMin:13,ageMin:65},
      effects:{strength:6,curiosity:-1,xp:7},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0938",cat:"visitor",weight:4,minStage:"juvenile",season:"autumn",
      cond:{moodMin:30,moodMax:85,healthMin:0,ageMin:86},
      effects:{mood:10,discipline:-3,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0939",cat:"dream-echo",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:17,moodMax:61,healthMin:2,ageMin:6},
      effects:{creativity:9,creativity:8,xp:2},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0940",cat:"ecosystem",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:27,moodMax:82,healthMin:18,ageMin:91},
      effects:{hygiene:11,agility:9,xp:5},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0941",cat:"milestone",weight:3,minStage:"elder",season:"spring",
      cond:{moodMin:26,moodMax:79,healthMin:38,ageMin:102},
      effects:{curiosity:-1,strength:-2,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0942",cat:"mischief",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:31,moodMax:82,healthMin:39,ageMin:25},
      effects:{intelligence:-3,intelligence:10,xp:4},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0943",cat:"illness-onset",weight:6,minStage:"hatchling",season:"autumn",
      cond:{moodMin:34,moodMax:90,healthMin:44,ageMin:77},
      effects:{energy:-5,bond:7,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0944",cat:"gift",weight:5,minStage:"juvenile",season:"winter",
      cond:{moodMin:32,moodMax:86,healthMin:20,ageMin:113},
      effects:{agility:5,hygiene:-6,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0945",cat:"memory",weight:1,minStage:"adolescent",season:"any",
      cond:{moodMin:4,moodMax:84,healthMin:21,ageMin:30},
      effects:{health:11,health:3,xp:5},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0946",cat:"mutation",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:34,moodMax:79,healthMin:19,ageMin:94},
      effects:{discipline:4,mood:3,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0947",cat:"season",weight:5,minStage:"elder",season:"summer",
      cond:{moodMin:1,moodMax:86,healthMin:6,ageMin:113},
      effects:{bond:9,energy:7,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0948",cat:"discovery",weight:2,minStage:"egg",season:"autumn",
      cond:{moodMin:6,moodMax:92,healthMin:36,ageMin:66},
      effects:{satiety:3,satiety:8,xp:5},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0949",cat:"weather",weight:8,minStage:"hatchling",season:"winter",
      cond:{moodMin:11,moodMax:79,healthMin:2,ageMin:55},
      effects:{strength:-6,curiosity:9,xp:10},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0950",cat:"visitor",weight:3,minStage:"juvenile",season:"any",
      cond:{moodMin:34,moodMax:92,healthMin:11,ageMin:29},
      effects:{mood:-7,discipline:-5,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0951",cat:"dream-echo",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:15,moodMax:85,healthMin:34,ageMin:12},
      effects:{creativity:-8,creativity:-5,xp:0},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-0952",cat:"ecosystem",weight:3,minStage:"adult",season:"summer",
      cond:{moodMin:6,moodMax:93,healthMin:32,ageMin:94},
      effects:{hygiene:-3,agility:6,xp:2},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-0953",cat:"milestone",weight:1,minStage:"elder",season:"autumn",
      cond:{moodMin:3,moodMax:86,healthMin:29,ageMin:86},
      effects:{curiosity:8,strength:-4,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0954",cat:"mischief",weight:6,minStage:"egg",season:"winter",
      cond:{moodMin:30,moodMax:89,healthMin:29,ageMin:107},
      effects:{intelligence:7,intelligence:-3,xp:5},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0955",cat:"illness-onset",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:13,moodMax:66,healthMin:13,ageMin:75},
      effects:{energy:-8,bond:-2,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0956",cat:"gift",weight:3,minStage:"juvenile",season:"spring",
      cond:{moodMin:7,moodMax:77,healthMin:19,ageMin:64},
      effects:{agility:6,hygiene:-6,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0957",cat:"memory",weight:2,minStage:"adolescent",season:"summer",
      cond:{moodMin:25,moodMax:66,healthMin:5,ageMin:36},
      effects:{health:12,health:9,xp:9},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0958",cat:"mutation",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:30,moodMax:73,healthMin:46,ageMin:33},
      effects:{discipline:10,mood:0,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0959",cat:"season",weight:10,minStage:"elder",season:"winter",
      cond:{moodMin:17,moodMax:96,healthMin:26,ageMin:28},
      effects:{bond:5,energy:-2,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0960",cat:"discovery",weight:9,minStage:"egg",season:"any",
      cond:{moodMin:29,moodMax:92,healthMin:36,ageMin:76},
      effects:{satiety:5,satiety:3,xp:9},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-0961",cat:"weather",weight:7,minStage:"hatchling",season:"spring",
      cond:{moodMin:3,moodMax:89,healthMin:7,ageMin:90},
      effects:{strength:6,curiosity:-3,xp:11},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0962",cat:"visitor",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:20,moodMax:66,healthMin:12,ageMin:116},
      effects:{mood:-5,discipline:2,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0963",cat:"dream-echo",weight:4,minStage:"adolescent",season:"autumn",
      cond:{moodMin:31,moodMax:96,healthMin:33,ageMin:87},
      effects:{creativity:-6,creativity:-2,xp:10},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-0964",cat:"ecosystem",weight:8,minStage:"adult",season:"winter",
      cond:{moodMin:16,moodMax:69,healthMin:49,ageMin:32},
      effects:{hygiene:-4,agility:2,xp:11},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-0965",cat:"milestone",weight:10,minStage:"elder",season:"any",
      cond:{moodMin:31,moodMax:79,healthMin:43,ageMin:115},
      effects:{curiosity:7,strength:-3,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0966",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:26,moodMax:62,healthMin:12,ageMin:75},
      effects:{intelligence:7,intelligence:9,xp:3},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0967",cat:"illness-onset",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:34,moodMax:62,healthMin:49,ageMin:88},
      effects:{energy:2,bond:3,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0968",cat:"gift",weight:8,minStage:"juvenile",season:"autumn",
      cond:{moodMin:15,moodMax:82,healthMin:30,ageMin:65},
      effects:{agility:4,hygiene:3,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0969",cat:"memory",weight:8,minStage:"adolescent",season:"winter",
      cond:{moodMin:17,moodMax:61,healthMin:3,ageMin:117},
      effects:{health:-3,health:0,xp:6},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0970",cat:"mutation",weight:3,minStage:"adult",season:"any",
      cond:{moodMin:10,moodMax:67,healthMin:33,ageMin:72},
      effects:{discipline:11,mood:6,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0971",cat:"season",weight:8,minStage:"elder",season:"spring",
      cond:{moodMin:32,moodMax:74,healthMin:17,ageMin:15},
      effects:{bond:-1,energy:-3,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0972",cat:"discovery",weight:4,minStage:"egg",season:"summer",
      cond:{moodMin:28,moodMax:60,healthMin:11,ageMin:100},
      effects:{satiety:1,satiety:9,xp:6},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-0973",cat:"weather",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:36,moodMax:66,healthMin:28,ageMin:47},
      effects:{strength:-8,curiosity:9,xp:3},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0974",cat:"visitor",weight:6,minStage:"juvenile",season:"winter",
      cond:{moodMin:26,moodMax:97,healthMin:48,ageMin:88},
      effects:{mood:7,discipline:-3,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0975",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:7,moodMax:64,healthMin:18,ageMin:17},
      effects:{creativity:-6,creativity:-2,xp:7},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-0976",cat:"ecosystem",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:14,moodMax:94,healthMin:13,ageMin:63},
      effects:{hygiene:2,agility:1,xp:9},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-0977",cat:"milestone",weight:9,minStage:"elder",season:"summer",
      cond:{moodMin:12,moodMax:84,healthMin:28,ageMin:102},
      effects:{curiosity:1,strength:2,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0978",cat:"mischief",weight:5,minStage:"egg",season:"autumn",
      cond:{moodMin:27,moodMax:84,healthMin:5,ageMin:30},
      effects:{intelligence:11,intelligence:8,xp:10},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0979",cat:"illness-onset",weight:3,minStage:"hatchling",season:"winter",
      cond:{moodMin:25,moodMax:99,healthMin:46,ageMin:105},
      effects:{energy:-5,bond:7,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0980",cat:"gift",weight:2,minStage:"juvenile",season:"any",
      cond:{moodMin:32,moodMax:98,healthMin:0,ageMin:51},
      effects:{agility:-4,hygiene:1,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0981",cat:"memory",weight:4,minStage:"adolescent",season:"spring",
      cond:{moodMin:39,moodMax:87,healthMin:17,ageMin:13},
      effects:{health:-3,health:5,xp:10},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0982",cat:"mutation",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:9,moodMax:71,healthMin:20,ageMin:93},
      effects:{discipline:9,mood:8,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0983",cat:"season",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:12,moodMax:95,healthMin:43,ageMin:79},
      effects:{bond:-8,energy:10,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0984",cat:"discovery",weight:5,minStage:"egg",season:"winter",
      cond:{moodMin:6,moodMax:98,healthMin:28,ageMin:102},
      effects:{satiety:0,satiety:5,xp:7},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-0985",cat:"weather",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:12,moodMax:74,healthMin:42,ageMin:1},
      effects:{strength:-8,curiosity:-3,xp:5},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0986",cat:"visitor",weight:7,minStage:"juvenile",season:"spring",
      cond:{moodMin:1,moodMax:78,healthMin:42,ageMin:16},
      effects:{mood:-8,discipline:3,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0987",cat:"dream-echo",weight:10,minStage:"adolescent",season:"summer",
      cond:{moodMin:7,moodMax:93,healthMin:36,ageMin:110},
      effects:{creativity:11,creativity:8,xp:7},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-0988",cat:"ecosystem",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:17,moodMax:99,healthMin:1,ageMin:55},
      effects:{hygiene:1,agility:10,xp:3},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-0989",cat:"milestone",weight:8,minStage:"elder",season:"winter",
      cond:{moodMin:16,moodMax:97,healthMin:31,ageMin:30},
      effects:{curiosity:-2,strength:0,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-0990",cat:"mischief",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:26,moodMax:64,healthMin:49,ageMin:68},
      effects:{intelligence:3,intelligence:3,xp:2},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-0991",cat:"illness-onset",weight:8,minStage:"hatchling",season:"spring",
      cond:{moodMin:31,moodMax:88,healthMin:38,ageMin:101},
      effects:{energy:-3,bond:10,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-0992",cat:"gift",weight:6,minStage:"juvenile",season:"summer",
      cond:{moodMin:26,moodMax:76,healthMin:26,ageMin:55},
      effects:{agility:-3,hygiene:-1,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-0993",cat:"memory",weight:9,minStage:"adolescent",season:"autumn",
      cond:{moodMin:24,moodMax:75,healthMin:42,ageMin:117},
      effects:{health:4,health:5,xp:1},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-0994",cat:"mutation",weight:8,minStage:"adult",season:"winter",
      cond:{moodMin:8,moodMax:77,healthMin:26,ageMin:87},
      effects:{discipline:6,mood:8,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-0995",cat:"season",weight:4,minStage:"elder",season:"any",
      cond:{moodMin:29,moodMax:61,healthMin:18,ageMin:29},
      effects:{bond:9,energy:10,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-0996",cat:"discovery",weight:8,minStage:"egg",season:"spring",
      cond:{moodMin:12,moodMax:97,healthMin:5,ageMin:58},
      effects:{satiety:-4,satiety:9,xp:11},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-0997",cat:"weather",weight:6,minStage:"hatchling",season:"summer",
      cond:{moodMin:9,moodMax:95,healthMin:19,ageMin:72},
      effects:{strength:-5,curiosity:1,xp:7},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-0998",cat:"visitor",weight:10,minStage:"juvenile",season:"autumn",
      cond:{moodMin:37,moodMax:96,healthMin:43,ageMin:74},
      effects:{mood:1,discipline:10,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-0999",cat:"dream-echo",weight:7,minStage:"adolescent",season:"winter",
      cond:{moodMin:34,moodMax:68,healthMin:23,ageMin:0},
      effects:{creativity:3,creativity:8,xp:1},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1000",cat:"ecosystem",weight:10,minStage:"adult",season:"any",
      cond:{moodMin:1,moodMax:66,healthMin:16,ageMin:81},
      effects:{hygiene:-7,agility:-6,xp:11},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1001",cat:"milestone",weight:10,minStage:"elder",season:"spring",
      cond:{moodMin:29,moodMax:94,healthMin:7,ageMin:84},
      effects:{curiosity:-8,strength:8,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1002",cat:"mischief",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:25,moodMax:85,healthMin:23,ageMin:74},
      effects:{intelligence:-8,intelligence:-4,xp:6},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1003",cat:"illness-onset",weight:5,minStage:"hatchling",season:"autumn",
      cond:{moodMin:31,moodMax:95,healthMin:46,ageMin:71},
      effects:{energy:8,bond:1,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1004",cat:"gift",weight:6,minStage:"juvenile",season:"winter",
      cond:{moodMin:2,moodMax:75,healthMin:37,ageMin:10},
      effects:{agility:11,hygiene:6,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1005",cat:"memory",weight:4,minStage:"adolescent",season:"any",
      cond:{moodMin:11,moodMax:61,healthMin:23,ageMin:117},
      effects:{health:3,health:4,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1006",cat:"mutation",weight:10,minStage:"adult",season:"spring",
      cond:{moodMin:0,moodMax:97,healthMin:20,ageMin:85},
      effects:{discipline:5,mood:-1,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1007",cat:"season",weight:3,minStage:"elder",season:"summer",
      cond:{moodMin:27,moodMax:98,healthMin:4,ageMin:107},
      effects:{bond:4,energy:0,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1008",cat:"discovery",weight:9,minStage:"egg",season:"autumn",
      cond:{moodMin:18,moodMax:79,healthMin:26,ageMin:13},
      effects:{satiety:-7,satiety:-1,xp:8},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1009",cat:"weather",weight:8,minStage:"hatchling",season:"winter",
      cond:{moodMin:25,moodMax:74,healthMin:20,ageMin:80},
      effects:{strength:2,curiosity:-4,xp:5},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1010",cat:"visitor",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:5,moodMax:77,healthMin:48,ageMin:58},
      effects:{mood:2,discipline:2,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1011",cat:"dream-echo",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:0,moodMax:83,healthMin:3,ageMin:95},
      effects:{creativity:-6,creativity:5,xp:7},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1012",cat:"ecosystem",weight:6,minStage:"adult",season:"summer",
      cond:{moodMin:13,moodMax:90,healthMin:31,ageMin:54},
      effects:{hygiene:12,agility:6,xp:3},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1013",cat:"milestone",weight:5,minStage:"elder",season:"autumn",
      cond:{moodMin:25,moodMax:68,healthMin:46,ageMin:28},
      effects:{curiosity:3,strength:8,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1014",cat:"mischief",weight:9,minStage:"egg",season:"winter",
      cond:{moodMin:10,moodMax:91,healthMin:27,ageMin:54},
      effects:{intelligence:-4,intelligence:8,xp:5},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1015",cat:"illness-onset",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:33,moodMax:84,healthMin:36,ageMin:16},
      effects:{energy:-4,bond:0,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1016",cat:"gift",weight:7,minStage:"juvenile",season:"spring",
      cond:{moodMin:22,moodMax:75,healthMin:4,ageMin:16},
      effects:{agility:4,hygiene:-5,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1017",cat:"memory",weight:9,minStage:"adolescent",season:"summer",
      cond:{moodMin:3,moodMax:80,healthMin:10,ageMin:108},
      effects:{health:-3,health:-5,xp:3},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1018",cat:"mutation",weight:3,minStage:"adult",season:"autumn",
      cond:{moodMin:15,moodMax:95,healthMin:42,ageMin:45},
      effects:{discipline:9,mood:9,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1019",cat:"season",weight:3,minStage:"elder",season:"winter",
      cond:{moodMin:25,moodMax:84,healthMin:10,ageMin:98},
      effects:{bond:10,energy:5,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1020",cat:"discovery",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:33,moodMax:63,healthMin:30,ageMin:22},
      effects:{satiety:12,satiety:3,xp:8},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1021",cat:"weather",weight:3,minStage:"hatchling",season:"spring",
      cond:{moodMin:19,moodMax:99,healthMin:36,ageMin:118},
      effects:{strength:8,curiosity:0,xp:11},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1022",cat:"visitor",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:30,moodMax:88,healthMin:41,ageMin:114},
      effects:{mood:9,discipline:-2,xp:0},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1023",cat:"dream-echo",weight:3,minStage:"adolescent",season:"autumn",
      cond:{moodMin:36,moodMax:82,healthMin:18,ageMin:34},
      effects:{creativity:8,creativity:9,xp:1},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1024",cat:"ecosystem",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:20,moodMax:63,healthMin:22,ageMin:39},
      effects:{hygiene:-4,agility:9,xp:2},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1025",cat:"milestone",weight:5,minStage:"elder",season:"any",
      cond:{moodMin:28,moodMax:80,healthMin:30,ageMin:95},
      effects:{curiosity:11,strength:1,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1026",cat:"mischief",weight:10,minStage:"egg",season:"spring",
      cond:{moodMin:10,moodMax:77,healthMin:23,ageMin:57},
      effects:{intelligence:2,intelligence:-3,xp:1},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1027",cat:"illness-onset",weight:8,minStage:"hatchling",season:"summer",
      cond:{moodMin:35,moodMax:82,healthMin:26,ageMin:71},
      effects:{energy:10,bond:4,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1028",cat:"gift",weight:7,minStage:"juvenile",season:"autumn",
      cond:{moodMin:15,moodMax:99,healthMin:2,ageMin:49},
      effects:{agility:8,hygiene:4,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1029",cat:"memory",weight:6,minStage:"adolescent",season:"winter",
      cond:{moodMin:31,moodMax:68,healthMin:40,ageMin:32},
      effects:{health:-2,health:9,xp:5},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1030",cat:"mutation",weight:2,minStage:"adult",season:"any",
      cond:{moodMin:12,moodMax:89,healthMin:40,ageMin:0},
      effects:{discipline:-4,mood:8,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1031",cat:"season",weight:4,minStage:"elder",season:"spring",
      cond:{moodMin:16,moodMax:83,healthMin:47,ageMin:94},
      effects:{bond:-4,energy:2,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1032",cat:"discovery",weight:9,minStage:"egg",season:"summer",
      cond:{moodMin:24,moodMax:85,healthMin:33,ageMin:107},
      effects:{satiety:5,satiety:8,xp:7},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1033",cat:"weather",weight:3,minStage:"hatchling",season:"autumn",
      cond:{moodMin:18,moodMax:92,healthMin:15,ageMin:25},
      effects:{strength:3,curiosity:8,xp:2},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1034",cat:"visitor",weight:4,minStage:"juvenile",season:"winter",
      cond:{moodMin:20,moodMax:92,healthMin:1,ageMin:96},
      effects:{mood:4,discipline:2,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1035",cat:"dream-echo",weight:9,minStage:"adolescent",season:"any",
      cond:{moodMin:28,moodMax:68,healthMin:31,ageMin:111},
      effects:{creativity:8,creativity:2,xp:2},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1036",cat:"ecosystem",weight:8,minStage:"adult",season:"spring",
      cond:{moodMin:9,moodMax:91,healthMin:34,ageMin:70},
      effects:{hygiene:6,agility:9,xp:11},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1037",cat:"milestone",weight:7,minStage:"elder",season:"summer",
      cond:{moodMin:37,moodMax:66,healthMin:40,ageMin:26},
      effects:{curiosity:5,strength:7,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1038",cat:"mischief",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:31,moodMax:89,healthMin:30,ageMin:119},
      effects:{intelligence:-8,intelligence:0,xp:6},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1039",cat:"illness-onset",weight:4,minStage:"hatchling",season:"winter",
      cond:{moodMin:27,moodMax:95,healthMin:11,ageMin:80},
      effects:{energy:7,bond:5,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1040",cat:"gift",weight:3,minStage:"juvenile",season:"any",
      cond:{moodMin:37,moodMax:90,healthMin:11,ageMin:52},
      effects:{agility:-7,hygiene:10,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1041",cat:"memory",weight:10,minStage:"adolescent",season:"spring",
      cond:{moodMin:18,moodMax:86,healthMin:3,ageMin:48},
      effects:{health:6,health:0,xp:7},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1042",cat:"mutation",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:4,moodMax:85,healthMin:31,ageMin:52},
      effects:{discipline:-4,mood:1,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1043",cat:"season",weight:3,minStage:"elder",season:"autumn",
      cond:{moodMin:9,moodMax:72,healthMin:37,ageMin:55},
      effects:{bond:-6,energy:-2,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1044",cat:"discovery",weight:2,minStage:"egg",season:"winter",
      cond:{moodMin:38,moodMax:98,healthMin:2,ageMin:38},
      effects:{satiety:-3,satiety:5,xp:5},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1045",cat:"weather",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:17,moodMax:72,healthMin:27,ageMin:112},
      effects:{strength:1,curiosity:4,xp:6},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1046",cat:"visitor",weight:10,minStage:"juvenile",season:"spring",
      cond:{moodMin:3,moodMax:75,healthMin:11,ageMin:7},
      effects:{mood:-2,discipline:-3,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1047",cat:"dream-echo",weight:10,minStage:"adolescent",season:"summer",
      cond:{moodMin:17,moodMax:94,healthMin:41,ageMin:118},
      effects:{creativity:0,creativity:-5,xp:2},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1048",cat:"ecosystem",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:2,moodMax:68,healthMin:24,ageMin:90},
      effects:{hygiene:6,agility:-4,xp:6},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1049",cat:"milestone",weight:4,minStage:"elder",season:"winter",
      cond:{moodMin:21,moodMax:89,healthMin:39,ageMin:45},
      effects:{curiosity:-8,strength:-6,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1050",cat:"mischief",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:7,moodMax:63,healthMin:34,ageMin:96},
      effects:{intelligence:0,intelligence:-1,xp:9},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1051",cat:"illness-onset",weight:6,minStage:"hatchling",season:"spring",
      cond:{moodMin:14,moodMax:87,healthMin:18,ageMin:101},
      effects:{energy:-7,bond:4,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1052",cat:"gift",weight:10,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:95,healthMin:20,ageMin:71},
      effects:{agility:9,hygiene:0,xp:1},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1053",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:11,moodMax:90,healthMin:18,ageMin:24},
      effects:{health:1,health:4,xp:8},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1054",cat:"mutation",weight:7,minStage:"adult",season:"winter",
      cond:{moodMin:8,moodMax:88,healthMin:42,ageMin:54},
      effects:{discipline:2,mood:10,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1055",cat:"season",weight:4,minStage:"elder",season:"any",
      cond:{moodMin:36,moodMax:61,healthMin:37,ageMin:112},
      effects:{bond:11,energy:0,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1056",cat:"discovery",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:36,moodMax:85,healthMin:9,ageMin:63},
      effects:{satiety:-8,satiety:1,xp:4},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1057",cat:"weather",weight:4,minStage:"hatchling",season:"summer",
      cond:{moodMin:2,moodMax:93,healthMin:30,ageMin:110},
      effects:{strength:1,curiosity:-4,xp:0},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1058",cat:"visitor",weight:9,minStage:"juvenile",season:"autumn",
      cond:{moodMin:20,moodMax:71,healthMin:40,ageMin:103},
      effects:{mood:10,discipline:-4,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1059",cat:"dream-echo",weight:5,minStage:"adolescent",season:"winter",
      cond:{moodMin:19,moodMax:71,healthMin:3,ageMin:24},
      effects:{creativity:4,creativity:8,xp:5},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1060",cat:"ecosystem",weight:9,minStage:"adult",season:"any",
      cond:{moodMin:12,moodMax:72,healthMin:2,ageMin:78},
      effects:{hygiene:6,agility:2,xp:0},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1061",cat:"milestone",weight:6,minStage:"elder",season:"spring",
      cond:{moodMin:5,moodMax:81,healthMin:32,ageMin:52},
      effects:{curiosity:7,strength:8,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1062",cat:"mischief",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:38,moodMax:81,healthMin:47,ageMin:9},
      effects:{intelligence:-5,intelligence:0,xp:10},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1063",cat:"illness-onset",weight:1,minStage:"hatchling",season:"autumn",
      cond:{moodMin:35,moodMax:98,healthMin:20,ageMin:19},
      effects:{energy:4,bond:1,xp:1},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1064",cat:"gift",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:31,moodMax:94,healthMin:0,ageMin:25},
      effects:{agility:11,hygiene:10,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1065",cat:"memory",weight:8,minStage:"adolescent",season:"any",
      cond:{moodMin:4,moodMax:83,healthMin:34,ageMin:111},
      effects:{health:4,health:-2,xp:3},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1066",cat:"mutation",weight:10,minStage:"adult",season:"spring",
      cond:{moodMin:30,moodMax:92,healthMin:18,ageMin:40},
      effects:{discipline:-1,mood:9,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1067",cat:"season",weight:5,minStage:"elder",season:"summer",
      cond:{moodMin:0,moodMax:76,healthMin:10,ageMin:104},
      effects:{bond:5,energy:-5,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1068",cat:"discovery",weight:5,minStage:"egg",season:"autumn",
      cond:{moodMin:22,moodMax:66,healthMin:45,ageMin:81},
      effects:{satiety:-3,satiety:6,xp:4},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1069",cat:"weather",weight:1,minStage:"hatchling",season:"winter",
      cond:{moodMin:21,moodMax:62,healthMin:5,ageMin:19},
      effects:{strength:3,curiosity:4,xp:8},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1070",cat:"visitor",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:12,moodMax:89,healthMin:14,ageMin:90},
      effects:{mood:1,discipline:3,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1071",cat:"dream-echo",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:1,moodMax:79,healthMin:8,ageMin:59},
      effects:{creativity:-8,creativity:-1,xp:3},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1072",cat:"ecosystem",weight:10,minStage:"adult",season:"summer",
      cond:{moodMin:6,moodMax:86,healthMin:49,ageMin:97},
      effects:{hygiene:-3,agility:6,xp:1},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1073",cat:"milestone",weight:5,minStage:"elder",season:"autumn",
      cond:{moodMin:29,moodMax:98,healthMin:31,ageMin:46},
      effects:{curiosity:8,strength:4,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1074",cat:"mischief",weight:2,minStage:"egg",season:"winter",
      cond:{moodMin:21,moodMax:91,healthMin:8,ageMin:93},
      effects:{intelligence:2,intelligence:-4,xp:9},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1075",cat:"illness-onset",weight:7,minStage:"hatchling",season:"any",
      cond:{moodMin:19,moodMax:78,healthMin:8,ageMin:95},
      effects:{energy:-4,bond:10,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1076",cat:"gift",weight:7,minStage:"juvenile",season:"spring",
      cond:{moodMin:35,moodMax:95,healthMin:0,ageMin:18},
      effects:{agility:-6,hygiene:2,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1077",cat:"memory",weight:6,minStage:"adolescent",season:"summer",
      cond:{moodMin:1,moodMax:95,healthMin:43,ageMin:53},
      effects:{health:-8,health:1,xp:0},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1078",cat:"mutation",weight:9,minStage:"adult",season:"autumn",
      cond:{moodMin:33,moodMax:64,healthMin:8,ageMin:59},
      effects:{discipline:-7,mood:5,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1079",cat:"season",weight:3,minStage:"elder",season:"winter",
      cond:{moodMin:25,moodMax:66,healthMin:1,ageMin:71},
      effects:{bond:1,energy:6,xp:3},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1080",cat:"discovery",weight:1,minStage:"egg",season:"any",
      cond:{moodMin:8,moodMax:71,healthMin:1,ageMin:67},
      effects:{satiety:1,satiety:4,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1081",cat:"weather",weight:8,minStage:"hatchling",season:"spring",
      cond:{moodMin:10,moodMax:70,healthMin:38,ageMin:75},
      effects:{strength:-8,curiosity:-4,xp:7},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1082",cat:"visitor",weight:3,minStage:"juvenile",season:"summer",
      cond:{moodMin:30,moodMax:88,healthMin:49,ageMin:23},
      effects:{mood:3,discipline:1,xp:8},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1083",cat:"dream-echo",weight:3,minStage:"adolescent",season:"autumn",
      cond:{moodMin:24,moodMax:96,healthMin:12,ageMin:35},
      effects:{creativity:6,creativity:4,xp:4},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1084",cat:"ecosystem",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:36,moodMax:86,healthMin:15,ageMin:11},
      effects:{hygiene:2,agility:-6,xp:11},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1085",cat:"milestone",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:39,moodMax:85,healthMin:14,ageMin:59},
      effects:{curiosity:10,strength:-1,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1086",cat:"mischief",weight:1,minStage:"egg",season:"spring",
      cond:{moodMin:27,moodMax:65,healthMin:10,ageMin:107},
      effects:{intelligence:12,intelligence:5,xp:7},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1087",cat:"illness-onset",weight:4,minStage:"hatchling",season:"summer",
      cond:{moodMin:22,moodMax:90,healthMin:4,ageMin:106},
      effects:{energy:4,bond:-5,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1088",cat:"gift",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:7,moodMax:61,healthMin:25,ageMin:91},
      effects:{agility:-8,hygiene:-3,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1089",cat:"memory",weight:9,minStage:"adolescent",season:"winter",
      cond:{moodMin:7,moodMax:89,healthMin:27,ageMin:106},
      effects:{health:7,health:-3,xp:6},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1090",cat:"mutation",weight:4,minStage:"adult",season:"any",
      cond:{moodMin:25,moodMax:74,healthMin:20,ageMin:64},
      effects:{discipline:11,mood:9,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1091",cat:"season",weight:10,minStage:"elder",season:"spring",
      cond:{moodMin:29,moodMax:88,healthMin:49,ageMin:52},
      effects:{bond:5,energy:7,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1092",cat:"discovery",weight:10,minStage:"egg",season:"summer",
      cond:{moodMin:13,moodMax:94,healthMin:33,ageMin:3},
      effects:{satiety:8,satiety:5,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1093",cat:"weather",weight:3,minStage:"hatchling",season:"autumn",
      cond:{moodMin:26,moodMax:83,healthMin:46,ageMin:59},
      effects:{strength:-2,curiosity:7,xp:11},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1094",cat:"visitor",weight:7,minStage:"juvenile",season:"winter",
      cond:{moodMin:10,moodMax:64,healthMin:35,ageMin:1},
      effects:{mood:11,discipline:2,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1095",cat:"dream-echo",weight:3,minStage:"adolescent",season:"any",
      cond:{moodMin:37,moodMax:83,healthMin:40,ageMin:90},
      effects:{creativity:12,creativity:10,xp:0},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1096",cat:"ecosystem",weight:9,minStage:"adult",season:"spring",
      cond:{moodMin:24,moodMax:85,healthMin:16,ageMin:14},
      effects:{hygiene:-7,agility:4,xp:0},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1097",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:26,moodMax:94,healthMin:16,ageMin:74},
      effects:{curiosity:7,strength:5,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1098",cat:"mischief",weight:7,minStage:"egg",season:"autumn",
      cond:{moodMin:6,moodMax:62,healthMin:20,ageMin:97},
      effects:{intelligence:-3,intelligence:0,xp:1},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1099",cat:"illness-onset",weight:2,minStage:"hatchling",season:"winter",
      cond:{moodMin:1,moodMax:61,healthMin:10,ageMin:102},
      effects:{energy:9,bond:3,xp:11},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1100",cat:"gift",weight:8,minStage:"juvenile",season:"any",
      cond:{moodMin:12,moodMax:80,healthMin:43,ageMin:34},
      effects:{agility:0,hygiene:2,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1101",cat:"memory",weight:4,minStage:"adolescent",season:"spring",
      cond:{moodMin:9,moodMax:66,healthMin:0,ageMin:105},
      effects:{health:-1,health:-1,xp:0},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1102",cat:"mutation",weight:6,minStage:"adult",season:"summer",
      cond:{moodMin:31,moodMax:84,healthMin:22,ageMin:23},
      effects:{discipline:12,mood:7,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1103",cat:"season",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:17,moodMax:69,healthMin:38,ageMin:76},
      effects:{bond:0,energy:1,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1104",cat:"discovery",weight:7,minStage:"egg",season:"winter",
      cond:{moodMin:18,moodMax:95,healthMin:22,ageMin:45},
      effects:{satiety:-2,satiety:4,xp:1},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1105",cat:"weather",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:6,moodMax:89,healthMin:31,ageMin:37},
      effects:{strength:-7,curiosity:8,xp:3},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1106",cat:"visitor",weight:3,minStage:"juvenile",season:"spring",
      cond:{moodMin:15,moodMax:63,healthMin:7,ageMin:58},
      effects:{mood:10,discipline:8,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1107",cat:"dream-echo",weight:5,minStage:"adolescent",season:"summer",
      cond:{moodMin:6,moodMax:74,healthMin:23,ageMin:47},
      effects:{creativity:6,creativity:-2,xp:9},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1108",cat:"ecosystem",weight:2,minStage:"adult",season:"autumn",
      cond:{moodMin:35,moodMax:89,healthMin:28,ageMin:51},
      effects:{hygiene:12,agility:-2,xp:10},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1109",cat:"milestone",weight:5,minStage:"elder",season:"winter",
      cond:{moodMin:21,moodMax:90,healthMin:35,ageMin:96},
      effects:{curiosity:5,strength:1,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1110",cat:"mischief",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:15,moodMax:63,healthMin:8,ageMin:113},
      effects:{intelligence:-4,intelligence:6,xp:0},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1111",cat:"illness-onset",weight:10,minStage:"hatchling",season:"spring",
      cond:{moodMin:25,moodMax:67,healthMin:2,ageMin:74},
      effects:{energy:-3,bond:1,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1112",cat:"gift",weight:2,minStage:"juvenile",season:"summer",
      cond:{moodMin:4,moodMax:86,healthMin:27,ageMin:109},
      effects:{agility:-3,hygiene:-4,xp:6},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1113",cat:"memory",weight:2,minStage:"adolescent",season:"autumn",
      cond:{moodMin:23,moodMax:97,healthMin:12,ageMin:18},
      effects:{health:2,health:4,xp:3},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1114",cat:"mutation",weight:2,minStage:"adult",season:"winter",
      cond:{moodMin:32,moodMax:93,healthMin:34,ageMin:85},
      effects:{discipline:3,mood:5,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1115",cat:"season",weight:7,minStage:"elder",season:"any",
      cond:{moodMin:28,moodMax:92,healthMin:30,ageMin:61},
      effects:{bond:4,energy:9,xp:3},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1116",cat:"discovery",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:24,moodMax:86,healthMin:47,ageMin:48},
      effects:{satiety:-1,satiety:0,xp:9},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1117",cat:"weather",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:9,moodMax:85,healthMin:6,ageMin:56},
      effects:{strength:-7,curiosity:0,xp:7},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1118",cat:"visitor",weight:7,minStage:"juvenile",season:"autumn",
      cond:{moodMin:37,moodMax:68,healthMin:30,ageMin:59},
      effects:{mood:7,discipline:6,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1119",cat:"dream-echo",weight:9,minStage:"adolescent",season:"winter",
      cond:{moodMin:32,moodMax:76,healthMin:21,ageMin:79},
      effects:{creativity:-3,creativity:-1,xp:8},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1120",cat:"ecosystem",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:7,moodMax:73,healthMin:32,ageMin:75},
      effects:{hygiene:3,agility:-5,xp:6},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1121",cat:"milestone",weight:3,minStage:"elder",season:"spring",
      cond:{moodMin:24,moodMax:66,healthMin:16,ageMin:82},
      effects:{curiosity:-1,strength:-6,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1122",cat:"mischief",weight:10,minStage:"egg",season:"summer",
      cond:{moodMin:20,moodMax:73,healthMin:0,ageMin:113},
      effects:{intelligence:5,intelligence:-5,xp:9},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1123",cat:"illness-onset",weight:2,minStage:"hatchling",season:"autumn",
      cond:{moodMin:39,moodMax:89,healthMin:46,ageMin:83},
      effects:{energy:-2,bond:7,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1124",cat:"gift",weight:9,minStage:"juvenile",season:"winter",
      cond:{moodMin:23,moodMax:90,healthMin:2,ageMin:112},
      effects:{agility:-6,hygiene:2,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1125",cat:"memory",weight:1,minStage:"adolescent",season:"any",
      cond:{moodMin:14,moodMax:97,healthMin:18,ageMin:41},
      effects:{health:-3,health:-1,xp:10},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1126",cat:"mutation",weight:4,minStage:"adult",season:"spring",
      cond:{moodMin:1,moodMax:80,healthMin:38,ageMin:68},
      effects:{discipline:1,mood:-2,xp:2},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1127",cat:"season",weight:5,minStage:"elder",season:"summer",
      cond:{moodMin:9,moodMax:73,healthMin:14,ageMin:18},
      effects:{bond:-1,energy:-2,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1128",cat:"discovery",weight:6,minStage:"egg",season:"autumn",
      cond:{moodMin:10,moodMax:88,healthMin:47,ageMin:10},
      effects:{satiety:4,satiety:6,xp:9},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1129",cat:"weather",weight:9,minStage:"hatchling",season:"winter",
      cond:{moodMin:32,moodMax:78,healthMin:32,ageMin:7},
      effects:{strength:2,curiosity:6,xp:4},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1130",cat:"visitor",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:10,moodMax:79,healthMin:11,ageMin:71},
      effects:{mood:-1,discipline:10,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1131",cat:"dream-echo",weight:8,minStage:"adolescent",season:"spring",
      cond:{moodMin:14,moodMax:97,healthMin:13,ageMin:84},
      effects:{creativity:6,creativity:8,xp:5},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1132",cat:"ecosystem",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:25,moodMax:62,healthMin:46,ageMin:59},
      effects:{hygiene:1,agility:3,xp:4},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1133",cat:"milestone",weight:7,minStage:"elder",season:"autumn",
      cond:{moodMin:8,moodMax:84,healthMin:11,ageMin:105},
      effects:{curiosity:9,strength:-5,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1134",cat:"mischief",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:13,moodMax:95,healthMin:25,ageMin:72},
      effects:{intelligence:7,intelligence:-3,xp:4},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1135",cat:"illness-onset",weight:8,minStage:"hatchling",season:"any",
      cond:{moodMin:8,moodMax:79,healthMin:37,ageMin:51},
      effects:{energy:7,bond:2,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1136",cat:"gift",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:8,moodMax:87,healthMin:39,ageMin:102},
      effects:{agility:5,hygiene:8,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1137",cat:"memory",weight:3,minStage:"adolescent",season:"summer",
      cond:{moodMin:5,moodMax:76,healthMin:30,ageMin:73},
      effects:{health:-1,health:-4,xp:8},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1138",cat:"mutation",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:30,moodMax:96,healthMin:18,ageMin:69},
      effects:{discipline:-7,mood:-2,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1139",cat:"season",weight:10,minStage:"elder",season:"winter",
      cond:{moodMin:10,moodMax:81,healthMin:49,ageMin:12},
      effects:{bond:11,energy:2,xp:8},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1140",cat:"discovery",weight:4,minStage:"egg",season:"any",
      cond:{moodMin:33,moodMax:97,healthMin:18,ageMin:46},
      effects:{satiety:7,satiety:3,xp:1},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1141",cat:"weather",weight:8,minStage:"hatchling",season:"spring",
      cond:{moodMin:37,moodMax:72,healthMin:27,ageMin:103},
      effects:{strength:-3,curiosity:-5,xp:6},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1142",cat:"visitor",weight:9,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:98,healthMin:49,ageMin:60},
      effects:{mood:-4,discipline:4,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1143",cat:"dream-echo",weight:7,minStage:"adolescent",season:"autumn",
      cond:{moodMin:17,moodMax:74,healthMin:38,ageMin:50},
      effects:{creativity:11,creativity:7,xp:4},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1144",cat:"ecosystem",weight:8,minStage:"adult",season:"winter",
      cond:{moodMin:28,moodMax:75,healthMin:47,ageMin:67},
      effects:{hygiene:5,agility:-4,xp:8},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1145",cat:"milestone",weight:6,minStage:"elder",season:"any",
      cond:{moodMin:23,moodMax:98,healthMin:37,ageMin:110},
      effects:{curiosity:11,strength:6,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1146",cat:"mischief",weight:7,minStage:"egg",season:"spring",
      cond:{moodMin:25,moodMax:72,healthMin:34,ageMin:92},
      effects:{intelligence:-5,intelligence:8,xp:11},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1147",cat:"illness-onset",weight:4,minStage:"hatchling",season:"summer",
      cond:{moodMin:27,moodMax:77,healthMin:49,ageMin:98},
      effects:{energy:9,bond:10,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1148",cat:"gift",weight:5,minStage:"juvenile",season:"autumn",
      cond:{moodMin:23,moodMax:67,healthMin:20,ageMin:8},
      effects:{agility:-4,hygiene:-3,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1149",cat:"memory",weight:10,minStage:"adolescent",season:"winter",
      cond:{moodMin:39,moodMax:93,healthMin:15,ageMin:47},
      effects:{health:4,health:-1,xp:2},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1150",cat:"mutation",weight:2,minStage:"adult",season:"any",
      cond:{moodMin:3,moodMax:70,healthMin:0,ageMin:1},
      effects:{discipline:9,mood:6,xp:11},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1151",cat:"season",weight:8,minStage:"elder",season:"spring",
      cond:{moodMin:2,moodMax:78,healthMin:16,ageMin:28},
      effects:{bond:1,energy:7,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1152",cat:"discovery",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:18,moodMax:88,healthMin:39,ageMin:66},
      effects:{satiety:0,satiety:6,xp:9},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1153",cat:"weather",weight:1,minStage:"hatchling",season:"autumn",
      cond:{moodMin:3,moodMax:92,healthMin:41,ageMin:42},
      effects:{strength:8,curiosity:6,xp:0},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1154",cat:"visitor",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:32,moodMax:70,healthMin:32,ageMin:104},
      effects:{mood:-6,discipline:-1,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1155",cat:"dream-echo",weight:1,minStage:"adolescent",season:"any",
      cond:{moodMin:30,moodMax:90,healthMin:23,ageMin:98},
      effects:{creativity:-3,creativity:9,xp:11},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1156",cat:"ecosystem",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:30,moodMax:63,healthMin:23,ageMin:33},
      effects:{hygiene:6,agility:-4,xp:7},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1157",cat:"milestone",weight:1,minStage:"elder",season:"summer",
      cond:{moodMin:33,moodMax:83,healthMin:13,ageMin:0},
      effects:{curiosity:6,strength:-3,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1158",cat:"mischief",weight:7,minStage:"egg",season:"autumn",
      cond:{moodMin:4,moodMax:69,healthMin:30,ageMin:88},
      effects:{intelligence:6,intelligence:-3,xp:5},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1159",cat:"illness-onset",weight:1,minStage:"hatchling",season:"winter",
      cond:{moodMin:10,moodMax:63,healthMin:3,ageMin:111},
      effects:{energy:0,bond:-6,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1160",cat:"gift",weight:1,minStage:"juvenile",season:"any",
      cond:{moodMin:16,moodMax:71,healthMin:29,ageMin:53},
      effects:{agility:5,hygiene:9,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1161",cat:"memory",weight:8,minStage:"adolescent",season:"spring",
      cond:{moodMin:34,moodMax:88,healthMin:25,ageMin:102},
      effects:{health:7,health:-6,xp:3},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1162",cat:"mutation",weight:4,minStage:"adult",season:"summer",
      cond:{moodMin:34,moodMax:83,healthMin:35,ageMin:76},
      effects:{discipline:9,mood:-6,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1163",cat:"season",weight:7,minStage:"elder",season:"autumn",
      cond:{moodMin:13,moodMax:88,healthMin:33,ageMin:9},
      effects:{bond:-7,energy:0,xp:10},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1164",cat:"discovery",weight:4,minStage:"egg",season:"winter",
      cond:{moodMin:23,moodMax:66,healthMin:5,ageMin:54},
      effects:{satiety:9,satiety:6,xp:11},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1165",cat:"weather",weight:3,minStage:"hatchling",season:"any",
      cond:{moodMin:9,moodMax:69,healthMin:33,ageMin:86},
      effects:{strength:5,curiosity:7,xp:6},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1166",cat:"visitor",weight:6,minStage:"juvenile",season:"spring",
      cond:{moodMin:12,moodMax:85,healthMin:3,ageMin:75},
      effects:{mood:3,discipline:-3,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1167",cat:"dream-echo",weight:6,minStage:"adolescent",season:"summer",
      cond:{moodMin:4,moodMax:77,healthMin:48,ageMin:106},
      effects:{creativity:1,creativity:-1,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1168",cat:"ecosystem",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:31,moodMax:79,healthMin:31,ageMin:84},
      effects:{hygiene:6,agility:-1,xp:11},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1169",cat:"milestone",weight:9,minStage:"elder",season:"winter",
      cond:{moodMin:35,moodMax:65,healthMin:29,ageMin:77},
      effects:{curiosity:10,strength:-1,xp:11},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1170",cat:"mischief",weight:1,minStage:"egg",season:"any",
      cond:{moodMin:11,moodMax:63,healthMin:8,ageMin:2},
      effects:{intelligence:3,intelligence:8,xp:10},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1171",cat:"illness-onset",weight:2,minStage:"hatchling",season:"spring",
      cond:{moodMin:32,moodMax:94,healthMin:19,ageMin:64},
      effects:{energy:11,bond:-3,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1172",cat:"gift",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:38,moodMax:70,healthMin:15,ageMin:98},
      effects:{agility:4,hygiene:4,xp:9},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1173",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:7,moodMax:94,healthMin:38,ageMin:113},
      effects:{health:3,health:4,xp:11},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1174",cat:"mutation",weight:10,minStage:"adult",season:"winter",
      cond:{moodMin:20,moodMax:91,healthMin:16,ageMin:46},
      effects:{discipline:5,mood:1,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1175",cat:"season",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:8,moodMax:82,healthMin:33,ageMin:67},
      effects:{bond:12,energy:3,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1176",cat:"discovery",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:35,moodMax:64,healthMin:42,ageMin:43},
      effects:{satiety:6,satiety:7,xp:0},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1177",cat:"weather",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:24,moodMax:84,healthMin:8,ageMin:62},
      effects:{strength:7,curiosity:2,xp:0},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1178",cat:"visitor",weight:3,minStage:"juvenile",season:"autumn",
      cond:{moodMin:6,moodMax:96,healthMin:31,ageMin:116},
      effects:{mood:-2,discipline:10,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1179",cat:"dream-echo",weight:4,minStage:"adolescent",season:"winter",
      cond:{moodMin:5,moodMax:84,healthMin:43,ageMin:86},
      effects:{creativity:7,creativity:6,xp:10},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1180",cat:"ecosystem",weight:2,minStage:"adult",season:"any",
      cond:{moodMin:19,moodMax:86,healthMin:46,ageMin:79},
      effects:{hygiene:11,agility:8,xp:2},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1181",cat:"milestone",weight:10,minStage:"elder",season:"spring",
      cond:{moodMin:34,moodMax:88,healthMin:2,ageMin:118},
      effects:{curiosity:-4,strength:-5,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1182",cat:"mischief",weight:1,minStage:"egg",season:"summer",
      cond:{moodMin:5,moodMax:81,healthMin:43,ageMin:9},
      effects:{intelligence:-4,intelligence:5,xp:6},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1183",cat:"illness-onset",weight:6,minStage:"hatchling",season:"autumn",
      cond:{moodMin:7,moodMax:89,healthMin:5,ageMin:25},
      effects:{energy:-6,bond:5,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1184",cat:"gift",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:27,moodMax:97,healthMin:7,ageMin:49},
      effects:{agility:12,hygiene:4,xp:8},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1185",cat:"memory",weight:10,minStage:"adolescent",season:"any",
      cond:{moodMin:28,moodMax:70,healthMin:38,ageMin:116},
      effects:{health:11,health:10,xp:2},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1186",cat:"mutation",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:22,moodMax:75,healthMin:24,ageMin:106},
      effects:{discipline:-7,mood:-1,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1187",cat:"season",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:34,moodMax:90,healthMin:41,ageMin:8},
      effects:{bond:4,energy:5,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1188",cat:"discovery",weight:3,minStage:"egg",season:"autumn",
      cond:{moodMin:8,moodMax:89,healthMin:16,ageMin:36},
      effects:{satiety:-2,satiety:-3,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1189",cat:"weather",weight:9,minStage:"hatchling",season:"winter",
      cond:{moodMin:9,moodMax:77,healthMin:39,ageMin:15},
      effects:{strength:3,curiosity:0,xp:7},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1190",cat:"visitor",weight:7,minStage:"juvenile",season:"any",
      cond:{moodMin:26,moodMax:75,healthMin:40,ageMin:52},
      effects:{mood:-7,discipline:8,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1191",cat:"dream-echo",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:37,moodMax:83,healthMin:36,ageMin:58},
      effects:{creativity:-1,creativity:-4,xp:1},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1192",cat:"ecosystem",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:14,moodMax:72,healthMin:36,ageMin:42},
      effects:{hygiene:9,agility:4,xp:9},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1193",cat:"milestone",weight:4,minStage:"elder",season:"autumn",
      cond:{moodMin:18,moodMax:92,healthMin:6,ageMin:71},
      effects:{curiosity:-2,strength:8,xp:1},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1194",cat:"mischief",weight:2,minStage:"egg",season:"winter",
      cond:{moodMin:12,moodMax:97,healthMin:13,ageMin:55},
      effects:{intelligence:-6,intelligence:-3,xp:7},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1195",cat:"illness-onset",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:19,moodMax:70,healthMin:25,ageMin:83},
      effects:{energy:0,bond:0,xp:3},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1196",cat:"gift",weight:8,minStage:"juvenile",season:"spring",
      cond:{moodMin:7,moodMax:74,healthMin:34,ageMin:17},
      effects:{agility:12,hygiene:-4,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1197",cat:"memory",weight:7,minStage:"adolescent",season:"summer",
      cond:{moodMin:36,moodMax:70,healthMin:20,ageMin:80},
      effects:{health:6,health:-4,xp:3},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1198",cat:"mutation",weight:9,minStage:"adult",season:"autumn",
      cond:{moodMin:36,moodMax:65,healthMin:27,ageMin:94},
      effects:{discipline:11,mood:-2,xp:4},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1199",cat:"season",weight:1,minStage:"elder",season:"winter",
      cond:{moodMin:13,moodMax:79,healthMin:39,ageMin:17},
      effects:{bond:5,energy:-1,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1200",cat:"discovery",weight:3,minStage:"egg",season:"any",
      cond:{moodMin:16,moodMax:60,healthMin:16,ageMin:112},
      effects:{satiety:9,satiety:4,xp:4},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1201",cat:"weather",weight:10,minStage:"hatchling",season:"spring",
      cond:{moodMin:35,moodMax:89,healthMin:37,ageMin:55},
      effects:{strength:-7,curiosity:-6,xp:5},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1202",cat:"visitor",weight:6,minStage:"juvenile",season:"summer",
      cond:{moodMin:29,moodMax:73,healthMin:41,ageMin:15},
      effects:{mood:-3,discipline:1,xp:4},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1203",cat:"dream-echo",weight:6,minStage:"adolescent",season:"autumn",
      cond:{moodMin:8,moodMax:76,healthMin:18,ageMin:41},
      effects:{creativity:2,creativity:-2,xp:0},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1204",cat:"ecosystem",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:37,moodMax:87,healthMin:7,ageMin:9},
      effects:{hygiene:5,agility:-2,xp:9},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1205",cat:"milestone",weight:3,minStage:"elder",season:"any",
      cond:{moodMin:19,moodMax:65,healthMin:0,ageMin:58},
      effects:{curiosity:12,strength:10,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1206",cat:"mischief",weight:5,minStage:"egg",season:"spring",
      cond:{moodMin:36,moodMax:99,healthMin:43,ageMin:93},
      effects:{intelligence:10,intelligence:8,xp:6},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1207",cat:"illness-onset",weight:8,minStage:"hatchling",season:"summer",
      cond:{moodMin:30,moodMax:85,healthMin:7,ageMin:87},
      effects:{energy:6,bond:7,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1208",cat:"gift",weight:6,minStage:"juvenile",season:"autumn",
      cond:{moodMin:13,moodMax:87,healthMin:7,ageMin:50},
      effects:{agility:8,hygiene:4,xp:5},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1209",cat:"memory",weight:2,minStage:"adolescent",season:"winter",
      cond:{moodMin:11,moodMax:89,healthMin:6,ageMin:76},
      effects:{health:0,health:0,xp:1},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1210",cat:"mutation",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:16,moodMax:86,healthMin:5,ageMin:112},
      effects:{discipline:2,mood:4,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1211",cat:"season",weight:5,minStage:"elder",season:"spring",
      cond:{moodMin:18,moodMax:86,healthMin:1,ageMin:105},
      effects:{bond:0,energy:-1,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1212",cat:"discovery",weight:9,minStage:"egg",season:"summer",
      cond:{moodMin:35,moodMax:88,healthMin:19,ageMin:9},
      effects:{satiety:12,satiety:9,xp:5},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1213",cat:"weather",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:10,moodMax:81,healthMin:33,ageMin:91},
      effects:{strength:12,curiosity:-5,xp:1},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1214",cat:"visitor",weight:2,minStage:"juvenile",season:"winter",
      cond:{moodMin:39,moodMax:98,healthMin:19,ageMin:30},
      effects:{mood:3,discipline:2,xp:7},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1215",cat:"dream-echo",weight:6,minStage:"adolescent",season:"any",
      cond:{moodMin:14,moodMax:83,healthMin:8,ageMin:118},
      effects:{creativity:4,creativity:10,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1216",cat:"ecosystem",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:13,moodMax:72,healthMin:35,ageMin:54},
      effects:{hygiene:10,agility:-6,xp:7},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1217",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:24,moodMax:66,healthMin:15,ageMin:4},
      effects:{curiosity:-7,strength:-3,xp:6},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1218",cat:"mischief",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:1,moodMax:96,healthMin:48,ageMin:28},
      effects:{intelligence:7,intelligence:-4,xp:11},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1219",cat:"illness-onset",weight:3,minStage:"hatchling",season:"winter",
      cond:{moodMin:16,moodMax:63,healthMin:14,ageMin:24},
      effects:{energy:-4,bond:-6,xp:5},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1220",cat:"gift",weight:10,minStage:"juvenile",season:"any",
      cond:{moodMin:37,moodMax:61,healthMin:44,ageMin:5},
      effects:{agility:3,hygiene:-4,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1221",cat:"memory",weight:9,minStage:"adolescent",season:"spring",
      cond:{moodMin:4,moodMax:88,healthMin:35,ageMin:2},
      effects:{health:-4,health:6,xp:3},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1222",cat:"mutation",weight:1,minStage:"adult",season:"summer",
      cond:{moodMin:39,moodMax:94,healthMin:32,ageMin:51},
      effects:{discipline:4,mood:-6,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1223",cat:"season",weight:9,minStage:"elder",season:"autumn",
      cond:{moodMin:17,moodMax:80,healthMin:42,ageMin:104},
      effects:{bond:-8,energy:4,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1224",cat:"discovery",weight:7,minStage:"egg",season:"winter",
      cond:{moodMin:21,moodMax:83,healthMin:3,ageMin:85},
      effects:{satiety:-3,satiety:7,xp:2},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1225",cat:"weather",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:4,moodMax:74,healthMin:10,ageMin:61},
      effects:{strength:-7,curiosity:-4,xp:8},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1226",cat:"visitor",weight:4,minStage:"juvenile",season:"spring",
      cond:{moodMin:37,moodMax:82,healthMin:45,ageMin:66},
      effects:{mood:7,discipline:1,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1227",cat:"dream-echo",weight:10,minStage:"adolescent",season:"summer",
      cond:{moodMin:26,moodMax:81,healthMin:22,ageMin:18},
      effects:{creativity:4,creativity:-3,xp:9},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1228",cat:"ecosystem",weight:6,minStage:"adult",season:"autumn",
      cond:{moodMin:3,moodMax:91,healthMin:45,ageMin:113},
      effects:{hygiene:9,agility:-5,xp:3},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1229",cat:"milestone",weight:10,minStage:"elder",season:"winter",
      cond:{moodMin:11,moodMax:98,healthMin:46,ageMin:100},
      effects:{curiosity:3,strength:9,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1230",cat:"mischief",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:31,moodMax:74,healthMin:32,ageMin:30},
      effects:{intelligence:0,intelligence:2,xp:1},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1231",cat:"illness-onset",weight:1,minStage:"hatchling",season:"spring",
      cond:{moodMin:33,moodMax:89,healthMin:25,ageMin:118},
      effects:{energy:7,bond:-2,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1232",cat:"gift",weight:5,minStage:"juvenile",season:"summer",
      cond:{moodMin:29,moodMax:75,healthMin:12,ageMin:101},
      effects:{agility:5,hygiene:4,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1233",cat:"memory",weight:1,minStage:"adolescent",season:"autumn",
      cond:{moodMin:34,moodMax:82,healthMin:36,ageMin:36},
      effects:{health:-1,health:9,xp:2},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1234",cat:"mutation",weight:5,minStage:"adult",season:"winter",
      cond:{moodMin:27,moodMax:99,healthMin:18,ageMin:28},
      effects:{discipline:11,mood:1,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1235",cat:"season",weight:1,minStage:"elder",season:"any",
      cond:{moodMin:31,moodMax:90,healthMin:24,ageMin:118},
      effects:{bond:10,energy:-3,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1236",cat:"discovery",weight:10,minStage:"egg",season:"spring",
      cond:{moodMin:9,moodMax:83,healthMin:3,ageMin:62},
      effects:{satiety:-5,satiety:9,xp:7},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1237",cat:"weather",weight:1,minStage:"hatchling",season:"summer",
      cond:{moodMin:25,moodMax:83,healthMin:47,ageMin:7},
      effects:{strength:1,curiosity:5,xp:0},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1238",cat:"visitor",weight:7,minStage:"juvenile",season:"autumn",
      cond:{moodMin:13,moodMax:83,healthMin:38,ageMin:53},
      effects:{mood:-8,discipline:7,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1239",cat:"dream-echo",weight:7,minStage:"adolescent",season:"winter",
      cond:{moodMin:31,moodMax:94,healthMin:24,ageMin:88},
      effects:{creativity:8,creativity:10,xp:11},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1240",cat:"ecosystem",weight:7,minStage:"adult",season:"any",
      cond:{moodMin:14,moodMax:86,healthMin:38,ageMin:57},
      effects:{hygiene:8,agility:10,xp:7},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1241",cat:"milestone",weight:5,minStage:"elder",season:"spring",
      cond:{moodMin:39,moodMax:81,healthMin:36,ageMin:46},
      effects:{curiosity:-8,strength:0,xp:7},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1242",cat:"mischief",weight:5,minStage:"egg",season:"summer",
      cond:{moodMin:13,moodMax:70,healthMin:19,ageMin:103},
      effects:{intelligence:-5,intelligence:4,xp:4},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1243",cat:"illness-onset",weight:4,minStage:"hatchling",season:"autumn",
      cond:{moodMin:23,moodMax:66,healthMin:47,ageMin:57},
      effects:{energy:-3,bond:2,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1244",cat:"gift",weight:4,minStage:"juvenile",season:"winter",
      cond:{moodMin:18,moodMax:91,healthMin:42,ageMin:3},
      effects:{agility:1,hygiene:10,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1245",cat:"memory",weight:5,minStage:"adolescent",season:"any",
      cond:{moodMin:24,moodMax:77,healthMin:17,ageMin:32},
      effects:{health:1,health:1,xp:3},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1246",cat:"mutation",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:27,moodMax:91,healthMin:36,ageMin:73},
      effects:{discipline:2,mood:-1,xp:8},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1247",cat:"season",weight:9,minStage:"elder",season:"summer",
      cond:{moodMin:16,moodMax:82,healthMin:21,ageMin:111},
      effects:{bond:2,energy:9,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1248",cat:"discovery",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:1,moodMax:87,healthMin:49,ageMin:13},
      effects:{satiety:-3,satiety:-4,xp:10},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1249",cat:"weather",weight:5,minStage:"hatchling",season:"winter",
      cond:{moodMin:32,moodMax:76,healthMin:29,ageMin:90},
      effects:{strength:12,curiosity:-4,xp:11},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1250",cat:"visitor",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:20,moodMax:61,healthMin:25,ageMin:21},
      effects:{mood:0,discipline:10,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1251",cat:"dream-echo",weight:1,minStage:"adolescent",season:"spring",
      cond:{moodMin:12,moodMax:95,healthMin:40,ageMin:6},
      effects:{creativity:-2,creativity:-3,xp:11},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1252",cat:"ecosystem",weight:2,minStage:"adult",season:"summer",
      cond:{moodMin:20,moodMax:93,healthMin:27,ageMin:100},
      effects:{hygiene:7,agility:-6,xp:10},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1253",cat:"milestone",weight:10,minStage:"elder",season:"autumn",
      cond:{moodMin:28,moodMax:92,healthMin:33,ageMin:15},
      effects:{curiosity:-8,strength:7,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1254",cat:"mischief",weight:5,minStage:"egg",season:"winter",
      cond:{moodMin:31,moodMax:83,healthMin:21,ageMin:88},
      effects:{intelligence:11,intelligence:5,xp:9},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1255",cat:"illness-onset",weight:8,minStage:"hatchling",season:"any",
      cond:{moodMin:11,moodMax:85,healthMin:12,ageMin:10},
      effects:{energy:10,bond:6,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1256",cat:"gift",weight:8,minStage:"juvenile",season:"spring",
      cond:{moodMin:34,moodMax:81,healthMin:14,ageMin:20},
      effects:{agility:2,hygiene:5,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1257",cat:"memory",weight:2,minStage:"adolescent",season:"summer",
      cond:{moodMin:9,moodMax:62,healthMin:15,ageMin:1},
      effects:{health:-2,health:-4,xp:0},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1258",cat:"mutation",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:18,moodMax:70,healthMin:36,ageMin:52},
      effects:{discipline:0,mood:-3,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1259",cat:"season",weight:6,minStage:"elder",season:"winter",
      cond:{moodMin:6,moodMax:60,healthMin:6,ageMin:35},
      effects:{bond:8,energy:3,xp:7},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1260",cat:"discovery",weight:10,minStage:"egg",season:"any",
      cond:{moodMin:15,moodMax:81,healthMin:43,ageMin:63},
      effects:{satiety:-3,satiety:8,xp:10},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1261",cat:"weather",weight:1,minStage:"hatchling",season:"spring",
      cond:{moodMin:27,moodMax:63,healthMin:21,ageMin:28},
      effects:{strength:4,curiosity:5,xp:1},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1262",cat:"visitor",weight:7,minStage:"juvenile",season:"summer",
      cond:{moodMin:39,moodMax:89,healthMin:13,ageMin:99},
      effects:{mood:10,discipline:5,xp:1},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1263",cat:"dream-echo",weight:9,minStage:"adolescent",season:"autumn",
      cond:{moodMin:13,moodMax:81,healthMin:45,ageMin:34},
      effects:{creativity:9,creativity:7,xp:10},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1264",cat:"ecosystem",weight:3,minStage:"adult",season:"winter",
      cond:{moodMin:26,moodMax:66,healthMin:28,ageMin:53},
      effects:{hygiene:-1,agility:-4,xp:5},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1265",cat:"milestone",weight:3,minStage:"elder",season:"any",
      cond:{moodMin:7,moodMax:64,healthMin:48,ageMin:117},
      effects:{curiosity:7,strength:9,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1266",cat:"mischief",weight:4,minStage:"egg",season:"spring",
      cond:{moodMin:11,moodMax:75,healthMin:15,ageMin:77},
      effects:{intelligence:9,intelligence:7,xp:4},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1267",cat:"illness-onset",weight:3,minStage:"hatchling",season:"summer",
      cond:{moodMin:6,moodMax:82,healthMin:30,ageMin:69},
      effects:{energy:-5,bond:-6,xp:1},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1268",cat:"gift",weight:4,minStage:"juvenile",season:"autumn",
      cond:{moodMin:31,moodMax:96,healthMin:11,ageMin:111},
      effects:{agility:8,hygiene:6,xp:0},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1269",cat:"memory",weight:4,minStage:"adolescent",season:"winter",
      cond:{moodMin:17,moodMax:74,healthMin:43,ageMin:79},
      effects:{health:11,health:8,xp:7},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1270",cat:"mutation",weight:5,minStage:"adult",season:"any",
      cond:{moodMin:27,moodMax:63,healthMin:8,ageMin:76},
      effects:{discipline:3,mood:-5,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1271",cat:"season",weight:2,minStage:"elder",season:"spring",
      cond:{moodMin:19,moodMax:66,healthMin:45,ageMin:64},
      effects:{bond:-2,energy:-6,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1272",cat:"discovery",weight:10,minStage:"egg",season:"summer",
      cond:{moodMin:13,moodMax:83,healthMin:15,ageMin:42},
      effects:{satiety:-7,satiety:8,xp:4},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1273",cat:"weather",weight:10,minStage:"hatchling",season:"autumn",
      cond:{moodMin:12,moodMax:72,healthMin:21,ageMin:115},
      effects:{strength:2,curiosity:-6,xp:7},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1274",cat:"visitor",weight:6,minStage:"juvenile",season:"winter",
      cond:{moodMin:18,moodMax:88,healthMin:21,ageMin:46},
      effects:{mood:7,discipline:8,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1275",cat:"dream-echo",weight:5,minStage:"adolescent",season:"any",
      cond:{moodMin:2,moodMax:86,healthMin:4,ageMin:105},
      effects:{creativity:-8,creativity:5,xp:0},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1276",cat:"ecosystem",weight:7,minStage:"adult",season:"spring",
      cond:{moodMin:2,moodMax:88,healthMin:48,ageMin:103},
      effects:{hygiene:2,agility:3,xp:5},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1277",cat:"milestone",weight:1,minStage:"elder",season:"summer",
      cond:{moodMin:3,moodMax:66,healthMin:44,ageMin:115},
      effects:{curiosity:8,strength:0,xp:0},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1278",cat:"mischief",weight:8,minStage:"egg",season:"autumn",
      cond:{moodMin:37,moodMax:62,healthMin:15,ageMin:73},
      effects:{intelligence:2,intelligence:6,xp:8},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1279",cat:"illness-onset",weight:1,minStage:"hatchling",season:"winter",
      cond:{moodMin:14,moodMax:63,healthMin:45,ageMin:95},
      effects:{energy:3,bond:10,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1280",cat:"gift",weight:5,minStage:"juvenile",season:"any",
      cond:{moodMin:2,moodMax:89,healthMin:49,ageMin:101},
      effects:{agility:7,hygiene:-5,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1281",cat:"memory",weight:9,minStage:"adolescent",season:"spring",
      cond:{moodMin:25,moodMax:89,healthMin:39,ageMin:20},
      effects:{health:4,health:0,xp:5},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1282",cat:"mutation",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:29,moodMax:95,healthMin:4,ageMin:13},
      effects:{discipline:0,mood:-3,xp:5},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1283",cat:"season",weight:3,minStage:"elder",season:"autumn",
      cond:{moodMin:34,moodMax:99,healthMin:26,ageMin:110},
      effects:{bond:9,energy:4,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1284",cat:"discovery",weight:8,minStage:"egg",season:"winter",
      cond:{moodMin:16,moodMax:81,healthMin:26,ageMin:54},
      effects:{satiety:11,satiety:-4,xp:11},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1285",cat:"weather",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:26,moodMax:72,healthMin:9,ageMin:62},
      effects:{strength:7,curiosity:8,xp:11},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1286",cat:"visitor",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:25,moodMax:70,healthMin:34,ageMin:41},
      effects:{mood:4,discipline:9,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1287",cat:"dream-echo",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:20,moodMax:67,healthMin:35,ageMin:75},
      effects:{creativity:9,creativity:-6,xp:4},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1288",cat:"ecosystem",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:20,moodMax:77,healthMin:39,ageMin:95},
      effects:{hygiene:4,agility:-2,xp:6},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1289",cat:"milestone",weight:5,minStage:"elder",season:"winter",
      cond:{moodMin:21,moodMax:64,healthMin:34,ageMin:33},
      effects:{curiosity:9,strength:-2,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1290",cat:"mischief",weight:2,minStage:"egg",season:"any",
      cond:{moodMin:28,moodMax:81,healthMin:12,ageMin:114},
      effects:{intelligence:4,intelligence:4,xp:2},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1291",cat:"illness-onset",weight:4,minStage:"hatchling",season:"spring",
      cond:{moodMin:31,moodMax:89,healthMin:4,ageMin:93},
      effects:{energy:5,bond:3,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1292",cat:"gift",weight:2,minStage:"juvenile",season:"summer",
      cond:{moodMin:28,moodMax:81,healthMin:43,ageMin:23},
      effects:{agility:-8,hygiene:-1,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1293",cat:"memory",weight:7,minStage:"adolescent",season:"autumn",
      cond:{moodMin:31,moodMax:69,healthMin:39,ageMin:92},
      effects:{health:0,health:3,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1294",cat:"mutation",weight:1,minStage:"adult",season:"winter",
      cond:{moodMin:29,moodMax:95,healthMin:22,ageMin:96},
      effects:{discipline:3,mood:1,xp:9},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1295",cat:"season",weight:6,minStage:"elder",season:"any",
      cond:{moodMin:11,moodMax:79,healthMin:21,ageMin:68},
      effects:{bond:5,energy:4,xp:5},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1296",cat:"discovery",weight:4,minStage:"egg",season:"spring",
      cond:{moodMin:13,moodMax:73,healthMin:35,ageMin:27},
      effects:{satiety:-5,satiety:-1,xp:0},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1297",cat:"weather",weight:5,minStage:"hatchling",season:"summer",
      cond:{moodMin:7,moodMax:60,healthMin:23,ageMin:62},
      effects:{strength:1,curiosity:6,xp:10},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1298",cat:"visitor",weight:9,minStage:"juvenile",season:"autumn",
      cond:{moodMin:19,moodMax:88,healthMin:12,ageMin:63},
      effects:{mood:-5,discipline:-2,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1299",cat:"dream-echo",weight:1,minStage:"adolescent",season:"winter",
      cond:{moodMin:1,moodMax:65,healthMin:21,ageMin:114},
      effects:{creativity:2,creativity:9,xp:7},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1300",cat:"ecosystem",weight:8,minStage:"adult",season:"any",
      cond:{moodMin:38,moodMax:97,healthMin:5,ageMin:102},
      effects:{hygiene:10,agility:-6,xp:6},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1301",cat:"milestone",weight:8,minStage:"elder",season:"spring",
      cond:{moodMin:33,moodMax:95,healthMin:31,ageMin:55},
      effects:{curiosity:-6,strength:10,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1302",cat:"mischief",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:37,moodMax:93,healthMin:6,ageMin:58},
      effects:{intelligence:9,intelligence:-2,xp:5},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1303",cat:"illness-onset",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:3,moodMax:66,healthMin:20,ageMin:67},
      effects:{energy:6,bond:2,xp:4},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1304",cat:"gift",weight:9,minStage:"juvenile",season:"winter",
      cond:{moodMin:22,moodMax:98,healthMin:5,ageMin:4},
      effects:{agility:6,hygiene:-4,xp:4},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1305",cat:"memory",weight:5,minStage:"adolescent",season:"any",
      cond:{moodMin:24,moodMax:76,healthMin:49,ageMin:61},
      effects:{health:1,health:1,xp:10},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1306",cat:"mutation",weight:6,minStage:"adult",season:"spring",
      cond:{moodMin:39,moodMax:77,healthMin:11,ageMin:100},
      effects:{discipline:9,mood:-4,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1307",cat:"season",weight:2,minStage:"elder",season:"summer",
      cond:{moodMin:7,moodMax:69,healthMin:14,ageMin:39},
      effects:{bond:1,energy:-1,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1308",cat:"discovery",weight:6,minStage:"egg",season:"autumn",
      cond:{moodMin:20,moodMax:97,healthMin:36,ageMin:51},
      effects:{satiety:5,satiety:8,xp:4},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1309",cat:"weather",weight:2,minStage:"hatchling",season:"winter",
      cond:{moodMin:10,moodMax:88,healthMin:5,ageMin:43},
      effects:{strength:10,curiosity:4,xp:2},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1310",cat:"visitor",weight:6,minStage:"juvenile",season:"any",
      cond:{moodMin:8,moodMax:98,healthMin:7,ageMin:108},
      effects:{mood:4,discipline:-3,xp:2},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1311",cat:"dream-echo",weight:2,minStage:"adolescent",season:"spring",
      cond:{moodMin:31,moodMax:82,healthMin:2,ageMin:4},
      effects:{creativity:0,creativity:0,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1312",cat:"ecosystem",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:3,moodMax:61,healthMin:26,ageMin:40},
      effects:{hygiene:-2,agility:10,xp:0},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1313",cat:"milestone",weight:7,minStage:"elder",season:"autumn",
      cond:{moodMin:28,moodMax:95,healthMin:2,ageMin:48},
      effects:{curiosity:4,strength:5,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1314",cat:"mischief",weight:5,minStage:"egg",season:"winter",
      cond:{moodMin:32,moodMax:67,healthMin:49,ageMin:70},
      effects:{intelligence:-8,intelligence:-3,xp:5},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1315",cat:"illness-onset",weight:5,minStage:"hatchling",season:"any",
      cond:{moodMin:4,moodMax:70,healthMin:38,ageMin:68},
      effects:{energy:-3,bond:-3,xp:2},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1316",cat:"gift",weight:7,minStage:"juvenile",season:"spring",
      cond:{moodMin:21,moodMax:83,healthMin:26,ageMin:101},
      effects:{agility:7,hygiene:7,xp:3},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1317",cat:"memory",weight:7,minStage:"adolescent",season:"summer",
      cond:{moodMin:13,moodMax:86,healthMin:25,ageMin:6},
      effects:{health:-1,health:6,xp:7},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1318",cat:"mutation",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:19,moodMax:91,healthMin:14,ageMin:107},
      effects:{discipline:1,mood:-6,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1319",cat:"season",weight:3,minStage:"elder",season:"winter",
      cond:{moodMin:3,moodMax:95,healthMin:9,ageMin:98},
      effects:{bond:-6,energy:7,xp:9},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1320",cat:"discovery",weight:10,minStage:"egg",season:"any",
      cond:{moodMin:19,moodMax:73,healthMin:13,ageMin:53},
      effects:{satiety:-1,satiety:5,xp:0},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1321",cat:"weather",weight:8,minStage:"hatchling",season:"spring",
      cond:{moodMin:21,moodMax:81,healthMin:11,ageMin:37},
      effects:{strength:-6,curiosity:-3,xp:1},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1322",cat:"visitor",weight:2,minStage:"juvenile",season:"summer",
      cond:{moodMin:9,moodMax:97,healthMin:6,ageMin:66},
      effects:{mood:-6,discipline:8,xp:9},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1323",cat:"dream-echo",weight:1,minStage:"adolescent",season:"autumn",
      cond:{moodMin:22,moodMax:84,healthMin:7,ageMin:15},
      effects:{creativity:0,creativity:8,xp:2},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1324",cat:"ecosystem",weight:4,minStage:"adult",season:"winter",
      cond:{moodMin:26,moodMax:76,healthMin:20,ageMin:8},
      effects:{hygiene:-7,agility:9,xp:8},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1325",cat:"milestone",weight:10,minStage:"elder",season:"any",
      cond:{moodMin:28,moodMax:96,healthMin:38,ageMin:106},
      effects:{curiosity:7,strength:3,xp:3},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1326",cat:"mischief",weight:3,minStage:"egg",season:"spring",
      cond:{moodMin:7,moodMax:77,healthMin:22,ageMin:72},
      effects:{intelligence:-5,intelligence:5,xp:2},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1327",cat:"illness-onset",weight:8,minStage:"hatchling",season:"summer",
      cond:{moodMin:11,moodMax:66,healthMin:12,ageMin:116},
      effects:{energy:3,bond:-2,xp:1},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1328",cat:"gift",weight:1,minStage:"juvenile",season:"autumn",
      cond:{moodMin:28,moodMax:87,healthMin:17,ageMin:103},
      effects:{agility:12,hygiene:10,xp:10},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1329",cat:"memory",weight:8,minStage:"adolescent",season:"winter",
      cond:{moodMin:13,moodMax:88,healthMin:9,ageMin:70},
      effects:{health:-7,health:-6,xp:9},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1330",cat:"mutation",weight:1,minStage:"adult",season:"any",
      cond:{moodMin:13,moodMax:82,healthMin:43,ageMin:63},
      effects:{discipline:-3,mood:4,xp:8},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1331",cat:"season",weight:7,minStage:"elder",season:"spring",
      cond:{moodMin:22,moodMax:91,healthMin:11,ageMin:72},
      effects:{bond:10,energy:3,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1332",cat:"discovery",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:18,moodMax:63,healthMin:19,ageMin:93},
      effects:{satiety:3,satiety:-5,xp:4},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1333",cat:"weather",weight:2,minStage:"hatchling",season:"autumn",
      cond:{moodMin:20,moodMax:86,healthMin:16,ageMin:99},
      effects:{strength:5,curiosity:-1,xp:11},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1334",cat:"visitor",weight:8,minStage:"juvenile",season:"winter",
      cond:{moodMin:26,moodMax:62,healthMin:36,ageMin:40},
      effects:{mood:7,discipline:-3,xp:11},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1335",cat:"dream-echo",weight:9,minStage:"adolescent",season:"any",
      cond:{moodMin:26,moodMax:95,healthMin:46,ageMin:70},
      effects:{creativity:6,creativity:-3,xp:6},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1336",cat:"ecosystem",weight:9,minStage:"adult",season:"spring",
      cond:{moodMin:22,moodMax:99,healthMin:18,ageMin:88},
      effects:{hygiene:0,agility:2,xp:7},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1337",cat:"milestone",weight:2,minStage:"elder",season:"summer",
      cond:{moodMin:31,moodMax:70,healthMin:0,ageMin:56},
      effects:{curiosity:-7,strength:9,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1338",cat:"mischief",weight:1,minStage:"egg",season:"autumn",
      cond:{moodMin:24,moodMax:66,healthMin:45,ageMin:30},
      effects:{intelligence:1,intelligence:-3,xp:5},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1339",cat:"illness-onset",weight:5,minStage:"hatchling",season:"winter",
      cond:{moodMin:34,moodMax:84,healthMin:30,ageMin:111},
      effects:{energy:-8,bond:7,xp:10},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1340",cat:"gift",weight:4,minStage:"juvenile",season:"any",
      cond:{moodMin:16,moodMax:69,healthMin:20,ageMin:24},
      effects:{agility:-6,hygiene:1,xp:7},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1341",cat:"memory",weight:4,minStage:"adolescent",season:"spring",
      cond:{moodMin:13,moodMax:64,healthMin:43,ageMin:96},
      effects:{health:10,health:10,xp:10},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1342",cat:"mutation",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:13,moodMax:99,healthMin:30,ageMin:33},
      effects:{discipline:10,mood:8,xp:0},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1343",cat:"season",weight:5,minStage:"elder",season:"autumn",
      cond:{moodMin:6,moodMax:61,healthMin:48,ageMin:29},
      effects:{bond:12,energy:-4,xp:6},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1344",cat:"discovery",weight:3,minStage:"egg",season:"winter",
      cond:{moodMin:28,moodMax:93,healthMin:16,ageMin:74},
      effects:{satiety:1,satiety:10,xp:0},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1345",cat:"weather",weight:4,minStage:"hatchling",season:"any",
      cond:{moodMin:31,moodMax:68,healthMin:12,ageMin:68},
      effects:{strength:10,curiosity:-1,xp:9},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1346",cat:"visitor",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:24,moodMax:93,healthMin:37,ageMin:44},
      effects:{mood:1,discipline:-4,xp:10},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1347",cat:"dream-echo",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:20,moodMax:67,healthMin:24,ageMin:17},
      effects:{creativity:0,creativity:9,xp:2},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1348",cat:"ecosystem",weight:10,minStage:"adult",season:"autumn",
      cond:{moodMin:38,moodMax:97,healthMin:5,ageMin:42},
      effects:{hygiene:7,agility:4,xp:3},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1349",cat:"milestone",weight:9,minStage:"elder",season:"winter",
      cond:{moodMin:14,moodMax:91,healthMin:7,ageMin:80},
      effects:{curiosity:3,strength:6,xp:2},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1350",cat:"mischief",weight:5,minStage:"egg",season:"any",
      cond:{moodMin:16,moodMax:72,healthMin:21,ageMin:15},
      effects:{intelligence:-6,intelligence:8,xp:11},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1351",cat:"illness-onset",weight:7,minStage:"hatchling",season:"spring",
      cond:{moodMin:24,moodMax:99,healthMin:24,ageMin:20},
      effects:{energy:-5,bond:9,xp:7},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1352",cat:"gift",weight:4,minStage:"juvenile",season:"summer",
      cond:{moodMin:24,moodMax:92,healthMin:22,ageMin:80},
      effects:{agility:5,hygiene:-5,xp:2},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1353",cat:"memory",weight:5,minStage:"adolescent",season:"autumn",
      cond:{moodMin:27,moodMax:63,healthMin:2,ageMin:69},
      effects:{health:8,health:6,xp:2},
      text:"Rain of hollow reed — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1354",cat:"mutation",weight:8,minStage:"adult",season:"winter",
      cond:{moodMin:16,moodMax:95,healthMin:32,ageMin:18},
      effects:{discipline:9,mood:6,xp:10},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1355",cat:"season",weight:9,minStage:"elder",season:"any",
      cond:{moodMin:23,moodMax:77,healthMin:6,ageMin:47},
      effects:{bond:8,energy:0,xp:0},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1356",cat:"discovery",weight:9,minStage:"egg",season:"spring",
      cond:{moodMin:0,moodMax:81,healthMin:43,ageMin:96},
      effects:{satiety:0,satiety:6,xp:3},
      text:"{name} found a copper bell hidden where the light pools in the morning."
    },
    {
      id:"ev-1357",cat:"weather",weight:7,minStage:"hatchling",season:"summer",
      cond:{moodMin:12,moodMax:96,healthMin:9,ageMin:113},
      effects:{strength:-1,curiosity:3,xp:6},
      text:"A glass bead appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1358",cat:"visitor",weight:5,minStage:"juvenile",season:"autumn",
      cond:{moodMin:31,moodMax:70,healthMin:32,ageMin:79},
      effects:{mood:-7,discipline:8,xp:3},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1359",cat:"dream-echo",weight:7,minStage:"adolescent",season:"winter",
      cond:{moodMin:39,moodMax:65,healthMin:5,ageMin:107},
      effects:{creativity:-4,creativity:-6,xp:5},
      text:"The ecosystem shifted: blue egg bloomed early, and {name} feasted."
    },
    {
      id:"ev-1360",cat:"ecosystem",weight:10,minStage:"adult",season:"any",
      cond:{moodMin:33,moodMax:85,healthMin:12,ageMin:21},
      effects:{hygiene:-8,agility:-6,xp:4},
      text:"{name} invented a new game involving a glowing pebble and refuses to explain the rules."
    },
    {
      id:"ev-1361",cat:"milestone",weight:5,minStage:"elder",season:"spring",
      cond:{moodMin:25,moodMax:94,healthMin:38,ageMin:59},
      effects:{curiosity:8,strength:10,xp:9},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1362",cat:"mischief",weight:6,minStage:"egg",season:"summer",
      cond:{moodMin:11,moodMax:79,healthMin:42,ageMin:55},
      effects:{intelligence:-8,intelligence:5,xp:11},
      text:"{name} carried a smooth bone to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1363",cat:"illness-onset",weight:9,minStage:"hatchling",season:"autumn",
      cond:{moodMin:11,moodMax:74,healthMin:43,ageMin:75},
      effects:{energy:-3,bond:10,xp:8},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1364",cat:"gift",weight:1,minStage:"juvenile",season:"winter",
      cond:{moodMin:0,moodMax:78,healthMin:15,ageMin:22},
      effects:{agility:-5,hygiene:-5,xp:10},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1365",cat:"memory",weight:2,minStage:"adolescent",season:"any",
      cond:{moodMin:12,moodMax:96,healthMin:8,ageMin:0},
      effects:{health:9,health:-1,xp:4},
      text:"Rain of frost crystal — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1366",cat:"mutation",weight:1,minStage:"adult",season:"spring",
      cond:{moodMin:21,moodMax:62,healthMin:9,ageMin:62},
      effects:{discipline:-2,mood:8,xp:3},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1367",cat:"season",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:8,moodMax:81,healthMin:2,ageMin:119},
      effects:{bond:-6,energy:0,xp:1},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1368",cat:"discovery",weight:6,minStage:"egg",season:"autumn",
      cond:{moodMin:29,moodMax:78,healthMin:8,ageMin:20},
      effects:{satiety:0,satiety:8,xp:9},
      text:"{name} found a pressed flower hidden where the light pools in the morning."
    },
    {
      id:"ev-1369",cat:"weather",weight:3,minStage:"hatchling",season:"winter",
      cond:{moodMin:15,moodMax:64,healthMin:35,ageMin:74},
      effects:{strength:-2,curiosity:6,xp:6},
      text:"A hollow reed appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1370",cat:"visitor",weight:2,minStage:"juvenile",season:"any",
      cond:{moodMin:7,moodMax:71,healthMin:13,ageMin:83},
      effects:{mood:6,discipline:2,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1371",cat:"dream-echo",weight:3,minStage:"adolescent",season:"spring",
      cond:{moodMin:29,moodMax:66,healthMin:42,ageMin:56},
      effects:{creativity:1,creativity:2,xp:5},
      text:"The ecosystem shifted: fallen feather bloomed early, and {name} feasted."
    },
    {
      id:"ev-1372",cat:"ecosystem",weight:9,minStage:"adult",season:"summer",
      cond:{moodMin:30,moodMax:64,healthMin:12,ageMin:1},
      effects:{hygiene:6,agility:2,xp:0},
      text:"{name} invented a new game involving a copper bell and refuses to explain the rules."
    },
    {
      id:"ev-1373",cat:"milestone",weight:8,minStage:"elder",season:"autumn",
      cond:{moodMin:15,moodMax:62,healthMin:20,ageMin:25},
      effects:{curiosity:9,strength:4,xp:8},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1374",cat:"mischief",weight:1,minStage:"egg",season:"winter",
      cond:{moodMin:20,moodMax:69,healthMin:35,ageMin:3},
      effects:{intelligence:-6,intelligence:5,xp:11},
      text:"{name} carried a silver thread to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1375",cat:"illness-onset",weight:9,minStage:"hatchling",season:"any",
      cond:{moodMin:5,moodMax:70,healthMin:21,ageMin:89},
      effects:{energy:5,bond:5,xp:0},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1376",cat:"gift",weight:5,minStage:"juvenile",season:"spring",
      cond:{moodMin:20,moodMax:93,healthMin:31,ageMin:97},
      effects:{agility:-4,hygiene:-4,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1377",cat:"memory",weight:8,minStage:"adolescent",season:"summer",
      cond:{moodMin:10,moodMax:66,healthMin:7,ageMin:59},
      effects:{health:10,health:6,xp:3},
      text:"Rain of tiny shell — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1378",cat:"mutation",weight:8,minStage:"adult",season:"autumn",
      cond:{moodMin:1,moodMax:82,healthMin:36,ageMin:3},
      effects:{discipline:3,mood:3,xp:1},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1379",cat:"season",weight:1,minStage:"elder",season:"winter",
      cond:{moodMin:32,moodMax:73,healthMin:2,ageMin:15},
      effects:{bond:-2,energy:6,xp:11},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1380",cat:"discovery",weight:9,minStage:"egg",season:"any",
      cond:{moodMin:33,moodMax:88,healthMin:4,ageMin:66},
      effects:{satiety:-8,satiety:2,xp:1},
      text:"{name} found a amber drop hidden where the light pools in the morning."
    },
    {
      id:"ev-1381",cat:"weather",weight:9,minStage:"hatchling",season:"spring",
      cond:{moodMin:32,moodMax:73,healthMin:36,ageMin:83},
      effects:{strength:-2,curiosity:3,xp:1},
      text:"A frost crystal appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1382",cat:"visitor",weight:3,minStage:"juvenile",season:"summer",
      cond:{moodMin:37,moodMax:87,healthMin:39,ageMin:67},
      effects:{mood:-8,discipline:-1,xp:6},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1383",cat:"dream-echo",weight:9,minStage:"adolescent",season:"autumn",
      cond:{moodMin:24,moodMax:84,healthMin:13,ageMin:109},
      effects:{creativity:-7,creativity:3,xp:8},
      text:"The ecosystem shifted: seed pod bloomed early, and {name} feasted."
    },
    {
      id:"ev-1384",cat:"ecosystem",weight:1,minStage:"adult",season:"winter",
      cond:{moodMin:10,moodMax:68,healthMin:27,ageMin:106},
      effects:{hygiene:6,agility:-5,xp:5},
      text:"{name} invented a new game involving a pressed flower and refuses to explain the rules."
    },
    {
      id:"ev-1385",cat:"milestone",weight:2,minStage:"elder",season:"any",
      cond:{moodMin:8,moodMax:75,healthMin:18,ageMin:5},
      effects:{curiosity:7,strength:3,xp:10},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1386",cat:"mischief",weight:6,minStage:"egg",season:"spring",
      cond:{moodMin:12,moodMax:66,healthMin:7,ageMin:70},
      effects:{intelligence:7,intelligence:5,xp:10},
      text:"{name} carried a twisted vine to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1387",cat:"illness-onset",weight:2,minStage:"hatchling",season:"summer",
      cond:{moodMin:20,moodMax:64,healthMin:16,ageMin:57},
      effects:{energy:-7,bond:2,xp:9},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
    {
      id:"ev-1388",cat:"gift",weight:9,minStage:"juvenile",season:"autumn",
      cond:{moodMin:5,moodMax:72,healthMin:17,ageMin:31},
      effects:{agility:-6,hygiene:6,xp:11},
      text:"{name} remembered an old kindness and pressed close, humming."
    },
    {
      id:"ev-1389",cat:"memory",weight:10,minStage:"adolescent",season:"winter",
      cond:{moodMin:10,moodMax:93,healthMin:19,ageMin:1},
      effects:{health:4,health:-2,xp:7},
      text:"Rain of glass bead — or something like it — delighted {name} beyond measure."
    },
    {
      id:"ev-1390",cat:"mutation",weight:2,minStage:"adult",season:"any",
      cond:{moodMin:27,moodMax:95,healthMin:41,ageMin:56},
      effects:{discipline:9,mood:-6,xp:7},
      text:"{name} practiced a skill nobody taught it, badly, then less badly."
    },
    {
      id:"ev-1391",cat:"season",weight:4,minStage:"elder",season:"spring",
      cond:{moodMin:38,moodMax:96,healthMin:10,ageMin:9},
      effects:{bond:5,energy:2,xp:2},
      text:"A stranger's scent on the wind made {name} brave, then thoughtful."
    },
    {
      id:"ev-1392",cat:"discovery",weight:7,minStage:"egg",season:"summer",
      cond:{moodMin:37,moodMax:61,healthMin:38,ageMin:17},
      effects:{satiety:0,satiety:-2,xp:10},
      text:"{name} found a glowing pebble hidden where the light pools in the morning."
    },
    {
      id:"ev-1393",cat:"weather",weight:6,minStage:"hatchling",season:"autumn",
      cond:{moodMin:36,moodMax:60,healthMin:48,ageMin:90},
      effects:{strength:-6,curiosity:-1,xp:3},
      text:"A tiny shell appeared at the edge of the habitat, and {name} investigated it for an hour."
    },
    {
      id:"ev-1394",cat:"visitor",weight:10,minStage:"juvenile",season:"winter",
      cond:{moodMin:37,moodMax:62,healthMin:35,ageMin:87},
      effects:{mood:-6,discipline:-4,xp:5},
      text:"{name} woke from a nap calling softly, as if answering someone in a dream."
    },
    {
      id:"ev-1395",cat:"dream-echo",weight:10,minStage:"adolescent",season:"any",
      cond:{moodMin:1,moodMax:98,healthMin:31,ageMin:1},
      effects:{creativity:4,creativity:10,xp:8},
      text:"The ecosystem shifted: warm stone bloomed early, and {name} feasted."
    },
    {
      id:"ev-1396",cat:"ecosystem",weight:2,minStage:"adult",season:"spring",
      cond:{moodMin:16,moodMax:93,healthMin:6,ageMin:102},
      effects:{hygiene:-7,agility:5,xp:4},
      text:"{name} invented a new game involving a amber drop and refuses to explain the rules."
    },
    {
      id:"ev-1397",cat:"milestone",weight:10,minStage:"elder",season:"summer",
      cond:{moodMin:34,moodMax:63,healthMin:1,ageMin:118},
      effects:{curiosity:0,strength:-1,xp:4},
      text:"A change in the air made {name} restless, then suddenly, deeply calm."
    },
    {
      id:"ev-1398",cat:"mischief",weight:9,minStage:"egg",season:"autumn",
      cond:{moodMin:38,moodMax:94,healthMin:39,ageMin:36},
      effects:{intelligence:-6,intelligence:7,xp:11},
      text:"{name} carried a sweet root to the sleeping hollow and arranged it with great care."
    },
    {
      id:"ev-1399",cat:"illness-onset",weight:6,minStage:"hatchling",season:"winter",
      cond:{moodMin:13,moodMax:66,healthMin:21,ageMin:89},
      effects:{energy:-8,bond:-5,xp:6},
      text:"Something in {name}'s DNA stirred; its colors looked different by dusk."
    },
  ];
  D.journalTemplates = [
    {
      id:"jr-0000",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0001",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0002",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0003",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0004",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0005",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0006",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0007",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0008",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0009",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0010",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0011",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0012",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0013",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0014",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0015",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0016",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0017",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0018",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0019",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0020",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0021",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0022",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0023",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0024",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0025",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0026",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0027",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0028",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0029",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0030",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0031",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0032",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0033",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0034",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0035",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0036",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0037",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0038",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0039",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0040",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0041",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0042",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0043",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0044",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0045",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0046",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0047",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0048",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0049",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0050",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0051",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0052",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0053",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0054",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0055",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0056",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0057",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0058",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0059",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0060",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0061",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0062",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0063",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0064",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0065",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0066",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0067",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0068",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0069",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0070",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0071",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0072",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0073",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0074",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0075",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0076",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0077",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0078",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0079",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0080",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0081",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0082",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0083",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0084",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0085",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0086",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0087",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0088",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0089",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0090",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0091",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0092",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0093",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0094",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0095",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0096",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0097",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0098",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0099",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0100",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0101",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0102",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0103",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0104",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0105",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0106",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0107",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0108",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0109",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0110",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0111",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0112",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0113",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0114",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0115",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0116",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0117",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0118",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0119",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0120",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0121",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0122",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0123",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0124",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0125",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0126",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0127",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0128",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0129",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0130",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0131",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0132",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0133",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0134",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0135",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0136",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0137",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0138",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0139",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0140",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0141",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0142",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0143",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0144",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0145",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0146",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0147",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0148",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0149",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0150",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0151",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0152",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0153",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0154",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0155",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0156",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0157",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0158",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0159",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0160",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0161",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0162",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0163",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0164",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0165",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0166",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0167",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0168",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0169",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0170",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0171",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0172",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0173",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0174",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0175",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0176",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0177",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0178",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0179",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0180",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0181",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0182",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0183",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0184",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0185",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0186",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0187",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0188",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0189",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0190",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0191",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0192",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0193",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0194",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0195",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0196",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0197",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0198",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0199",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0200",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0201",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0202",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0203",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0204",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0205",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0206",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0207",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0208",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0209",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0210",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0211",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0212",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0213",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0214",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0215",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0216",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0217",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0218",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0219",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0220",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0221",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0222",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0223",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0224",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0225",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0226",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0227",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0228",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0229",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0230",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0231",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0232",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0233",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0234",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0235",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0236",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0237",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0238",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0239",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0240",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0241",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0242",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0243",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0244",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0245",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0246",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0247",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0248",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0249",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0250",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0251",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0252",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0253",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0254",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0255",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0256",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0257",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0258",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0259",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0260",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0261",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0262",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0263",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0264",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0265",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0266",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0267",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0268",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0269",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0270",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0271",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0272",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0273",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0274",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0275",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0276",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0277",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0278",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0279",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0280",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0281",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0282",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0283",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0284",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0285",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0286",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0287",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0288",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0289",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0290",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0291",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0292",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0293",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0294",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0295",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0296",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0297",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0298",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0299",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0300",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0301",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0302",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0303",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0304",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0305",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0306",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0307",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0308",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0309",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0310",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0311",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0312",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0313",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0314",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0315",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0316",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0317",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0318",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0319",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0320",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0321",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0322",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0323",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0324",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0325",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0326",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0327",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0328",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0329",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0330",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0331",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0332",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0333",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0334",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0335",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0336",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0337",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0338",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0339",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0340",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0341",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0342",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0343",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0344",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0345",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0346",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0347",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0348",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0349",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0350",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0351",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0352",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0353",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0354",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0355",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0356",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0357",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0358",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0359",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0360",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0361",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0362",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0363",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0364",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0365",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0366",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0367",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0368",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0369",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0370",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0371",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0372",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0373",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0374",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0375",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0376",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0377",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0378",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0379",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0380",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0381",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0382",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0383",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0384",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0385",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0386",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0387",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0388",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0389",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0390",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0391",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0392",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0393",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0394",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0395",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0396",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0397",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0398",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0399",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0400",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0401",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0402",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0403",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0404",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0405",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0406",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0407",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0408",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0409",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0410",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0411",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0412",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0413",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0414",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0415",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0416",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0417",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0418",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0419",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0420",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0421",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0422",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0423",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0424",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0425",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0426",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0427",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0428",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0429",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0430",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0431",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0432",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0433",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0434",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0435",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0436",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0437",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0438",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0439",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0440",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0441",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0442",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0443",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0444",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0445",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0446",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0447",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0448",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0449",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0450",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0451",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0452",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0453",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0454",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0455",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0456",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0457",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0458",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0459",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0460",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0461",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0462",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0463",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0464",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0465",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0466",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0467",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0468",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0469",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0470",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0471",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0472",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0473",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0474",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0475",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0476",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0477",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0478",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0479",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0480",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0481",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0482",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0483",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0484",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0485",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0486",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0487",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0488",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0489",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0490",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0491",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0492",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0493",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0494",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0495",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0496",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0497",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0498",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0499",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0500",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0501",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0502",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0503",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0504",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0505",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0506",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0507",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0508",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0509",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0510",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0511",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0512",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0513",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0514",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0515",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0516",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0517",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0518",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0519",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0520",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0521",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0522",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0523",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0524",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0525",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0526",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0527",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0528",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0529",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0530",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0531",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0532",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0533",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0534",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0535",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0536",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0537",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0538",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0539",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0540",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0541",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0542",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0543",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0544",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0545",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0546",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0547",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0548",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0549",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0550",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0551",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0552",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0553",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0554",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0555",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0556",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0557",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0558",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0559",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0560",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0561",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0562",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0563",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0564",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0565",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0566",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0567",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0568",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0569",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0570",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0571",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0572",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0573",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0574",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0575",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0576",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0577",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0578",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0579",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0580",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0581",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0582",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0583",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0584",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0585",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0586",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0587",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0588",mood:"content",
      text:"Day {day}: {name} ate heartily and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0589",mood:"wistful",
      text:"{name} sang its soft call today. Bond feels like shared bread."
    },
    {
      id:"jr-0590",mood:"joyful",
      text:"A quiet entry: {name} watched the ecosystem churn, then slept curled against the warmth."
    },
    {
      id:"jr-0591",mood:"tired",
      text:"{name} explored the habitat edge — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0592",mood:"curious",
      text:"Weather turned; {name} napped in a sunbeam and watched the sky like a story."
    },
    {
      id:"jr-0593",mood:"proud",
      text:"{name} played until breathless. Growth is mostly invisible, until suddenly it is not."
    },
    {
      id:"jr-0594",mood:"content",
      text:"Day {day}: {name} dug a new hollow and seemed content. The {biome} smelled of rain."
    },
    {
      id:"jr-0595",mood:"wistful",
      text:"{name} waited by the door for you today. Bond feels like sun through leaves."
    },
    {
      id:"jr-0596",mood:"joyful",
      text:"A quiet entry: {name} groomed with unusual care, then slept curled against the warmth."
    },
    {
      id:"jr-0597",mood:"tired",
      text:"{name} practiced an old trick — a small moment, but the journal keeps small moments best."
    },
    {
      id:"jr-0598",mood:"curious",
      text:"Weather turned; {name} studied a new lesson and watched the sky like a story."
    },
    {
      id:"jr-0599",mood:"proud",
      text:"{name} followed a scent trail. Growth is mostly invisible, until suddenly it is not."
    },
  ];
  D.dreams = [
    {
      id:"dream-0000",mood:-6,energy:-4,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0001",mood:1,energy:7,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0002",mood:8,energy:1,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0003",mood:-6,energy:12,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0004",mood:1,energy:6,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0005",mood:8,energy:0,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0006",mood:-6,energy:11,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0007",mood:1,energy:5,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0008",mood:8,energy:-1,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0009",mood:-6,energy:10,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0010",mood:1,energy:4,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0011",mood:8,energy:-2,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0012",mood:-6,energy:9,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0013",mood:1,energy:3,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0014",mood:8,energy:-3,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0015",mood:-6,energy:8,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0016",mood:1,energy:2,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0017",mood:8,energy:-4,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0018",mood:-6,energy:7,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0019",mood:1,energy:1,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0020",mood:8,energy:12,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0021",mood:-6,energy:6,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0022",mood:1,energy:0,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0023",mood:8,energy:11,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0024",mood:-6,energy:5,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0025",mood:1,energy:-1,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0026",mood:8,energy:10,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0027",mood:-6,energy:4,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0028",mood:1,energy:-2,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0029",mood:8,energy:9,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0030",mood:-6,energy:3,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0031",mood:1,energy:-3,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0032",mood:8,energy:8,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0033",mood:-6,energy:2,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0034",mood:1,energy:-4,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0035",mood:8,energy:7,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0036",mood:-6,energy:1,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0037",mood:1,energy:12,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0038",mood:8,energy:6,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0039",mood:-6,energy:0,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0040",mood:1,energy:11,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0041",mood:8,energy:5,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0042",mood:-6,energy:-1,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0043",mood:1,energy:10,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0044",mood:8,energy:4,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0045",mood:-6,energy:-2,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0046",mood:1,energy:9,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0047",mood:8,energy:3,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0048",mood:-6,energy:-3,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0049",mood:1,energy:8,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0050",mood:8,energy:2,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0051",mood:-6,energy:-4,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0052",mood:1,energy:7,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0053",mood:8,energy:1,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0054",mood:-6,energy:12,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0055",mood:1,energy:6,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0056",mood:8,energy:0,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0057",mood:-6,energy:11,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0058",mood:1,energy:5,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0059",mood:8,energy:-1,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0060",mood:-6,energy:10,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0061",mood:1,energy:4,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0062",mood:8,energy:-2,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0063",mood:-6,energy:9,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0064",mood:1,energy:3,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0065",mood:8,energy:-3,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0066",mood:-6,energy:8,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0067",mood:1,energy:2,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0068",mood:8,energy:-4,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0069",mood:-6,energy:7,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0070",mood:1,energy:1,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0071",mood:8,energy:12,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0072",mood:-6,energy:6,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0073",mood:1,energy:0,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0074",mood:8,energy:11,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0075",mood:-6,energy:5,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0076",mood:1,energy:-1,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0077",mood:8,energy:10,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0078",mood:-6,energy:4,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0079",mood:1,energy:-2,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0080",mood:8,energy:9,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0081",mood:-6,energy:3,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0082",mood:1,energy:-3,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0083",mood:8,energy:8,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0084",mood:-6,energy:2,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0085",mood:1,energy:-4,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0086",mood:8,energy:7,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0087",mood:-6,energy:1,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0088",mood:1,energy:12,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0089",mood:8,energy:6,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0090",mood:-6,energy:0,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0091",mood:1,energy:11,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0092",mood:8,energy:5,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0093",mood:-6,energy:-1,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0094",mood:1,energy:10,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0095",mood:8,energy:4,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0096",mood:-6,energy:-2,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0097",mood:1,energy:9,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0098",mood:8,energy:3,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0099",mood:-6,energy:-3,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0100",mood:1,energy:8,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0101",mood:8,energy:2,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0102",mood:-6,energy:-4,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0103",mood:1,energy:7,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0104",mood:8,energy:1,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0105",mood:-6,energy:12,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0106",mood:1,energy:6,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0107",mood:8,energy:0,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0108",mood:-6,energy:11,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0109",mood:1,energy:5,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0110",mood:8,energy:-1,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0111",mood:-6,energy:10,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0112",mood:1,energy:4,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0113",mood:8,energy:-2,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0114",mood:-6,energy:9,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0115",mood:1,energy:3,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0116",mood:8,energy:-3,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0117",mood:-6,energy:8,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0118",mood:1,energy:2,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0119",mood:8,energy:-4,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0120",mood:-6,energy:7,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0121",mood:1,energy:1,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0122",mood:8,energy:12,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0123",mood:-6,energy:6,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0124",mood:1,energy:0,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0125",mood:8,energy:11,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0126",mood:-6,energy:5,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0127",mood:1,energy:-1,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0128",mood:8,energy:10,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0129",mood:-6,energy:4,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0130",mood:1,energy:-2,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0131",mood:8,energy:9,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0132",mood:-6,energy:3,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0133",mood:1,energy:-3,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0134",mood:8,energy:8,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0135",mood:-6,energy:2,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0136",mood:1,energy:-4,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0137",mood:8,energy:7,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0138",mood:-6,energy:1,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0139",mood:1,energy:12,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0140",mood:8,energy:6,
      text:"{name} dreamed of flying over a sea of warm milk."
    },
    {
      id:"dream-0141",mood:-6,energy:0,
      text:"{name} dreamed of a door in a tree that opens onto yesterday."
    },
    {
      id:"dream-0142",mood:1,energy:11,
      text:"{name} dreamed of chasing its own shadow and catching it, gently."
    },
    {
      id:"dream-0143",mood:8,energy:5,
      text:"{name} dreamed of a feast where every dish tastes like a memory."
    },
    {
      id:"dream-0144",mood:-6,energy:-1,
      text:"{name} dreamed of swimming upward through falling rain."
    },
    {
      id:"dream-0145",mood:1,energy:10,
      text:"{name} dreamed of a giant hand made of light, offering a seed."
    },
    {
      id:"dream-0146",mood:8,energy:4,
      text:"{name} dreamed of running with a pack of luminous ancestors."
    },
    {
      id:"dream-0147",mood:-6,energy:-2,
      text:"{name} dreamed of a library where books grow on vines."
    },
    {
      id:"dream-0148",mood:1,energy:9,
      text:"{name} dreamed of singing a note that makes flowers open."
    },
    {
      id:"dream-0149",mood:8,energy:3,
      text:"{name} dreamed of a nest built from every kind word ever heard."
    },
    {
      id:"dream-0150",mood:-6,energy:-3,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0151",mood:1,energy:8,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0152",mood:8,energy:2,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0153",mood:-6,energy:-4,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0154",mood:1,energy:7,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0155",mood:8,energy:1,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0156",mood:-6,energy:12,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0157",mood:1,energy:6,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0158",mood:8,energy:0,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0159",mood:-6,energy:11,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0160",mood:1,energy:5,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0161",mood:8,energy:-1,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0162",mood:-6,energy:10,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0163",mood:1,energy:4,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0164",mood:8,energy:-2,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0165",mood:-6,energy:9,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0166",mood:1,energy:3,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0167",mood:8,energy:-3,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0168",mood:-6,energy:8,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0169",mood:1,energy:2,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0170",mood:8,energy:-4,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0171",mood:-6,energy:7,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0172",mood:1,energy:1,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0173",mood:8,energy:12,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0174",mood:-6,energy:6,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0175",mood:1,energy:0,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0176",mood:8,energy:11,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0177",mood:-6,energy:5,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0178",mood:1,energy:-1,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0179",mood:8,energy:10,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0180",mood:-6,energy:4,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0181",mood:1,energy:-2,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0182",mood:8,energy:9,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0183",mood:-6,energy:3,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0184",mood:1,energy:-3,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0185",mood:8,energy:8,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0186",mood:-6,energy:2,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0187",mood:1,energy:-4,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0188",mood:8,energy:7,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0189",mood:-6,energy:1,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0190",mood:1,energy:12,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0191",mood:8,energy:6,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0192",mood:-6,energy:0,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0193",mood:1,energy:11,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0194",mood:8,energy:5,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0195",mood:-6,energy:-1,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0196",mood:1,energy:10,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0197",mood:8,energy:4,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0198",mood:-6,energy:-2,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0199",mood:1,energy:9,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0200",mood:8,energy:3,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0201",mood:-6,energy:-3,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0202",mood:1,energy:8,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0203",mood:8,energy:2,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0204",mood:-6,energy:-4,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0205",mood:1,energy:7,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0206",mood:8,energy:1,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0207",mood:-6,energy:12,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0208",mood:1,energy:6,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0209",mood:8,energy:0,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0210",mood:-6,energy:11,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0211",mood:1,energy:5,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0212",mood:8,energy:-1,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0213",mood:-6,energy:10,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0214",mood:1,energy:4,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0215",mood:8,energy:-2,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0216",mood:-6,energy:9,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0217",mood:1,energy:3,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0218",mood:8,energy:-3,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0219",mood:-6,energy:8,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0220",mood:1,energy:2,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0221",mood:8,energy:-4,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0222",mood:-6,energy:7,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0223",mood:1,energy:1,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0224",mood:8,energy:12,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0225",mood:-6,energy:6,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0226",mood:1,energy:0,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0227",mood:8,energy:11,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0228",mood:-6,energy:5,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0229",mood:1,energy:-1,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0230",mood:8,energy:10,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0231",mood:-6,energy:4,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0232",mood:1,energy:-2,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0233",mood:8,energy:9,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0234",mood:-6,energy:3,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0235",mood:1,energy:-3,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0236",mood:8,energy:8,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0237",mood:-6,energy:2,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0238",mood:1,energy:-4,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0239",mood:8,energy:7,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0240",mood:-6,energy:1,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0241",mood:1,energy:12,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0242",mood:8,energy:6,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0243",mood:-6,energy:0,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0244",mood:1,energy:11,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0245",mood:8,energy:5,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0246",mood:-6,energy:-1,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0247",mood:1,energy:10,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0248",mood:8,energy:4,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0249",mood:-6,energy:-2,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0250",mood:1,energy:9,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0251",mood:8,energy:3,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0252",mood:-6,energy:-3,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0253",mood:1,energy:8,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0254",mood:8,energy:2,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0255",mood:-6,energy:-4,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0256",mood:1,energy:7,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0257",mood:8,energy:1,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0258",mood:-6,energy:12,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0259",mood:1,energy:6,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0260",mood:8,energy:0,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0261",mood:-6,energy:11,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0262",mood:1,energy:5,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0263",mood:8,energy:-1,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0264",mood:-6,energy:10,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0265",mood:1,energy:4,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0266",mood:8,energy:-2,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0267",mood:-6,energy:9,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0268",mood:1,energy:3,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0269",mood:8,energy:-3,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0270",mood:-6,energy:8,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0271",mood:1,energy:2,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0272",mood:8,energy:-4,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0273",mood:-6,energy:7,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0274",mood:1,energy:1,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0275",mood:8,energy:12,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0276",mood:-6,energy:6,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0277",mood:1,energy:0,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0278",mood:8,energy:11,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0279",mood:-6,energy:5,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0280",mood:1,energy:-1,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0281",mood:8,energy:10,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0282",mood:-6,energy:4,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0283",mood:1,energy:-2,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0284",mood:8,energy:9,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0285",mood:-6,energy:3,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0286",mood:1,energy:-3,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0287",mood:8,energy:8,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0288",mood:-6,energy:2,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0289",mood:1,energy:-4,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0290",mood:8,energy:7,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0291",mood:-6,energy:1,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0292",mood:1,energy:12,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0293",mood:8,energy:6,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0294",mood:-6,energy:0,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0295",mood:1,energy:11,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0296",mood:8,energy:5,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0297",mood:-6,energy:-1,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0298",mood:1,energy:10,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0299",mood:8,energy:4,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0300",mood:-6,energy:-2,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0301",mood:1,energy:9,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0302",mood:8,energy:3,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0303",mood:-6,energy:-3,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0304",mood:1,energy:8,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0305",mood:8,energy:2,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0306",mood:-6,energy:-4,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0307",mood:1,energy:7,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0308",mood:8,energy:1,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0309",mood:-6,energy:12,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0310",mood:1,energy:6,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0311",mood:8,energy:0,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0312",mood:-6,energy:11,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0313",mood:1,energy:5,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0314",mood:8,energy:-1,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0315",mood:-6,energy:10,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0316",mood:1,energy:4,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0317",mood:8,energy:-2,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0318",mood:-6,energy:9,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0319",mood:1,energy:3,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0320",mood:8,energy:-3,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0321",mood:-6,energy:8,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0322",mood:1,energy:2,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0323",mood:8,energy:-4,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0324",mood:-6,energy:7,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0325",mood:1,energy:1,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0326",mood:8,energy:12,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0327",mood:-6,energy:6,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0328",mood:1,energy:0,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0329",mood:8,energy:11,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0330",mood:-6,energy:5,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0331",mood:1,energy:-1,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0332",mood:8,energy:10,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0333",mood:-6,energy:4,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0334",mood:1,energy:-2,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0335",mood:8,energy:9,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0336",mood:-6,energy:3,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0337",mood:1,energy:-3,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0338",mood:8,energy:8,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0339",mood:-6,energy:2,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
    {
      id:"dream-0340",mood:1,energy:-4,
      text:"{name} dreamed of flying over a sea of warm milk, and woke humming."
    },
    {
      id:"dream-0341",mood:8,energy:7,
      text:"{name} dreamed of a door in a tree that opens onto yesterday, and woke humming."
    },
    {
      id:"dream-0342",mood:-6,energy:1,
      text:"{name} dreamed of chasing its own shadow and catching it, gently, and woke humming."
    },
    {
      id:"dream-0343",mood:1,energy:12,
      text:"{name} dreamed of a feast where every dish tastes like a memory, and woke humming."
    },
    {
      id:"dream-0344",mood:8,energy:6,
      text:"{name} dreamed of swimming upward through falling rain, and woke humming."
    },
    {
      id:"dream-0345",mood:-6,energy:0,
      text:"{name} dreamed of a giant hand made of light, offering a seed, and woke humming."
    },
    {
      id:"dream-0346",mood:1,energy:11,
      text:"{name} dreamed of running with a pack of luminous ancestors, and woke humming."
    },
    {
      id:"dream-0347",mood:8,energy:5,
      text:"{name} dreamed of a library where books grow on vines, and woke humming."
    },
    {
      id:"dream-0348",mood:-6,energy:-1,
      text:"{name} dreamed of singing a note that makes flowers open, and woke humming."
    },
    {
      id:"dream-0349",mood:1,energy:10,
      text:"{name} dreamed of a nest built from every kind word ever heard, and woke humming."
    },
  ];
  D.illnesses = [
    {
      id:"ill-0000",name:"Pollen Fever",cat:"fever",severity:9,durationDays:7,
      effects:{health:-13,energy:-5,mood:-1,appetite:1.23},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0001",name:"Tummy Rumble",cat:"digestive",severity:5,durationDays:1,
      effects:{health:-10,energy:-2,mood:-5,appetite:1.2},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0002",name:"Sore Throat Chirp",cat:"respiratory",severity:9,durationDays:8,
      effects:{health:-5,energy:-7,mood:-6,appetite:0.62},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0003",name:"Itchy Coat",cat:"skin",severity:8,durationDays:4,
      effects:{health:-9,energy:-1,mood:-1,appetite:1.15},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0004",name:"Sleepy Worms",cat:"parasite",severity:2,durationDays:1,
      effects:{health:-11,energy:-3,mood:-3,appetite:0.78},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0005",name:"Gray Mood",cat:"fatigue",severity:2,durationDays:8,
      effects:{health:-12,energy:-11,mood:-2,appetite:0.53},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0006",name:"Sprained Paw",cat:"mood",severity:3,durationDays:3,
      effects:{health:-5,energy:-2,mood:-4,appetite:1.02},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0007",name:"Dust Allergy",cat:"injury",severity:3,durationDays:3,
      effects:{health:-6,energy:-7,mood:-8,appetite:0.86},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0008",name:"Night Restlessness",cat:"allergy",severity:9,durationDays:8,
      effects:{health:-2,energy:-2,mood:-6,appetite:1.18},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0009",name:"Appetite Fade",cat:"sleep",severity:10,durationDays:7,
      effects:{health:-8,energy:-9,mood:-3,appetite:1.29},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0010",name:"Chilly Shivers",cat:"fever",severity:1,durationDays:5,
      effects:{health:-13,energy:-10,mood:-5,appetite:0.92},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0011",name:"Overfull Belly",cat:"digestive",severity:5,durationDays:7,
      effects:{health:-14,energy:-7,mood:-4,appetite:0.53},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0012",name:"Pollen Fever",cat:"respiratory",severity:2,durationDays:3,
      effects:{health:-10,energy:-7,mood:-2,appetite:1.18},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0013",name:"Tummy Rumble",cat:"skin",severity:6,durationDays:5,
      effects:{health:-11,energy:-2,mood:-6,appetite:1.06},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0014",name:"Sore Throat Chirp",cat:"parasite",severity:6,durationDays:3,
      effects:{health:-3,energy:-3,mood:-5,appetite:1.22},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0015",name:"Itchy Coat",cat:"fatigue",severity:4,durationDays:2,
      effects:{health:-12,energy:-2,mood:0,appetite:0.99},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0016",name:"Sleepy Worms",cat:"mood",severity:7,durationDays:3,
      effects:{health:-8,energy:-7,mood:-9,appetite:0.82},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0017",name:"Gray Mood",cat:"injury",severity:6,durationDays:3,
      effects:{health:-3,energy:-4,mood:-8,appetite:0.8},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0018",name:"Sprained Paw",cat:"allergy",severity:7,durationDays:4,
      effects:{health:-9,energy:-5,mood:-6,appetite:1.28},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0019",name:"Dust Allergy",cat:"sleep",severity:2,durationDays:2,
      effects:{health:-13,energy:-5,mood:-5,appetite:0.99},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0020",name:"Night Restlessness",cat:"fever",severity:5,durationDays:3,
      effects:{health:-14,energy:-3,mood:-2,appetite:0.87},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0021",name:"Appetite Fade",cat:"digestive",severity:5,durationDays:7,
      effects:{health:-12,energy:-3,mood:-5,appetite:0.88},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0022",name:"Chilly Shivers",cat:"respiratory",severity:1,durationDays:9,
      effects:{health:-2,energy:-8,mood:-1,appetite:1.29},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0023",name:"Overfull Belly",cat:"skin",severity:4,durationDays:5,
      effects:{health:-6,energy:-11,mood:-2,appetite:0.85},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0024",name:"Pollen Fever",cat:"parasite",severity:4,durationDays:9,
      effects:{health:-7,energy:-3,mood:-3,appetite:0.89},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0025",name:"Tummy Rumble",cat:"fatigue",severity:4,durationDays:9,
      effects:{health:-4,energy:-5,mood:-8,appetite:0.51},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0026",name:"Sore Throat Chirp",cat:"mood",severity:10,durationDays:3,
      effects:{health:-12,energy:-2,mood:-7,appetite:0.54},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0027",name:"Itchy Coat",cat:"injury",severity:4,durationDays:3,
      effects:{health:-4,energy:-3,mood:-5,appetite:0.99},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0028",name:"Sleepy Worms",cat:"allergy",severity:2,durationDays:4,
      effects:{health:-11,energy:-8,mood:0,appetite:0.58},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0029",name:"Gray Mood",cat:"sleep",severity:8,durationDays:4,
      effects:{health:-12,energy:-9,mood:-9,appetite:0.86},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0030",name:"Sprained Paw",cat:"fever",severity:3,durationDays:9,
      effects:{health:-8,energy:0,mood:0,appetite:1.16},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0031",name:"Dust Allergy",cat:"digestive",severity:3,durationDays:1,
      effects:{health:-15,energy:-7,mood:-3,appetite:0.88},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0032",name:"Night Restlessness",cat:"respiratory",severity:6,durationDays:6,
      effects:{health:-11,energy:-2,mood:-6,appetite:0.97},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0033",name:"Appetite Fade",cat:"skin",severity:9,durationDays:9,
      effects:{health:-2,energy:-3,mood:-3,appetite:1.19},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0034",name:"Chilly Shivers",cat:"parasite",severity:5,durationDays:2,
      effects:{health:-8,energy:-1,mood:-9,appetite:1.12},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0035",name:"Overfull Belly",cat:"fatigue",severity:9,durationDays:4,
      effects:{health:-6,energy:-7,mood:-1,appetite:1.22},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0036",name:"Pollen Fever",cat:"mood",severity:2,durationDays:6,
      effects:{health:-14,energy:-2,mood:-4,appetite:0.58},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0037",name:"Tummy Rumble",cat:"injury",severity:9,durationDays:2,
      effects:{health:-2,energy:0,mood:-5,appetite:0.7},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0038",name:"Sore Throat Chirp",cat:"allergy",severity:7,durationDays:6,
      effects:{health:-2,energy:-10,mood:-5,appetite:0.71},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0039",name:"Itchy Coat",cat:"sleep",severity:2,durationDays:7,
      effects:{health:-3,energy:0,mood:-3,appetite:0.53},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0040",name:"Sleepy Worms",cat:"fever",severity:3,durationDays:7,
      effects:{health:-10,energy:-1,mood:-1,appetite:0.97},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0041",name:"Gray Mood",cat:"digestive",severity:3,durationDays:8,
      effects:{health:-3,energy:-1,mood:-1,appetite:1.22},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0042",name:"Sprained Paw",cat:"respiratory",severity:4,durationDays:7,
      effects:{health:-4,energy:-5,mood:-8,appetite:0.81},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0043",name:"Dust Allergy",cat:"skin",severity:2,durationDays:7,
      effects:{health:-3,energy:-1,mood:-8,appetite:1.08},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0044",name:"Night Restlessness",cat:"parasite",severity:4,durationDays:8,
      effects:{health:-2,energy:-3,mood:-4,appetite:0.57},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0045",name:"Appetite Fade",cat:"fatigue",severity:10,durationDays:3,
      effects:{health:-3,energy:-6,mood:-9,appetite:0.68},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0046",name:"Chilly Shivers",cat:"mood",severity:5,durationDays:4,
      effects:{health:-5,energy:-7,mood:-1,appetite:1.14},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0047",name:"Overfull Belly",cat:"injury",severity:3,durationDays:1,
      effects:{health:-5,energy:-2,mood:-8,appetite:0.99},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0048",name:"Pollen Fever",cat:"allergy",severity:9,durationDays:2,
      effects:{health:-6,energy:-11,mood:0,appetite:1.13},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0049",name:"Tummy Rumble",cat:"sleep",severity:10,durationDays:2,
      effects:{health:-2,energy:0,mood:-4,appetite:0.51},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0050",name:"Sore Throat Chirp",cat:"fever",severity:9,durationDays:2,
      effects:{health:-12,energy:-4,mood:-3,appetite:0.76},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0051",name:"Itchy Coat",cat:"digestive",severity:1,durationDays:4,
      effects:{health:-5,energy:-2,mood:-1,appetite:1.08},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0052",name:"Sleepy Worms",cat:"respiratory",severity:3,durationDays:1,
      effects:{health:-13,energy:-5,mood:-4,appetite:1.2},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0053",name:"Gray Mood",cat:"skin",severity:8,durationDays:9,
      effects:{health:-11,energy:-4,mood:0,appetite:1.13},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0054",name:"Sprained Paw",cat:"parasite",severity:6,durationDays:6,
      effects:{health:-11,energy:-1,mood:0,appetite:0.81},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0055",name:"Dust Allergy",cat:"fatigue",severity:4,durationDays:7,
      effects:{health:-10,energy:-7,mood:-8,appetite:1.27},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0056",name:"Night Restlessness",cat:"mood",severity:1,durationDays:3,
      effects:{health:-5,energy:-10,mood:0,appetite:0.8},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0057",name:"Appetite Fade",cat:"injury",severity:9,durationDays:6,
      effects:{health:-15,energy:-6,mood:-9,appetite:0.69},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0058",name:"Chilly Shivers",cat:"allergy",severity:5,durationDays:1,
      effects:{health:-13,energy:-2,mood:-6,appetite:1.11},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0059",name:"Overfull Belly",cat:"sleep",severity:6,durationDays:3,
      effects:{health:-10,energy:-6,mood:-6,appetite:0.55},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0060",name:"Pollen Fever",cat:"fever",severity:3,durationDays:1,
      effects:{health:-2,energy:-4,mood:-6,appetite:1.04},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0061",name:"Tummy Rumble",cat:"digestive",severity:8,durationDays:8,
      effects:{health:-13,energy:-10,mood:-5,appetite:0.56},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0062",name:"Sore Throat Chirp",cat:"respiratory",severity:1,durationDays:6,
      effects:{health:-11,energy:-9,mood:-6,appetite:1.09},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0063",name:"Itchy Coat",cat:"skin",severity:2,durationDays:3,
      effects:{health:-11,energy:-7,mood:-5,appetite:0.52},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0064",name:"Sleepy Worms",cat:"parasite",severity:3,durationDays:8,
      effects:{health:-4,energy:-10,mood:-1,appetite:0.68},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0065",name:"Gray Mood",cat:"fatigue",severity:5,durationDays:8,
      effects:{health:-9,energy:-10,mood:-1,appetite:1.13},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0066",name:"Sprained Paw",cat:"mood",severity:1,durationDays:6,
      effects:{health:-7,energy:-3,mood:-2,appetite:0.89},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0067",name:"Dust Allergy",cat:"injury",severity:3,durationDays:6,
      effects:{health:-3,energy:-9,mood:0,appetite:0.6},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0068",name:"Night Restlessness",cat:"allergy",severity:1,durationDays:4,
      effects:{health:-7,energy:-11,mood:-7,appetite:1.02},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0069",name:"Appetite Fade",cat:"sleep",severity:4,durationDays:7,
      effects:{health:-14,energy:-3,mood:-9,appetite:0.99},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0070",name:"Chilly Shivers",cat:"fever",severity:1,durationDays:1,
      effects:{health:-2,energy:0,mood:-5,appetite:0.58},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0071",name:"Overfull Belly",cat:"digestive",severity:8,durationDays:3,
      effects:{health:-8,energy:-10,mood:-4,appetite:0.9},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0072",name:"Pollen Fever",cat:"respiratory",severity:3,durationDays:1,
      effects:{health:-6,energy:-7,mood:-5,appetite:0.9},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0073",name:"Tummy Rumble",cat:"skin",severity:2,durationDays:9,
      effects:{health:-6,energy:-9,mood:-6,appetite:1.29},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0074",name:"Sore Throat Chirp",cat:"parasite",severity:1,durationDays:8,
      effects:{health:-6,energy:-3,mood:-6,appetite:0.75},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0075",name:"Itchy Coat",cat:"fatigue",severity:8,durationDays:3,
      effects:{health:-4,energy:-10,mood:-6,appetite:0.56},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0076",name:"Sleepy Worms",cat:"mood",severity:3,durationDays:3,
      effects:{health:-3,energy:-11,mood:-9,appetite:0.96},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0077",name:"Gray Mood",cat:"injury",severity:8,durationDays:5,
      effects:{health:-13,energy:-9,mood:-3,appetite:1.18},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0078",name:"Sprained Paw",cat:"allergy",severity:6,durationDays:8,
      effects:{health:-2,energy:-10,mood:-2,appetite:0.93},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0079",name:"Dust Allergy",cat:"sleep",severity:5,durationDays:2,
      effects:{health:-4,energy:-3,mood:-6,appetite:0.83},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0080",name:"Night Restlessness",cat:"fever",severity:4,durationDays:8,
      effects:{health:-15,energy:-11,mood:-9,appetite:0.62},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0081",name:"Appetite Fade",cat:"digestive",severity:7,durationDays:5,
      effects:{health:-13,energy:0,mood:-2,appetite:1.07},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0082",name:"Chilly Shivers",cat:"respiratory",severity:3,durationDays:8,
      effects:{health:-8,energy:-4,mood:-7,appetite:0.66},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0083",name:"Overfull Belly",cat:"skin",severity:10,durationDays:2,
      effects:{health:-11,energy:-6,mood:-3,appetite:1.17},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0084",name:"Pollen Fever",cat:"parasite",severity:2,durationDays:3,
      effects:{health:-5,energy:-3,mood:0,appetite:0.83},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0085",name:"Tummy Rumble",cat:"fatigue",severity:10,durationDays:1,
      effects:{health:-2,energy:-10,mood:-3,appetite:0.79},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0086",name:"Sore Throat Chirp",cat:"mood",severity:7,durationDays:8,
      effects:{health:-15,energy:-7,mood:-1,appetite:0.94},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0087",name:"Itchy Coat",cat:"injury",severity:6,durationDays:1,
      effects:{health:-3,energy:-1,mood:-2,appetite:1.11},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0088",name:"Sleepy Worms",cat:"allergy",severity:9,durationDays:1,
      effects:{health:-6,energy:0,mood:-5,appetite:1.0},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0089",name:"Gray Mood",cat:"sleep",severity:7,durationDays:7,
      effects:{health:-14,energy:-5,mood:-2,appetite:0.81},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0090",name:"Sprained Paw",cat:"fever",severity:8,durationDays:2,
      effects:{health:-12,energy:-4,mood:-2,appetite:0.67},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0091",name:"Dust Allergy",cat:"digestive",severity:4,durationDays:7,
      effects:{health:-7,energy:-3,mood:-6,appetite:0.52},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0092",name:"Night Restlessness",cat:"respiratory",severity:10,durationDays:2,
      effects:{health:-6,energy:-9,mood:-7,appetite:0.99},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0093",name:"Appetite Fade",cat:"skin",severity:1,durationDays:5,
      effects:{health:-14,energy:-1,mood:-6,appetite:0.56},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0094",name:"Chilly Shivers",cat:"parasite",severity:7,durationDays:8,
      effects:{health:-7,energy:-2,mood:-2,appetite:1.28},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0095",name:"Overfull Belly",cat:"fatigue",severity:4,durationDays:9,
      effects:{health:-2,energy:-6,mood:0,appetite:0.52},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0096",name:"Pollen Fever",cat:"mood",severity:9,durationDays:8,
      effects:{health:-3,energy:-10,mood:-6,appetite:1.22},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0097",name:"Tummy Rumble",cat:"injury",severity:9,durationDays:5,
      effects:{health:-15,energy:-3,mood:-5,appetite:0.54},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0098",name:"Sore Throat Chirp",cat:"allergy",severity:8,durationDays:1,
      effects:{health:-7,energy:-9,mood:-1,appetite:1.03},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0099",name:"Itchy Coat",cat:"sleep",severity:5,durationDays:7,
      effects:{health:-2,energy:-4,mood:-4,appetite:1.1},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0100",name:"Sleepy Worms",cat:"fever",severity:2,durationDays:8,
      effects:{health:-8,energy:-5,mood:-5,appetite:0.65},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0101",name:"Gray Mood",cat:"digestive",severity:2,durationDays:5,
      effects:{health:-5,energy:0,mood:-4,appetite:0.99},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0102",name:"Sprained Paw",cat:"respiratory",severity:7,durationDays:5,
      effects:{health:-7,energy:-5,mood:-1,appetite:1.11},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0103",name:"Dust Allergy",cat:"skin",severity:5,durationDays:5,
      effects:{health:-12,energy:-6,mood:-6,appetite:0.59},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0104",name:"Night Restlessness",cat:"parasite",severity:9,durationDays:2,
      effects:{health:-4,energy:-11,mood:0,appetite:0.58},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0105",name:"Appetite Fade",cat:"fatigue",severity:7,durationDays:5,
      effects:{health:-14,energy:-1,mood:-5,appetite:0.67},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0106",name:"Chilly Shivers",cat:"mood",severity:1,durationDays:1,
      effects:{health:-14,energy:-9,mood:-2,appetite:0.58},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0107",name:"Overfull Belly",cat:"injury",severity:8,durationDays:9,
      effects:{health:-7,energy:-3,mood:-6,appetite:1.3},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0108",name:"Pollen Fever",cat:"allergy",severity:2,durationDays:3,
      effects:{health:-6,energy:-8,mood:-9,appetite:0.61},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0109",name:"Tummy Rumble",cat:"sleep",severity:5,durationDays:4,
      effects:{health:-9,energy:-9,mood:-7,appetite:0.85},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0110",name:"Sore Throat Chirp",cat:"fever",severity:5,durationDays:5,
      effects:{health:-4,energy:0,mood:-3,appetite:0.99},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0111",name:"Itchy Coat",cat:"digestive",severity:9,durationDays:1,
      effects:{health:-5,energy:-11,mood:-2,appetite:0.96},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0112",name:"Sleepy Worms",cat:"respiratory",severity:1,durationDays:2,
      effects:{health:-15,energy:-11,mood:-6,appetite:1.17},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0113",name:"Gray Mood",cat:"skin",severity:5,durationDays:7,
      effects:{health:-7,energy:-1,mood:-7,appetite:0.79},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0114",name:"Sprained Paw",cat:"parasite",severity:9,durationDays:1,
      effects:{health:-4,energy:-8,mood:-7,appetite:0.54},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0115",name:"Dust Allergy",cat:"fatigue",severity:10,durationDays:9,
      effects:{health:-4,energy:0,mood:-6,appetite:0.92},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0116",name:"Night Restlessness",cat:"mood",severity:6,durationDays:7,
      effects:{health:-10,energy:-5,mood:-8,appetite:1.21},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0117",name:"Appetite Fade",cat:"injury",severity:9,durationDays:7,
      effects:{health:-13,energy:-3,mood:-9,appetite:0.97},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0118",name:"Chilly Shivers",cat:"allergy",severity:3,durationDays:8,
      effects:{health:-5,energy:-2,mood:-1,appetite:0.97},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0119",name:"Overfull Belly",cat:"sleep",severity:9,durationDays:3,
      effects:{health:-6,energy:0,mood:-1,appetite:0.62},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0120",name:"Pollen Fever (mild)",cat:"fever",severity:8,durationDays:7,
      effects:{health:-5,energy:-6,mood:-9,appetite:1.05},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0121",name:"Tummy Rumble (mild)",cat:"digestive",severity:5,durationDays:2,
      effects:{health:-7,energy:-4,mood:-4,appetite:1.0},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0122",name:"Sore Throat Chirp (mild)",cat:"respiratory",severity:6,durationDays:5,
      effects:{health:-4,energy:-4,mood:-4,appetite:1.15},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0123",name:"Itchy Coat (mild)",cat:"skin",severity:5,durationDays:2,
      effects:{health:-8,energy:-4,mood:-1,appetite:0.6},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0124",name:"Sleepy Worms (mild)",cat:"parasite",severity:4,durationDays:4,
      effects:{health:-15,energy:-8,mood:-6,appetite:1.15},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0125",name:"Gray Mood (mild)",cat:"fatigue",severity:1,durationDays:3,
      effects:{health:-15,energy:-11,mood:-7,appetite:1.26},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0126",name:"Sprained Paw (mild)",cat:"mood",severity:8,durationDays:9,
      effects:{health:-12,energy:-9,mood:-3,appetite:0.59},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0127",name:"Dust Allergy (mild)",cat:"injury",severity:9,durationDays:8,
      effects:{health:-12,energy:-6,mood:-1,appetite:0.62},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0128",name:"Night Restlessness (mild)",cat:"allergy",severity:1,durationDays:7,
      effects:{health:-2,energy:-2,mood:-7,appetite:1.17},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0129",name:"Appetite Fade (mild)",cat:"sleep",severity:10,durationDays:8,
      effects:{health:-10,energy:-3,mood:-9,appetite:0.99},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0130",name:"Chilly Shivers (mild)",cat:"fever",severity:4,durationDays:1,
      effects:{health:-11,energy:-6,mood:-9,appetite:0.84},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0131",name:"Overfull Belly (mild)",cat:"digestive",severity:7,durationDays:2,
      effects:{health:-14,energy:-5,mood:-7,appetite:1.02},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0132",name:"Pollen Fever (mild)",cat:"respiratory",severity:3,durationDays:1,
      effects:{health:-14,energy:-6,mood:-7,appetite:1.18},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0133",name:"Tummy Rumble (mild)",cat:"skin",severity:9,durationDays:8,
      effects:{health:-5,energy:-6,mood:-7,appetite:0.54},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0134",name:"Sore Throat Chirp (mild)",cat:"parasite",severity:3,durationDays:6,
      effects:{health:-2,energy:-4,mood:-9,appetite:1.02},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0135",name:"Itchy Coat (mild)",cat:"fatigue",severity:7,durationDays:2,
      effects:{health:-11,energy:-8,mood:-8,appetite:0.57},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0136",name:"Sleepy Worms (mild)",cat:"mood",severity:1,durationDays:7,
      effects:{health:-15,energy:-3,mood:-6,appetite:0.95},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0137",name:"Gray Mood (mild)",cat:"injury",severity:5,durationDays:3,
      effects:{health:-4,energy:-8,mood:-7,appetite:1.28},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0138",name:"Sprained Paw (mild)",cat:"allergy",severity:3,durationDays:1,
      effects:{health:-11,energy:-2,mood:-8,appetite:0.91},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0139",name:"Dust Allergy (mild)",cat:"sleep",severity:1,durationDays:5,
      effects:{health:-4,energy:-6,mood:-3,appetite:0.83},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0140",name:"Night Restlessness (mild)",cat:"fever",severity:4,durationDays:5,
      effects:{health:-5,energy:-11,mood:-9,appetite:0.53},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0141",name:"Appetite Fade (mild)",cat:"digestive",severity:1,durationDays:6,
      effects:{health:-15,energy:-1,mood:-8,appetite:0.7},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0142",name:"Chilly Shivers (mild)",cat:"respiratory",severity:6,durationDays:2,
      effects:{health:-9,energy:-8,mood:-8,appetite:1.13},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0143",name:"Overfull Belly (mild)",cat:"skin",severity:3,durationDays:2,
      effects:{health:-9,energy:-9,mood:-9,appetite:0.79},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0144",name:"Pollen Fever (mild)",cat:"parasite",severity:4,durationDays:3,
      effects:{health:-3,energy:0,mood:-8,appetite:0.98},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0145",name:"Tummy Rumble (mild)",cat:"fatigue",severity:1,durationDays:9,
      effects:{health:-9,energy:-9,mood:-7,appetite:1.24},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0146",name:"Sore Throat Chirp (mild)",cat:"mood",severity:2,durationDays:8,
      effects:{health:-4,energy:-8,mood:-8,appetite:0.73},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0147",name:"Itchy Coat (mild)",cat:"injury",severity:3,durationDays:4,
      effects:{health:-2,energy:-10,mood:-6,appetite:0.95},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0148",name:"Sleepy Worms (mild)",cat:"allergy",severity:1,durationDays:3,
      effects:{health:-14,energy:-4,mood:-1,appetite:0.6},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0149",name:"Gray Mood (mild)",cat:"sleep",severity:7,durationDays:8,
      effects:{health:-14,energy:-4,mood:-3,appetite:1.07},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0150",name:"Sprained Paw (mild)",cat:"fever",severity:1,durationDays:4,
      effects:{health:-5,energy:-9,mood:-4,appetite:1.24},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0151",name:"Dust Allergy (mild)",cat:"digestive",severity:6,durationDays:9,
      effects:{health:-7,energy:-2,mood:0,appetite:1.04},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0152",name:"Night Restlessness (mild)",cat:"respiratory",severity:5,durationDays:6,
      effects:{health:-8,energy:-1,mood:-2,appetite:0.77},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0153",name:"Appetite Fade (mild)",cat:"skin",severity:8,durationDays:9,
      effects:{health:-8,energy:-2,mood:-4,appetite:1.19},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0154",name:"Chilly Shivers (mild)",cat:"parasite",severity:8,durationDays:1,
      effects:{health:-3,energy:-11,mood:-4,appetite:1.22},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0155",name:"Overfull Belly (mild)",cat:"fatigue",severity:5,durationDays:2,
      effects:{health:-13,energy:-8,mood:-5,appetite:0.84},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0156",name:"Pollen Fever (mild)",cat:"mood",severity:4,durationDays:7,
      effects:{health:-11,energy:-8,mood:-1,appetite:0.61},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0157",name:"Tummy Rumble (mild)",cat:"injury",severity:8,durationDays:9,
      effects:{health:-5,energy:-4,mood:-4,appetite:0.95},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0158",name:"Sore Throat Chirp (mild)",cat:"allergy",severity:2,durationDays:4,
      effects:{health:-9,energy:-5,mood:-4,appetite:0.54},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0159",name:"Itchy Coat (mild)",cat:"sleep",severity:8,durationDays:8,
      effects:{health:-8,energy:-1,mood:-4,appetite:1.26},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0160",name:"Sleepy Worms (mild)",cat:"fever",severity:1,durationDays:9,
      effects:{health:-3,energy:-11,mood:-3,appetite:1.29},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0161",name:"Gray Mood (mild)",cat:"digestive",severity:6,durationDays:7,
      effects:{health:-12,energy:-4,mood:-6,appetite:0.95},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0162",name:"Sprained Paw (mild)",cat:"respiratory",severity:7,durationDays:5,
      effects:{health:-8,energy:-7,mood:-7,appetite:1.16},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0163",name:"Dust Allergy (mild)",cat:"skin",severity:9,durationDays:6,
      effects:{health:-3,energy:-5,mood:0,appetite:1.22},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0164",name:"Night Restlessness (mild)",cat:"parasite",severity:7,durationDays:9,
      effects:{health:-7,energy:-6,mood:-2,appetite:1.16},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0165",name:"Appetite Fade (mild)",cat:"fatigue",severity:10,durationDays:9,
      effects:{health:-6,energy:-4,mood:-2,appetite:0.61},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0166",name:"Chilly Shivers (mild)",cat:"mood",severity:7,durationDays:4,
      effects:{health:-5,energy:-5,mood:-1,appetite:1.02},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0167",name:"Overfull Belly (mild)",cat:"injury",severity:3,durationDays:9,
      effects:{health:-4,energy:-4,mood:0,appetite:1.29},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0168",name:"Pollen Fever (mild)",cat:"allergy",severity:1,durationDays:9,
      effects:{health:-11,energy:-4,mood:-2,appetite:0.9},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0169",name:"Tummy Rumble (mild)",cat:"sleep",severity:2,durationDays:6,
      effects:{health:-5,energy:-8,mood:-6,appetite:0.54},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0170",name:"Sore Throat Chirp (mild)",cat:"fever",severity:1,durationDays:8,
      effects:{health:-11,energy:-9,mood:-6,appetite:0.8},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0171",name:"Itchy Coat (mild)",cat:"digestive",severity:10,durationDays:1,
      effects:{health:-2,energy:-1,mood:-3,appetite:1.03},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0172",name:"Sleepy Worms (mild)",cat:"respiratory",severity:6,durationDays:7,
      effects:{health:-7,energy:0,mood:-8,appetite:1.27},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0173",name:"Gray Mood (mild)",cat:"skin",severity:7,durationDays:3,
      effects:{health:-3,energy:-6,mood:-3,appetite:1.12},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0174",name:"Sprained Paw (mild)",cat:"parasite",severity:8,durationDays:1,
      effects:{health:-10,energy:-6,mood:0,appetite:0.57},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0175",name:"Dust Allergy (mild)",cat:"fatigue",severity:10,durationDays:5,
      effects:{health:-3,energy:-1,mood:-3,appetite:1.18},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0176",name:"Night Restlessness (mild)",cat:"mood",severity:2,durationDays:1,
      effects:{health:-13,energy:-10,mood:-9,appetite:1.21},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0177",name:"Appetite Fade (mild)",cat:"injury",severity:8,durationDays:3,
      effects:{health:-5,energy:-10,mood:-7,appetite:0.68},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0178",name:"Chilly Shivers (mild)",cat:"allergy",severity:3,durationDays:5,
      effects:{health:-12,energy:-3,mood:-7,appetite:1.0},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0179",name:"Overfull Belly (mild)",cat:"sleep",severity:6,durationDays:7,
      effects:{health:-9,energy:-2,mood:-2,appetite:0.9},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0180",name:"Pollen Fever (mild)",cat:"fever",severity:7,durationDays:6,
      effects:{health:-15,energy:-1,mood:-9,appetite:1.02},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0181",name:"Tummy Rumble (mild)",cat:"digestive",severity:7,durationDays:8,
      effects:{health:-3,energy:-6,mood:-8,appetite:1.01},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0182",name:"Sore Throat Chirp (mild)",cat:"respiratory",severity:10,durationDays:4,
      effects:{health:-8,energy:-5,mood:-4,appetite:1.15},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0183",name:"Itchy Coat (mild)",cat:"skin",severity:4,durationDays:7,
      effects:{health:-5,energy:-6,mood:-9,appetite:1.03},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0184",name:"Sleepy Worms (mild)",cat:"parasite",severity:3,durationDays:9,
      effects:{health:-2,energy:0,mood:-6,appetite:0.88},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0185",name:"Gray Mood (mild)",cat:"fatigue",severity:3,durationDays:9,
      effects:{health:-8,energy:0,mood:-5,appetite:0.75},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0186",name:"Sprained Paw (mild)",cat:"mood",severity:10,durationDays:5,
      effects:{health:-6,energy:-8,mood:-9,appetite:0.71},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0187",name:"Dust Allergy (mild)",cat:"injury",severity:8,durationDays:3,
      effects:{health:-10,energy:-8,mood:-9,appetite:0.54},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0188",name:"Night Restlessness (mild)",cat:"allergy",severity:8,durationDays:8,
      effects:{health:-14,energy:0,mood:-3,appetite:0.81},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0189",name:"Appetite Fade (mild)",cat:"sleep",severity:4,durationDays:3,
      effects:{health:-12,energy:-6,mood:-5,appetite:0.79},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0190",name:"Chilly Shivers (mild)",cat:"fever",severity:9,durationDays:5,
      effects:{health:-11,energy:-8,mood:-3,appetite:0.75},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0191",name:"Overfull Belly (mild)",cat:"digestive",severity:8,durationDays:9,
      effects:{health:-13,energy:-5,mood:-9,appetite:0.51},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0192",name:"Pollen Fever (mild)",cat:"respiratory",severity:7,durationDays:7,
      effects:{health:-9,energy:-8,mood:0,appetite:0.62},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0193",name:"Tummy Rumble (mild)",cat:"skin",severity:4,durationDays:7,
      effects:{health:-12,energy:-8,mood:-7,appetite:0.97},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0194",name:"Sore Throat Chirp (mild)",cat:"parasite",severity:3,durationDays:8,
      effects:{health:-4,energy:-2,mood:-4,appetite:0.95},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0195",name:"Itchy Coat (mild)",cat:"fatigue",severity:7,durationDays:7,
      effects:{health:-10,energy:-5,mood:-8,appetite:1.21},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0196",name:"Sleepy Worms (mild)",cat:"mood",severity:9,durationDays:5,
      effects:{health:-3,energy:-8,mood:-8,appetite:1.28},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0197",name:"Gray Mood (mild)",cat:"injury",severity:2,durationDays:6,
      effects:{health:-7,energy:-6,mood:-6,appetite:0.81},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0198",name:"Sprained Paw (mild)",cat:"allergy",severity:3,durationDays:9,
      effects:{health:-10,energy:0,mood:-1,appetite:0.88},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0199",name:"Dust Allergy (mild)",cat:"sleep",severity:1,durationDays:9,
      effects:{health:-15,energy:0,mood:0,appetite:0.82},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0200",name:"Night Restlessness (mild)",cat:"fever",severity:5,durationDays:5,
      effects:{health:-3,energy:-1,mood:-5,appetite:0.95},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0201",name:"Appetite Fade (mild)",cat:"digestive",severity:10,durationDays:2,
      effects:{health:-6,energy:-7,mood:-1,appetite:1.3},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0202",name:"Chilly Shivers (mild)",cat:"respiratory",severity:1,durationDays:6,
      effects:{health:-8,energy:-8,mood:-3,appetite:0.83},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0203",name:"Overfull Belly (mild)",cat:"skin",severity:4,durationDays:7,
      effects:{health:-6,energy:-3,mood:-4,appetite:1.2},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0204",name:"Pollen Fever (mild)",cat:"parasite",severity:9,durationDays:3,
      effects:{health:-12,energy:-6,mood:-6,appetite:0.92},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0205",name:"Tummy Rumble (mild)",cat:"fatigue",severity:2,durationDays:1,
      effects:{health:-7,energy:-9,mood:-2,appetite:0.71},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0206",name:"Sore Throat Chirp (mild)",cat:"mood",severity:9,durationDays:4,
      effects:{health:-8,energy:-10,mood:0,appetite:1.15},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0207",name:"Itchy Coat (mild)",cat:"injury",severity:8,durationDays:4,
      effects:{health:-4,energy:-2,mood:-7,appetite:0.54},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0208",name:"Sleepy Worms (mild)",cat:"allergy",severity:4,durationDays:8,
      effects:{health:-11,energy:-4,mood:-7,appetite:0.8},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0209",name:"Gray Mood (mild)",cat:"sleep",severity:10,durationDays:9,
      effects:{health:-9,energy:-10,mood:-9,appetite:1.0},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0210",name:"Sprained Paw (mild)",cat:"fever",severity:6,durationDays:5,
      effects:{health:-15,energy:-4,mood:-9,appetite:1.23},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0211",name:"Dust Allergy (mild)",cat:"digestive",severity:6,durationDays:9,
      effects:{health:-12,energy:-6,mood:-9,appetite:0.78},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0212",name:"Night Restlessness (mild)",cat:"respiratory",severity:5,durationDays:9,
      effects:{health:-5,energy:-9,mood:-9,appetite:0.81},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0213",name:"Appetite Fade (mild)",cat:"skin",severity:10,durationDays:7,
      effects:{health:-11,energy:-9,mood:0,appetite:0.87},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0214",name:"Chilly Shivers (mild)",cat:"parasite",severity:2,durationDays:5,
      effects:{health:-3,energy:-8,mood:-1,appetite:1.07},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0215",name:"Overfull Belly (mild)",cat:"fatigue",severity:4,durationDays:4,
      effects:{health:-13,energy:-3,mood:-5,appetite:1.1},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0216",name:"Pollen Fever (mild)",cat:"mood",severity:7,durationDays:9,
      effects:{health:-8,energy:-8,mood:-2,appetite:0.83},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0217",name:"Tummy Rumble (mild)",cat:"injury",severity:5,durationDays:9,
      effects:{health:-12,energy:0,mood:-6,appetite:1.02},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0218",name:"Sore Throat Chirp (mild)",cat:"allergy",severity:5,durationDays:4,
      effects:{health:-2,energy:0,mood:-2,appetite:0.97},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0219",name:"Itchy Coat (mild)",cat:"sleep",severity:4,durationDays:4,
      effects:{health:-5,energy:0,mood:-5,appetite:0.55},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0220",name:"Sleepy Worms (mild)",cat:"fever",severity:4,durationDays:9,
      effects:{health:-8,energy:0,mood:-1,appetite:0.64},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0221",name:"Gray Mood (mild)",cat:"digestive",severity:6,durationDays:1,
      effects:{health:-10,energy:-10,mood:-2,appetite:1.06},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0222",name:"Sprained Paw (mild)",cat:"respiratory",severity:10,durationDays:8,
      effects:{health:-5,energy:0,mood:-9,appetite:0.79},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0223",name:"Dust Allergy (mild)",cat:"skin",severity:6,durationDays:6,
      effects:{health:-5,energy:-1,mood:-6,appetite:1.14},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0224",name:"Night Restlessness (mild)",cat:"parasite",severity:9,durationDays:7,
      effects:{health:-5,energy:-2,mood:-7,appetite:1.25},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0225",name:"Appetite Fade (mild)",cat:"fatigue",severity:3,durationDays:3,
      effects:{health:-5,energy:-2,mood:0,appetite:0.7},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0226",name:"Chilly Shivers (mild)",cat:"mood",severity:7,durationDays:7,
      effects:{health:-2,energy:-9,mood:-8,appetite:1.24},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0227",name:"Overfull Belly (mild)",cat:"injury",severity:6,durationDays:2,
      effects:{health:-12,energy:-2,mood:-3,appetite:1.07},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0228",name:"Pollen Fever (mild)",cat:"allergy",severity:4,durationDays:2,
      effects:{health:-14,energy:-7,mood:-2,appetite:1.23},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0229",name:"Tummy Rumble (mild)",cat:"sleep",severity:10,durationDays:7,
      effects:{health:-3,energy:-4,mood:-6,appetite:0.96},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0230",name:"Sore Throat Chirp (mild)",cat:"fever",severity:5,durationDays:8,
      effects:{health:-7,energy:-1,mood:-5,appetite:0.96},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0231",name:"Itchy Coat (mild)",cat:"digestive",severity:5,durationDays:5,
      effects:{health:-15,energy:-4,mood:0,appetite:1.17},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0232",name:"Sleepy Worms (mild)",cat:"respiratory",severity:3,durationDays:6,
      effects:{health:-14,energy:-10,mood:-5,appetite:0.96},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0233",name:"Gray Mood (mild)",cat:"skin",severity:6,durationDays:7,
      effects:{health:-4,energy:-4,mood:-7,appetite:0.82},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0234",name:"Sprained Paw (mild)",cat:"parasite",severity:10,durationDays:8,
      effects:{health:-2,energy:-6,mood:-5,appetite:0.51},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0235",name:"Dust Allergy (mild)",cat:"fatigue",severity:1,durationDays:4,
      effects:{health:-14,energy:-1,mood:0,appetite:1.12},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0236",name:"Night Restlessness (mild)",cat:"mood",severity:7,durationDays:7,
      effects:{health:-2,energy:-9,mood:-8,appetite:0.82},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0237",name:"Appetite Fade (mild)",cat:"injury",severity:8,durationDays:5,
      effects:{health:-8,energy:0,mood:-3,appetite:1.03},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0238",name:"Chilly Shivers (mild)",cat:"allergy",severity:6,durationDays:2,
      effects:{health:-2,energy:-9,mood:-3,appetite:1.13},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0239",name:"Overfull Belly (mild)",cat:"sleep",severity:3,durationDays:3,
      effects:{health:-7,energy:0,mood:-4,appetite:1.04},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0240",name:"Pollen Fever (chronic)",cat:"fever",severity:3,durationDays:6,
      effects:{health:-15,energy:-1,mood:0,appetite:0.53},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0241",name:"Tummy Rumble (chronic)",cat:"digestive",severity:1,durationDays:2,
      effects:{health:-3,energy:-6,mood:-3,appetite:1.2},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0242",name:"Sore Throat Chirp (chronic)",cat:"respiratory",severity:2,durationDays:7,
      effects:{health:-15,energy:-9,mood:-5,appetite:0.7},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0243",name:"Itchy Coat (chronic)",cat:"skin",severity:9,durationDays:7,
      effects:{health:-14,energy:-2,mood:-2,appetite:1.27},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0244",name:"Sleepy Worms (chronic)",cat:"parasite",severity:5,durationDays:8,
      effects:{health:-7,energy:-3,mood:-9,appetite:0.58},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0245",name:"Gray Mood (chronic)",cat:"fatigue",severity:4,durationDays:5,
      effects:{health:-8,energy:-8,mood:-9,appetite:1.28},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0246",name:"Sprained Paw (chronic)",cat:"mood",severity:4,durationDays:7,
      effects:{health:-6,energy:0,mood:-7,appetite:1.1},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0247",name:"Dust Allergy (chronic)",cat:"injury",severity:5,durationDays:9,
      effects:{health:-13,energy:0,mood:-6,appetite:0.67},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0248",name:"Night Restlessness (chronic)",cat:"allergy",severity:10,durationDays:2,
      effects:{health:-4,energy:-6,mood:-8,appetite:1.24},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0249",name:"Appetite Fade (chronic)",cat:"sleep",severity:5,durationDays:1,
      effects:{health:-12,energy:-7,mood:-6,appetite:1.26},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0250",name:"Chilly Shivers (chronic)",cat:"fever",severity:4,durationDays:9,
      effects:{health:-8,energy:-8,mood:-3,appetite:0.51},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0251",name:"Overfull Belly (chronic)",cat:"digestive",severity:7,durationDays:2,
      effects:{health:-14,energy:-1,mood:-2,appetite:0.71},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0252",name:"Pollen Fever (chronic)",cat:"respiratory",severity:2,durationDays:8,
      effects:{health:-3,energy:-3,mood:-9,appetite:0.57},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0253",name:"Tummy Rumble (chronic)",cat:"skin",severity:3,durationDays:5,
      effects:{health:-8,energy:-1,mood:-9,appetite:1.24},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0254",name:"Sore Throat Chirp (chronic)",cat:"parasite",severity:6,durationDays:3,
      effects:{health:-15,energy:-8,mood:0,appetite:1.03},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0255",name:"Itchy Coat (chronic)",cat:"fatigue",severity:6,durationDays:6,
      effects:{health:-8,energy:-4,mood:-5,appetite:0.99},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0256",name:"Sleepy Worms (chronic)",cat:"mood",severity:8,durationDays:9,
      effects:{health:-2,energy:0,mood:-2,appetite:1.3},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0257",name:"Gray Mood (chronic)",cat:"injury",severity:1,durationDays:4,
      effects:{health:-3,energy:-10,mood:0,appetite:0.64},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0258",name:"Sprained Paw (chronic)",cat:"allergy",severity:9,durationDays:2,
      effects:{health:-6,energy:-11,mood:-3,appetite:1.12},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0259",name:"Dust Allergy (chronic)",cat:"sleep",severity:7,durationDays:8,
      effects:{health:-12,energy:-3,mood:-6,appetite:0.72},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0260",name:"Night Restlessness (chronic)",cat:"fever",severity:6,durationDays:9,
      effects:{health:-9,energy:-5,mood:0,appetite:1.06},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0261",name:"Appetite Fade (chronic)",cat:"digestive",severity:8,durationDays:7,
      effects:{health:-15,energy:0,mood:-1,appetite:0.72},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0262",name:"Chilly Shivers (chronic)",cat:"respiratory",severity:3,durationDays:3,
      effects:{health:-9,energy:-1,mood:-9,appetite:0.94},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0263",name:"Overfull Belly (chronic)",cat:"skin",severity:4,durationDays:6,
      effects:{health:-15,energy:-4,mood:-6,appetite:0.98},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0264",name:"Pollen Fever (chronic)",cat:"parasite",severity:7,durationDays:2,
      effects:{health:-2,energy:-9,mood:-4,appetite:0.66},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0265",name:"Tummy Rumble (chronic)",cat:"fatigue",severity:6,durationDays:3,
      effects:{health:-4,energy:-9,mood:-5,appetite:0.87},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0266",name:"Sore Throat Chirp (chronic)",cat:"mood",severity:2,durationDays:3,
      effects:{health:-11,energy:0,mood:0,appetite:0.68},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0267",name:"Itchy Coat (chronic)",cat:"injury",severity:10,durationDays:9,
      effects:{health:-4,energy:-9,mood:-4,appetite:0.88},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0268",name:"Sleepy Worms (chronic)",cat:"allergy",severity:6,durationDays:1,
      effects:{health:-11,energy:-9,mood:-4,appetite:0.72},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0269",name:"Gray Mood (chronic)",cat:"sleep",severity:2,durationDays:1,
      effects:{health:-4,energy:-1,mood:-7,appetite:0.6},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0270",name:"Sprained Paw (chronic)",cat:"fever",severity:7,durationDays:6,
      effects:{health:-5,energy:-7,mood:-5,appetite:1.18},
      desc:"A fictional ailment of the fever kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0271",name:"Dust Allergy (chronic)",cat:"digestive",severity:8,durationDays:5,
      effects:{health:-14,energy:-11,mood:-7,appetite:1.12},
      desc:"A fictional ailment of the digestive kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0272",name:"Night Restlessness (chronic)",cat:"respiratory",severity:2,durationDays:1,
      effects:{health:-7,energy:0,mood:-6,appetite:0.83},
      desc:"A fictional ailment of the respiratory kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0273",name:"Appetite Fade (chronic)",cat:"skin",severity:4,durationDays:3,
      effects:{health:-7,energy:-5,mood:-9,appetite:0.97},
      desc:"A fictional ailment of the skin kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0274",name:"Chilly Shivers (chronic)",cat:"parasite",severity:5,durationDays:4,
      effects:{health:-11,energy:-8,mood:-8,appetite:0.89},
      desc:"A fictional ailment of the parasite kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0275",name:"Overfull Belly (chronic)",cat:"fatigue",severity:7,durationDays:8,
      effects:{health:-8,energy:-9,mood:-4,appetite:0.93},
      desc:"A fictional ailment of the fatigue kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0276",name:"Pollen Fever (chronic)",cat:"mood",severity:6,durationDays:3,
      effects:{health:-11,energy:-10,mood:-9,appetite:0.56},
      desc:"A fictional ailment of the mood kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0277",name:"Tummy Rumble (chronic)",cat:"injury",severity:2,durationDays:7,
      effects:{health:-3,energy:-2,mood:-6,appetite:0.95},
      desc:"A fictional ailment of the injury kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0278",name:"Sore Throat Chirp (chronic)",cat:"allergy",severity:2,durationDays:7,
      effects:{health:-13,energy:-10,mood:-7,appetite:0.52},
      desc:"A fictional ailment of the allergy kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
    {
      id:"ill-0279",name:"Itchy Coat (chronic)",cat:"sleep",severity:1,durationDays:8,
      effects:{health:-13,energy:-10,mood:-2,appetite:0.63},
      desc:"A fictional ailment of the sleep kind; rest, care, and the right remedy help. 示意, not medical advice."
    },
  ];
  D.names = [
    {
      name:"Mochi",meaning:"little moon"
    },
    {
      name:"Kamo",meaning:"warm stone"
    },
    {
      name:"Lura",meaning:"first rain"
    },
    {
      name:"Seki",meaning:"brave heart"
    },
    {
      name:"Tana",meaning:"quiet song"
    },
    {
      name:"Rito",meaning:"bright seed"
    },
    {
      name:"Nomi",meaning:"soft thunder"
    },
    {
      name:"Hasa",meaning:"kind shadow"
    },
    {
      name:"Yuru",meaning:"morning dew"
    },
    {
      name:"Aiha",meaning:"ember keeper"
    },
    {
      name:"Soyo",meaning:"little moon"
    },
    {
      name:"Mine",meaning:"warm stone"
    },
    {
      name:"Nashi",meaning:"first rain"
    },
    {
      name:"Kota",meaning:"brave heart"
    },
    {
      name:"Reko",meaning:"quiet song"
    },
    {
      name:"Sare",meaning:"bright seed"
    },
    {
      name:"Toma",meaning:"soft thunder"
    },
    {
      name:"Hinu",meaning:"kind shadow"
    },
    {
      name:"Wapi",meaning:"morning dew"
    },
    {
      name:"Melo",meaning:"ember keeper"
    },
    {
      name:"Pofe",meaning:"little moon"
    },
    {
      name:"Baga",meaning:"warm stone"
    },
    {
      name:"Guzu",meaning:"first rain"
    },
    {
      name:"Fixi",meaning:"brave heart"
    },
    {
      name:"Elon",meaning:"quiet song"
    },
    {
      name:"Orar",meaning:"bright seed"
    },
    {
      name:"Anil",meaning:"soft thunder"
    },
    {
      name:"Isum",meaning:"kind shadow"
    },
    {
      name:"Ulek",meaning:"morning dew"
    },
    {
      name:"Ezos",meaning:"ember keeper"
    },
    {
      name:"Momo",meaning:"little moon"
    },
    {
      name:"Kara",meaning:"warm stone"
    },
    {
      name:"Luki",meaning:"first rain"
    },
    {
      name:"Sena",meaning:"brave heart"
    },
    {
      name:"Tato",meaning:"quiet song"
    },
    {
      name:"Rimi",meaning:"bright seed"
    },
    {
      name:"Nosa",meaning:"soft thunder"
    },
    {
      name:"Haru",meaning:"kind shadow"
    },
    {
      name:"Yuha",meaning:"morning dew"
    },
    {
      name:"Aiyo",meaning:"ember keeper"
    },
    {
      name:"Sone",meaning:"little moon"
    },
    {
      name:"Mishi",meaning:"warm stone"
    },
    {
      name:"Nata",meaning:"first rain"
    },
    {
      name:"Koko",meaning:"brave heart"
    },
    {
      name:"Rere",meaning:"quiet song"
    },
    {
      name:"Sama",meaning:"bright seed"
    },
    {
      name:"Tonu",meaning:"soft thunder"
    },
    {
      name:"Hipi",meaning:"kind shadow"
    },
    {
      name:"Walo",meaning:"morning dew"
    },
    {
      name:"Mefe",meaning:"ember keeper"
    },
    {
      name:"Poga",meaning:"little moon"
    },
    {
      name:"Bazu",meaning:"warm stone"
    },
    {
      name:"Guxi",meaning:"first rain"
    },
    {
      name:"Fion",meaning:"brave heart"
    },
    {
      name:"Elar",meaning:"quiet song"
    },
    {
      name:"Oril",meaning:"bright seed"
    },
    {
      name:"Anum",meaning:"soft thunder"
    },
    {
      name:"Isek",meaning:"kind shadow"
    },
    {
      name:"Ulos",meaning:"morning dew"
    },
    {
      name:"Ezchi",meaning:"ember keeper"
    },
    {
      name:"Mora",meaning:"little moon"
    },
    {
      name:"Kaki",meaning:"warm stone"
    },
    {
      name:"Luna",meaning:"first rain"
    },
    {
      name:"Seto",meaning:"brave heart"
    },
    {
      name:"Tami",meaning:"quiet song"
    },
    {
      name:"Risa",meaning:"bright seed"
    },
    {
      name:"Noru",meaning:"soft thunder"
    },
    {
      name:"Haha",meaning:"kind shadow"
    },
    {
      name:"Yuyo",meaning:"morning dew"
    },
    {
      name:"Aine",meaning:"ember keeper"
    },
    {
      name:"Soshi",meaning:"little moon"
    },
    {
      name:"Mita",meaning:"warm stone"
    },
    {
      name:"Nako",meaning:"first rain"
    },
    {
      name:"Kore",meaning:"brave heart"
    },
    {
      name:"Rema",meaning:"quiet song"
    },
    {
      name:"Sanu",meaning:"bright seed"
    },
    {
      name:"Topi",meaning:"soft thunder"
    },
    {
      name:"Hilo",meaning:"kind shadow"
    },
    {
      name:"Wafe",meaning:"morning dew"
    },
    {
      name:"Mega",meaning:"ember keeper"
    },
    {
      name:"Pozu",meaning:"little moon"
    },
    {
      name:"Baxi",meaning:"warm stone"
    },
    {
      name:"Guon",meaning:"first rain"
    },
    {
      name:"Fiar",meaning:"brave heart"
    },
    {
      name:"Elil",meaning:"quiet song"
    },
    {
      name:"Orum",meaning:"bright seed"
    },
    {
      name:"Anek",meaning:"soft thunder"
    },
    {
      name:"Isos",meaning:"kind shadow"
    },
    {
      name:"Ulchi",meaning:"morning dew"
    },
    {
      name:"Ezmo",meaning:"ember keeper"
    },
    {
      name:"Moki",meaning:"little moon"
    },
    {
      name:"Kana",meaning:"warm stone"
    },
    {
      name:"Luto",meaning:"first rain"
    },
    {
      name:"Semi",meaning:"brave heart"
    },
    {
      name:"Tasa",meaning:"quiet song"
    },
    {
      name:"Riru",meaning:"bright seed"
    },
    {
      name:"Noha",meaning:"soft thunder"
    },
    {
      name:"Hayo",meaning:"kind shadow"
    },
    {
      name:"Yune",meaning:"morning dew"
    },
    {
      name:"Aishi",meaning:"ember keeper"
    },
    {
      name:"Sota",meaning:"little moon"
    },
    {
      name:"Miko",meaning:"warm stone"
    },
    {
      name:"Nare",meaning:"first rain"
    },
    {
      name:"Koma",meaning:"brave heart"
    },
    {
      name:"Renu",meaning:"quiet song"
    },
    {
      name:"Sapi",meaning:"bright seed"
    },
    {
      name:"Tolo",meaning:"soft thunder"
    },
    {
      name:"Hife",meaning:"kind shadow"
    },
    {
      name:"Waga",meaning:"morning dew"
    },
    {
      name:"Mezu",meaning:"ember keeper"
    },
    {
      name:"Poxi",meaning:"little moon"
    },
    {
      name:"Baon",meaning:"warm stone"
    },
    {
      name:"Guar",meaning:"first rain"
    },
    {
      name:"Fiil",meaning:"brave heart"
    },
    {
      name:"Elum",meaning:"quiet song"
    },
    {
      name:"Orek",meaning:"bright seed"
    },
    {
      name:"Anos",meaning:"soft thunder"
    },
    {
      name:"Ischi",meaning:"kind shadow"
    },
    {
      name:"Ulmo",meaning:"morning dew"
    },
    {
      name:"Ezra",meaning:"ember keeper"
    },
    {
      name:"Mona",meaning:"little moon"
    },
    {
      name:"Kato",meaning:"warm stone"
    },
    {
      name:"Lumi",meaning:"first rain"
    },
    {
      name:"Sesa",meaning:"brave heart"
    },
    {
      name:"Taru",meaning:"quiet song"
    },
    {
      name:"Riha",meaning:"bright seed"
    },
    {
      name:"Noyo",meaning:"soft thunder"
    },
    {
      name:"Hane",meaning:"kind shadow"
    },
    {
      name:"Yushi",meaning:"morning dew"
    },
    {
      name:"Aita",meaning:"ember keeper"
    },
    {
      name:"Soko",meaning:"little moon"
    },
    {
      name:"Mire",meaning:"warm stone"
    },
    {
      name:"Nama",meaning:"first rain"
    },
    {
      name:"Konu",meaning:"brave heart"
    },
    {
      name:"Repi",meaning:"quiet song"
    },
    {
      name:"Salo",meaning:"bright seed"
    },
    {
      name:"Tofe",meaning:"soft thunder"
    },
    {
      name:"Higa",meaning:"kind shadow"
    },
    {
      name:"Wazu",meaning:"morning dew"
    },
    {
      name:"Mexi",meaning:"ember keeper"
    },
    {
      name:"Poon",meaning:"little moon"
    },
    {
      name:"Baar",meaning:"warm stone"
    },
    {
      name:"Guil",meaning:"first rain"
    },
    {
      name:"Fium",meaning:"brave heart"
    },
    {
      name:"Elek",meaning:"quiet song"
    },
    {
      name:"Oros",meaning:"bright seed"
    },
    {
      name:"Anchi",meaning:"soft thunder"
    },
    {
      name:"Ismo",meaning:"kind shadow"
    },
    {
      name:"Ulra",meaning:"morning dew"
    },
    {
      name:"Ezki",meaning:"ember keeper"
    },
    {
      name:"Moto",meaning:"little moon"
    },
    {
      name:"Kami",meaning:"warm stone"
    },
    {
      name:"Lusa",meaning:"first rain"
    },
    {
      name:"Seru",meaning:"brave heart"
    },
    {
      name:"Taha",meaning:"quiet song"
    },
    {
      name:"Riyo",meaning:"bright seed"
    },
    {
      name:"None",meaning:"soft thunder"
    },
    {
      name:"Hashi",meaning:"kind shadow"
    },
    {
      name:"Yuta",meaning:"morning dew"
    },
    {
      name:"Aiko",meaning:"ember keeper"
    },
    {
      name:"Sore",meaning:"little moon"
    },
    {
      name:"Mima",meaning:"warm stone"
    },
    {
      name:"Nanu",meaning:"first rain"
    },
    {
      name:"Kopi",meaning:"brave heart"
    },
    {
      name:"Relo",meaning:"quiet song"
    },
    {
      name:"Safe",meaning:"bright seed"
    },
    {
      name:"Toga",meaning:"soft thunder"
    },
    {
      name:"Hizu",meaning:"kind shadow"
    },
    {
      name:"Waxi",meaning:"morning dew"
    },
    {
      name:"Meon",meaning:"ember keeper"
    },
    {
      name:"Poar",meaning:"little moon"
    },
    {
      name:"Bail",meaning:"warm stone"
    },
    {
      name:"Guum",meaning:"first rain"
    },
    {
      name:"Fiek",meaning:"brave heart"
    },
    {
      name:"Elos",meaning:"quiet song"
    },
    {
      name:"Orchi",meaning:"bright seed"
    },
    {
      name:"Anmo",meaning:"soft thunder"
    },
    {
      name:"Isra",meaning:"kind shadow"
    },
    {
      name:"Ulki",meaning:"morning dew"
    },
    {
      name:"Ezna",meaning:"ember keeper"
    },
    {
      name:"Momi",meaning:"little moon"
    },
    {
      name:"Kasa",meaning:"warm stone"
    },
    {
      name:"Luru",meaning:"first rain"
    },
    {
      name:"Seha",meaning:"brave heart"
    },
    {
      name:"Tayo",meaning:"quiet song"
    },
    {
      name:"Rine",meaning:"bright seed"
    },
    {
      name:"Noshi",meaning:"soft thunder"
    },
    {
      name:"Hata",meaning:"kind shadow"
    },
    {
      name:"Yuko",meaning:"morning dew"
    },
    {
      name:"Aire",meaning:"ember keeper"
    },
    {
      name:"Soma",meaning:"little moon"
    },
    {
      name:"Minu",meaning:"warm stone"
    },
    {
      name:"Napi",meaning:"first rain"
    },
    {
      name:"Kolo",meaning:"brave heart"
    },
    {
      name:"Refe",meaning:"quiet song"
    },
    {
      name:"Saga",meaning:"bright seed"
    },
    {
      name:"Tozu",meaning:"soft thunder"
    },
    {
      name:"Hixi",meaning:"kind shadow"
    },
    {
      name:"Waon",meaning:"morning dew"
    },
    {
      name:"Mear",meaning:"ember keeper"
    },
    {
      name:"Poil",meaning:"little moon"
    },
    {
      name:"Baum",meaning:"warm stone"
    },
    {
      name:"Guek",meaning:"first rain"
    },
    {
      name:"Fios",meaning:"brave heart"
    },
    {
      name:"Elchi",meaning:"quiet song"
    },
    {
      name:"Ormo",meaning:"bright seed"
    },
    {
      name:"Anra",meaning:"soft thunder"
    },
    {
      name:"Iski",meaning:"kind shadow"
    },
    {
      name:"Ulna",meaning:"morning dew"
    },
    {
      name:"Ezto",meaning:"ember keeper"
    },
    {
      name:"Mosa",meaning:"little moon"
    },
    {
      name:"Karu",meaning:"warm stone"
    },
    {
      name:"Luha",meaning:"first rain"
    },
    {
      name:"Seyo",meaning:"brave heart"
    },
    {
      name:"Tane",meaning:"quiet song"
    },
    {
      name:"Rishi",meaning:"bright seed"
    },
    {
      name:"Nota",meaning:"soft thunder"
    },
    {
      name:"Hako",meaning:"kind shadow"
    },
    {
      name:"Yure",meaning:"morning dew"
    },
    {
      name:"Aima",meaning:"ember keeper"
    },
    {
      name:"Sonu",meaning:"little moon"
    },
    {
      name:"Mipi",meaning:"warm stone"
    },
    {
      name:"Nalo",meaning:"first rain"
    },
    {
      name:"Kofe",meaning:"brave heart"
    },
    {
      name:"Rega",meaning:"quiet song"
    },
    {
      name:"Sazu",meaning:"bright seed"
    },
    {
      name:"Toxi",meaning:"soft thunder"
    },
    {
      name:"Hion",meaning:"kind shadow"
    },
    {
      name:"Waar",meaning:"morning dew"
    },
    {
      name:"Meil",meaning:"ember keeper"
    },
    {
      name:"Poum",meaning:"little moon"
    },
    {
      name:"Baek",meaning:"warm stone"
    },
    {
      name:"Guos",meaning:"first rain"
    },
    {
      name:"Fichi",meaning:"brave heart"
    },
    {
      name:"Elmo",meaning:"quiet song"
    },
    {
      name:"Orra",meaning:"bright seed"
    },
    {
      name:"Anki",meaning:"soft thunder"
    },
    {
      name:"Isna",meaning:"kind shadow"
    },
    {
      name:"Ulto",meaning:"morning dew"
    },
    {
      name:"Ezmi",meaning:"ember keeper"
    },
    {
      name:"Moru",meaning:"little moon"
    },
    {
      name:"Kaha",meaning:"warm stone"
    },
    {
      name:"Luyo",meaning:"first rain"
    },
    {
      name:"Sene",meaning:"brave heart"
    },
    {
      name:"Tashi",meaning:"quiet song"
    },
    {
      name:"Rita",meaning:"bright seed"
    },
    {
      name:"Noko",meaning:"soft thunder"
    },
    {
      name:"Hare",meaning:"kind shadow"
    },
    {
      name:"Yuma",meaning:"morning dew"
    },
    {
      name:"Ainu",meaning:"ember keeper"
    },
    {
      name:"Sopi",meaning:"little moon"
    },
    {
      name:"Milo",meaning:"warm stone"
    },
    {
      name:"Nafe",meaning:"first rain"
    },
    {
      name:"Koga",meaning:"brave heart"
    },
    {
      name:"Rezu",meaning:"quiet song"
    },
    {
      name:"Saxi",meaning:"bright seed"
    },
    {
      name:"Toon",meaning:"soft thunder"
    },
    {
      name:"Hiar",meaning:"kind shadow"
    },
    {
      name:"Wail",meaning:"morning dew"
    },
    {
      name:"Meum",meaning:"ember keeper"
    },
    {
      name:"Poek",meaning:"little moon"
    },
    {
      name:"Baos",meaning:"warm stone"
    },
    {
      name:"Guchi",meaning:"first rain"
    },
    {
      name:"Fimo",meaning:"brave heart"
    },
    {
      name:"Elra",meaning:"quiet song"
    },
    {
      name:"Orki",meaning:"bright seed"
    },
    {
      name:"Anna",meaning:"soft thunder"
    },
    {
      name:"Isto",meaning:"kind shadow"
    },
    {
      name:"Ulmi",meaning:"morning dew"
    },
    {
      name:"Ezsa",meaning:"ember keeper"
    },
    {
      name:"Moha",meaning:"little moon"
    },
    {
      name:"Kayo",meaning:"warm stone"
    },
    {
      name:"Lune",meaning:"first rain"
    },
    {
      name:"Seshi",meaning:"brave heart"
    },
    {
      name:"Tata",meaning:"quiet song"
    },
    {
      name:"Riko",meaning:"bright seed"
    },
    {
      name:"Nore",meaning:"soft thunder"
    },
    {
      name:"Hama",meaning:"kind shadow"
    },
    {
      name:"Yunu",meaning:"morning dew"
    },
    {
      name:"Aipi",meaning:"ember keeper"
    },
    {
      name:"Solo",meaning:"little moon"
    },
    {
      name:"Mife",meaning:"warm stone"
    },
    {
      name:"Naga",meaning:"first rain"
    },
    {
      name:"Kozu",meaning:"brave heart"
    },
    {
      name:"Rexi",meaning:"quiet song"
    },
    {
      name:"Saon",meaning:"bright seed"
    },
    {
      name:"Toar",meaning:"soft thunder"
    },
    {
      name:"Hiil",meaning:"kind shadow"
    },
    {
      name:"Waum",meaning:"morning dew"
    },
    {
      name:"Meek",meaning:"ember keeper"
    },
    {
      name:"Poos",meaning:"little moon"
    },
    {
      name:"Bachi",meaning:"warm stone"
    },
    {
      name:"Gumo",meaning:"first rain"
    },
    {
      name:"Fira",meaning:"brave heart"
    },
    {
      name:"Elki",meaning:"quiet song"
    },
    {
      name:"Orna",meaning:"bright seed"
    },
    {
      name:"Anto",meaning:"soft thunder"
    },
    {
      name:"Ismi",meaning:"kind shadow"
    },
    {
      name:"Ulsa",meaning:"morning dew"
    },
    {
      name:"Ezru",meaning:"ember keeper"
    },
    {
      name:"Moyochi",meaning:"little moon"
    },
    {
      name:"Kanesa",meaning:"warm stone"
    },
    {
      name:"Lushiko",meaning:"first rain"
    },
    {
      name:"Setaga",meaning:"brave heart"
    },
    {
      name:"Takoek",meaning:"quiet song"
    },
    {
      name:"Rireto",meaning:"bright seed"
    },
    {
      name:"Nomashi",meaning:"soft thunder"
    },
    {
      name:"Hanulo",meaning:"kind shadow"
    },
    {
      name:"Yupiil",meaning:"morning dew"
    },
    {
      name:"Ailoki",meaning:"ember keeper"
    },
    {
      name:"Sofeyo",meaning:"little moon"
    },
    {
      name:"Miganu",meaning:"warm stone"
    },
    {
      name:"Nazuon",meaning:"first rain"
    },
    {
      name:"Koximo",meaning:"brave heart"
    },
    {
      name:"Reonru",meaning:"quiet song"
    },
    {
      name:"Saarre",meaning:"bright seed"
    },
    {
      name:"Toilzu",meaning:"soft thunder"
    },
    {
      name:"Hiumos",meaning:"kind shadow"
    },
    {
      name:"Waekmi",meaning:"morning dew"
    },
    {
      name:"Meosta",meaning:"ember keeper"
    },
    {
      name:"Pochife",meaning:"little moon"
    },
    {
      name:"Bamoum",meaning:"warm stone"
    },
    {
      name:"Gurana",meaning:"first rain"
    },
    {
      name:"Fikine",meaning:"brave heart"
    },
    {
      name:"Elnapi",meaning:"quiet song"
    },
    {
      name:"Ortoar",meaning:"bright seed"
    },
    {
      name:"Anmira",meaning:"soft thunder"
    },
    {
      name:"Issaha",meaning:"kind shadow"
    },
    {
      name:"Ulruma",meaning:"morning dew"
    },
    {
      name:"Ezhaxi",meaning:"ember keeper"
    },
    {
      name:"Monechi",meaning:"little moon"
    },
    {
      name:"Kashisa",meaning:"warm stone"
    },
    {
      name:"Lutako",meaning:"first rain"
    },
    {
      name:"Sekoga",meaning:"brave heart"
    },
    {
      name:"Tareek",meaning:"quiet song"
    },
    {
      name:"Rimato",meaning:"bright seed"
    },
    {
      name:"Nonushi",meaning:"soft thunder"
    },
    {
      name:"Hapilo",meaning:"kind shadow"
    },
    {
      name:"Yuloil",meaning:"morning dew"
    },
    {
      name:"Aifeki",meaning:"ember keeper"
    },
    {
      name:"Sogayo",meaning:"little moon"
    },
    {
      name:"Mizunu",meaning:"warm stone"
    },
    {
      name:"Naxion",meaning:"first rain"
    },
    {
      name:"Koonmo",meaning:"brave heart"
    },
    {
      name:"Rearru",meaning:"quiet song"
    },
    {
      name:"Sailre",meaning:"bright seed"
    },
    {
      name:"Toumzu",meaning:"soft thunder"
    },
    {
      name:"Hiekos",meaning:"kind shadow"
    },
    {
      name:"Waosmi",meaning:"morning dew"
    },
    {
      name:"Mechita",meaning:"ember keeper"
    },
    {
      name:"Pomofe",meaning:"little moon"
    },
    {
      name:"Baraum",meaning:"warm stone"
    },
    {
      name:"Gukina",meaning:"first rain"
    },
    {
      name:"Finane",meaning:"brave heart"
    },
    {
      name:"Eltopi",meaning:"quiet song"
    },
    {
      name:"Ormiar",meaning:"bright seed"
    },
    {
      name:"Ansara",meaning:"soft thunder"
    },
    {
      name:"Isruha",meaning:"kind shadow"
    },
    {
      name:"Ulhama",meaning:"morning dew"
    },
    {
      name:"Ezyoxi",meaning:"ember keeper"
    },
    {
      name:"Moshichi",meaning:"little moon"
    },
    {
      name:"Katasa",meaning:"warm stone"
    },
    {
      name:"Lukoko",meaning:"first rain"
    },
    {
      name:"Serega",meaning:"brave heart"
    },
    {
      name:"Tamaek",meaning:"quiet song"
    },
    {
      name:"Rinuto",meaning:"bright seed"
    },
    {
      name:"Nopishi",meaning:"soft thunder"
    },
    {
      name:"Halolo",meaning:"kind shadow"
    },
    {
      name:"Yufeil",meaning:"morning dew"
    },
    {
      name:"Aigaki",meaning:"ember keeper"
    },
    {
      name:"Sozuyo",meaning:"little moon"
    },
    {
      name:"Mixinu",meaning:"warm stone"
    },
    {
      name:"Naonon",meaning:"first rain"
    },
    {
      name:"Koarmo",meaning:"brave heart"
    },
    {
      name:"Reilru",meaning:"quiet song"
    },
    {
      name:"Saumre",meaning:"bright seed"
    },
    {
      name:"Toekzu",meaning:"soft thunder"
    },
    {
      name:"Hiosos",meaning:"kind shadow"
    },
    {
      name:"Wachimi",meaning:"morning dew"
    },
    {
      name:"Memota",meaning:"ember keeper"
    },
    {
      name:"Porafe",meaning:"little moon"
    },
    {
      name:"Bakium",meaning:"warm stone"
    },
    {
      name:"Gunana",meaning:"first rain"
    },
    {
      name:"Fitone",meaning:"brave heart"
    },
    {
      name:"Elmipi",meaning:"quiet song"
    },
    {
      name:"Orsaar",meaning:"bright seed"
    },
    {
      name:"Anrura",meaning:"soft thunder"
    },
    {
      name:"Ishaha",meaning:"kind shadow"
    },
    {
      name:"Ulyoma",meaning:"morning dew"
    },
    {
      name:"Eznexi",meaning:"ember keeper"
    },
    {
      name:"Motachi",meaning:"little moon"
    },
    {
      name:"Kakosa",meaning:"warm stone"
    },
    {
      name:"Lureko",meaning:"first rain"
    },
    {
      name:"Semaga",meaning:"brave heart"
    },
    {
      name:"Tanuek",meaning:"quiet song"
    },
    {
      name:"Ripito",meaning:"bright seed"
    },
    {
      name:"Noloshi",meaning:"soft thunder"
    },
    {
      name:"Hafelo",meaning:"kind shadow"
    },
    {
      name:"Yugail",meaning:"morning dew"
    },
    {
      name:"Aizuki",meaning:"ember keeper"
    },
    {
      name:"Soxiyo",meaning:"little moon"
    },
    {
      name:"Mionnu",meaning:"warm stone"
    },
    {
      name:"Naaron",meaning:"first rain"
    },
    {
      name:"Koilmo",meaning:"brave heart"
    },
    {
      name:"Reumru",meaning:"quiet song"
    },
    {
      name:"Saekre",meaning:"bright seed"
    },
    {
      name:"Tooszu",meaning:"soft thunder"
    },
    {
      name:"Hichios",meaning:"kind shadow"
    },
    {
      name:"Wamomi",meaning:"morning dew"
    },
    {
      name:"Merata",meaning:"ember keeper"
    },
    {
      name:"Pokife",meaning:"little moon"
    },
    {
      name:"Banaum",meaning:"warm stone"
    },
    {
      name:"Gutona",meaning:"first rain"
    },
    {
      name:"Fimine",meaning:"brave heart"
    },
    {
      name:"Elsapi",meaning:"quiet song"
    },
    {
      name:"Orruar",meaning:"bright seed"
    },
    {
      name:"Anhara",meaning:"soft thunder"
    },
    {
      name:"Isyoha",meaning:"kind shadow"
    },
    {
      name:"Ulnema",meaning:"morning dew"
    },
    {
      name:"Ezshixi",meaning:"ember keeper"
    },
    {
      name:"Mokochi",meaning:"little moon"
    },
    {
      name:"Karesa",meaning:"warm stone"
    },
    {
      name:"Lumako",meaning:"first rain"
    },
    {
      name:"Senuga",meaning:"brave heart"
    },
    {
      name:"Tapiek",meaning:"quiet song"
    },
    {
      name:"Riloto",meaning:"bright seed"
    },
    {
      name:"Nofeshi",meaning:"soft thunder"
    },
    {
      name:"Hagalo",meaning:"kind shadow"
    },
    {
      name:"Yuzuil",meaning:"morning dew"
    },
    {
      name:"Aixiki",meaning:"ember keeper"
    },
    {
      name:"Soonyo",meaning:"little moon"
    },
    {
      name:"Miarnu",meaning:"warm stone"
    },
    {
      name:"Nailon",meaning:"first rain"
    },
    {
      name:"Koummo",meaning:"brave heart"
    },
    {
      name:"Reekru",meaning:"quiet song"
    },
    {
      name:"Saosre",meaning:"bright seed"
    },
    {
      name:"Tochizu",meaning:"soft thunder"
    },
    {
      name:"Himoos",meaning:"kind shadow"
    },
    {
      name:"Warami",meaning:"morning dew"
    },
    {
      name:"Mekita",meaning:"ember keeper"
    },
    {
      name:"Ponafe",meaning:"little moon"
    },
    {
      name:"Batoum",meaning:"warm stone"
    },
    {
      name:"Gumina",meaning:"first rain"
    },
    {
      name:"Fisane",meaning:"brave heart"
    },
    {
      name:"Elrupi",meaning:"quiet song"
    },
    {
      name:"Orhaar",meaning:"bright seed"
    },
    {
      name:"Anyora",meaning:"soft thunder"
    },
    {
      name:"Isneha",meaning:"kind shadow"
    },
    {
      name:"Ulshima",meaning:"morning dew"
    },
    {
      name:"Eztaxi",meaning:"ember keeper"
    },
    {
      name:"Morechi",meaning:"little moon"
    },
    {
      name:"Kamasa",meaning:"warm stone"
    },
    {
      name:"Lunuko",meaning:"first rain"
    },
    {
      name:"Sepiga",meaning:"brave heart"
    },
    {
      name:"Taloek",meaning:"quiet song"
    },
    {
      name:"Rifeto",meaning:"bright seed"
    },
    {
      name:"Nogashi",meaning:"soft thunder"
    },
    {
      name:"Hazulo",meaning:"kind shadow"
    },
    {
      name:"Yuxiil",meaning:"morning dew"
    },
    {
      name:"Aionki",meaning:"ember keeper"
    },
    {
      name:"Soaryo",meaning:"little moon"
    },
    {
      name:"Miilnu",meaning:"warm stone"
    },
    {
      name:"Naumon",meaning:"first rain"
    },
    {
      name:"Koekmo",meaning:"brave heart"
    },
    {
      name:"Reosru",meaning:"quiet song"
    },
    {
      name:"Sachire",meaning:"bright seed"
    },
    {
      name:"Tomozu",meaning:"soft thunder"
    },
    {
      name:"Hiraos",meaning:"kind shadow"
    },
    {
      name:"Wakimi",meaning:"morning dew"
    },
    {
      name:"Menata",meaning:"ember keeper"
    },
    {
      name:"Potofe",meaning:"little moon"
    },
    {
      name:"Bamium",meaning:"warm stone"
    },
    {
      name:"Gusana",meaning:"first rain"
    },
    {
      name:"Firune",meaning:"brave heart"
    },
    {
      name:"Elhapi",meaning:"quiet song"
    },
    {
      name:"Oryoar",meaning:"bright seed"
    },
    {
      name:"Annera",meaning:"soft thunder"
    },
    {
      name:"Isshiha",meaning:"kind shadow"
    },
    {
      name:"Ultama",meaning:"morning dew"
    },
    {
      name:"Ezkoxi",meaning:"ember keeper"
    },
    {
      name:"Momachi",meaning:"little moon"
    },
    {
      name:"Kanusa",meaning:"warm stone"
    },
    {
      name:"Lupiko",meaning:"first rain"
    },
    {
      name:"Seloga",meaning:"brave heart"
    },
    {
      name:"Tafeek",meaning:"quiet song"
    },
    {
      name:"Rigato",meaning:"bright seed"
    },
    {
      name:"Nozushi",meaning:"soft thunder"
    },
    {
      name:"Haxilo",meaning:"kind shadow"
    },
    {
      name:"Yuonil",meaning:"morning dew"
    },
    {
      name:"Aiarki",meaning:"ember keeper"
    },
    {
      name:"Soilyo",meaning:"little moon"
    },
    {
      name:"Miumnu",meaning:"warm stone"
    },
    {
      name:"Naekon",meaning:"first rain"
    },
    {
      name:"Koosmo",meaning:"brave heart"
    },
    {
      name:"Rechiru",meaning:"quiet song"
    },
    {
      name:"Samore",meaning:"bright seed"
    },
    {
      name:"Torazu",meaning:"soft thunder"
    },
    {
      name:"Hikios",meaning:"kind shadow"
    },
    {
      name:"Wanami",meaning:"morning dew"
    },
    {
      name:"Metota",meaning:"ember keeper"
    },
    {
      name:"Pomife",meaning:"little moon"
    },
    {
      name:"Basaum",meaning:"warm stone"
    },
    {
      name:"Guruna",meaning:"first rain"
    },
    {
      name:"Fihane",meaning:"brave heart"
    },
    {
      name:"Elyopi",meaning:"quiet song"
    },
    {
      name:"Ornear",meaning:"bright seed"
    },
    {
      name:"Anshira",meaning:"soft thunder"
    },
    {
      name:"Istaha",meaning:"kind shadow"
    },
    {
      name:"Ulkoma",meaning:"morning dew"
    },
    {
      name:"Ezrexi",meaning:"ember keeper"
    },
    {
      name:"Monuchi",meaning:"little moon"
    },
    {
      name:"Kapisa",meaning:"warm stone"
    },
    {
      name:"Luloko",meaning:"first rain"
    },
    {
      name:"Sefega",meaning:"brave heart"
    },
    {
      name:"Tagaek",meaning:"quiet song"
    },
    {
      name:"Rizuto",meaning:"bright seed"
    },
    {
      name:"Noxishi",meaning:"soft thunder"
    },
    {
      name:"Haonlo",meaning:"kind shadow"
    },
    {
      name:"Yuaril",meaning:"morning dew"
    },
    {
      name:"Aiilki",meaning:"ember keeper"
    },
    {
      name:"Soumyo",meaning:"little moon"
    },
    {
      name:"Mieknu",meaning:"warm stone"
    },
    {
      name:"Naoson",meaning:"first rain"
    },
    {
      name:"Kochimo",meaning:"brave heart"
    },
    {
      name:"Remoru",meaning:"quiet song"
    },
    {
      name:"Sarare",meaning:"bright seed"
    },
    {
      name:"Tokizu",meaning:"soft thunder"
    },
    {
      name:"Hinaos",meaning:"kind shadow"
    },
    {
      name:"Watomi",meaning:"morning dew"
    },
    {
      name:"Memita",meaning:"ember keeper"
    },
    {
      name:"Posafe",meaning:"little moon"
    },
    {
      name:"Baruum",meaning:"warm stone"
    },
    {
      name:"Guhana",meaning:"first rain"
    },
    {
      name:"Fiyone",meaning:"brave heart"
    },
    {
      name:"Elnepi",meaning:"quiet song"
    },
    {
      name:"Orshiar",meaning:"bright seed"
    },
    {
      name:"Antara",meaning:"soft thunder"
    },
    {
      name:"Iskoha",meaning:"kind shadow"
    },
    {
      name:"Ulrema",meaning:"morning dew"
    },
    {
      name:"Ezmaxi",meaning:"ember keeper"
    },
    {
      name:"Mopichi",meaning:"little moon"
    },
    {
      name:"Kalosa",meaning:"warm stone"
    },
    {
      name:"Lufeko",meaning:"first rain"
    },
    {
      name:"Segaga",meaning:"brave heart"
    },
    {
      name:"Tazuek",meaning:"quiet song"
    },
    {
      name:"Rixito",meaning:"bright seed"
    },
    {
      name:"Noonshi",meaning:"soft thunder"
    },
    {
      name:"Haarlo",meaning:"kind shadow"
    },
    {
      name:"Yuilil",meaning:"morning dew"
    },
    {
      name:"Aiumki",meaning:"ember keeper"
    },
    {
      name:"Soekyo",meaning:"little moon"
    },
    {
      name:"Miosnu",meaning:"warm stone"
    },
    {
      name:"Nachion",meaning:"first rain"
    },
    {
      name:"Komomo",meaning:"brave heart"
    },
    {
      name:"Reraru",meaning:"quiet song"
    },
    {
      name:"Sakire",meaning:"bright seed"
    },
    {
      name:"Tonazu",meaning:"soft thunder"
    },
    {
      name:"Hitoos",meaning:"kind shadow"
    },
    {
      name:"Wamimi",meaning:"morning dew"
    },
    {
      name:"Mesata",meaning:"ember keeper"
    },
    {
      name:"Porufe",meaning:"little moon"
    },
    {
      name:"Bahaum",meaning:"warm stone"
    },
    {
      name:"Guyona",meaning:"first rain"
    },
    {
      name:"Finene",meaning:"brave heart"
    },
    {
      name:"Elshipi",meaning:"quiet song"
    },
    {
      name:"Ortaar",meaning:"bright seed"
    },
    {
      name:"Ankora",meaning:"soft thunder"
    },
    {
      name:"Isreha",meaning:"kind shadow"
    },
    {
      name:"Ulmama",meaning:"morning dew"
    },
    {
      name:"Eznuxi",meaning:"ember keeper"
    },
    {
      name:"Molochi",meaning:"little moon"
    },
    {
      name:"Kafesa",meaning:"warm stone"
    },
    {
      name:"Lugako",meaning:"first rain"
    },
    {
      name:"Sezuga",meaning:"brave heart"
    },
    {
      name:"Taxiek",meaning:"quiet song"
    },
    {
      name:"Rionto",meaning:"bright seed"
    },
    {
      name:"Noarshi",meaning:"soft thunder"
    },
    {
      name:"Haillo",meaning:"kind shadow"
    },
    {
      name:"Yuumil",meaning:"morning dew"
    },
    {
      name:"Aiekki",meaning:"ember keeper"
    },
    {
      name:"Soosyo",meaning:"little moon"
    },
    {
      name:"Michinu",meaning:"warm stone"
    },
    {
      name:"Namoon",meaning:"first rain"
    },
    {
      name:"Koramo",meaning:"brave heart"
    },
    {
      name:"Rekiru",meaning:"quiet song"
    },
    {
      name:"Sanare",meaning:"bright seed"
    },
    {
      name:"Totozu",meaning:"soft thunder"
    },
    {
      name:"Himios",meaning:"kind shadow"
    },
    {
      name:"Wasami",meaning:"morning dew"
    },
    {
      name:"Meruta",meaning:"ember keeper"
    },
    {
      name:"Pohafe",meaning:"little moon"
    },
    {
      name:"Bayoum",meaning:"warm stone"
    },
    {
      name:"Gunena",meaning:"first rain"
    },
    {
      name:"Fishine",meaning:"brave heart"
    },
    {
      name:"Eltapi",meaning:"quiet song"
    },
    {
      name:"Orkoar",meaning:"bright seed"
    },
    {
      name:"Anrera",meaning:"soft thunder"
    },
    {
      name:"Ismaha",meaning:"kind shadow"
    },
    {
      name:"Ulnuma",meaning:"morning dew"
    },
    {
      name:"Ezpixi",meaning:"ember keeper"
    },
    {
      name:"Mofechi",meaning:"little moon"
    },
    {
      name:"Kagasa",meaning:"warm stone"
    },
    {
      name:"Luzuko",meaning:"first rain"
    },
    {
      name:"Sexiga",meaning:"brave heart"
    },
    {
      name:"Taonek",meaning:"quiet song"
    },
    {
      name:"Riarto",meaning:"bright seed"
    },
    {
      name:"Noilshi",meaning:"soft thunder"
    },
    {
      name:"Haumlo",meaning:"kind shadow"
    },
    {
      name:"Yuekil",meaning:"morning dew"
    },
    {
      name:"Aioski",meaning:"ember keeper"
    },
    {
      name:"Sochiyo",meaning:"little moon"
    },
    {
      name:"Mimonu",meaning:"warm stone"
    },
    {
      name:"Naraon",meaning:"first rain"
    },
    {
      name:"Kokimo",meaning:"brave heart"
    },
    {
      name:"Renaru",meaning:"quiet song"
    },
    {
      name:"Satore",meaning:"bright seed"
    },
    {
      name:"Tomizu",meaning:"soft thunder"
    },
    {
      name:"Hisaos",meaning:"kind shadow"
    },
    {
      name:"Warumi",meaning:"morning dew"
    },
    {
      name:"Mehata",meaning:"ember keeper"
    },
    {
      name:"Poyofe",meaning:"little moon"
    },
    {
      name:"Baneum",meaning:"warm stone"
    },
    {
      name:"Gushina",meaning:"first rain"
    },
    {
      name:"Fitane",meaning:"brave heart"
    },
    {
      name:"Elkopi",meaning:"quiet song"
    },
    {
      name:"Orrear",meaning:"bright seed"
    },
    {
      name:"Anmara",meaning:"soft thunder"
    },
    {
      name:"Isnuha",meaning:"kind shadow"
    },
    {
      name:"Ulpima",meaning:"morning dew"
    },
    {
      name:"Ezloxi",meaning:"ember keeper"
    },
    {
      name:"Mogachi",meaning:"little moon"
    },
    {
      name:"Kazusa",meaning:"warm stone"
    },
    {
      name:"Luxiko",meaning:"first rain"
    },
    {
      name:"Seonga",meaning:"brave heart"
    },
    {
      name:"Taarek",meaning:"quiet song"
    },
    {
      name:"Riilto",meaning:"bright seed"
    },
    {
      name:"Noumshi",meaning:"soft thunder"
    },
    {
      name:"Haeklo",meaning:"kind shadow"
    },
    {
      name:"Yuosil",meaning:"morning dew"
    },
    {
      name:"Aichiki",meaning:"ember keeper"
    },
    {
      name:"Somoyo",meaning:"little moon"
    },
    {
      name:"Miranu",meaning:"warm stone"
    },
    {
      name:"Nakion",meaning:"first rain"
    },
    {
      name:"Konamo",meaning:"brave heart"
    },
    {
      name:"Retoru",meaning:"quiet song"
    },
    {
      name:"Samire",meaning:"bright seed"
    },
    {
      name:"Tosazu",meaning:"soft thunder"
    },
    {
      name:"Hiruos",meaning:"kind shadow"
    },
    {
      name:"Wahami",meaning:"morning dew"
    },
    {
      name:"Meyota",meaning:"ember keeper"
    },
    {
      name:"Ponefe",meaning:"little moon"
    },
    {
      name:"Bashium",meaning:"warm stone"
    },
    {
      name:"Gutana",meaning:"first rain"
    },
    {
      name:"Fikone",meaning:"brave heart"
    },
    {
      name:"Elrepi",meaning:"quiet song"
    },
    {
      name:"Ormaar",meaning:"bright seed"
    },
    {
      name:"Annura",meaning:"soft thunder"
    },
    {
      name:"Ispiha",meaning:"kind shadow"
    },
    {
      name:"Ulloma",meaning:"morning dew"
    },
    {
      name:"Ezfexi",meaning:"ember keeper"
    },
    {
      name:"Mozuchi",meaning:"little moon"
    },
    {
      name:"Kaxisa",meaning:"warm stone"
    },
    {
      name:"Luonko",meaning:"first rain"
    },
    {
      name:"Searga",meaning:"brave heart"
    },
    {
      name:"Tailek",meaning:"quiet song"
    },
    {
      name:"Riumto",meaning:"bright seed"
    },
    {
      name:"Noekshi",meaning:"soft thunder"
    },
    {
      name:"Haoslo",meaning:"kind shadow"
    },
    {
      name:"Yuchiil",meaning:"morning dew"
    },
    {
      name:"Aimoki",meaning:"ember keeper"
    },
    {
      name:"Sorayo",meaning:"little moon"
    },
    {
      name:"Mikinu",meaning:"warm stone"
    },
    {
      name:"Nanaon",meaning:"first rain"
    },
    {
      name:"Kotomo",meaning:"brave heart"
    },
    {
      name:"Remiru",meaning:"quiet song"
    },
    {
      name:"Sasare",meaning:"bright seed"
    },
    {
      name:"Toruzu",meaning:"soft thunder"
    },
    {
      name:"Hihaos",meaning:"kind shadow"
    },
    {
      name:"Wayomi",meaning:"morning dew"
    },
    {
      name:"Meneta",meaning:"ember keeper"
    },
    {
      name:"Poshife",meaning:"little moon"
    },
    {
      name:"Bataum",meaning:"warm stone"
    },
    {
      name:"Gukona",meaning:"first rain"
    },
    {
      name:"Firene",meaning:"brave heart"
    },
    {
      name:"Elmapi",meaning:"quiet song"
    },
    {
      name:"Ornuar",meaning:"bright seed"
    },
    {
      name:"Anpira",meaning:"soft thunder"
    },
    {
      name:"Isloha",meaning:"kind shadow"
    },
    {
      name:"Ulfema",meaning:"morning dew"
    },
    {
      name:"Ezgaxi",meaning:"ember keeper"
    },
    {
      name:"Moxichi",meaning:"little moon"
    },
    {
      name:"Kaonsa",meaning:"warm stone"
    },
    {
      name:"Luarko",meaning:"first rain"
    },
    {
      name:"Seilga",meaning:"brave heart"
    },
    {
      name:"Taumek",meaning:"quiet song"
    },
    {
      name:"Riekto",meaning:"bright seed"
    },
    {
      name:"Noosshi",meaning:"soft thunder"
    },
    {
      name:"Hachilo",meaning:"kind shadow"
    },
    {
      name:"Yumoil",meaning:"morning dew"
    },
    {
      name:"Airaki",meaning:"ember keeper"
    },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
