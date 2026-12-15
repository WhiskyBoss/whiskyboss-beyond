/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   Evolution forms (1,008) with branching requirements. Catalog data genuinely consumed by living-logic.js / living-ui.js. Fictional 示意/虛構. */
(function (g) {
  var WB = g.WB = g.WB || {};
  var D = WB.dataLiving = WB.dataLiving || {};
  D.forms = [
    {
      id:"form-00-0-0",name:"Verdant Velvetmoth Egg",family:"Velvetmoth",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"satiety",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-00-1-0", "form-00-1-1", "form-00-1-2", "form-00-1-3"],
      desc:"The verdant path of the Velvetmoth at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-00-0-1",name:"Ember Velvetmoth Egg",family:"Velvetmoth",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"energy",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",energy:0.05},
      next:["form-00-1-0", "form-00-1-1", "form-00-1-2", "form-00-1-3"],
      desc:"The ember path of the Velvetmoth at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-00-0-2",name:"Tidal Velvetmoth Egg",family:"Velvetmoth",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"mood",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",mood:0.05},
      next:["form-00-1-0", "form-00-1-1", "form-00-1-2", "form-00-1-3"],
      desc:"The tidal path of the Velvetmoth at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-00-0-3",name:"Lunar Velvetmoth Egg",family:"Velvetmoth",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"health",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",health:0.05},
      next:["form-00-1-0", "form-00-1-1", "form-00-1-2", "form-00-1-3"],
      desc:"The lunar path of the Velvetmoth at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-00-1-0",name:"Verdant Velvetmoth Hatchling",family:"Velvetmoth",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"energy",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"wings",energy:0.08},
      next:["form-00-2-0", "form-00-2-1", "form-00-2-2", "form-00-2-3"],
      desc:"The verdant path of the Velvetmoth at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-00-1-1",name:"Ember Velvetmoth Hatchling",family:"Velvetmoth",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"mood",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"wings",mood:0.08},
      next:["form-00-2-0", "form-00-2-1", "form-00-2-2", "form-00-2-3"],
      desc:"The ember path of the Velvetmoth at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-00-1-2",name:"Tidal Velvetmoth Hatchling",family:"Velvetmoth",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"health",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"wings",health:0.08},
      next:["form-00-2-0", "form-00-2-1", "form-00-2-2", "form-00-2-3"],
      desc:"The tidal path of the Velvetmoth at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-00-1-3",name:"Lunar Velvetmoth Hatchling",family:"Velvetmoth",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"hygiene",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"wings",hygiene:0.08},
      next:["form-00-2-0", "form-00-2-1", "form-00-2-2", "form-00-2-3"],
      desc:"The lunar path of the Velvetmoth at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-00-2-0",name:"Verdant Velvetmoth Juvenile",family:"Velvetmoth",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"mood",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"wings",mood:0.11},
      next:["form-00-3-0", "form-00-3-1", "form-00-3-2", "form-00-3-3"],
      desc:"The verdant path of the Velvetmoth at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-00-2-1",name:"Ember Velvetmoth Juvenile",family:"Velvetmoth",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"health",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"wings",health:0.11},
      next:["form-00-3-0", "form-00-3-1", "form-00-3-2", "form-00-3-3"],
      desc:"The ember path of the Velvetmoth at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-00-2-2",name:"Tidal Velvetmoth Juvenile",family:"Velvetmoth",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"hygiene",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"wings",hygiene:0.11},
      next:["form-00-3-0", "form-00-3-1", "form-00-3-2", "form-00-3-3"],
      desc:"The tidal path of the Velvetmoth at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-00-2-3",name:"Lunar Velvetmoth Juvenile",family:"Velvetmoth",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"bond",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"wings",bond:0.11},
      next:["form-00-3-0", "form-00-3-1", "form-00-3-2", "form-00-3-3"],
      desc:"The lunar path of the Velvetmoth at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-00-3-0",name:"Verdant Velvetmoth Adolescent",family:"Velvetmoth",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"health",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"wings",health:0.14},
      next:["form-00-4-0", "form-00-4-1", "form-00-4-2", "form-00-4-3"],
      desc:"The verdant path of the Velvetmoth at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-00-3-1",name:"Ember Velvetmoth Adolescent",family:"Velvetmoth",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"hygiene",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"wings",hygiene:0.14},
      next:["form-00-4-0", "form-00-4-1", "form-00-4-2", "form-00-4-3"],
      desc:"The ember path of the Velvetmoth at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-00-3-2",name:"Tidal Velvetmoth Adolescent",family:"Velvetmoth",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"bond",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"wings",bond:0.14},
      next:["form-00-4-0", "form-00-4-1", "form-00-4-2", "form-00-4-3"],
      desc:"The tidal path of the Velvetmoth at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-00-3-3",name:"Lunar Velvetmoth Adolescent",family:"Velvetmoth",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"intelligence",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"wings",intelligence:0.14},
      next:["form-00-4-0", "form-00-4-1", "form-00-4-2", "form-00-4-3"],
      desc:"The lunar path of the Velvetmoth at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-00-4-0",name:"Verdant Velvetmoth Adult",family:"Velvetmoth",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"hygiene",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"wings",hygiene:0.17},
      next:["form-00-5-0", "form-00-5-1", "form-00-5-2", "form-00-5-3"],
      desc:"The verdant path of the Velvetmoth at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-00-4-1",name:"Ember Velvetmoth Adult",family:"Velvetmoth",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"bond",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"wings",bond:0.17},
      next:["form-00-5-0", "form-00-5-1", "form-00-5-2", "form-00-5-3"],
      desc:"The ember path of the Velvetmoth at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-00-4-2",name:"Tidal Velvetmoth Adult",family:"Velvetmoth",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"intelligence",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"wings",intelligence:0.17},
      next:["form-00-5-0", "form-00-5-1", "form-00-5-2", "form-00-5-3"],
      desc:"The tidal path of the Velvetmoth at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-00-4-3",name:"Lunar Velvetmoth Adult",family:"Velvetmoth",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"strength",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"wings",strength:0.17},
      next:["form-00-5-0", "form-00-5-1", "form-00-5-2", "form-00-5-3"],
      desc:"The lunar path of the Velvetmoth at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-00-5-0",name:"Verdant Velvetmoth Elder",family:"Velvetmoth",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"bond",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"wings",bond:0.2},
      next:["form-00-6-0", "form-00-6-1", "form-00-6-2", "form-00-6-3"],
      desc:"The verdant path of the Velvetmoth at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-00-5-1",name:"Ember Velvetmoth Elder",family:"Velvetmoth",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"intelligence",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"wings",intelligence:0.2},
      next:["form-00-6-0", "form-00-6-1", "form-00-6-2", "form-00-6-3"],
      desc:"The ember path of the Velvetmoth at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-00-5-2",name:"Tidal Velvetmoth Elder",family:"Velvetmoth",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"strength",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"wings",strength:0.2},
      next:["form-00-6-0", "form-00-6-1", "form-00-6-2", "form-00-6-3"],
      desc:"The tidal path of the Velvetmoth at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-00-5-3",name:"Lunar Velvetmoth Elder",family:"Velvetmoth",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"agility",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"wings",agility:0.2},
      next:["form-00-6-0", "form-00-6-1", "form-00-6-2", "form-00-6-3"],
      desc:"The lunar path of the Velvetmoth at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-00-6-0",name:"Verdant Velvetmoth Transcendent",family:"Velvetmoth",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"intelligence",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"wings",intelligence:0.23},
      next:[],
      desc:"The verdant path of the Velvetmoth at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-00-6-1",name:"Ember Velvetmoth Transcendent",family:"Velvetmoth",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"strength",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"wings",strength:0.23},
      next:[],
      desc:"The ember path of the Velvetmoth at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-00-6-2",name:"Tidal Velvetmoth Transcendent",family:"Velvetmoth",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"agility",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"wings",agility:0.23},
      next:[],
      desc:"The tidal path of the Velvetmoth at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-00-6-3",name:"Lunar Velvetmoth Transcendent",family:"Velvetmoth",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"creativity",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"wings",creativity:0.23},
      next:[],
      desc:"The lunar path of the Velvetmoth at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-01-0-0",name:"Verdant Emberfox Egg",family:"Emberfox",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"energy",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",energy:0.05},
      next:["form-01-1-0", "form-01-1-1", "form-01-1-2", "form-01-1-3"],
      desc:"The verdant path of the Emberfox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-01-0-1",name:"Ember Emberfox Egg",family:"Emberfox",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"mood",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",mood:0.05},
      next:["form-01-1-0", "form-01-1-1", "form-01-1-2", "form-01-1-3"],
      desc:"The ember path of the Emberfox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-01-0-2",name:"Tidal Emberfox Egg",family:"Emberfox",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"health",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",health:0.05},
      next:["form-01-1-0", "form-01-1-1", "form-01-1-2", "form-01-1-3"],
      desc:"The tidal path of the Emberfox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-01-0-3",name:"Lunar Emberfox Egg",family:"Emberfox",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"hygiene",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",hygiene:0.05},
      next:["form-01-1-0", "form-01-1-1", "form-01-1-2", "form-01-1-3"],
      desc:"The lunar path of the Emberfox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-01-1-0",name:"Verdant Emberfox Hatchling",family:"Emberfox",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"mood",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",mood:0.08},
      next:["form-01-2-0", "form-01-2-1", "form-01-2-2", "form-01-2-3"],
      desc:"The verdant path of the Emberfox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-01-1-1",name:"Ember Emberfox Hatchling",family:"Emberfox",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"health",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",health:0.08},
      next:["form-01-2-0", "form-01-2-1", "form-01-2-2", "form-01-2-3"],
      desc:"The ember path of the Emberfox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-01-1-2",name:"Tidal Emberfox Hatchling",family:"Emberfox",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"hygiene",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",hygiene:0.08},
      next:["form-01-2-0", "form-01-2-1", "form-01-2-2", "form-01-2-3"],
      desc:"The tidal path of the Emberfox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-01-1-3",name:"Lunar Emberfox Hatchling",family:"Emberfox",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"bond",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",bond:0.08},
      next:["form-01-2-0", "form-01-2-1", "form-01-2-2", "form-01-2-3"],
      desc:"The lunar path of the Emberfox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-01-2-0",name:"Verdant Emberfox Juvenile",family:"Emberfox",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"health",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",health:0.11},
      next:["form-01-3-0", "form-01-3-1", "form-01-3-2", "form-01-3-3"],
      desc:"The verdant path of the Emberfox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-01-2-1",name:"Ember Emberfox Juvenile",family:"Emberfox",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"hygiene",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",hygiene:0.11},
      next:["form-01-3-0", "form-01-3-1", "form-01-3-2", "form-01-3-3"],
      desc:"The ember path of the Emberfox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-01-2-2",name:"Tidal Emberfox Juvenile",family:"Emberfox",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"bond",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",bond:0.11},
      next:["form-01-3-0", "form-01-3-1", "form-01-3-2", "form-01-3-3"],
      desc:"The tidal path of the Emberfox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-01-2-3",name:"Lunar Emberfox Juvenile",family:"Emberfox",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"intelligence",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",intelligence:0.11},
      next:["form-01-3-0", "form-01-3-1", "form-01-3-2", "form-01-3-3"],
      desc:"The lunar path of the Emberfox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-01-3-0",name:"Verdant Emberfox Adolescent",family:"Emberfox",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"hygiene",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",hygiene:0.14},
      next:["form-01-4-0", "form-01-4-1", "form-01-4-2", "form-01-4-3"],
      desc:"The verdant path of the Emberfox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-01-3-1",name:"Ember Emberfox Adolescent",family:"Emberfox",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"bond",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",bond:0.14},
      next:["form-01-4-0", "form-01-4-1", "form-01-4-2", "form-01-4-3"],
      desc:"The ember path of the Emberfox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-01-3-2",name:"Tidal Emberfox Adolescent",family:"Emberfox",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"intelligence",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",intelligence:0.14},
      next:["form-01-4-0", "form-01-4-1", "form-01-4-2", "form-01-4-3"],
      desc:"The tidal path of the Emberfox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-01-3-3",name:"Lunar Emberfox Adolescent",family:"Emberfox",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"strength",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",strength:0.14},
      next:["form-01-4-0", "form-01-4-1", "form-01-4-2", "form-01-4-3"],
      desc:"The lunar path of the Emberfox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-01-4-0",name:"Verdant Emberfox Adult",family:"Emberfox",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"bond",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",bond:0.17},
      next:["form-01-5-0", "form-01-5-1", "form-01-5-2", "form-01-5-3"],
      desc:"The verdant path of the Emberfox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-01-4-1",name:"Ember Emberfox Adult",family:"Emberfox",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"intelligence",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",intelligence:0.17},
      next:["form-01-5-0", "form-01-5-1", "form-01-5-2", "form-01-5-3"],
      desc:"The ember path of the Emberfox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-01-4-2",name:"Tidal Emberfox Adult",family:"Emberfox",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"strength",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",strength:0.17},
      next:["form-01-5-0", "form-01-5-1", "form-01-5-2", "form-01-5-3"],
      desc:"The tidal path of the Emberfox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-01-4-3",name:"Lunar Emberfox Adult",family:"Emberfox",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"agility",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",agility:0.17},
      next:["form-01-5-0", "form-01-5-1", "form-01-5-2", "form-01-5-3"],
      desc:"The lunar path of the Emberfox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-01-5-0",name:"Verdant Emberfox Elder",family:"Emberfox",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"intelligence",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",intelligence:0.2},
      next:["form-01-6-0", "form-01-6-1", "form-01-6-2", "form-01-6-3"],
      desc:"The verdant path of the Emberfox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-01-5-1",name:"Ember Emberfox Elder",family:"Emberfox",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"strength",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",strength:0.2},
      next:["form-01-6-0", "form-01-6-1", "form-01-6-2", "form-01-6-3"],
      desc:"The ember path of the Emberfox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-01-5-2",name:"Tidal Emberfox Elder",family:"Emberfox",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"agility",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",agility:0.2},
      next:["form-01-6-0", "form-01-6-1", "form-01-6-2", "form-01-6-3"],
      desc:"The tidal path of the Emberfox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-01-5-3",name:"Lunar Emberfox Elder",family:"Emberfox",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"creativity",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",creativity:0.2},
      next:["form-01-6-0", "form-01-6-1", "form-01-6-2", "form-01-6-3"],
      desc:"The lunar path of the Emberfox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-01-6-0",name:"Verdant Emberfox Transcendent",family:"Emberfox",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"strength",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",strength:0.23},
      next:[],
      desc:"The verdant path of the Emberfox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-01-6-1",name:"Ember Emberfox Transcendent",family:"Emberfox",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"agility",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",agility:0.23},
      next:[],
      desc:"The ember path of the Emberfox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-01-6-2",name:"Tidal Emberfox Transcendent",family:"Emberfox",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"creativity",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",creativity:0.23},
      next:[],
      desc:"The tidal path of the Emberfox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-01-6-3",name:"Lunar Emberfox Transcendent",family:"Emberfox",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"discipline",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",discipline:0.23},
      next:[],
      desc:"The lunar path of the Emberfox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-02-0-0",name:"Verdant Tideotter Egg",family:"Tideotter",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"mood",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",mood:0.05},
      next:["form-02-1-0", "form-02-1-1", "form-02-1-2", "form-02-1-3"],
      desc:"The verdant path of the Tideotter at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-02-0-1",name:"Ember Tideotter Egg",family:"Tideotter",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"health",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",health:0.05},
      next:["form-02-1-0", "form-02-1-1", "form-02-1-2", "form-02-1-3"],
      desc:"The ember path of the Tideotter at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-02-0-2",name:"Tidal Tideotter Egg",family:"Tideotter",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"hygiene",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-02-1-0", "form-02-1-1", "form-02-1-2", "form-02-1-3"],
      desc:"The tidal path of the Tideotter at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-02-0-3",name:"Lunar Tideotter Egg",family:"Tideotter",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"bond",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",bond:0.05},
      next:["form-02-1-0", "form-02-1-1", "form-02-1-2", "form-02-1-3"],
      desc:"The lunar path of the Tideotter at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-02-1-0",name:"Verdant Tideotter Hatchling",family:"Tideotter",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"health",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"fins",health:0.08},
      next:["form-02-2-0", "form-02-2-1", "form-02-2-2", "form-02-2-3"],
      desc:"The verdant path of the Tideotter at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-02-1-1",name:"Ember Tideotter Hatchling",family:"Tideotter",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"hygiene",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"fins",hygiene:0.08},
      next:["form-02-2-0", "form-02-2-1", "form-02-2-2", "form-02-2-3"],
      desc:"The ember path of the Tideotter at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-02-1-2",name:"Tidal Tideotter Hatchling",family:"Tideotter",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"bond",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"fins",bond:0.08},
      next:["form-02-2-0", "form-02-2-1", "form-02-2-2", "form-02-2-3"],
      desc:"The tidal path of the Tideotter at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-02-1-3",name:"Lunar Tideotter Hatchling",family:"Tideotter",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"intelligence",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"fins",intelligence:0.08},
      next:["form-02-2-0", "form-02-2-1", "form-02-2-2", "form-02-2-3"],
      desc:"The lunar path of the Tideotter at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-02-2-0",name:"Verdant Tideotter Juvenile",family:"Tideotter",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"hygiene",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"fins",hygiene:0.11},
      next:["form-02-3-0", "form-02-3-1", "form-02-3-2", "form-02-3-3"],
      desc:"The verdant path of the Tideotter at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-02-2-1",name:"Ember Tideotter Juvenile",family:"Tideotter",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"bond",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"fins",bond:0.11},
      next:["form-02-3-0", "form-02-3-1", "form-02-3-2", "form-02-3-3"],
      desc:"The ember path of the Tideotter at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-02-2-2",name:"Tidal Tideotter Juvenile",family:"Tideotter",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"intelligence",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"fins",intelligence:0.11},
      next:["form-02-3-0", "form-02-3-1", "form-02-3-2", "form-02-3-3"],
      desc:"The tidal path of the Tideotter at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-02-2-3",name:"Lunar Tideotter Juvenile",family:"Tideotter",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"strength",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"fins",strength:0.11},
      next:["form-02-3-0", "form-02-3-1", "form-02-3-2", "form-02-3-3"],
      desc:"The lunar path of the Tideotter at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-02-3-0",name:"Verdant Tideotter Adolescent",family:"Tideotter",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"bond",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"fins",bond:0.14},
      next:["form-02-4-0", "form-02-4-1", "form-02-4-2", "form-02-4-3"],
      desc:"The verdant path of the Tideotter at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-02-3-1",name:"Ember Tideotter Adolescent",family:"Tideotter",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"intelligence",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"fins",intelligence:0.14},
      next:["form-02-4-0", "form-02-4-1", "form-02-4-2", "form-02-4-3"],
      desc:"The ember path of the Tideotter at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-02-3-2",name:"Tidal Tideotter Adolescent",family:"Tideotter",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"strength",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"fins",strength:0.14},
      next:["form-02-4-0", "form-02-4-1", "form-02-4-2", "form-02-4-3"],
      desc:"The tidal path of the Tideotter at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-02-3-3",name:"Lunar Tideotter Adolescent",family:"Tideotter",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"agility",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"fins",agility:0.14},
      next:["form-02-4-0", "form-02-4-1", "form-02-4-2", "form-02-4-3"],
      desc:"The lunar path of the Tideotter at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-02-4-0",name:"Verdant Tideotter Adult",family:"Tideotter",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"intelligence",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"fins",intelligence:0.17},
      next:["form-02-5-0", "form-02-5-1", "form-02-5-2", "form-02-5-3"],
      desc:"The verdant path of the Tideotter at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-02-4-1",name:"Ember Tideotter Adult",family:"Tideotter",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"strength",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"fins",strength:0.17},
      next:["form-02-5-0", "form-02-5-1", "form-02-5-2", "form-02-5-3"],
      desc:"The ember path of the Tideotter at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-02-4-2",name:"Tidal Tideotter Adult",family:"Tideotter",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"agility",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"fins",agility:0.17},
      next:["form-02-5-0", "form-02-5-1", "form-02-5-2", "form-02-5-3"],
      desc:"The tidal path of the Tideotter at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-02-4-3",name:"Lunar Tideotter Adult",family:"Tideotter",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"creativity",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"fins",creativity:0.17},
      next:["form-02-5-0", "form-02-5-1", "form-02-5-2", "form-02-5-3"],
      desc:"The lunar path of the Tideotter at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-02-5-0",name:"Verdant Tideotter Elder",family:"Tideotter",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"strength",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"fins",strength:0.2},
      next:["form-02-6-0", "form-02-6-1", "form-02-6-2", "form-02-6-3"],
      desc:"The verdant path of the Tideotter at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-02-5-1",name:"Ember Tideotter Elder",family:"Tideotter",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"agility",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"fins",agility:0.2},
      next:["form-02-6-0", "form-02-6-1", "form-02-6-2", "form-02-6-3"],
      desc:"The ember path of the Tideotter at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-02-5-2",name:"Tidal Tideotter Elder",family:"Tideotter",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"creativity",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"fins",creativity:0.2},
      next:["form-02-6-0", "form-02-6-1", "form-02-6-2", "form-02-6-3"],
      desc:"The tidal path of the Tideotter at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-02-5-3",name:"Lunar Tideotter Elder",family:"Tideotter",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"discipline",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"fins",discipline:0.2},
      next:["form-02-6-0", "form-02-6-1", "form-02-6-2", "form-02-6-3"],
      desc:"The lunar path of the Tideotter at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-02-6-0",name:"Verdant Tideotter Transcendent",family:"Tideotter",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"agility",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"fins",agility:0.23},
      next:[],
      desc:"The verdant path of the Tideotter at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-02-6-1",name:"Ember Tideotter Transcendent",family:"Tideotter",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"creativity",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"fins",creativity:0.23},
      next:[],
      desc:"The ember path of the Tideotter at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-02-6-2",name:"Tidal Tideotter Transcendent",family:"Tideotter",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"discipline",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"fins",discipline:0.23},
      next:[],
      desc:"The tidal path of the Tideotter at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-02-6-3",name:"Lunar Tideotter Transcendent",family:"Tideotter",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"curiosity",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"fins",curiosity:0.23},
      next:[],
      desc:"The lunar path of the Tideotter at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-03-0-0",name:"Verdant Mossback Egg",family:"Mossback",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"health",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",health:0.05},
      next:["form-03-1-0", "form-03-1-1", "form-03-1-2", "form-03-1-3"],
      desc:"The verdant path of the Mossback at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-03-0-1",name:"Ember Mossback Egg",family:"Mossback",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"hygiene",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-03-1-0", "form-03-1-1", "form-03-1-2", "form-03-1-3"],
      desc:"The ember path of the Mossback at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-03-0-2",name:"Tidal Mossback Egg",family:"Mossback",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"bond",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",bond:0.05},
      next:["form-03-1-0", "form-03-1-1", "form-03-1-2", "form-03-1-3"],
      desc:"The tidal path of the Mossback at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-03-0-3",name:"Lunar Mossback Egg",family:"Mossback",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"intelligence",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",intelligence:0.05},
      next:["form-03-1-0", "form-03-1-1", "form-03-1-2", "form-03-1-3"],
      desc:"The lunar path of the Mossback at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-03-1-0",name:"Verdant Mossback Hatchling",family:"Mossback",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"hygiene",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"crest",hygiene:0.08},
      next:["form-03-2-0", "form-03-2-1", "form-03-2-2", "form-03-2-3"],
      desc:"The verdant path of the Mossback at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-03-1-1",name:"Ember Mossback Hatchling",family:"Mossback",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"bond",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"crest",bond:0.08},
      next:["form-03-2-0", "form-03-2-1", "form-03-2-2", "form-03-2-3"],
      desc:"The ember path of the Mossback at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-03-1-2",name:"Tidal Mossback Hatchling",family:"Mossback",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"intelligence",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"crest",intelligence:0.08},
      next:["form-03-2-0", "form-03-2-1", "form-03-2-2", "form-03-2-3"],
      desc:"The tidal path of the Mossback at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-03-1-3",name:"Lunar Mossback Hatchling",family:"Mossback",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"strength",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"crest",strength:0.08},
      next:["form-03-2-0", "form-03-2-1", "form-03-2-2", "form-03-2-3"],
      desc:"The lunar path of the Mossback at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-03-2-0",name:"Verdant Mossback Juvenile",family:"Mossback",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"bond",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"crest",bond:0.11},
      next:["form-03-3-0", "form-03-3-1", "form-03-3-2", "form-03-3-3"],
      desc:"The verdant path of the Mossback at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-03-2-1",name:"Ember Mossback Juvenile",family:"Mossback",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"intelligence",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"crest",intelligence:0.11},
      next:["form-03-3-0", "form-03-3-1", "form-03-3-2", "form-03-3-3"],
      desc:"The ember path of the Mossback at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-03-2-2",name:"Tidal Mossback Juvenile",family:"Mossback",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"strength",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"crest",strength:0.11},
      next:["form-03-3-0", "form-03-3-1", "form-03-3-2", "form-03-3-3"],
      desc:"The tidal path of the Mossback at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-03-2-3",name:"Lunar Mossback Juvenile",family:"Mossback",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"agility",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"crest",agility:0.11},
      next:["form-03-3-0", "form-03-3-1", "form-03-3-2", "form-03-3-3"],
      desc:"The lunar path of the Mossback at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-03-3-0",name:"Verdant Mossback Adolescent",family:"Mossback",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"intelligence",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"crest",intelligence:0.14},
      next:["form-03-4-0", "form-03-4-1", "form-03-4-2", "form-03-4-3"],
      desc:"The verdant path of the Mossback at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-03-3-1",name:"Ember Mossback Adolescent",family:"Mossback",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"strength",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"crest",strength:0.14},
      next:["form-03-4-0", "form-03-4-1", "form-03-4-2", "form-03-4-3"],
      desc:"The ember path of the Mossback at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-03-3-2",name:"Tidal Mossback Adolescent",family:"Mossback",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"agility",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"crest",agility:0.14},
      next:["form-03-4-0", "form-03-4-1", "form-03-4-2", "form-03-4-3"],
      desc:"The tidal path of the Mossback at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-03-3-3",name:"Lunar Mossback Adolescent",family:"Mossback",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"creativity",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"crest",creativity:0.14},
      next:["form-03-4-0", "form-03-4-1", "form-03-4-2", "form-03-4-3"],
      desc:"The lunar path of the Mossback at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-03-4-0",name:"Verdant Mossback Adult",family:"Mossback",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"strength",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"crest",strength:0.17},
      next:["form-03-5-0", "form-03-5-1", "form-03-5-2", "form-03-5-3"],
      desc:"The verdant path of the Mossback at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-03-4-1",name:"Ember Mossback Adult",family:"Mossback",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"agility",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"crest",agility:0.17},
      next:["form-03-5-0", "form-03-5-1", "form-03-5-2", "form-03-5-3"],
      desc:"The ember path of the Mossback at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-03-4-2",name:"Tidal Mossback Adult",family:"Mossback",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"creativity",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"crest",creativity:0.17},
      next:["form-03-5-0", "form-03-5-1", "form-03-5-2", "form-03-5-3"],
      desc:"The tidal path of the Mossback at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-03-4-3",name:"Lunar Mossback Adult",family:"Mossback",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"discipline",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"crest",discipline:0.17},
      next:["form-03-5-0", "form-03-5-1", "form-03-5-2", "form-03-5-3"],
      desc:"The lunar path of the Mossback at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-03-5-0",name:"Verdant Mossback Elder",family:"Mossback",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"agility",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"crest",agility:0.2},
      next:["form-03-6-0", "form-03-6-1", "form-03-6-2", "form-03-6-3"],
      desc:"The verdant path of the Mossback at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-03-5-1",name:"Ember Mossback Elder",family:"Mossback",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"creativity",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"crest",creativity:0.2},
      next:["form-03-6-0", "form-03-6-1", "form-03-6-2", "form-03-6-3"],
      desc:"The ember path of the Mossback at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-03-5-2",name:"Tidal Mossback Elder",family:"Mossback",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"discipline",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"crest",discipline:0.2},
      next:["form-03-6-0", "form-03-6-1", "form-03-6-2", "form-03-6-3"],
      desc:"The tidal path of the Mossback at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-03-5-3",name:"Lunar Mossback Elder",family:"Mossback",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"curiosity",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"crest",curiosity:0.2},
      next:["form-03-6-0", "form-03-6-1", "form-03-6-2", "form-03-6-3"],
      desc:"The lunar path of the Mossback at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-03-6-0",name:"Verdant Mossback Transcendent",family:"Mossback",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"creativity",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"crest",creativity:0.23},
      next:[],
      desc:"The verdant path of the Mossback at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-03-6-1",name:"Ember Mossback Transcendent",family:"Mossback",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"discipline",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"crest",discipline:0.23},
      next:[],
      desc:"The ember path of the Mossback at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-03-6-2",name:"Tidal Mossback Transcendent",family:"Mossback",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"curiosity",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"crest",curiosity:0.23},
      next:[],
      desc:"The tidal path of the Mossback at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-03-6-3",name:"Lunar Mossback Transcendent",family:"Mossback",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"satiety",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"crest",satiety:0.23},
      next:[],
      desc:"The lunar path of the Mossback at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-04-0-0",name:"Verdant Crystalstag Egg",family:"Crystalstag",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"hygiene",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-04-1-0", "form-04-1-1", "form-04-1-2", "form-04-1-3"],
      desc:"The verdant path of the Crystalstag at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-04-0-1",name:"Ember Crystalstag Egg",family:"Crystalstag",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"bond",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",bond:0.05},
      next:["form-04-1-0", "form-04-1-1", "form-04-1-2", "form-04-1-3"],
      desc:"The ember path of the Crystalstag at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-04-0-2",name:"Tidal Crystalstag Egg",family:"Crystalstag",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"intelligence",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-04-1-0", "form-04-1-1", "form-04-1-2", "form-04-1-3"],
      desc:"The tidal path of the Crystalstag at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-04-0-3",name:"Lunar Crystalstag Egg",family:"Crystalstag",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"strength",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",strength:0.05},
      next:["form-04-1-0", "form-04-1-1", "form-04-1-2", "form-04-1-3"],
      desc:"The lunar path of the Crystalstag at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-04-1-0",name:"Verdant Crystalstag Hatchling",family:"Crystalstag",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"bond",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"antlers",bond:0.08},
      next:["form-04-2-0", "form-04-2-1", "form-04-2-2", "form-04-2-3"],
      desc:"The verdant path of the Crystalstag at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-04-1-1",name:"Ember Crystalstag Hatchling",family:"Crystalstag",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"intelligence",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"antlers",intelligence:0.08},
      next:["form-04-2-0", "form-04-2-1", "form-04-2-2", "form-04-2-3"],
      desc:"The ember path of the Crystalstag at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-04-1-2",name:"Tidal Crystalstag Hatchling",family:"Crystalstag",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"strength",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"antlers",strength:0.08},
      next:["form-04-2-0", "form-04-2-1", "form-04-2-2", "form-04-2-3"],
      desc:"The tidal path of the Crystalstag at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-04-1-3",name:"Lunar Crystalstag Hatchling",family:"Crystalstag",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"agility",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"antlers",agility:0.08},
      next:["form-04-2-0", "form-04-2-1", "form-04-2-2", "form-04-2-3"],
      desc:"The lunar path of the Crystalstag at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-04-2-0",name:"Verdant Crystalstag Juvenile",family:"Crystalstag",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"intelligence",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"antlers",intelligence:0.11},
      next:["form-04-3-0", "form-04-3-1", "form-04-3-2", "form-04-3-3"],
      desc:"The verdant path of the Crystalstag at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-04-2-1",name:"Ember Crystalstag Juvenile",family:"Crystalstag",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"strength",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"antlers",strength:0.11},
      next:["form-04-3-0", "form-04-3-1", "form-04-3-2", "form-04-3-3"],
      desc:"The ember path of the Crystalstag at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-04-2-2",name:"Tidal Crystalstag Juvenile",family:"Crystalstag",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"agility",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"antlers",agility:0.11},
      next:["form-04-3-0", "form-04-3-1", "form-04-3-2", "form-04-3-3"],
      desc:"The tidal path of the Crystalstag at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-04-2-3",name:"Lunar Crystalstag Juvenile",family:"Crystalstag",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"creativity",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"antlers",creativity:0.11},
      next:["form-04-3-0", "form-04-3-1", "form-04-3-2", "form-04-3-3"],
      desc:"The lunar path of the Crystalstag at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-04-3-0",name:"Verdant Crystalstag Adolescent",family:"Crystalstag",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"strength",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"antlers",strength:0.14},
      next:["form-04-4-0", "form-04-4-1", "form-04-4-2", "form-04-4-3"],
      desc:"The verdant path of the Crystalstag at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-04-3-1",name:"Ember Crystalstag Adolescent",family:"Crystalstag",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"agility",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"antlers",agility:0.14},
      next:["form-04-4-0", "form-04-4-1", "form-04-4-2", "form-04-4-3"],
      desc:"The ember path of the Crystalstag at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-04-3-2",name:"Tidal Crystalstag Adolescent",family:"Crystalstag",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"creativity",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"antlers",creativity:0.14},
      next:["form-04-4-0", "form-04-4-1", "form-04-4-2", "form-04-4-3"],
      desc:"The tidal path of the Crystalstag at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-04-3-3",name:"Lunar Crystalstag Adolescent",family:"Crystalstag",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"discipline",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"antlers",discipline:0.14},
      next:["form-04-4-0", "form-04-4-1", "form-04-4-2", "form-04-4-3"],
      desc:"The lunar path of the Crystalstag at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-04-4-0",name:"Verdant Crystalstag Adult",family:"Crystalstag",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"agility",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"antlers",agility:0.17},
      next:["form-04-5-0", "form-04-5-1", "form-04-5-2", "form-04-5-3"],
      desc:"The verdant path of the Crystalstag at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-04-4-1",name:"Ember Crystalstag Adult",family:"Crystalstag",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"creativity",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"antlers",creativity:0.17},
      next:["form-04-5-0", "form-04-5-1", "form-04-5-2", "form-04-5-3"],
      desc:"The ember path of the Crystalstag at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-04-4-2",name:"Tidal Crystalstag Adult",family:"Crystalstag",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"discipline",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"antlers",discipline:0.17},
      next:["form-04-5-0", "form-04-5-1", "form-04-5-2", "form-04-5-3"],
      desc:"The tidal path of the Crystalstag at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-04-4-3",name:"Lunar Crystalstag Adult",family:"Crystalstag",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"curiosity",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"antlers",curiosity:0.17},
      next:["form-04-5-0", "form-04-5-1", "form-04-5-2", "form-04-5-3"],
      desc:"The lunar path of the Crystalstag at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-04-5-0",name:"Verdant Crystalstag Elder",family:"Crystalstag",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"creativity",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"antlers",creativity:0.2},
      next:["form-04-6-0", "form-04-6-1", "form-04-6-2", "form-04-6-3"],
      desc:"The verdant path of the Crystalstag at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-04-5-1",name:"Ember Crystalstag Elder",family:"Crystalstag",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"discipline",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"antlers",discipline:0.2},
      next:["form-04-6-0", "form-04-6-1", "form-04-6-2", "form-04-6-3"],
      desc:"The ember path of the Crystalstag at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-04-5-2",name:"Tidal Crystalstag Elder",family:"Crystalstag",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"curiosity",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"antlers",curiosity:0.2},
      next:["form-04-6-0", "form-04-6-1", "form-04-6-2", "form-04-6-3"],
      desc:"The tidal path of the Crystalstag at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-04-5-3",name:"Lunar Crystalstag Elder",family:"Crystalstag",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"satiety",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"antlers",satiety:0.2},
      next:["form-04-6-0", "form-04-6-1", "form-04-6-2", "form-04-6-3"],
      desc:"The lunar path of the Crystalstag at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-04-6-0",name:"Verdant Crystalstag Transcendent",family:"Crystalstag",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"discipline",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"antlers",discipline:0.23},
      next:[],
      desc:"The verdant path of the Crystalstag at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-04-6-1",name:"Ember Crystalstag Transcendent",family:"Crystalstag",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"curiosity",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"antlers",curiosity:0.23},
      next:[],
      desc:"The ember path of the Crystalstag at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-04-6-2",name:"Tidal Crystalstag Transcendent",family:"Crystalstag",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"satiety",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"antlers",satiety:0.23},
      next:[],
      desc:"The tidal path of the Crystalstag at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-04-6-3",name:"Lunar Crystalstag Transcendent",family:"Crystalstag",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"energy",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"antlers",energy:0.23},
      next:[],
      desc:"The lunar path of the Crystalstag at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-05-0-0",name:"Verdant Stormkite Egg",family:"Stormkite",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"bond",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",bond:0.05},
      next:["form-05-1-0", "form-05-1-1", "form-05-1-2", "form-05-1-3"],
      desc:"The verdant path of the Stormkite at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-05-0-1",name:"Ember Stormkite Egg",family:"Stormkite",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"intelligence",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-05-1-0", "form-05-1-1", "form-05-1-2", "form-05-1-3"],
      desc:"The ember path of the Stormkite at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-05-0-2",name:"Tidal Stormkite Egg",family:"Stormkite",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"strength",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",strength:0.05},
      next:["form-05-1-0", "form-05-1-1", "form-05-1-2", "form-05-1-3"],
      desc:"The tidal path of the Stormkite at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-05-0-3",name:"Lunar Stormkite Egg",family:"Stormkite",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"agility",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",agility:0.05},
      next:["form-05-1-0", "form-05-1-1", "form-05-1-2", "form-05-1-3"],
      desc:"The lunar path of the Stormkite at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-05-1-0",name:"Verdant Stormkite Hatchling",family:"Stormkite",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"intelligence",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"wings",intelligence:0.08},
      next:["form-05-2-0", "form-05-2-1", "form-05-2-2", "form-05-2-3"],
      desc:"The verdant path of the Stormkite at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-05-1-1",name:"Ember Stormkite Hatchling",family:"Stormkite",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"strength",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"wings",strength:0.08},
      next:["form-05-2-0", "form-05-2-1", "form-05-2-2", "form-05-2-3"],
      desc:"The ember path of the Stormkite at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-05-1-2",name:"Tidal Stormkite Hatchling",family:"Stormkite",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"agility",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"wings",agility:0.08},
      next:["form-05-2-0", "form-05-2-1", "form-05-2-2", "form-05-2-3"],
      desc:"The tidal path of the Stormkite at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-05-1-3",name:"Lunar Stormkite Hatchling",family:"Stormkite",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"creativity",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"wings",creativity:0.08},
      next:["form-05-2-0", "form-05-2-1", "form-05-2-2", "form-05-2-3"],
      desc:"The lunar path of the Stormkite at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-05-2-0",name:"Verdant Stormkite Juvenile",family:"Stormkite",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"strength",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"wings",strength:0.11},
      next:["form-05-3-0", "form-05-3-1", "form-05-3-2", "form-05-3-3"],
      desc:"The verdant path of the Stormkite at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-05-2-1",name:"Ember Stormkite Juvenile",family:"Stormkite",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"agility",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"wings",agility:0.11},
      next:["form-05-3-0", "form-05-3-1", "form-05-3-2", "form-05-3-3"],
      desc:"The ember path of the Stormkite at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-05-2-2",name:"Tidal Stormkite Juvenile",family:"Stormkite",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"creativity",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"wings",creativity:0.11},
      next:["form-05-3-0", "form-05-3-1", "form-05-3-2", "form-05-3-3"],
      desc:"The tidal path of the Stormkite at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-05-2-3",name:"Lunar Stormkite Juvenile",family:"Stormkite",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"discipline",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"wings",discipline:0.11},
      next:["form-05-3-0", "form-05-3-1", "form-05-3-2", "form-05-3-3"],
      desc:"The lunar path of the Stormkite at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-05-3-0",name:"Verdant Stormkite Adolescent",family:"Stormkite",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"agility",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"wings",agility:0.14},
      next:["form-05-4-0", "form-05-4-1", "form-05-4-2", "form-05-4-3"],
      desc:"The verdant path of the Stormkite at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-05-3-1",name:"Ember Stormkite Adolescent",family:"Stormkite",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"creativity",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"wings",creativity:0.14},
      next:["form-05-4-0", "form-05-4-1", "form-05-4-2", "form-05-4-3"],
      desc:"The ember path of the Stormkite at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-05-3-2",name:"Tidal Stormkite Adolescent",family:"Stormkite",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"discipline",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"wings",discipline:0.14},
      next:["form-05-4-0", "form-05-4-1", "form-05-4-2", "form-05-4-3"],
      desc:"The tidal path of the Stormkite at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-05-3-3",name:"Lunar Stormkite Adolescent",family:"Stormkite",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"curiosity",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"wings",curiosity:0.14},
      next:["form-05-4-0", "form-05-4-1", "form-05-4-2", "form-05-4-3"],
      desc:"The lunar path of the Stormkite at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-05-4-0",name:"Verdant Stormkite Adult",family:"Stormkite",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"creativity",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"wings",creativity:0.17},
      next:["form-05-5-0", "form-05-5-1", "form-05-5-2", "form-05-5-3"],
      desc:"The verdant path of the Stormkite at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-05-4-1",name:"Ember Stormkite Adult",family:"Stormkite",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"discipline",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"wings",discipline:0.17},
      next:["form-05-5-0", "form-05-5-1", "form-05-5-2", "form-05-5-3"],
      desc:"The ember path of the Stormkite at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-05-4-2",name:"Tidal Stormkite Adult",family:"Stormkite",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"curiosity",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"wings",curiosity:0.17},
      next:["form-05-5-0", "form-05-5-1", "form-05-5-2", "form-05-5-3"],
      desc:"The tidal path of the Stormkite at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-05-4-3",name:"Lunar Stormkite Adult",family:"Stormkite",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"satiety",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"wings",satiety:0.17},
      next:["form-05-5-0", "form-05-5-1", "form-05-5-2", "form-05-5-3"],
      desc:"The lunar path of the Stormkite at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-05-5-0",name:"Verdant Stormkite Elder",family:"Stormkite",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"discipline",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"wings",discipline:0.2},
      next:["form-05-6-0", "form-05-6-1", "form-05-6-2", "form-05-6-3"],
      desc:"The verdant path of the Stormkite at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-05-5-1",name:"Ember Stormkite Elder",family:"Stormkite",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"curiosity",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"wings",curiosity:0.2},
      next:["form-05-6-0", "form-05-6-1", "form-05-6-2", "form-05-6-3"],
      desc:"The ember path of the Stormkite at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-05-5-2",name:"Tidal Stormkite Elder",family:"Stormkite",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"satiety",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"wings",satiety:0.2},
      next:["form-05-6-0", "form-05-6-1", "form-05-6-2", "form-05-6-3"],
      desc:"The tidal path of the Stormkite at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-05-5-3",name:"Lunar Stormkite Elder",family:"Stormkite",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"energy",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"wings",energy:0.2},
      next:["form-05-6-0", "form-05-6-1", "form-05-6-2", "form-05-6-3"],
      desc:"The lunar path of the Stormkite at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-05-6-0",name:"Verdant Stormkite Transcendent",family:"Stormkite",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"curiosity",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"wings",curiosity:0.23},
      next:[],
      desc:"The verdant path of the Stormkite at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-05-6-1",name:"Ember Stormkite Transcendent",family:"Stormkite",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"satiety",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"wings",satiety:0.23},
      next:[],
      desc:"The ember path of the Stormkite at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-05-6-2",name:"Tidal Stormkite Transcendent",family:"Stormkite",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"energy",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"wings",energy:0.23},
      next:[],
      desc:"The tidal path of the Stormkite at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-05-6-3",name:"Lunar Stormkite Transcendent",family:"Stormkite",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"mood",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"wings",mood:0.23},
      next:[],
      desc:"The lunar path of the Stormkite at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-06-0-0",name:"Verdant Moonhare Egg",family:"Moonhare",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"intelligence",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-06-1-0", "form-06-1-1", "form-06-1-2", "form-06-1-3"],
      desc:"The verdant path of the Moonhare at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-06-0-1",name:"Ember Moonhare Egg",family:"Moonhare",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"strength",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",strength:0.05},
      next:["form-06-1-0", "form-06-1-1", "form-06-1-2", "form-06-1-3"],
      desc:"The ember path of the Moonhare at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-06-0-2",name:"Tidal Moonhare Egg",family:"Moonhare",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"agility",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",agility:0.05},
      next:["form-06-1-0", "form-06-1-1", "form-06-1-2", "form-06-1-3"],
      desc:"The tidal path of the Moonhare at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-06-0-3",name:"Lunar Moonhare Egg",family:"Moonhare",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"creativity",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",creativity:0.05},
      next:["form-06-1-0", "form-06-1-1", "form-06-1-2", "form-06-1-3"],
      desc:"The lunar path of the Moonhare at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-06-1-0",name:"Verdant Moonhare Hatchling",family:"Moonhare",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"strength",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",strength:0.08},
      next:["form-06-2-0", "form-06-2-1", "form-06-2-2", "form-06-2-3"],
      desc:"The verdant path of the Moonhare at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-06-1-1",name:"Ember Moonhare Hatchling",family:"Moonhare",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"agility",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",agility:0.08},
      next:["form-06-2-0", "form-06-2-1", "form-06-2-2", "form-06-2-3"],
      desc:"The ember path of the Moonhare at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-06-1-2",name:"Tidal Moonhare Hatchling",family:"Moonhare",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"creativity",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",creativity:0.08},
      next:["form-06-2-0", "form-06-2-1", "form-06-2-2", "form-06-2-3"],
      desc:"The tidal path of the Moonhare at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-06-1-3",name:"Lunar Moonhare Hatchling",family:"Moonhare",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"discipline",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",discipline:0.08},
      next:["form-06-2-0", "form-06-2-1", "form-06-2-2", "form-06-2-3"],
      desc:"The lunar path of the Moonhare at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-06-2-0",name:"Verdant Moonhare Juvenile",family:"Moonhare",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"agility",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",agility:0.11},
      next:["form-06-3-0", "form-06-3-1", "form-06-3-2", "form-06-3-3"],
      desc:"The verdant path of the Moonhare at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-06-2-1",name:"Ember Moonhare Juvenile",family:"Moonhare",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"creativity",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",creativity:0.11},
      next:["form-06-3-0", "form-06-3-1", "form-06-3-2", "form-06-3-3"],
      desc:"The ember path of the Moonhare at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-06-2-2",name:"Tidal Moonhare Juvenile",family:"Moonhare",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"discipline",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",discipline:0.11},
      next:["form-06-3-0", "form-06-3-1", "form-06-3-2", "form-06-3-3"],
      desc:"The tidal path of the Moonhare at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-06-2-3",name:"Lunar Moonhare Juvenile",family:"Moonhare",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"curiosity",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",curiosity:0.11},
      next:["form-06-3-0", "form-06-3-1", "form-06-3-2", "form-06-3-3"],
      desc:"The lunar path of the Moonhare at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-06-3-0",name:"Verdant Moonhare Adolescent",family:"Moonhare",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"creativity",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",creativity:0.14},
      next:["form-06-4-0", "form-06-4-1", "form-06-4-2", "form-06-4-3"],
      desc:"The verdant path of the Moonhare at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-06-3-1",name:"Ember Moonhare Adolescent",family:"Moonhare",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"discipline",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",discipline:0.14},
      next:["form-06-4-0", "form-06-4-1", "form-06-4-2", "form-06-4-3"],
      desc:"The ember path of the Moonhare at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-06-3-2",name:"Tidal Moonhare Adolescent",family:"Moonhare",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"curiosity",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",curiosity:0.14},
      next:["form-06-4-0", "form-06-4-1", "form-06-4-2", "form-06-4-3"],
      desc:"The tidal path of the Moonhare at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-06-3-3",name:"Lunar Moonhare Adolescent",family:"Moonhare",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"satiety",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",satiety:0.14},
      next:["form-06-4-0", "form-06-4-1", "form-06-4-2", "form-06-4-3"],
      desc:"The lunar path of the Moonhare at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-06-4-0",name:"Verdant Moonhare Adult",family:"Moonhare",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"discipline",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",discipline:0.17},
      next:["form-06-5-0", "form-06-5-1", "form-06-5-2", "form-06-5-3"],
      desc:"The verdant path of the Moonhare at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-06-4-1",name:"Ember Moonhare Adult",family:"Moonhare",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"curiosity",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",curiosity:0.17},
      next:["form-06-5-0", "form-06-5-1", "form-06-5-2", "form-06-5-3"],
      desc:"The ember path of the Moonhare at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-06-4-2",name:"Tidal Moonhare Adult",family:"Moonhare",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"satiety",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",satiety:0.17},
      next:["form-06-5-0", "form-06-5-1", "form-06-5-2", "form-06-5-3"],
      desc:"The tidal path of the Moonhare at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-06-4-3",name:"Lunar Moonhare Adult",family:"Moonhare",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"energy",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",energy:0.17},
      next:["form-06-5-0", "form-06-5-1", "form-06-5-2", "form-06-5-3"],
      desc:"The lunar path of the Moonhare at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-06-5-0",name:"Verdant Moonhare Elder",family:"Moonhare",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"curiosity",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",curiosity:0.2},
      next:["form-06-6-0", "form-06-6-1", "form-06-6-2", "form-06-6-3"],
      desc:"The verdant path of the Moonhare at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-06-5-1",name:"Ember Moonhare Elder",family:"Moonhare",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"satiety",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",satiety:0.2},
      next:["form-06-6-0", "form-06-6-1", "form-06-6-2", "form-06-6-3"],
      desc:"The ember path of the Moonhare at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-06-5-2",name:"Tidal Moonhare Elder",family:"Moonhare",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"energy",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",energy:0.2},
      next:["form-06-6-0", "form-06-6-1", "form-06-6-2", "form-06-6-3"],
      desc:"The tidal path of the Moonhare at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-06-5-3",name:"Lunar Moonhare Elder",family:"Moonhare",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"mood",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",mood:0.2},
      next:["form-06-6-0", "form-06-6-1", "form-06-6-2", "form-06-6-3"],
      desc:"The lunar path of the Moonhare at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-06-6-0",name:"Verdant Moonhare Transcendent",family:"Moonhare",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"satiety",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",satiety:0.23},
      next:[],
      desc:"The verdant path of the Moonhare at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-06-6-1",name:"Ember Moonhare Transcendent",family:"Moonhare",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"energy",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",energy:0.23},
      next:[],
      desc:"The ember path of the Moonhare at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-06-6-2",name:"Tidal Moonhare Transcendent",family:"Moonhare",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"mood",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",mood:0.23},
      next:[],
      desc:"The tidal path of the Moonhare at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-06-6-3",name:"Lunar Moonhare Transcendent",family:"Moonhare",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"health",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",health:0.23},
      next:[],
      desc:"The lunar path of the Moonhare at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-07-0-0",name:"Verdant Ironboar Egg",family:"Ironboar",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"strength",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",strength:0.05},
      next:["form-07-1-0", "form-07-1-1", "form-07-1-2", "form-07-1-3"],
      desc:"The verdant path of the Ironboar at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-07-0-1",name:"Ember Ironboar Egg",family:"Ironboar",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"agility",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",agility:0.05},
      next:["form-07-1-0", "form-07-1-1", "form-07-1-2", "form-07-1-3"],
      desc:"The ember path of the Ironboar at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-07-0-2",name:"Tidal Ironboar Egg",family:"Ironboar",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"creativity",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-07-1-0", "form-07-1-1", "form-07-1-2", "form-07-1-3"],
      desc:"The tidal path of the Ironboar at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-07-0-3",name:"Lunar Ironboar Egg",family:"Ironboar",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"discipline",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",discipline:0.05},
      next:["form-07-1-0", "form-07-1-1", "form-07-1-2", "form-07-1-3"],
      desc:"The lunar path of the Ironboar at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-07-1-0",name:"Verdant Ironboar Hatchling",family:"Ironboar",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"agility",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"spines",agility:0.08},
      next:["form-07-2-0", "form-07-2-1", "form-07-2-2", "form-07-2-3"],
      desc:"The verdant path of the Ironboar at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-07-1-1",name:"Ember Ironboar Hatchling",family:"Ironboar",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"creativity",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"spines",creativity:0.08},
      next:["form-07-2-0", "form-07-2-1", "form-07-2-2", "form-07-2-3"],
      desc:"The ember path of the Ironboar at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-07-1-2",name:"Tidal Ironboar Hatchling",family:"Ironboar",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"discipline",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"spines",discipline:0.08},
      next:["form-07-2-0", "form-07-2-1", "form-07-2-2", "form-07-2-3"],
      desc:"The tidal path of the Ironboar at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-07-1-3",name:"Lunar Ironboar Hatchling",family:"Ironboar",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"curiosity",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"spines",curiosity:0.08},
      next:["form-07-2-0", "form-07-2-1", "form-07-2-2", "form-07-2-3"],
      desc:"The lunar path of the Ironboar at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-07-2-0",name:"Verdant Ironboar Juvenile",family:"Ironboar",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"creativity",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"spines",creativity:0.11},
      next:["form-07-3-0", "form-07-3-1", "form-07-3-2", "form-07-3-3"],
      desc:"The verdant path of the Ironboar at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-07-2-1",name:"Ember Ironboar Juvenile",family:"Ironboar",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"discipline",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"spines",discipline:0.11},
      next:["form-07-3-0", "form-07-3-1", "form-07-3-2", "form-07-3-3"],
      desc:"The ember path of the Ironboar at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-07-2-2",name:"Tidal Ironboar Juvenile",family:"Ironboar",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"curiosity",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"spines",curiosity:0.11},
      next:["form-07-3-0", "form-07-3-1", "form-07-3-2", "form-07-3-3"],
      desc:"The tidal path of the Ironboar at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-07-2-3",name:"Lunar Ironboar Juvenile",family:"Ironboar",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"satiety",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"spines",satiety:0.11},
      next:["form-07-3-0", "form-07-3-1", "form-07-3-2", "form-07-3-3"],
      desc:"The lunar path of the Ironboar at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-07-3-0",name:"Verdant Ironboar Adolescent",family:"Ironboar",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"discipline",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"spines",discipline:0.14},
      next:["form-07-4-0", "form-07-4-1", "form-07-4-2", "form-07-4-3"],
      desc:"The verdant path of the Ironboar at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-07-3-1",name:"Ember Ironboar Adolescent",family:"Ironboar",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"curiosity",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"spines",curiosity:0.14},
      next:["form-07-4-0", "form-07-4-1", "form-07-4-2", "form-07-4-3"],
      desc:"The ember path of the Ironboar at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-07-3-2",name:"Tidal Ironboar Adolescent",family:"Ironboar",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"satiety",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"spines",satiety:0.14},
      next:["form-07-4-0", "form-07-4-1", "form-07-4-2", "form-07-4-3"],
      desc:"The tidal path of the Ironboar at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-07-3-3",name:"Lunar Ironboar Adolescent",family:"Ironboar",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"energy",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"spines",energy:0.14},
      next:["form-07-4-0", "form-07-4-1", "form-07-4-2", "form-07-4-3"],
      desc:"The lunar path of the Ironboar at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-07-4-0",name:"Verdant Ironboar Adult",family:"Ironboar",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"curiosity",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"spines",curiosity:0.17},
      next:["form-07-5-0", "form-07-5-1", "form-07-5-2", "form-07-5-3"],
      desc:"The verdant path of the Ironboar at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-07-4-1",name:"Ember Ironboar Adult",family:"Ironboar",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"satiety",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"spines",satiety:0.17},
      next:["form-07-5-0", "form-07-5-1", "form-07-5-2", "form-07-5-3"],
      desc:"The ember path of the Ironboar at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-07-4-2",name:"Tidal Ironboar Adult",family:"Ironboar",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"energy",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"spines",energy:0.17},
      next:["form-07-5-0", "form-07-5-1", "form-07-5-2", "form-07-5-3"],
      desc:"The tidal path of the Ironboar at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-07-4-3",name:"Lunar Ironboar Adult",family:"Ironboar",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"mood",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"spines",mood:0.17},
      next:["form-07-5-0", "form-07-5-1", "form-07-5-2", "form-07-5-3"],
      desc:"The lunar path of the Ironboar at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-07-5-0",name:"Verdant Ironboar Elder",family:"Ironboar",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"satiety",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"spines",satiety:0.2},
      next:["form-07-6-0", "form-07-6-1", "form-07-6-2", "form-07-6-3"],
      desc:"The verdant path of the Ironboar at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-07-5-1",name:"Ember Ironboar Elder",family:"Ironboar",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"energy",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"spines",energy:0.2},
      next:["form-07-6-0", "form-07-6-1", "form-07-6-2", "form-07-6-3"],
      desc:"The ember path of the Ironboar at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-07-5-2",name:"Tidal Ironboar Elder",family:"Ironboar",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"mood",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"spines",mood:0.2},
      next:["form-07-6-0", "form-07-6-1", "form-07-6-2", "form-07-6-3"],
      desc:"The tidal path of the Ironboar at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-07-5-3",name:"Lunar Ironboar Elder",family:"Ironboar",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"health",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"spines",health:0.2},
      next:["form-07-6-0", "form-07-6-1", "form-07-6-2", "form-07-6-3"],
      desc:"The lunar path of the Ironboar at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-07-6-0",name:"Verdant Ironboar Transcendent",family:"Ironboar",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"energy",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"spines",energy:0.23},
      next:[],
      desc:"The verdant path of the Ironboar at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-07-6-1",name:"Ember Ironboar Transcendent",family:"Ironboar",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"mood",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"spines",mood:0.23},
      next:[],
      desc:"The ember path of the Ironboar at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-07-6-2",name:"Tidal Ironboar Transcendent",family:"Ironboar",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"health",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"spines",health:0.23},
      next:[],
      desc:"The tidal path of the Ironboar at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-07-6-3",name:"Lunar Ironboar Transcendent",family:"Ironboar",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"hygiene",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"spines",hygiene:0.23},
      next:[],
      desc:"The lunar path of the Ironboar at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-08-0-0",name:"Verdant Coralseal Egg",family:"Coralseal",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"agility",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",agility:0.05},
      next:["form-08-1-0", "form-08-1-1", "form-08-1-2", "form-08-1-3"],
      desc:"The verdant path of the Coralseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-08-0-1",name:"Ember Coralseal Egg",family:"Coralseal",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"creativity",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-08-1-0", "form-08-1-1", "form-08-1-2", "form-08-1-3"],
      desc:"The ember path of the Coralseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-08-0-2",name:"Tidal Coralseal Egg",family:"Coralseal",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"discipline",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-08-1-0", "form-08-1-1", "form-08-1-2", "form-08-1-3"],
      desc:"The tidal path of the Coralseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-08-0-3",name:"Lunar Coralseal Egg",family:"Coralseal",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"curiosity",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",curiosity:0.05},
      next:["form-08-1-0", "form-08-1-1", "form-08-1-2", "form-08-1-3"],
      desc:"The lunar path of the Coralseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-08-1-0",name:"Verdant Coralseal Hatchling",family:"Coralseal",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"creativity",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"fins",creativity:0.08},
      next:["form-08-2-0", "form-08-2-1", "form-08-2-2", "form-08-2-3"],
      desc:"The verdant path of the Coralseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-08-1-1",name:"Ember Coralseal Hatchling",family:"Coralseal",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"discipline",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"fins",discipline:0.08},
      next:["form-08-2-0", "form-08-2-1", "form-08-2-2", "form-08-2-3"],
      desc:"The ember path of the Coralseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-08-1-2",name:"Tidal Coralseal Hatchling",family:"Coralseal",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"curiosity",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"fins",curiosity:0.08},
      next:["form-08-2-0", "form-08-2-1", "form-08-2-2", "form-08-2-3"],
      desc:"The tidal path of the Coralseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-08-1-3",name:"Lunar Coralseal Hatchling",family:"Coralseal",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"satiety",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"fins",satiety:0.08},
      next:["form-08-2-0", "form-08-2-1", "form-08-2-2", "form-08-2-3"],
      desc:"The lunar path of the Coralseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-08-2-0",name:"Verdant Coralseal Juvenile",family:"Coralseal",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"discipline",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"fins",discipline:0.11},
      next:["form-08-3-0", "form-08-3-1", "form-08-3-2", "form-08-3-3"],
      desc:"The verdant path of the Coralseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-08-2-1",name:"Ember Coralseal Juvenile",family:"Coralseal",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"curiosity",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"fins",curiosity:0.11},
      next:["form-08-3-0", "form-08-3-1", "form-08-3-2", "form-08-3-3"],
      desc:"The ember path of the Coralseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-08-2-2",name:"Tidal Coralseal Juvenile",family:"Coralseal",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"satiety",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"fins",satiety:0.11},
      next:["form-08-3-0", "form-08-3-1", "form-08-3-2", "form-08-3-3"],
      desc:"The tidal path of the Coralseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-08-2-3",name:"Lunar Coralseal Juvenile",family:"Coralseal",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"energy",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"fins",energy:0.11},
      next:["form-08-3-0", "form-08-3-1", "form-08-3-2", "form-08-3-3"],
      desc:"The lunar path of the Coralseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-08-3-0",name:"Verdant Coralseal Adolescent",family:"Coralseal",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"curiosity",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"fins",curiosity:0.14},
      next:["form-08-4-0", "form-08-4-1", "form-08-4-2", "form-08-4-3"],
      desc:"The verdant path of the Coralseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-08-3-1",name:"Ember Coralseal Adolescent",family:"Coralseal",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"satiety",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"fins",satiety:0.14},
      next:["form-08-4-0", "form-08-4-1", "form-08-4-2", "form-08-4-3"],
      desc:"The ember path of the Coralseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-08-3-2",name:"Tidal Coralseal Adolescent",family:"Coralseal",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"energy",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"fins",energy:0.14},
      next:["form-08-4-0", "form-08-4-1", "form-08-4-2", "form-08-4-3"],
      desc:"The tidal path of the Coralseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-08-3-3",name:"Lunar Coralseal Adolescent",family:"Coralseal",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"mood",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"fins",mood:0.14},
      next:["form-08-4-0", "form-08-4-1", "form-08-4-2", "form-08-4-3"],
      desc:"The lunar path of the Coralseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-08-4-0",name:"Verdant Coralseal Adult",family:"Coralseal",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"satiety",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"fins",satiety:0.17},
      next:["form-08-5-0", "form-08-5-1", "form-08-5-2", "form-08-5-3"],
      desc:"The verdant path of the Coralseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-08-4-1",name:"Ember Coralseal Adult",family:"Coralseal",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"energy",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"fins",energy:0.17},
      next:["form-08-5-0", "form-08-5-1", "form-08-5-2", "form-08-5-3"],
      desc:"The ember path of the Coralseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-08-4-2",name:"Tidal Coralseal Adult",family:"Coralseal",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"mood",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"fins",mood:0.17},
      next:["form-08-5-0", "form-08-5-1", "form-08-5-2", "form-08-5-3"],
      desc:"The tidal path of the Coralseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-08-4-3",name:"Lunar Coralseal Adult",family:"Coralseal",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"health",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"fins",health:0.17},
      next:["form-08-5-0", "form-08-5-1", "form-08-5-2", "form-08-5-3"],
      desc:"The lunar path of the Coralseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-08-5-0",name:"Verdant Coralseal Elder",family:"Coralseal",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"energy",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"fins",energy:0.2},
      next:["form-08-6-0", "form-08-6-1", "form-08-6-2", "form-08-6-3"],
      desc:"The verdant path of the Coralseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-08-5-1",name:"Ember Coralseal Elder",family:"Coralseal",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"mood",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"fins",mood:0.2},
      next:["form-08-6-0", "form-08-6-1", "form-08-6-2", "form-08-6-3"],
      desc:"The ember path of the Coralseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-08-5-2",name:"Tidal Coralseal Elder",family:"Coralseal",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"health",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"fins",health:0.2},
      next:["form-08-6-0", "form-08-6-1", "form-08-6-2", "form-08-6-3"],
      desc:"The tidal path of the Coralseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-08-5-3",name:"Lunar Coralseal Elder",family:"Coralseal",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"hygiene",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"fins",hygiene:0.2},
      next:["form-08-6-0", "form-08-6-1", "form-08-6-2", "form-08-6-3"],
      desc:"The lunar path of the Coralseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-08-6-0",name:"Verdant Coralseal Transcendent",family:"Coralseal",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"mood",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"fins",mood:0.23},
      next:[],
      desc:"The verdant path of the Coralseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-08-6-1",name:"Ember Coralseal Transcendent",family:"Coralseal",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"health",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"fins",health:0.23},
      next:[],
      desc:"The ember path of the Coralseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-08-6-2",name:"Tidal Coralseal Transcendent",family:"Coralseal",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"hygiene",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"fins",hygiene:0.23},
      next:[],
      desc:"The tidal path of the Coralseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-08-6-3",name:"Lunar Coralseal Transcendent",family:"Coralseal",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"bond",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"fins",bond:0.23},
      next:[],
      desc:"The lunar path of the Coralseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-09-0-0",name:"Verdant Duskowl Egg",family:"Duskowl",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"creativity",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-09-1-0", "form-09-1-1", "form-09-1-2", "form-09-1-3"],
      desc:"The verdant path of the Duskowl at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-09-0-1",name:"Ember Duskowl Egg",family:"Duskowl",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"discipline",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-09-1-0", "form-09-1-1", "form-09-1-2", "form-09-1-3"],
      desc:"The ember path of the Duskowl at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-09-0-2",name:"Tidal Duskowl Egg",family:"Duskowl",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"curiosity",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-09-1-0", "form-09-1-1", "form-09-1-2", "form-09-1-3"],
      desc:"The tidal path of the Duskowl at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-09-0-3",name:"Lunar Duskowl Egg",family:"Duskowl",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"satiety",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",satiety:0.05},
      next:["form-09-1-0", "form-09-1-1", "form-09-1-2", "form-09-1-3"],
      desc:"The lunar path of the Duskowl at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-09-1-0",name:"Verdant Duskowl Hatchling",family:"Duskowl",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"discipline",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"wings",discipline:0.08},
      next:["form-09-2-0", "form-09-2-1", "form-09-2-2", "form-09-2-3"],
      desc:"The verdant path of the Duskowl at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-09-1-1",name:"Ember Duskowl Hatchling",family:"Duskowl",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"curiosity",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"wings",curiosity:0.08},
      next:["form-09-2-0", "form-09-2-1", "form-09-2-2", "form-09-2-3"],
      desc:"The ember path of the Duskowl at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-09-1-2",name:"Tidal Duskowl Hatchling",family:"Duskowl",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"satiety",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"wings",satiety:0.08},
      next:["form-09-2-0", "form-09-2-1", "form-09-2-2", "form-09-2-3"],
      desc:"The tidal path of the Duskowl at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-09-1-3",name:"Lunar Duskowl Hatchling",family:"Duskowl",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"energy",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"wings",energy:0.08},
      next:["form-09-2-0", "form-09-2-1", "form-09-2-2", "form-09-2-3"],
      desc:"The lunar path of the Duskowl at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-09-2-0",name:"Verdant Duskowl Juvenile",family:"Duskowl",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"curiosity",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"wings",curiosity:0.11},
      next:["form-09-3-0", "form-09-3-1", "form-09-3-2", "form-09-3-3"],
      desc:"The verdant path of the Duskowl at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-09-2-1",name:"Ember Duskowl Juvenile",family:"Duskowl",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"satiety",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"wings",satiety:0.11},
      next:["form-09-3-0", "form-09-3-1", "form-09-3-2", "form-09-3-3"],
      desc:"The ember path of the Duskowl at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-09-2-2",name:"Tidal Duskowl Juvenile",family:"Duskowl",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"energy",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"wings",energy:0.11},
      next:["form-09-3-0", "form-09-3-1", "form-09-3-2", "form-09-3-3"],
      desc:"The tidal path of the Duskowl at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-09-2-3",name:"Lunar Duskowl Juvenile",family:"Duskowl",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"mood",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"wings",mood:0.11},
      next:["form-09-3-0", "form-09-3-1", "form-09-3-2", "form-09-3-3"],
      desc:"The lunar path of the Duskowl at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-09-3-0",name:"Verdant Duskowl Adolescent",family:"Duskowl",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"satiety",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"wings",satiety:0.14},
      next:["form-09-4-0", "form-09-4-1", "form-09-4-2", "form-09-4-3"],
      desc:"The verdant path of the Duskowl at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-09-3-1",name:"Ember Duskowl Adolescent",family:"Duskowl",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"energy",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"wings",energy:0.14},
      next:["form-09-4-0", "form-09-4-1", "form-09-4-2", "form-09-4-3"],
      desc:"The ember path of the Duskowl at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-09-3-2",name:"Tidal Duskowl Adolescent",family:"Duskowl",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"mood",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"wings",mood:0.14},
      next:["form-09-4-0", "form-09-4-1", "form-09-4-2", "form-09-4-3"],
      desc:"The tidal path of the Duskowl at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-09-3-3",name:"Lunar Duskowl Adolescent",family:"Duskowl",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"health",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"wings",health:0.14},
      next:["form-09-4-0", "form-09-4-1", "form-09-4-2", "form-09-4-3"],
      desc:"The lunar path of the Duskowl at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-09-4-0",name:"Verdant Duskowl Adult",family:"Duskowl",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"energy",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"wings",energy:0.17},
      next:["form-09-5-0", "form-09-5-1", "form-09-5-2", "form-09-5-3"],
      desc:"The verdant path of the Duskowl at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-09-4-1",name:"Ember Duskowl Adult",family:"Duskowl",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"mood",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"wings",mood:0.17},
      next:["form-09-5-0", "form-09-5-1", "form-09-5-2", "form-09-5-3"],
      desc:"The ember path of the Duskowl at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-09-4-2",name:"Tidal Duskowl Adult",family:"Duskowl",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"health",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"wings",health:0.17},
      next:["form-09-5-0", "form-09-5-1", "form-09-5-2", "form-09-5-3"],
      desc:"The tidal path of the Duskowl at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-09-4-3",name:"Lunar Duskowl Adult",family:"Duskowl",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"hygiene",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"wings",hygiene:0.17},
      next:["form-09-5-0", "form-09-5-1", "form-09-5-2", "form-09-5-3"],
      desc:"The lunar path of the Duskowl at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-09-5-0",name:"Verdant Duskowl Elder",family:"Duskowl",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"mood",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"wings",mood:0.2},
      next:["form-09-6-0", "form-09-6-1", "form-09-6-2", "form-09-6-3"],
      desc:"The verdant path of the Duskowl at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-09-5-1",name:"Ember Duskowl Elder",family:"Duskowl",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"health",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"wings",health:0.2},
      next:["form-09-6-0", "form-09-6-1", "form-09-6-2", "form-09-6-3"],
      desc:"The ember path of the Duskowl at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-09-5-2",name:"Tidal Duskowl Elder",family:"Duskowl",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"hygiene",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"wings",hygiene:0.2},
      next:["form-09-6-0", "form-09-6-1", "form-09-6-2", "form-09-6-3"],
      desc:"The tidal path of the Duskowl at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-09-5-3",name:"Lunar Duskowl Elder",family:"Duskowl",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"bond",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"wings",bond:0.2},
      next:["form-09-6-0", "form-09-6-1", "form-09-6-2", "form-09-6-3"],
      desc:"The lunar path of the Duskowl at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-09-6-0",name:"Verdant Duskowl Transcendent",family:"Duskowl",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"health",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"wings",health:0.23},
      next:[],
      desc:"The verdant path of the Duskowl at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-09-6-1",name:"Ember Duskowl Transcendent",family:"Duskowl",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"hygiene",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"wings",hygiene:0.23},
      next:[],
      desc:"The ember path of the Duskowl at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-09-6-2",name:"Tidal Duskowl Transcendent",family:"Duskowl",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"bond",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"wings",bond:0.23},
      next:[],
      desc:"The tidal path of the Duskowl at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-09-6-3",name:"Lunar Duskowl Transcendent",family:"Duskowl",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"intelligence",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"wings",intelligence:0.23},
      next:[],
      desc:"The lunar path of the Duskowl at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-10-0-0",name:"Verdant Sandserpent Egg",family:"Sandserpent",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"discipline",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-10-1-0", "form-10-1-1", "form-10-1-2", "form-10-1-3"],
      desc:"The verdant path of the Sandserpent at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-10-0-1",name:"Ember Sandserpent Egg",family:"Sandserpent",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"curiosity",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-10-1-0", "form-10-1-1", "form-10-1-2", "form-10-1-3"],
      desc:"The ember path of the Sandserpent at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-10-0-2",name:"Tidal Sandserpent Egg",family:"Sandserpent",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"satiety",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-10-1-0", "form-10-1-1", "form-10-1-2", "form-10-1-3"],
      desc:"The tidal path of the Sandserpent at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-10-0-3",name:"Lunar Sandserpent Egg",family:"Sandserpent",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"energy",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",energy:0.05},
      next:["form-10-1-0", "form-10-1-1", "form-10-1-2", "form-10-1-3"],
      desc:"The lunar path of the Sandserpent at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-10-1-0",name:"Verdant Sandserpent Hatchling",family:"Sandserpent",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"curiosity",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"frill",curiosity:0.08},
      next:["form-10-2-0", "form-10-2-1", "form-10-2-2", "form-10-2-3"],
      desc:"The verdant path of the Sandserpent at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-10-1-1",name:"Ember Sandserpent Hatchling",family:"Sandserpent",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"satiety",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"frill",satiety:0.08},
      next:["form-10-2-0", "form-10-2-1", "form-10-2-2", "form-10-2-3"],
      desc:"The ember path of the Sandserpent at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-10-1-2",name:"Tidal Sandserpent Hatchling",family:"Sandserpent",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"energy",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"frill",energy:0.08},
      next:["form-10-2-0", "form-10-2-1", "form-10-2-2", "form-10-2-3"],
      desc:"The tidal path of the Sandserpent at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-10-1-3",name:"Lunar Sandserpent Hatchling",family:"Sandserpent",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"mood",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"frill",mood:0.08},
      next:["form-10-2-0", "form-10-2-1", "form-10-2-2", "form-10-2-3"],
      desc:"The lunar path of the Sandserpent at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-10-2-0",name:"Verdant Sandserpent Juvenile",family:"Sandserpent",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"satiety",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"frill",satiety:0.11},
      next:["form-10-3-0", "form-10-3-1", "form-10-3-2", "form-10-3-3"],
      desc:"The verdant path of the Sandserpent at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-10-2-1",name:"Ember Sandserpent Juvenile",family:"Sandserpent",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"energy",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"frill",energy:0.11},
      next:["form-10-3-0", "form-10-3-1", "form-10-3-2", "form-10-3-3"],
      desc:"The ember path of the Sandserpent at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-10-2-2",name:"Tidal Sandserpent Juvenile",family:"Sandserpent",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"mood",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"frill",mood:0.11},
      next:["form-10-3-0", "form-10-3-1", "form-10-3-2", "form-10-3-3"],
      desc:"The tidal path of the Sandserpent at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-10-2-3",name:"Lunar Sandserpent Juvenile",family:"Sandserpent",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"health",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"frill",health:0.11},
      next:["form-10-3-0", "form-10-3-1", "form-10-3-2", "form-10-3-3"],
      desc:"The lunar path of the Sandserpent at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-10-3-0",name:"Verdant Sandserpent Adolescent",family:"Sandserpent",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"energy",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"frill",energy:0.14},
      next:["form-10-4-0", "form-10-4-1", "form-10-4-2", "form-10-4-3"],
      desc:"The verdant path of the Sandserpent at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-10-3-1",name:"Ember Sandserpent Adolescent",family:"Sandserpent",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"mood",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"frill",mood:0.14},
      next:["form-10-4-0", "form-10-4-1", "form-10-4-2", "form-10-4-3"],
      desc:"The ember path of the Sandserpent at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-10-3-2",name:"Tidal Sandserpent Adolescent",family:"Sandserpent",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"health",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"frill",health:0.14},
      next:["form-10-4-0", "form-10-4-1", "form-10-4-2", "form-10-4-3"],
      desc:"The tidal path of the Sandserpent at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-10-3-3",name:"Lunar Sandserpent Adolescent",family:"Sandserpent",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"hygiene",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"frill",hygiene:0.14},
      next:["form-10-4-0", "form-10-4-1", "form-10-4-2", "form-10-4-3"],
      desc:"The lunar path of the Sandserpent at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-10-4-0",name:"Verdant Sandserpent Adult",family:"Sandserpent",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"mood",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"frill",mood:0.17},
      next:["form-10-5-0", "form-10-5-1", "form-10-5-2", "form-10-5-3"],
      desc:"The verdant path of the Sandserpent at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-10-4-1",name:"Ember Sandserpent Adult",family:"Sandserpent",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"health",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"frill",health:0.17},
      next:["form-10-5-0", "form-10-5-1", "form-10-5-2", "form-10-5-3"],
      desc:"The ember path of the Sandserpent at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-10-4-2",name:"Tidal Sandserpent Adult",family:"Sandserpent",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"hygiene",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"frill",hygiene:0.17},
      next:["form-10-5-0", "form-10-5-1", "form-10-5-2", "form-10-5-3"],
      desc:"The tidal path of the Sandserpent at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-10-4-3",name:"Lunar Sandserpent Adult",family:"Sandserpent",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"bond",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"frill",bond:0.17},
      next:["form-10-5-0", "form-10-5-1", "form-10-5-2", "form-10-5-3"],
      desc:"The lunar path of the Sandserpent at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-10-5-0",name:"Verdant Sandserpent Elder",family:"Sandserpent",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"health",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"frill",health:0.2},
      next:["form-10-6-0", "form-10-6-1", "form-10-6-2", "form-10-6-3"],
      desc:"The verdant path of the Sandserpent at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-10-5-1",name:"Ember Sandserpent Elder",family:"Sandserpent",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"hygiene",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"frill",hygiene:0.2},
      next:["form-10-6-0", "form-10-6-1", "form-10-6-2", "form-10-6-3"],
      desc:"The ember path of the Sandserpent at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-10-5-2",name:"Tidal Sandserpent Elder",family:"Sandserpent",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"bond",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"frill",bond:0.2},
      next:["form-10-6-0", "form-10-6-1", "form-10-6-2", "form-10-6-3"],
      desc:"The tidal path of the Sandserpent at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-10-5-3",name:"Lunar Sandserpent Elder",family:"Sandserpent",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"intelligence",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"frill",intelligence:0.2},
      next:["form-10-6-0", "form-10-6-1", "form-10-6-2", "form-10-6-3"],
      desc:"The lunar path of the Sandserpent at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-10-6-0",name:"Verdant Sandserpent Transcendent",family:"Sandserpent",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"hygiene",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"frill",hygiene:0.23},
      next:[],
      desc:"The verdant path of the Sandserpent at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-10-6-1",name:"Ember Sandserpent Transcendent",family:"Sandserpent",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"bond",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"frill",bond:0.23},
      next:[],
      desc:"The ember path of the Sandserpent at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-10-6-2",name:"Tidal Sandserpent Transcendent",family:"Sandserpent",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"intelligence",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"frill",intelligence:0.23},
      next:[],
      desc:"The tidal path of the Sandserpent at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-10-6-3",name:"Lunar Sandserpent Transcendent",family:"Sandserpent",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"strength",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"frill",strength:0.23},
      next:[],
      desc:"The lunar path of the Sandserpent at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-11-0-0",name:"Verdant Bamboopanda Egg",family:"Bamboopanda",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"curiosity",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-11-1-0", "form-11-1-1", "form-11-1-2", "form-11-1-3"],
      desc:"The verdant path of the Bamboopanda at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-11-0-1",name:"Ember Bamboopanda Egg",family:"Bamboopanda",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"satiety",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-11-1-0", "form-11-1-1", "form-11-1-2", "form-11-1-3"],
      desc:"The ember path of the Bamboopanda at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-11-0-2",name:"Tidal Bamboopanda Egg",family:"Bamboopanda",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"energy",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",energy:0.05},
      next:["form-11-1-0", "form-11-1-1", "form-11-1-2", "form-11-1-3"],
      desc:"The tidal path of the Bamboopanda at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-11-0-3",name:"Lunar Bamboopanda Egg",family:"Bamboopanda",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"mood",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",mood:0.05},
      next:["form-11-1-0", "form-11-1-1", "form-11-1-2", "form-11-1-3"],
      desc:"The lunar path of the Bamboopanda at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-11-1-0",name:"Verdant Bamboopanda Hatchling",family:"Bamboopanda",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"satiety",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",satiety:0.08},
      next:["form-11-2-0", "form-11-2-1", "form-11-2-2", "form-11-2-3"],
      desc:"The verdant path of the Bamboopanda at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-11-1-1",name:"Ember Bamboopanda Hatchling",family:"Bamboopanda",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"energy",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",energy:0.08},
      next:["form-11-2-0", "form-11-2-1", "form-11-2-2", "form-11-2-3"],
      desc:"The ember path of the Bamboopanda at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-11-1-2",name:"Tidal Bamboopanda Hatchling",family:"Bamboopanda",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"mood",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",mood:0.08},
      next:["form-11-2-0", "form-11-2-1", "form-11-2-2", "form-11-2-3"],
      desc:"The tidal path of the Bamboopanda at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-11-1-3",name:"Lunar Bamboopanda Hatchling",family:"Bamboopanda",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"health",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",health:0.08},
      next:["form-11-2-0", "form-11-2-1", "form-11-2-2", "form-11-2-3"],
      desc:"The lunar path of the Bamboopanda at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-11-2-0",name:"Verdant Bamboopanda Juvenile",family:"Bamboopanda",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"energy",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",energy:0.11},
      next:["form-11-3-0", "form-11-3-1", "form-11-3-2", "form-11-3-3"],
      desc:"The verdant path of the Bamboopanda at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-11-2-1",name:"Ember Bamboopanda Juvenile",family:"Bamboopanda",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"mood",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",mood:0.11},
      next:["form-11-3-0", "form-11-3-1", "form-11-3-2", "form-11-3-3"],
      desc:"The ember path of the Bamboopanda at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-11-2-2",name:"Tidal Bamboopanda Juvenile",family:"Bamboopanda",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"health",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",health:0.11},
      next:["form-11-3-0", "form-11-3-1", "form-11-3-2", "form-11-3-3"],
      desc:"The tidal path of the Bamboopanda at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-11-2-3",name:"Lunar Bamboopanda Juvenile",family:"Bamboopanda",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"hygiene",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",hygiene:0.11},
      next:["form-11-3-0", "form-11-3-1", "form-11-3-2", "form-11-3-3"],
      desc:"The lunar path of the Bamboopanda at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-11-3-0",name:"Verdant Bamboopanda Adolescent",family:"Bamboopanda",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"mood",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",mood:0.14},
      next:["form-11-4-0", "form-11-4-1", "form-11-4-2", "form-11-4-3"],
      desc:"The verdant path of the Bamboopanda at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-11-3-1",name:"Ember Bamboopanda Adolescent",family:"Bamboopanda",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"health",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",health:0.14},
      next:["form-11-4-0", "form-11-4-1", "form-11-4-2", "form-11-4-3"],
      desc:"The ember path of the Bamboopanda at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-11-3-2",name:"Tidal Bamboopanda Adolescent",family:"Bamboopanda",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"hygiene",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",hygiene:0.14},
      next:["form-11-4-0", "form-11-4-1", "form-11-4-2", "form-11-4-3"],
      desc:"The tidal path of the Bamboopanda at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-11-3-3",name:"Lunar Bamboopanda Adolescent",family:"Bamboopanda",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"bond",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",bond:0.14},
      next:["form-11-4-0", "form-11-4-1", "form-11-4-2", "form-11-4-3"],
      desc:"The lunar path of the Bamboopanda at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-11-4-0",name:"Verdant Bamboopanda Adult",family:"Bamboopanda",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"health",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",health:0.17},
      next:["form-11-5-0", "form-11-5-1", "form-11-5-2", "form-11-5-3"],
      desc:"The verdant path of the Bamboopanda at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-11-4-1",name:"Ember Bamboopanda Adult",family:"Bamboopanda",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"hygiene",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",hygiene:0.17},
      next:["form-11-5-0", "form-11-5-1", "form-11-5-2", "form-11-5-3"],
      desc:"The ember path of the Bamboopanda at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-11-4-2",name:"Tidal Bamboopanda Adult",family:"Bamboopanda",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"bond",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",bond:0.17},
      next:["form-11-5-0", "form-11-5-1", "form-11-5-2", "form-11-5-3"],
      desc:"The tidal path of the Bamboopanda at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-11-4-3",name:"Lunar Bamboopanda Adult",family:"Bamboopanda",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"intelligence",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",intelligence:0.17},
      next:["form-11-5-0", "form-11-5-1", "form-11-5-2", "form-11-5-3"],
      desc:"The lunar path of the Bamboopanda at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-11-5-0",name:"Verdant Bamboopanda Elder",family:"Bamboopanda",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"hygiene",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",hygiene:0.2},
      next:["form-11-6-0", "form-11-6-1", "form-11-6-2", "form-11-6-3"],
      desc:"The verdant path of the Bamboopanda at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-11-5-1",name:"Ember Bamboopanda Elder",family:"Bamboopanda",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"bond",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",bond:0.2},
      next:["form-11-6-0", "form-11-6-1", "form-11-6-2", "form-11-6-3"],
      desc:"The ember path of the Bamboopanda at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-11-5-2",name:"Tidal Bamboopanda Elder",family:"Bamboopanda",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"intelligence",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",intelligence:0.2},
      next:["form-11-6-0", "form-11-6-1", "form-11-6-2", "form-11-6-3"],
      desc:"The tidal path of the Bamboopanda at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-11-5-3",name:"Lunar Bamboopanda Elder",family:"Bamboopanda",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"strength",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",strength:0.2},
      next:["form-11-6-0", "form-11-6-1", "form-11-6-2", "form-11-6-3"],
      desc:"The lunar path of the Bamboopanda at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-11-6-0",name:"Verdant Bamboopanda Transcendent",family:"Bamboopanda",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"bond",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",bond:0.23},
      next:[],
      desc:"The verdant path of the Bamboopanda at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-11-6-1",name:"Ember Bamboopanda Transcendent",family:"Bamboopanda",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"intelligence",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",intelligence:0.23},
      next:[],
      desc:"The ember path of the Bamboopanda at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-11-6-2",name:"Tidal Bamboopanda Transcendent",family:"Bamboopanda",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"strength",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",strength:0.23},
      next:[],
      desc:"The tidal path of the Bamboopanda at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-11-6-3",name:"Lunar Bamboopanda Transcendent",family:"Bamboopanda",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"agility",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",agility:0.23},
      next:[],
      desc:"The lunar path of the Bamboopanda at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-12-0-0",name:"Verdant Frostwolf Egg",family:"Frostwolf",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"satiety",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-12-1-0", "form-12-1-1", "form-12-1-2", "form-12-1-3"],
      desc:"The verdant path of the Frostwolf at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-12-0-1",name:"Ember Frostwolf Egg",family:"Frostwolf",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"energy",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",energy:0.05},
      next:["form-12-1-0", "form-12-1-1", "form-12-1-2", "form-12-1-3"],
      desc:"The ember path of the Frostwolf at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-12-0-2",name:"Tidal Frostwolf Egg",family:"Frostwolf",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"mood",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",mood:0.05},
      next:["form-12-1-0", "form-12-1-1", "form-12-1-2", "form-12-1-3"],
      desc:"The tidal path of the Frostwolf at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-12-0-3",name:"Lunar Frostwolf Egg",family:"Frostwolf",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"health",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",health:0.05},
      next:["form-12-1-0", "form-12-1-1", "form-12-1-2", "form-12-1-3"],
      desc:"The lunar path of the Frostwolf at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-12-1-0",name:"Verdant Frostwolf Hatchling",family:"Frostwolf",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"energy",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",energy:0.08},
      next:["form-12-2-0", "form-12-2-1", "form-12-2-2", "form-12-2-3"],
      desc:"The verdant path of the Frostwolf at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-12-1-1",name:"Ember Frostwolf Hatchling",family:"Frostwolf",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"mood",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",mood:0.08},
      next:["form-12-2-0", "form-12-2-1", "form-12-2-2", "form-12-2-3"],
      desc:"The ember path of the Frostwolf at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-12-1-2",name:"Tidal Frostwolf Hatchling",family:"Frostwolf",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"health",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",health:0.08},
      next:["form-12-2-0", "form-12-2-1", "form-12-2-2", "form-12-2-3"],
      desc:"The tidal path of the Frostwolf at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-12-1-3",name:"Lunar Frostwolf Hatchling",family:"Frostwolf",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"hygiene",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",hygiene:0.08},
      next:["form-12-2-0", "form-12-2-1", "form-12-2-2", "form-12-2-3"],
      desc:"The lunar path of the Frostwolf at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-12-2-0",name:"Verdant Frostwolf Juvenile",family:"Frostwolf",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"mood",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",mood:0.11},
      next:["form-12-3-0", "form-12-3-1", "form-12-3-2", "form-12-3-3"],
      desc:"The verdant path of the Frostwolf at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-12-2-1",name:"Ember Frostwolf Juvenile",family:"Frostwolf",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"health",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",health:0.11},
      next:["form-12-3-0", "form-12-3-1", "form-12-3-2", "form-12-3-3"],
      desc:"The ember path of the Frostwolf at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-12-2-2",name:"Tidal Frostwolf Juvenile",family:"Frostwolf",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"hygiene",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",hygiene:0.11},
      next:["form-12-3-0", "form-12-3-1", "form-12-3-2", "form-12-3-3"],
      desc:"The tidal path of the Frostwolf at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-12-2-3",name:"Lunar Frostwolf Juvenile",family:"Frostwolf",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"bond",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",bond:0.11},
      next:["form-12-3-0", "form-12-3-1", "form-12-3-2", "form-12-3-3"],
      desc:"The lunar path of the Frostwolf at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-12-3-0",name:"Verdant Frostwolf Adolescent",family:"Frostwolf",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"health",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",health:0.14},
      next:["form-12-4-0", "form-12-4-1", "form-12-4-2", "form-12-4-3"],
      desc:"The verdant path of the Frostwolf at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-12-3-1",name:"Ember Frostwolf Adolescent",family:"Frostwolf",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"hygiene",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",hygiene:0.14},
      next:["form-12-4-0", "form-12-4-1", "form-12-4-2", "form-12-4-3"],
      desc:"The ember path of the Frostwolf at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-12-3-2",name:"Tidal Frostwolf Adolescent",family:"Frostwolf",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"bond",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",bond:0.14},
      next:["form-12-4-0", "form-12-4-1", "form-12-4-2", "form-12-4-3"],
      desc:"The tidal path of the Frostwolf at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-12-3-3",name:"Lunar Frostwolf Adolescent",family:"Frostwolf",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"intelligence",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",intelligence:0.14},
      next:["form-12-4-0", "form-12-4-1", "form-12-4-2", "form-12-4-3"],
      desc:"The lunar path of the Frostwolf at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-12-4-0",name:"Verdant Frostwolf Adult",family:"Frostwolf",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"hygiene",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",hygiene:0.17},
      next:["form-12-5-0", "form-12-5-1", "form-12-5-2", "form-12-5-3"],
      desc:"The verdant path of the Frostwolf at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-12-4-1",name:"Ember Frostwolf Adult",family:"Frostwolf",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"bond",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",bond:0.17},
      next:["form-12-5-0", "form-12-5-1", "form-12-5-2", "form-12-5-3"],
      desc:"The ember path of the Frostwolf at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-12-4-2",name:"Tidal Frostwolf Adult",family:"Frostwolf",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"intelligence",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",intelligence:0.17},
      next:["form-12-5-0", "form-12-5-1", "form-12-5-2", "form-12-5-3"],
      desc:"The tidal path of the Frostwolf at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-12-4-3",name:"Lunar Frostwolf Adult",family:"Frostwolf",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"strength",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",strength:0.17},
      next:["form-12-5-0", "form-12-5-1", "form-12-5-2", "form-12-5-3"],
      desc:"The lunar path of the Frostwolf at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-12-5-0",name:"Verdant Frostwolf Elder",family:"Frostwolf",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"bond",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",bond:0.2},
      next:["form-12-6-0", "form-12-6-1", "form-12-6-2", "form-12-6-3"],
      desc:"The verdant path of the Frostwolf at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-12-5-1",name:"Ember Frostwolf Elder",family:"Frostwolf",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"intelligence",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",intelligence:0.2},
      next:["form-12-6-0", "form-12-6-1", "form-12-6-2", "form-12-6-3"],
      desc:"The ember path of the Frostwolf at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-12-5-2",name:"Tidal Frostwolf Elder",family:"Frostwolf",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"strength",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",strength:0.2},
      next:["form-12-6-0", "form-12-6-1", "form-12-6-2", "form-12-6-3"],
      desc:"The tidal path of the Frostwolf at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-12-5-3",name:"Lunar Frostwolf Elder",family:"Frostwolf",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"agility",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",agility:0.2},
      next:["form-12-6-0", "form-12-6-1", "form-12-6-2", "form-12-6-3"],
      desc:"The lunar path of the Frostwolf at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-12-6-0",name:"Verdant Frostwolf Transcendent",family:"Frostwolf",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"intelligence",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",intelligence:0.23},
      next:[],
      desc:"The verdant path of the Frostwolf at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-12-6-1",name:"Ember Frostwolf Transcendent",family:"Frostwolf",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"strength",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",strength:0.23},
      next:[],
      desc:"The ember path of the Frostwolf at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-12-6-2",name:"Tidal Frostwolf Transcendent",family:"Frostwolf",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"agility",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",agility:0.23},
      next:[],
      desc:"The tidal path of the Frostwolf at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-12-6-3",name:"Lunar Frostwolf Transcendent",family:"Frostwolf",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"creativity",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",creativity:0.23},
      next:[],
      desc:"The lunar path of the Frostwolf at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-13-0-0",name:"Verdant Glowjelly Egg",family:"Glowjelly",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"energy",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",energy:0.05},
      next:["form-13-1-0", "form-13-1-1", "form-13-1-2", "form-13-1-3"],
      desc:"The verdant path of the Glowjelly at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-13-0-1",name:"Ember Glowjelly Egg",family:"Glowjelly",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"mood",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",mood:0.05},
      next:["form-13-1-0", "form-13-1-1", "form-13-1-2", "form-13-1-3"],
      desc:"The ember path of the Glowjelly at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-13-0-2",name:"Tidal Glowjelly Egg",family:"Glowjelly",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"health",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",health:0.05},
      next:["form-13-1-0", "form-13-1-1", "form-13-1-2", "form-13-1-3"],
      desc:"The tidal path of the Glowjelly at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-13-0-3",name:"Lunar Glowjelly Egg",family:"Glowjelly",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"hygiene",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",hygiene:0.05},
      next:["form-13-1-0", "form-13-1-1", "form-13-1-2", "form-13-1-3"],
      desc:"The lunar path of the Glowjelly at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-13-1-0",name:"Verdant Glowjelly Hatchling",family:"Glowjelly",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"mood",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"antennae",mood:0.08},
      next:["form-13-2-0", "form-13-2-1", "form-13-2-2", "form-13-2-3"],
      desc:"The verdant path of the Glowjelly at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-13-1-1",name:"Ember Glowjelly Hatchling",family:"Glowjelly",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"health",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"antennae",health:0.08},
      next:["form-13-2-0", "form-13-2-1", "form-13-2-2", "form-13-2-3"],
      desc:"The ember path of the Glowjelly at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-13-1-2",name:"Tidal Glowjelly Hatchling",family:"Glowjelly",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"hygiene",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"antennae",hygiene:0.08},
      next:["form-13-2-0", "form-13-2-1", "form-13-2-2", "form-13-2-3"],
      desc:"The tidal path of the Glowjelly at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-13-1-3",name:"Lunar Glowjelly Hatchling",family:"Glowjelly",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"bond",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"antennae",bond:0.08},
      next:["form-13-2-0", "form-13-2-1", "form-13-2-2", "form-13-2-3"],
      desc:"The lunar path of the Glowjelly at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-13-2-0",name:"Verdant Glowjelly Juvenile",family:"Glowjelly",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"health",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"antennae",health:0.11},
      next:["form-13-3-0", "form-13-3-1", "form-13-3-2", "form-13-3-3"],
      desc:"The verdant path of the Glowjelly at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-13-2-1",name:"Ember Glowjelly Juvenile",family:"Glowjelly",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"hygiene",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"antennae",hygiene:0.11},
      next:["form-13-3-0", "form-13-3-1", "form-13-3-2", "form-13-3-3"],
      desc:"The ember path of the Glowjelly at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-13-2-2",name:"Tidal Glowjelly Juvenile",family:"Glowjelly",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"bond",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"antennae",bond:0.11},
      next:["form-13-3-0", "form-13-3-1", "form-13-3-2", "form-13-3-3"],
      desc:"The tidal path of the Glowjelly at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-13-2-3",name:"Lunar Glowjelly Juvenile",family:"Glowjelly",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"intelligence",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"antennae",intelligence:0.11},
      next:["form-13-3-0", "form-13-3-1", "form-13-3-2", "form-13-3-3"],
      desc:"The lunar path of the Glowjelly at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-13-3-0",name:"Verdant Glowjelly Adolescent",family:"Glowjelly",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"hygiene",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"antennae",hygiene:0.14},
      next:["form-13-4-0", "form-13-4-1", "form-13-4-2", "form-13-4-3"],
      desc:"The verdant path of the Glowjelly at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-13-3-1",name:"Ember Glowjelly Adolescent",family:"Glowjelly",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"bond",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"antennae",bond:0.14},
      next:["form-13-4-0", "form-13-4-1", "form-13-4-2", "form-13-4-3"],
      desc:"The ember path of the Glowjelly at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-13-3-2",name:"Tidal Glowjelly Adolescent",family:"Glowjelly",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"intelligence",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"antennae",intelligence:0.14},
      next:["form-13-4-0", "form-13-4-1", "form-13-4-2", "form-13-4-3"],
      desc:"The tidal path of the Glowjelly at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-13-3-3",name:"Lunar Glowjelly Adolescent",family:"Glowjelly",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"strength",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"antennae",strength:0.14},
      next:["form-13-4-0", "form-13-4-1", "form-13-4-2", "form-13-4-3"],
      desc:"The lunar path of the Glowjelly at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-13-4-0",name:"Verdant Glowjelly Adult",family:"Glowjelly",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"bond",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"antennae",bond:0.17},
      next:["form-13-5-0", "form-13-5-1", "form-13-5-2", "form-13-5-3"],
      desc:"The verdant path of the Glowjelly at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-13-4-1",name:"Ember Glowjelly Adult",family:"Glowjelly",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"intelligence",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"antennae",intelligence:0.17},
      next:["form-13-5-0", "form-13-5-1", "form-13-5-2", "form-13-5-3"],
      desc:"The ember path of the Glowjelly at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-13-4-2",name:"Tidal Glowjelly Adult",family:"Glowjelly",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"strength",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"antennae",strength:0.17},
      next:["form-13-5-0", "form-13-5-1", "form-13-5-2", "form-13-5-3"],
      desc:"The tidal path of the Glowjelly at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-13-4-3",name:"Lunar Glowjelly Adult",family:"Glowjelly",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"agility",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"antennae",agility:0.17},
      next:["form-13-5-0", "form-13-5-1", "form-13-5-2", "form-13-5-3"],
      desc:"The lunar path of the Glowjelly at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-13-5-0",name:"Verdant Glowjelly Elder",family:"Glowjelly",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"intelligence",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"antennae",intelligence:0.2},
      next:["form-13-6-0", "form-13-6-1", "form-13-6-2", "form-13-6-3"],
      desc:"The verdant path of the Glowjelly at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-13-5-1",name:"Ember Glowjelly Elder",family:"Glowjelly",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"strength",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"antennae",strength:0.2},
      next:["form-13-6-0", "form-13-6-1", "form-13-6-2", "form-13-6-3"],
      desc:"The ember path of the Glowjelly at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-13-5-2",name:"Tidal Glowjelly Elder",family:"Glowjelly",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"agility",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"antennae",agility:0.2},
      next:["form-13-6-0", "form-13-6-1", "form-13-6-2", "form-13-6-3"],
      desc:"The tidal path of the Glowjelly at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-13-5-3",name:"Lunar Glowjelly Elder",family:"Glowjelly",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"creativity",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"antennae",creativity:0.2},
      next:["form-13-6-0", "form-13-6-1", "form-13-6-2", "form-13-6-3"],
      desc:"The lunar path of the Glowjelly at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-13-6-0",name:"Verdant Glowjelly Transcendent",family:"Glowjelly",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"strength",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"antennae",strength:0.23},
      next:[],
      desc:"The verdant path of the Glowjelly at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-13-6-1",name:"Ember Glowjelly Transcendent",family:"Glowjelly",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"agility",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"antennae",agility:0.23},
      next:[],
      desc:"The ember path of the Glowjelly at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-13-6-2",name:"Tidal Glowjelly Transcendent",family:"Glowjelly",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"creativity",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"antennae",creativity:0.23},
      next:[],
      desc:"The tidal path of the Glowjelly at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-13-6-3",name:"Lunar Glowjelly Transcendent",family:"Glowjelly",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"discipline",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"antennae",discipline:0.23},
      next:[],
      desc:"The lunar path of the Glowjelly at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-14-0-0",name:"Verdant Thorncat Egg",family:"Thorncat",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"mood",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",mood:0.05},
      next:["form-14-1-0", "form-14-1-1", "form-14-1-2", "form-14-1-3"],
      desc:"The verdant path of the Thorncat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-14-0-1",name:"Ember Thorncat Egg",family:"Thorncat",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"health",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",health:0.05},
      next:["form-14-1-0", "form-14-1-1", "form-14-1-2", "form-14-1-3"],
      desc:"The ember path of the Thorncat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-14-0-2",name:"Tidal Thorncat Egg",family:"Thorncat",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"hygiene",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-14-1-0", "form-14-1-1", "form-14-1-2", "form-14-1-3"],
      desc:"The tidal path of the Thorncat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-14-0-3",name:"Lunar Thorncat Egg",family:"Thorncat",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"bond",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",bond:0.05},
      next:["form-14-1-0", "form-14-1-1", "form-14-1-2", "form-14-1-3"],
      desc:"The lunar path of the Thorncat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-14-1-0",name:"Verdant Thorncat Hatchling",family:"Thorncat",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"health",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"whiskers",health:0.08},
      next:["form-14-2-0", "form-14-2-1", "form-14-2-2", "form-14-2-3"],
      desc:"The verdant path of the Thorncat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-14-1-1",name:"Ember Thorncat Hatchling",family:"Thorncat",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"hygiene",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"whiskers",hygiene:0.08},
      next:["form-14-2-0", "form-14-2-1", "form-14-2-2", "form-14-2-3"],
      desc:"The ember path of the Thorncat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-14-1-2",name:"Tidal Thorncat Hatchling",family:"Thorncat",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"bond",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"whiskers",bond:0.08},
      next:["form-14-2-0", "form-14-2-1", "form-14-2-2", "form-14-2-3"],
      desc:"The tidal path of the Thorncat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-14-1-3",name:"Lunar Thorncat Hatchling",family:"Thorncat",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"intelligence",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"whiskers",intelligence:0.08},
      next:["form-14-2-0", "form-14-2-1", "form-14-2-2", "form-14-2-3"],
      desc:"The lunar path of the Thorncat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-14-2-0",name:"Verdant Thorncat Juvenile",family:"Thorncat",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"hygiene",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"whiskers",hygiene:0.11},
      next:["form-14-3-0", "form-14-3-1", "form-14-3-2", "form-14-3-3"],
      desc:"The verdant path of the Thorncat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-14-2-1",name:"Ember Thorncat Juvenile",family:"Thorncat",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"bond",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"whiskers",bond:0.11},
      next:["form-14-3-0", "form-14-3-1", "form-14-3-2", "form-14-3-3"],
      desc:"The ember path of the Thorncat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-14-2-2",name:"Tidal Thorncat Juvenile",family:"Thorncat",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"intelligence",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"whiskers",intelligence:0.11},
      next:["form-14-3-0", "form-14-3-1", "form-14-3-2", "form-14-3-3"],
      desc:"The tidal path of the Thorncat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-14-2-3",name:"Lunar Thorncat Juvenile",family:"Thorncat",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"strength",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"whiskers",strength:0.11},
      next:["form-14-3-0", "form-14-3-1", "form-14-3-2", "form-14-3-3"],
      desc:"The lunar path of the Thorncat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-14-3-0",name:"Verdant Thorncat Adolescent",family:"Thorncat",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"bond",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"whiskers",bond:0.14},
      next:["form-14-4-0", "form-14-4-1", "form-14-4-2", "form-14-4-3"],
      desc:"The verdant path of the Thorncat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-14-3-1",name:"Ember Thorncat Adolescent",family:"Thorncat",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"intelligence",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"whiskers",intelligence:0.14},
      next:["form-14-4-0", "form-14-4-1", "form-14-4-2", "form-14-4-3"],
      desc:"The ember path of the Thorncat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-14-3-2",name:"Tidal Thorncat Adolescent",family:"Thorncat",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"strength",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"whiskers",strength:0.14},
      next:["form-14-4-0", "form-14-4-1", "form-14-4-2", "form-14-4-3"],
      desc:"The tidal path of the Thorncat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-14-3-3",name:"Lunar Thorncat Adolescent",family:"Thorncat",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"agility",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"whiskers",agility:0.14},
      next:["form-14-4-0", "form-14-4-1", "form-14-4-2", "form-14-4-3"],
      desc:"The lunar path of the Thorncat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-14-4-0",name:"Verdant Thorncat Adult",family:"Thorncat",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"intelligence",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"whiskers",intelligence:0.17},
      next:["form-14-5-0", "form-14-5-1", "form-14-5-2", "form-14-5-3"],
      desc:"The verdant path of the Thorncat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-14-4-1",name:"Ember Thorncat Adult",family:"Thorncat",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"strength",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"whiskers",strength:0.17},
      next:["form-14-5-0", "form-14-5-1", "form-14-5-2", "form-14-5-3"],
      desc:"The ember path of the Thorncat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-14-4-2",name:"Tidal Thorncat Adult",family:"Thorncat",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"agility",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"whiskers",agility:0.17},
      next:["form-14-5-0", "form-14-5-1", "form-14-5-2", "form-14-5-3"],
      desc:"The tidal path of the Thorncat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-14-4-3",name:"Lunar Thorncat Adult",family:"Thorncat",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"creativity",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"whiskers",creativity:0.17},
      next:["form-14-5-0", "form-14-5-1", "form-14-5-2", "form-14-5-3"],
      desc:"The lunar path of the Thorncat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-14-5-0",name:"Verdant Thorncat Elder",family:"Thorncat",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"strength",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"whiskers",strength:0.2},
      next:["form-14-6-0", "form-14-6-1", "form-14-6-2", "form-14-6-3"],
      desc:"The verdant path of the Thorncat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-14-5-1",name:"Ember Thorncat Elder",family:"Thorncat",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"agility",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"whiskers",agility:0.2},
      next:["form-14-6-0", "form-14-6-1", "form-14-6-2", "form-14-6-3"],
      desc:"The ember path of the Thorncat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-14-5-2",name:"Tidal Thorncat Elder",family:"Thorncat",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"creativity",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"whiskers",creativity:0.2},
      next:["form-14-6-0", "form-14-6-1", "form-14-6-2", "form-14-6-3"],
      desc:"The tidal path of the Thorncat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-14-5-3",name:"Lunar Thorncat Elder",family:"Thorncat",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"discipline",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"whiskers",discipline:0.2},
      next:["form-14-6-0", "form-14-6-1", "form-14-6-2", "form-14-6-3"],
      desc:"The lunar path of the Thorncat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-14-6-0",name:"Verdant Thorncat Transcendent",family:"Thorncat",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"agility",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"whiskers",agility:0.23},
      next:[],
      desc:"The verdant path of the Thorncat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-14-6-1",name:"Ember Thorncat Transcendent",family:"Thorncat",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"creativity",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"whiskers",creativity:0.23},
      next:[],
      desc:"The ember path of the Thorncat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-14-6-2",name:"Tidal Thorncat Transcendent",family:"Thorncat",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"discipline",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"whiskers",discipline:0.23},
      next:[],
      desc:"The tidal path of the Thorncat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-14-6-3",name:"Lunar Thorncat Transcendent",family:"Thorncat",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"curiosity",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"whiskers",curiosity:0.23},
      next:[],
      desc:"The lunar path of the Thorncat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-15-0-0",name:"Verdant Riverhorse Egg",family:"Riverhorse",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"health",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",health:0.05},
      next:["form-15-1-0", "form-15-1-1", "form-15-1-2", "form-15-1-3"],
      desc:"The verdant path of the Riverhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-15-0-1",name:"Ember Riverhorse Egg",family:"Riverhorse",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"hygiene",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-15-1-0", "form-15-1-1", "form-15-1-2", "form-15-1-3"],
      desc:"The ember path of the Riverhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-15-0-2",name:"Tidal Riverhorse Egg",family:"Riverhorse",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"bond",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",bond:0.05},
      next:["form-15-1-0", "form-15-1-1", "form-15-1-2", "form-15-1-3"],
      desc:"The tidal path of the Riverhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-15-0-3",name:"Lunar Riverhorse Egg",family:"Riverhorse",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"intelligence",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",intelligence:0.05},
      next:["form-15-1-0", "form-15-1-1", "form-15-1-2", "form-15-1-3"],
      desc:"The lunar path of the Riverhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-15-1-0",name:"Verdant Riverhorse Hatchling",family:"Riverhorse",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"hygiene",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"crest",hygiene:0.08},
      next:["form-15-2-0", "form-15-2-1", "form-15-2-2", "form-15-2-3"],
      desc:"The verdant path of the Riverhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-15-1-1",name:"Ember Riverhorse Hatchling",family:"Riverhorse",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"bond",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"crest",bond:0.08},
      next:["form-15-2-0", "form-15-2-1", "form-15-2-2", "form-15-2-3"],
      desc:"The ember path of the Riverhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-15-1-2",name:"Tidal Riverhorse Hatchling",family:"Riverhorse",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"intelligence",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"crest",intelligence:0.08},
      next:["form-15-2-0", "form-15-2-1", "form-15-2-2", "form-15-2-3"],
      desc:"The tidal path of the Riverhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-15-1-3",name:"Lunar Riverhorse Hatchling",family:"Riverhorse",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"strength",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"crest",strength:0.08},
      next:["form-15-2-0", "form-15-2-1", "form-15-2-2", "form-15-2-3"],
      desc:"The lunar path of the Riverhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-15-2-0",name:"Verdant Riverhorse Juvenile",family:"Riverhorse",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"bond",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"crest",bond:0.11},
      next:["form-15-3-0", "form-15-3-1", "form-15-3-2", "form-15-3-3"],
      desc:"The verdant path of the Riverhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-15-2-1",name:"Ember Riverhorse Juvenile",family:"Riverhorse",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"intelligence",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"crest",intelligence:0.11},
      next:["form-15-3-0", "form-15-3-1", "form-15-3-2", "form-15-3-3"],
      desc:"The ember path of the Riverhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-15-2-2",name:"Tidal Riverhorse Juvenile",family:"Riverhorse",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"strength",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"crest",strength:0.11},
      next:["form-15-3-0", "form-15-3-1", "form-15-3-2", "form-15-3-3"],
      desc:"The tidal path of the Riverhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-15-2-3",name:"Lunar Riverhorse Juvenile",family:"Riverhorse",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"agility",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"crest",agility:0.11},
      next:["form-15-3-0", "form-15-3-1", "form-15-3-2", "form-15-3-3"],
      desc:"The lunar path of the Riverhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-15-3-0",name:"Verdant Riverhorse Adolescent",family:"Riverhorse",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"intelligence",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"crest",intelligence:0.14},
      next:["form-15-4-0", "form-15-4-1", "form-15-4-2", "form-15-4-3"],
      desc:"The verdant path of the Riverhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-15-3-1",name:"Ember Riverhorse Adolescent",family:"Riverhorse",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"strength",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"crest",strength:0.14},
      next:["form-15-4-0", "form-15-4-1", "form-15-4-2", "form-15-4-3"],
      desc:"The ember path of the Riverhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-15-3-2",name:"Tidal Riverhorse Adolescent",family:"Riverhorse",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"agility",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"crest",agility:0.14},
      next:["form-15-4-0", "form-15-4-1", "form-15-4-2", "form-15-4-3"],
      desc:"The tidal path of the Riverhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-15-3-3",name:"Lunar Riverhorse Adolescent",family:"Riverhorse",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"creativity",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"crest",creativity:0.14},
      next:["form-15-4-0", "form-15-4-1", "form-15-4-2", "form-15-4-3"],
      desc:"The lunar path of the Riverhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-15-4-0",name:"Verdant Riverhorse Adult",family:"Riverhorse",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"strength",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"crest",strength:0.17},
      next:["form-15-5-0", "form-15-5-1", "form-15-5-2", "form-15-5-3"],
      desc:"The verdant path of the Riverhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-15-4-1",name:"Ember Riverhorse Adult",family:"Riverhorse",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"agility",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"crest",agility:0.17},
      next:["form-15-5-0", "form-15-5-1", "form-15-5-2", "form-15-5-3"],
      desc:"The ember path of the Riverhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-15-4-2",name:"Tidal Riverhorse Adult",family:"Riverhorse",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"creativity",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"crest",creativity:0.17},
      next:["form-15-5-0", "form-15-5-1", "form-15-5-2", "form-15-5-3"],
      desc:"The tidal path of the Riverhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-15-4-3",name:"Lunar Riverhorse Adult",family:"Riverhorse",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"discipline",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"crest",discipline:0.17},
      next:["form-15-5-0", "form-15-5-1", "form-15-5-2", "form-15-5-3"],
      desc:"The lunar path of the Riverhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-15-5-0",name:"Verdant Riverhorse Elder",family:"Riverhorse",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"agility",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"crest",agility:0.2},
      next:["form-15-6-0", "form-15-6-1", "form-15-6-2", "form-15-6-3"],
      desc:"The verdant path of the Riverhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-15-5-1",name:"Ember Riverhorse Elder",family:"Riverhorse",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"creativity",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"crest",creativity:0.2},
      next:["form-15-6-0", "form-15-6-1", "form-15-6-2", "form-15-6-3"],
      desc:"The ember path of the Riverhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-15-5-2",name:"Tidal Riverhorse Elder",family:"Riverhorse",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"discipline",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"crest",discipline:0.2},
      next:["form-15-6-0", "form-15-6-1", "form-15-6-2", "form-15-6-3"],
      desc:"The tidal path of the Riverhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-15-5-3",name:"Lunar Riverhorse Elder",family:"Riverhorse",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"curiosity",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"crest",curiosity:0.2},
      next:["form-15-6-0", "form-15-6-1", "form-15-6-2", "form-15-6-3"],
      desc:"The lunar path of the Riverhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-15-6-0",name:"Verdant Riverhorse Transcendent",family:"Riverhorse",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"creativity",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"crest",creativity:0.23},
      next:[],
      desc:"The verdant path of the Riverhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-15-6-1",name:"Ember Riverhorse Transcendent",family:"Riverhorse",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"discipline",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"crest",discipline:0.23},
      next:[],
      desc:"The ember path of the Riverhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-15-6-2",name:"Tidal Riverhorse Transcendent",family:"Riverhorse",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"curiosity",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"crest",curiosity:0.23},
      next:[],
      desc:"The tidal path of the Riverhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-15-6-3",name:"Lunar Riverhorse Transcendent",family:"Riverhorse",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"satiety",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"crest",satiety:0.23},
      next:[],
      desc:"The lunar path of the Riverhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-16-0-0",name:"Verdant Ashphoenix Egg",family:"Ashphoenix",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"hygiene",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-16-1-0", "form-16-1-1", "form-16-1-2", "form-16-1-3"],
      desc:"The verdant path of the Ashphoenix at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-16-0-1",name:"Ember Ashphoenix Egg",family:"Ashphoenix",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"bond",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",bond:0.05},
      next:["form-16-1-0", "form-16-1-1", "form-16-1-2", "form-16-1-3"],
      desc:"The ember path of the Ashphoenix at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-16-0-2",name:"Tidal Ashphoenix Egg",family:"Ashphoenix",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"intelligence",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-16-1-0", "form-16-1-1", "form-16-1-2", "form-16-1-3"],
      desc:"The tidal path of the Ashphoenix at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-16-0-3",name:"Lunar Ashphoenix Egg",family:"Ashphoenix",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"strength",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",strength:0.05},
      next:["form-16-1-0", "form-16-1-1", "form-16-1-2", "form-16-1-3"],
      desc:"The lunar path of the Ashphoenix at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-16-1-0",name:"Verdant Ashphoenix Hatchling",family:"Ashphoenix",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"bond",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"tail-plume",bond:0.08},
      next:["form-16-2-0", "form-16-2-1", "form-16-2-2", "form-16-2-3"],
      desc:"The verdant path of the Ashphoenix at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-16-1-1",name:"Ember Ashphoenix Hatchling",family:"Ashphoenix",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"intelligence",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"tail-plume",intelligence:0.08},
      next:["form-16-2-0", "form-16-2-1", "form-16-2-2", "form-16-2-3"],
      desc:"The ember path of the Ashphoenix at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-16-1-2",name:"Tidal Ashphoenix Hatchling",family:"Ashphoenix",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"strength",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"tail-plume",strength:0.08},
      next:["form-16-2-0", "form-16-2-1", "form-16-2-2", "form-16-2-3"],
      desc:"The tidal path of the Ashphoenix at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-16-1-3",name:"Lunar Ashphoenix Hatchling",family:"Ashphoenix",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"agility",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"tail-plume",agility:0.08},
      next:["form-16-2-0", "form-16-2-1", "form-16-2-2", "form-16-2-3"],
      desc:"The lunar path of the Ashphoenix at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-16-2-0",name:"Verdant Ashphoenix Juvenile",family:"Ashphoenix",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"intelligence",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"tail-plume",intelligence:0.11},
      next:["form-16-3-0", "form-16-3-1", "form-16-3-2", "form-16-3-3"],
      desc:"The verdant path of the Ashphoenix at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-16-2-1",name:"Ember Ashphoenix Juvenile",family:"Ashphoenix",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"strength",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"tail-plume",strength:0.11},
      next:["form-16-3-0", "form-16-3-1", "form-16-3-2", "form-16-3-3"],
      desc:"The ember path of the Ashphoenix at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-16-2-2",name:"Tidal Ashphoenix Juvenile",family:"Ashphoenix",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"agility",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"tail-plume",agility:0.11},
      next:["form-16-3-0", "form-16-3-1", "form-16-3-2", "form-16-3-3"],
      desc:"The tidal path of the Ashphoenix at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-16-2-3",name:"Lunar Ashphoenix Juvenile",family:"Ashphoenix",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"creativity",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"tail-plume",creativity:0.11},
      next:["form-16-3-0", "form-16-3-1", "form-16-3-2", "form-16-3-3"],
      desc:"The lunar path of the Ashphoenix at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-16-3-0",name:"Verdant Ashphoenix Adolescent",family:"Ashphoenix",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"strength",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"tail-plume",strength:0.14},
      next:["form-16-4-0", "form-16-4-1", "form-16-4-2", "form-16-4-3"],
      desc:"The verdant path of the Ashphoenix at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-16-3-1",name:"Ember Ashphoenix Adolescent",family:"Ashphoenix",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"agility",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"tail-plume",agility:0.14},
      next:["form-16-4-0", "form-16-4-1", "form-16-4-2", "form-16-4-3"],
      desc:"The ember path of the Ashphoenix at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-16-3-2",name:"Tidal Ashphoenix Adolescent",family:"Ashphoenix",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"creativity",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"tail-plume",creativity:0.14},
      next:["form-16-4-0", "form-16-4-1", "form-16-4-2", "form-16-4-3"],
      desc:"The tidal path of the Ashphoenix at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-16-3-3",name:"Lunar Ashphoenix Adolescent",family:"Ashphoenix",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"discipline",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"tail-plume",discipline:0.14},
      next:["form-16-4-0", "form-16-4-1", "form-16-4-2", "form-16-4-3"],
      desc:"The lunar path of the Ashphoenix at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-16-4-0",name:"Verdant Ashphoenix Adult",family:"Ashphoenix",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"agility",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"tail-plume",agility:0.17},
      next:["form-16-5-0", "form-16-5-1", "form-16-5-2", "form-16-5-3"],
      desc:"The verdant path of the Ashphoenix at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-16-4-1",name:"Ember Ashphoenix Adult",family:"Ashphoenix",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"creativity",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"tail-plume",creativity:0.17},
      next:["form-16-5-0", "form-16-5-1", "form-16-5-2", "form-16-5-3"],
      desc:"The ember path of the Ashphoenix at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-16-4-2",name:"Tidal Ashphoenix Adult",family:"Ashphoenix",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"discipline",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"tail-plume",discipline:0.17},
      next:["form-16-5-0", "form-16-5-1", "form-16-5-2", "form-16-5-3"],
      desc:"The tidal path of the Ashphoenix at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-16-4-3",name:"Lunar Ashphoenix Adult",family:"Ashphoenix",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"curiosity",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"tail-plume",curiosity:0.17},
      next:["form-16-5-0", "form-16-5-1", "form-16-5-2", "form-16-5-3"],
      desc:"The lunar path of the Ashphoenix at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-16-5-0",name:"Verdant Ashphoenix Elder",family:"Ashphoenix",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"creativity",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"tail-plume",creativity:0.2},
      next:["form-16-6-0", "form-16-6-1", "form-16-6-2", "form-16-6-3"],
      desc:"The verdant path of the Ashphoenix at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-16-5-1",name:"Ember Ashphoenix Elder",family:"Ashphoenix",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"discipline",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"tail-plume",discipline:0.2},
      next:["form-16-6-0", "form-16-6-1", "form-16-6-2", "form-16-6-3"],
      desc:"The ember path of the Ashphoenix at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-16-5-2",name:"Tidal Ashphoenix Elder",family:"Ashphoenix",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"curiosity",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"tail-plume",curiosity:0.2},
      next:["form-16-6-0", "form-16-6-1", "form-16-6-2", "form-16-6-3"],
      desc:"The tidal path of the Ashphoenix at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-16-5-3",name:"Lunar Ashphoenix Elder",family:"Ashphoenix",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"satiety",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"tail-plume",satiety:0.2},
      next:["form-16-6-0", "form-16-6-1", "form-16-6-2", "form-16-6-3"],
      desc:"The lunar path of the Ashphoenix at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-16-6-0",name:"Verdant Ashphoenix Transcendent",family:"Ashphoenix",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"discipline",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"tail-plume",discipline:0.23},
      next:[],
      desc:"The verdant path of the Ashphoenix at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-16-6-1",name:"Ember Ashphoenix Transcendent",family:"Ashphoenix",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"curiosity",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"tail-plume",curiosity:0.23},
      next:[],
      desc:"The ember path of the Ashphoenix at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-16-6-2",name:"Tidal Ashphoenix Transcendent",family:"Ashphoenix",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"satiety",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"tail-plume",satiety:0.23},
      next:[],
      desc:"The tidal path of the Ashphoenix at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-16-6-3",name:"Lunar Ashphoenix Transcendent",family:"Ashphoenix",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"energy",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"tail-plume",energy:0.23},
      next:[],
      desc:"The lunar path of the Ashphoenix at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-17-0-0",name:"Verdant Pebbletoad Egg",family:"Pebbletoad",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"bond",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",bond:0.05},
      next:["form-17-1-0", "form-17-1-1", "form-17-1-2", "form-17-1-3"],
      desc:"The verdant path of the Pebbletoad at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-17-0-1",name:"Ember Pebbletoad Egg",family:"Pebbletoad",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"intelligence",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-17-1-0", "form-17-1-1", "form-17-1-2", "form-17-1-3"],
      desc:"The ember path of the Pebbletoad at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-17-0-2",name:"Tidal Pebbletoad Egg",family:"Pebbletoad",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"strength",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",strength:0.05},
      next:["form-17-1-0", "form-17-1-1", "form-17-1-2", "form-17-1-3"],
      desc:"The tidal path of the Pebbletoad at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-17-0-3",name:"Lunar Pebbletoad Egg",family:"Pebbletoad",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"agility",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",agility:0.05},
      next:["form-17-1-0", "form-17-1-1", "form-17-1-2", "form-17-1-3"],
      desc:"The lunar path of the Pebbletoad at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-17-1-0",name:"Verdant Pebbletoad Hatchling",family:"Pebbletoad",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"intelligence",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"frill",intelligence:0.08},
      next:["form-17-2-0", "form-17-2-1", "form-17-2-2", "form-17-2-3"],
      desc:"The verdant path of the Pebbletoad at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-17-1-1",name:"Ember Pebbletoad Hatchling",family:"Pebbletoad",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"strength",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"frill",strength:0.08},
      next:["form-17-2-0", "form-17-2-1", "form-17-2-2", "form-17-2-3"],
      desc:"The ember path of the Pebbletoad at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-17-1-2",name:"Tidal Pebbletoad Hatchling",family:"Pebbletoad",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"agility",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"frill",agility:0.08},
      next:["form-17-2-0", "form-17-2-1", "form-17-2-2", "form-17-2-3"],
      desc:"The tidal path of the Pebbletoad at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-17-1-3",name:"Lunar Pebbletoad Hatchling",family:"Pebbletoad",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"creativity",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"frill",creativity:0.08},
      next:["form-17-2-0", "form-17-2-1", "form-17-2-2", "form-17-2-3"],
      desc:"The lunar path of the Pebbletoad at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-17-2-0",name:"Verdant Pebbletoad Juvenile",family:"Pebbletoad",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"strength",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"frill",strength:0.11},
      next:["form-17-3-0", "form-17-3-1", "form-17-3-2", "form-17-3-3"],
      desc:"The verdant path of the Pebbletoad at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-17-2-1",name:"Ember Pebbletoad Juvenile",family:"Pebbletoad",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"agility",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"frill",agility:0.11},
      next:["form-17-3-0", "form-17-3-1", "form-17-3-2", "form-17-3-3"],
      desc:"The ember path of the Pebbletoad at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-17-2-2",name:"Tidal Pebbletoad Juvenile",family:"Pebbletoad",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"creativity",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"frill",creativity:0.11},
      next:["form-17-3-0", "form-17-3-1", "form-17-3-2", "form-17-3-3"],
      desc:"The tidal path of the Pebbletoad at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-17-2-3",name:"Lunar Pebbletoad Juvenile",family:"Pebbletoad",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"discipline",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"frill",discipline:0.11},
      next:["form-17-3-0", "form-17-3-1", "form-17-3-2", "form-17-3-3"],
      desc:"The lunar path of the Pebbletoad at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-17-3-0",name:"Verdant Pebbletoad Adolescent",family:"Pebbletoad",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"agility",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"frill",agility:0.14},
      next:["form-17-4-0", "form-17-4-1", "form-17-4-2", "form-17-4-3"],
      desc:"The verdant path of the Pebbletoad at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-17-3-1",name:"Ember Pebbletoad Adolescent",family:"Pebbletoad",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"creativity",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"frill",creativity:0.14},
      next:["form-17-4-0", "form-17-4-1", "form-17-4-2", "form-17-4-3"],
      desc:"The ember path of the Pebbletoad at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-17-3-2",name:"Tidal Pebbletoad Adolescent",family:"Pebbletoad",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"discipline",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"frill",discipline:0.14},
      next:["form-17-4-0", "form-17-4-1", "form-17-4-2", "form-17-4-3"],
      desc:"The tidal path of the Pebbletoad at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-17-3-3",name:"Lunar Pebbletoad Adolescent",family:"Pebbletoad",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"curiosity",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"frill",curiosity:0.14},
      next:["form-17-4-0", "form-17-4-1", "form-17-4-2", "form-17-4-3"],
      desc:"The lunar path of the Pebbletoad at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-17-4-0",name:"Verdant Pebbletoad Adult",family:"Pebbletoad",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"creativity",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"frill",creativity:0.17},
      next:["form-17-5-0", "form-17-5-1", "form-17-5-2", "form-17-5-3"],
      desc:"The verdant path of the Pebbletoad at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-17-4-1",name:"Ember Pebbletoad Adult",family:"Pebbletoad",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"discipline",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"frill",discipline:0.17},
      next:["form-17-5-0", "form-17-5-1", "form-17-5-2", "form-17-5-3"],
      desc:"The ember path of the Pebbletoad at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-17-4-2",name:"Tidal Pebbletoad Adult",family:"Pebbletoad",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"curiosity",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"frill",curiosity:0.17},
      next:["form-17-5-0", "form-17-5-1", "form-17-5-2", "form-17-5-3"],
      desc:"The tidal path of the Pebbletoad at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-17-4-3",name:"Lunar Pebbletoad Adult",family:"Pebbletoad",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"satiety",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"frill",satiety:0.17},
      next:["form-17-5-0", "form-17-5-1", "form-17-5-2", "form-17-5-3"],
      desc:"The lunar path of the Pebbletoad at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-17-5-0",name:"Verdant Pebbletoad Elder",family:"Pebbletoad",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"discipline",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"frill",discipline:0.2},
      next:["form-17-6-0", "form-17-6-1", "form-17-6-2", "form-17-6-3"],
      desc:"The verdant path of the Pebbletoad at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-17-5-1",name:"Ember Pebbletoad Elder",family:"Pebbletoad",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"curiosity",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"frill",curiosity:0.2},
      next:["form-17-6-0", "form-17-6-1", "form-17-6-2", "form-17-6-3"],
      desc:"The ember path of the Pebbletoad at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-17-5-2",name:"Tidal Pebbletoad Elder",family:"Pebbletoad",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"satiety",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"frill",satiety:0.2},
      next:["form-17-6-0", "form-17-6-1", "form-17-6-2", "form-17-6-3"],
      desc:"The tidal path of the Pebbletoad at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-17-5-3",name:"Lunar Pebbletoad Elder",family:"Pebbletoad",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"energy",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"frill",energy:0.2},
      next:["form-17-6-0", "form-17-6-1", "form-17-6-2", "form-17-6-3"],
      desc:"The lunar path of the Pebbletoad at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-17-6-0",name:"Verdant Pebbletoad Transcendent",family:"Pebbletoad",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"curiosity",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"frill",curiosity:0.23},
      next:[],
      desc:"The verdant path of the Pebbletoad at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-17-6-1",name:"Ember Pebbletoad Transcendent",family:"Pebbletoad",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"satiety",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"frill",satiety:0.23},
      next:[],
      desc:"The ember path of the Pebbletoad at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-17-6-2",name:"Tidal Pebbletoad Transcendent",family:"Pebbletoad",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"energy",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"frill",energy:0.23},
      next:[],
      desc:"The tidal path of the Pebbletoad at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-17-6-3",name:"Lunar Pebbletoad Transcendent",family:"Pebbletoad",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"mood",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"frill",mood:0.23},
      next:[],
      desc:"The lunar path of the Pebbletoad at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-18-0-0",name:"Verdant Starwhale Egg",family:"Starwhale",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"intelligence",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-18-1-0", "form-18-1-1", "form-18-1-2", "form-18-1-3"],
      desc:"The verdant path of the Starwhale at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-18-0-1",name:"Ember Starwhale Egg",family:"Starwhale",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"strength",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",strength:0.05},
      next:["form-18-1-0", "form-18-1-1", "form-18-1-2", "form-18-1-3"],
      desc:"The ember path of the Starwhale at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-18-0-2",name:"Tidal Starwhale Egg",family:"Starwhale",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"agility",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",agility:0.05},
      next:["form-18-1-0", "form-18-1-1", "form-18-1-2", "form-18-1-3"],
      desc:"The tidal path of the Starwhale at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-18-0-3",name:"Lunar Starwhale Egg",family:"Starwhale",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"creativity",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",creativity:0.05},
      next:["form-18-1-0", "form-18-1-1", "form-18-1-2", "form-18-1-3"],
      desc:"The lunar path of the Starwhale at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-18-1-0",name:"Verdant Starwhale Hatchling",family:"Starwhale",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"strength",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"fins",strength:0.08},
      next:["form-18-2-0", "form-18-2-1", "form-18-2-2", "form-18-2-3"],
      desc:"The verdant path of the Starwhale at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-18-1-1",name:"Ember Starwhale Hatchling",family:"Starwhale",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"agility",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"fins",agility:0.08},
      next:["form-18-2-0", "form-18-2-1", "form-18-2-2", "form-18-2-3"],
      desc:"The ember path of the Starwhale at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-18-1-2",name:"Tidal Starwhale Hatchling",family:"Starwhale",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"creativity",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"fins",creativity:0.08},
      next:["form-18-2-0", "form-18-2-1", "form-18-2-2", "form-18-2-3"],
      desc:"The tidal path of the Starwhale at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-18-1-3",name:"Lunar Starwhale Hatchling",family:"Starwhale",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"discipline",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"fins",discipline:0.08},
      next:["form-18-2-0", "form-18-2-1", "form-18-2-2", "form-18-2-3"],
      desc:"The lunar path of the Starwhale at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-18-2-0",name:"Verdant Starwhale Juvenile",family:"Starwhale",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"agility",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"fins",agility:0.11},
      next:["form-18-3-0", "form-18-3-1", "form-18-3-2", "form-18-3-3"],
      desc:"The verdant path of the Starwhale at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-18-2-1",name:"Ember Starwhale Juvenile",family:"Starwhale",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"creativity",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"fins",creativity:0.11},
      next:["form-18-3-0", "form-18-3-1", "form-18-3-2", "form-18-3-3"],
      desc:"The ember path of the Starwhale at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-18-2-2",name:"Tidal Starwhale Juvenile",family:"Starwhale",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"discipline",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"fins",discipline:0.11},
      next:["form-18-3-0", "form-18-3-1", "form-18-3-2", "form-18-3-3"],
      desc:"The tidal path of the Starwhale at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-18-2-3",name:"Lunar Starwhale Juvenile",family:"Starwhale",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"curiosity",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"fins",curiosity:0.11},
      next:["form-18-3-0", "form-18-3-1", "form-18-3-2", "form-18-3-3"],
      desc:"The lunar path of the Starwhale at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-18-3-0",name:"Verdant Starwhale Adolescent",family:"Starwhale",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"creativity",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"fins",creativity:0.14},
      next:["form-18-4-0", "form-18-4-1", "form-18-4-2", "form-18-4-3"],
      desc:"The verdant path of the Starwhale at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-18-3-1",name:"Ember Starwhale Adolescent",family:"Starwhale",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"discipline",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"fins",discipline:0.14},
      next:["form-18-4-0", "form-18-4-1", "form-18-4-2", "form-18-4-3"],
      desc:"The ember path of the Starwhale at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-18-3-2",name:"Tidal Starwhale Adolescent",family:"Starwhale",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"curiosity",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"fins",curiosity:0.14},
      next:["form-18-4-0", "form-18-4-1", "form-18-4-2", "form-18-4-3"],
      desc:"The tidal path of the Starwhale at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-18-3-3",name:"Lunar Starwhale Adolescent",family:"Starwhale",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"satiety",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"fins",satiety:0.14},
      next:["form-18-4-0", "form-18-4-1", "form-18-4-2", "form-18-4-3"],
      desc:"The lunar path of the Starwhale at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-18-4-0",name:"Verdant Starwhale Adult",family:"Starwhale",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"discipline",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"fins",discipline:0.17},
      next:["form-18-5-0", "form-18-5-1", "form-18-5-2", "form-18-5-3"],
      desc:"The verdant path of the Starwhale at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-18-4-1",name:"Ember Starwhale Adult",family:"Starwhale",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"curiosity",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"fins",curiosity:0.17},
      next:["form-18-5-0", "form-18-5-1", "form-18-5-2", "form-18-5-3"],
      desc:"The ember path of the Starwhale at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-18-4-2",name:"Tidal Starwhale Adult",family:"Starwhale",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"satiety",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"fins",satiety:0.17},
      next:["form-18-5-0", "form-18-5-1", "form-18-5-2", "form-18-5-3"],
      desc:"The tidal path of the Starwhale at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-18-4-3",name:"Lunar Starwhale Adult",family:"Starwhale",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"energy",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"fins",energy:0.17},
      next:["form-18-5-0", "form-18-5-1", "form-18-5-2", "form-18-5-3"],
      desc:"The lunar path of the Starwhale at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-18-5-0",name:"Verdant Starwhale Elder",family:"Starwhale",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"curiosity",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"fins",curiosity:0.2},
      next:["form-18-6-0", "form-18-6-1", "form-18-6-2", "form-18-6-3"],
      desc:"The verdant path of the Starwhale at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-18-5-1",name:"Ember Starwhale Elder",family:"Starwhale",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"satiety",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"fins",satiety:0.2},
      next:["form-18-6-0", "form-18-6-1", "form-18-6-2", "form-18-6-3"],
      desc:"The ember path of the Starwhale at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-18-5-2",name:"Tidal Starwhale Elder",family:"Starwhale",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"energy",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"fins",energy:0.2},
      next:["form-18-6-0", "form-18-6-1", "form-18-6-2", "form-18-6-3"],
      desc:"The tidal path of the Starwhale at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-18-5-3",name:"Lunar Starwhale Elder",family:"Starwhale",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"mood",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"fins",mood:0.2},
      next:["form-18-6-0", "form-18-6-1", "form-18-6-2", "form-18-6-3"],
      desc:"The lunar path of the Starwhale at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-18-6-0",name:"Verdant Starwhale Transcendent",family:"Starwhale",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"satiety",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"fins",satiety:0.23},
      next:[],
      desc:"The verdant path of the Starwhale at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-18-6-1",name:"Ember Starwhale Transcendent",family:"Starwhale",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"energy",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"fins",energy:0.23},
      next:[],
      desc:"The ember path of the Starwhale at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-18-6-2",name:"Tidal Starwhale Transcendent",family:"Starwhale",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"mood",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"fins",mood:0.23},
      next:[],
      desc:"The tidal path of the Starwhale at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-18-6-3",name:"Lunar Starwhale Transcendent",family:"Starwhale",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"health",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"fins",health:0.23},
      next:[],
      desc:"The lunar path of the Starwhale at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-19-0-0",name:"Verdant Ferndeer Egg",family:"Ferndeer",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"strength",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",strength:0.05},
      next:["form-19-1-0", "form-19-1-1", "form-19-1-2", "form-19-1-3"],
      desc:"The verdant path of the Ferndeer at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-19-0-1",name:"Ember Ferndeer Egg",family:"Ferndeer",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"agility",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",agility:0.05},
      next:["form-19-1-0", "form-19-1-1", "form-19-1-2", "form-19-1-3"],
      desc:"The ember path of the Ferndeer at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-19-0-2",name:"Tidal Ferndeer Egg",family:"Ferndeer",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"creativity",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-19-1-0", "form-19-1-1", "form-19-1-2", "form-19-1-3"],
      desc:"The tidal path of the Ferndeer at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-19-0-3",name:"Lunar Ferndeer Egg",family:"Ferndeer",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"discipline",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",discipline:0.05},
      next:["form-19-1-0", "form-19-1-1", "form-19-1-2", "form-19-1-3"],
      desc:"The lunar path of the Ferndeer at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-19-1-0",name:"Verdant Ferndeer Hatchling",family:"Ferndeer",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"agility",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"antlers",agility:0.08},
      next:["form-19-2-0", "form-19-2-1", "form-19-2-2", "form-19-2-3"],
      desc:"The verdant path of the Ferndeer at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-19-1-1",name:"Ember Ferndeer Hatchling",family:"Ferndeer",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"creativity",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"antlers",creativity:0.08},
      next:["form-19-2-0", "form-19-2-1", "form-19-2-2", "form-19-2-3"],
      desc:"The ember path of the Ferndeer at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-19-1-2",name:"Tidal Ferndeer Hatchling",family:"Ferndeer",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"discipline",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"antlers",discipline:0.08},
      next:["form-19-2-0", "form-19-2-1", "form-19-2-2", "form-19-2-3"],
      desc:"The tidal path of the Ferndeer at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-19-1-3",name:"Lunar Ferndeer Hatchling",family:"Ferndeer",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"curiosity",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"antlers",curiosity:0.08},
      next:["form-19-2-0", "form-19-2-1", "form-19-2-2", "form-19-2-3"],
      desc:"The lunar path of the Ferndeer at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-19-2-0",name:"Verdant Ferndeer Juvenile",family:"Ferndeer",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"creativity",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"antlers",creativity:0.11},
      next:["form-19-3-0", "form-19-3-1", "form-19-3-2", "form-19-3-3"],
      desc:"The verdant path of the Ferndeer at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-19-2-1",name:"Ember Ferndeer Juvenile",family:"Ferndeer",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"discipline",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"antlers",discipline:0.11},
      next:["form-19-3-0", "form-19-3-1", "form-19-3-2", "form-19-3-3"],
      desc:"The ember path of the Ferndeer at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-19-2-2",name:"Tidal Ferndeer Juvenile",family:"Ferndeer",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"curiosity",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"antlers",curiosity:0.11},
      next:["form-19-3-0", "form-19-3-1", "form-19-3-2", "form-19-3-3"],
      desc:"The tidal path of the Ferndeer at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-19-2-3",name:"Lunar Ferndeer Juvenile",family:"Ferndeer",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"satiety",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"antlers",satiety:0.11},
      next:["form-19-3-0", "form-19-3-1", "form-19-3-2", "form-19-3-3"],
      desc:"The lunar path of the Ferndeer at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-19-3-0",name:"Verdant Ferndeer Adolescent",family:"Ferndeer",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"discipline",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"antlers",discipline:0.14},
      next:["form-19-4-0", "form-19-4-1", "form-19-4-2", "form-19-4-3"],
      desc:"The verdant path of the Ferndeer at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-19-3-1",name:"Ember Ferndeer Adolescent",family:"Ferndeer",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"curiosity",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"antlers",curiosity:0.14},
      next:["form-19-4-0", "form-19-4-1", "form-19-4-2", "form-19-4-3"],
      desc:"The ember path of the Ferndeer at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-19-3-2",name:"Tidal Ferndeer Adolescent",family:"Ferndeer",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"satiety",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"antlers",satiety:0.14},
      next:["form-19-4-0", "form-19-4-1", "form-19-4-2", "form-19-4-3"],
      desc:"The tidal path of the Ferndeer at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-19-3-3",name:"Lunar Ferndeer Adolescent",family:"Ferndeer",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"energy",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"antlers",energy:0.14},
      next:["form-19-4-0", "form-19-4-1", "form-19-4-2", "form-19-4-3"],
      desc:"The lunar path of the Ferndeer at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-19-4-0",name:"Verdant Ferndeer Adult",family:"Ferndeer",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"curiosity",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"antlers",curiosity:0.17},
      next:["form-19-5-0", "form-19-5-1", "form-19-5-2", "form-19-5-3"],
      desc:"The verdant path of the Ferndeer at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-19-4-1",name:"Ember Ferndeer Adult",family:"Ferndeer",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"satiety",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"antlers",satiety:0.17},
      next:["form-19-5-0", "form-19-5-1", "form-19-5-2", "form-19-5-3"],
      desc:"The ember path of the Ferndeer at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-19-4-2",name:"Tidal Ferndeer Adult",family:"Ferndeer",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"energy",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"antlers",energy:0.17},
      next:["form-19-5-0", "form-19-5-1", "form-19-5-2", "form-19-5-3"],
      desc:"The tidal path of the Ferndeer at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-19-4-3",name:"Lunar Ferndeer Adult",family:"Ferndeer",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"mood",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"antlers",mood:0.17},
      next:["form-19-5-0", "form-19-5-1", "form-19-5-2", "form-19-5-3"],
      desc:"The lunar path of the Ferndeer at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-19-5-0",name:"Verdant Ferndeer Elder",family:"Ferndeer",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"satiety",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"antlers",satiety:0.2},
      next:["form-19-6-0", "form-19-6-1", "form-19-6-2", "form-19-6-3"],
      desc:"The verdant path of the Ferndeer at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-19-5-1",name:"Ember Ferndeer Elder",family:"Ferndeer",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"energy",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"antlers",energy:0.2},
      next:["form-19-6-0", "form-19-6-1", "form-19-6-2", "form-19-6-3"],
      desc:"The ember path of the Ferndeer at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-19-5-2",name:"Tidal Ferndeer Elder",family:"Ferndeer",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"mood",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"antlers",mood:0.2},
      next:["form-19-6-0", "form-19-6-1", "form-19-6-2", "form-19-6-3"],
      desc:"The tidal path of the Ferndeer at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-19-5-3",name:"Lunar Ferndeer Elder",family:"Ferndeer",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"health",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"antlers",health:0.2},
      next:["form-19-6-0", "form-19-6-1", "form-19-6-2", "form-19-6-3"],
      desc:"The lunar path of the Ferndeer at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-19-6-0",name:"Verdant Ferndeer Transcendent",family:"Ferndeer",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"energy",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"antlers",energy:0.23},
      next:[],
      desc:"The verdant path of the Ferndeer at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-19-6-1",name:"Ember Ferndeer Transcendent",family:"Ferndeer",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"mood",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"antlers",mood:0.23},
      next:[],
      desc:"The ember path of the Ferndeer at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-19-6-2",name:"Tidal Ferndeer Transcendent",family:"Ferndeer",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"health",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"antlers",health:0.23},
      next:[],
      desc:"The tidal path of the Ferndeer at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-19-6-3",name:"Lunar Ferndeer Transcendent",family:"Ferndeer",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"hygiene",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"antlers",hygiene:0.23},
      next:[],
      desc:"The lunar path of the Ferndeer at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-20-0-0",name:"Verdant Copperbee Egg",family:"Copperbee",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"agility",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",agility:0.05},
      next:["form-20-1-0", "form-20-1-1", "form-20-1-2", "form-20-1-3"],
      desc:"The verdant path of the Copperbee at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-20-0-1",name:"Ember Copperbee Egg",family:"Copperbee",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"creativity",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-20-1-0", "form-20-1-1", "form-20-1-2", "form-20-1-3"],
      desc:"The ember path of the Copperbee at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-20-0-2",name:"Tidal Copperbee Egg",family:"Copperbee",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"discipline",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-20-1-0", "form-20-1-1", "form-20-1-2", "form-20-1-3"],
      desc:"The tidal path of the Copperbee at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-20-0-3",name:"Lunar Copperbee Egg",family:"Copperbee",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"curiosity",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",curiosity:0.05},
      next:["form-20-1-0", "form-20-1-1", "form-20-1-2", "form-20-1-3"],
      desc:"The lunar path of the Copperbee at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-20-1-0",name:"Verdant Copperbee Hatchling",family:"Copperbee",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"creativity",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"antennae",creativity:0.08},
      next:["form-20-2-0", "form-20-2-1", "form-20-2-2", "form-20-2-3"],
      desc:"The verdant path of the Copperbee at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-20-1-1",name:"Ember Copperbee Hatchling",family:"Copperbee",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"discipline",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"antennae",discipline:0.08},
      next:["form-20-2-0", "form-20-2-1", "form-20-2-2", "form-20-2-3"],
      desc:"The ember path of the Copperbee at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-20-1-2",name:"Tidal Copperbee Hatchling",family:"Copperbee",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"curiosity",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"antennae",curiosity:0.08},
      next:["form-20-2-0", "form-20-2-1", "form-20-2-2", "form-20-2-3"],
      desc:"The tidal path of the Copperbee at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-20-1-3",name:"Lunar Copperbee Hatchling",family:"Copperbee",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"satiety",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"antennae",satiety:0.08},
      next:["form-20-2-0", "form-20-2-1", "form-20-2-2", "form-20-2-3"],
      desc:"The lunar path of the Copperbee at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-20-2-0",name:"Verdant Copperbee Juvenile",family:"Copperbee",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"discipline",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"antennae",discipline:0.11},
      next:["form-20-3-0", "form-20-3-1", "form-20-3-2", "form-20-3-3"],
      desc:"The verdant path of the Copperbee at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-20-2-1",name:"Ember Copperbee Juvenile",family:"Copperbee",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"curiosity",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"antennae",curiosity:0.11},
      next:["form-20-3-0", "form-20-3-1", "form-20-3-2", "form-20-3-3"],
      desc:"The ember path of the Copperbee at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-20-2-2",name:"Tidal Copperbee Juvenile",family:"Copperbee",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"satiety",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"antennae",satiety:0.11},
      next:["form-20-3-0", "form-20-3-1", "form-20-3-2", "form-20-3-3"],
      desc:"The tidal path of the Copperbee at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-20-2-3",name:"Lunar Copperbee Juvenile",family:"Copperbee",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"energy",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"antennae",energy:0.11},
      next:["form-20-3-0", "form-20-3-1", "form-20-3-2", "form-20-3-3"],
      desc:"The lunar path of the Copperbee at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-20-3-0",name:"Verdant Copperbee Adolescent",family:"Copperbee",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"curiosity",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"antennae",curiosity:0.14},
      next:["form-20-4-0", "form-20-4-1", "form-20-4-2", "form-20-4-3"],
      desc:"The verdant path of the Copperbee at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-20-3-1",name:"Ember Copperbee Adolescent",family:"Copperbee",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"satiety",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"antennae",satiety:0.14},
      next:["form-20-4-0", "form-20-4-1", "form-20-4-2", "form-20-4-3"],
      desc:"The ember path of the Copperbee at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-20-3-2",name:"Tidal Copperbee Adolescent",family:"Copperbee",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"energy",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"antennae",energy:0.14},
      next:["form-20-4-0", "form-20-4-1", "form-20-4-2", "form-20-4-3"],
      desc:"The tidal path of the Copperbee at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-20-3-3",name:"Lunar Copperbee Adolescent",family:"Copperbee",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"mood",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"antennae",mood:0.14},
      next:["form-20-4-0", "form-20-4-1", "form-20-4-2", "form-20-4-3"],
      desc:"The lunar path of the Copperbee at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-20-4-0",name:"Verdant Copperbee Adult",family:"Copperbee",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"satiety",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"antennae",satiety:0.17},
      next:["form-20-5-0", "form-20-5-1", "form-20-5-2", "form-20-5-3"],
      desc:"The verdant path of the Copperbee at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-20-4-1",name:"Ember Copperbee Adult",family:"Copperbee",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"energy",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"antennae",energy:0.17},
      next:["form-20-5-0", "form-20-5-1", "form-20-5-2", "form-20-5-3"],
      desc:"The ember path of the Copperbee at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-20-4-2",name:"Tidal Copperbee Adult",family:"Copperbee",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"mood",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"antennae",mood:0.17},
      next:["form-20-5-0", "form-20-5-1", "form-20-5-2", "form-20-5-3"],
      desc:"The tidal path of the Copperbee at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-20-4-3",name:"Lunar Copperbee Adult",family:"Copperbee",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"health",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"antennae",health:0.17},
      next:["form-20-5-0", "form-20-5-1", "form-20-5-2", "form-20-5-3"],
      desc:"The lunar path of the Copperbee at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-20-5-0",name:"Verdant Copperbee Elder",family:"Copperbee",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"energy",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"antennae",energy:0.2},
      next:["form-20-6-0", "form-20-6-1", "form-20-6-2", "form-20-6-3"],
      desc:"The verdant path of the Copperbee at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-20-5-1",name:"Ember Copperbee Elder",family:"Copperbee",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"mood",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"antennae",mood:0.2},
      next:["form-20-6-0", "form-20-6-1", "form-20-6-2", "form-20-6-3"],
      desc:"The ember path of the Copperbee at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-20-5-2",name:"Tidal Copperbee Elder",family:"Copperbee",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"health",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"antennae",health:0.2},
      next:["form-20-6-0", "form-20-6-1", "form-20-6-2", "form-20-6-3"],
      desc:"The tidal path of the Copperbee at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-20-5-3",name:"Lunar Copperbee Elder",family:"Copperbee",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"hygiene",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"antennae",hygiene:0.2},
      next:["form-20-6-0", "form-20-6-1", "form-20-6-2", "form-20-6-3"],
      desc:"The lunar path of the Copperbee at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-20-6-0",name:"Verdant Copperbee Transcendent",family:"Copperbee",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"mood",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"antennae",mood:0.23},
      next:[],
      desc:"The verdant path of the Copperbee at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-20-6-1",name:"Ember Copperbee Transcendent",family:"Copperbee",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"health",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"antennae",health:0.23},
      next:[],
      desc:"The ember path of the Copperbee at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-20-6-2",name:"Tidal Copperbee Transcendent",family:"Copperbee",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"hygiene",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"antennae",hygiene:0.23},
      next:[],
      desc:"The tidal path of the Copperbee at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-20-6-3",name:"Lunar Copperbee Transcendent",family:"Copperbee",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"bond",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"antennae",bond:0.23},
      next:[],
      desc:"The lunar path of the Copperbee at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-21-0-0",name:"Verdant Shadowlynx Egg",family:"Shadowlynx",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"creativity",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-21-1-0", "form-21-1-1", "form-21-1-2", "form-21-1-3"],
      desc:"The verdant path of the Shadowlynx at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-21-0-1",name:"Ember Shadowlynx Egg",family:"Shadowlynx",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"discipline",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-21-1-0", "form-21-1-1", "form-21-1-2", "form-21-1-3"],
      desc:"The ember path of the Shadowlynx at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-21-0-2",name:"Tidal Shadowlynx Egg",family:"Shadowlynx",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"curiosity",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-21-1-0", "form-21-1-1", "form-21-1-2", "form-21-1-3"],
      desc:"The tidal path of the Shadowlynx at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-21-0-3",name:"Lunar Shadowlynx Egg",family:"Shadowlynx",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"satiety",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",satiety:0.05},
      next:["form-21-1-0", "form-21-1-1", "form-21-1-2", "form-21-1-3"],
      desc:"The lunar path of the Shadowlynx at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-21-1-0",name:"Verdant Shadowlynx Hatchling",family:"Shadowlynx",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"discipline",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",discipline:0.08},
      next:["form-21-2-0", "form-21-2-1", "form-21-2-2", "form-21-2-3"],
      desc:"The verdant path of the Shadowlynx at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-21-1-1",name:"Ember Shadowlynx Hatchling",family:"Shadowlynx",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"curiosity",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",curiosity:0.08},
      next:["form-21-2-0", "form-21-2-1", "form-21-2-2", "form-21-2-3"],
      desc:"The ember path of the Shadowlynx at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-21-1-2",name:"Tidal Shadowlynx Hatchling",family:"Shadowlynx",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"satiety",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",satiety:0.08},
      next:["form-21-2-0", "form-21-2-1", "form-21-2-2", "form-21-2-3"],
      desc:"The tidal path of the Shadowlynx at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-21-1-3",name:"Lunar Shadowlynx Hatchling",family:"Shadowlynx",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"energy",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",energy:0.08},
      next:["form-21-2-0", "form-21-2-1", "form-21-2-2", "form-21-2-3"],
      desc:"The lunar path of the Shadowlynx at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-21-2-0",name:"Verdant Shadowlynx Juvenile",family:"Shadowlynx",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"curiosity",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",curiosity:0.11},
      next:["form-21-3-0", "form-21-3-1", "form-21-3-2", "form-21-3-3"],
      desc:"The verdant path of the Shadowlynx at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-21-2-1",name:"Ember Shadowlynx Juvenile",family:"Shadowlynx",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"satiety",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",satiety:0.11},
      next:["form-21-3-0", "form-21-3-1", "form-21-3-2", "form-21-3-3"],
      desc:"The ember path of the Shadowlynx at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-21-2-2",name:"Tidal Shadowlynx Juvenile",family:"Shadowlynx",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"energy",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",energy:0.11},
      next:["form-21-3-0", "form-21-3-1", "form-21-3-2", "form-21-3-3"],
      desc:"The tidal path of the Shadowlynx at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-21-2-3",name:"Lunar Shadowlynx Juvenile",family:"Shadowlynx",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"mood",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",mood:0.11},
      next:["form-21-3-0", "form-21-3-1", "form-21-3-2", "form-21-3-3"],
      desc:"The lunar path of the Shadowlynx at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-21-3-0",name:"Verdant Shadowlynx Adolescent",family:"Shadowlynx",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"satiety",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",satiety:0.14},
      next:["form-21-4-0", "form-21-4-1", "form-21-4-2", "form-21-4-3"],
      desc:"The verdant path of the Shadowlynx at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-21-3-1",name:"Ember Shadowlynx Adolescent",family:"Shadowlynx",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"energy",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",energy:0.14},
      next:["form-21-4-0", "form-21-4-1", "form-21-4-2", "form-21-4-3"],
      desc:"The ember path of the Shadowlynx at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-21-3-2",name:"Tidal Shadowlynx Adolescent",family:"Shadowlynx",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"mood",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",mood:0.14},
      next:["form-21-4-0", "form-21-4-1", "form-21-4-2", "form-21-4-3"],
      desc:"The tidal path of the Shadowlynx at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-21-3-3",name:"Lunar Shadowlynx Adolescent",family:"Shadowlynx",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"health",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",health:0.14},
      next:["form-21-4-0", "form-21-4-1", "form-21-4-2", "form-21-4-3"],
      desc:"The lunar path of the Shadowlynx at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-21-4-0",name:"Verdant Shadowlynx Adult",family:"Shadowlynx",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"energy",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",energy:0.17},
      next:["form-21-5-0", "form-21-5-1", "form-21-5-2", "form-21-5-3"],
      desc:"The verdant path of the Shadowlynx at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-21-4-1",name:"Ember Shadowlynx Adult",family:"Shadowlynx",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"mood",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",mood:0.17},
      next:["form-21-5-0", "form-21-5-1", "form-21-5-2", "form-21-5-3"],
      desc:"The ember path of the Shadowlynx at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-21-4-2",name:"Tidal Shadowlynx Adult",family:"Shadowlynx",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"health",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",health:0.17},
      next:["form-21-5-0", "form-21-5-1", "form-21-5-2", "form-21-5-3"],
      desc:"The tidal path of the Shadowlynx at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-21-4-3",name:"Lunar Shadowlynx Adult",family:"Shadowlynx",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"hygiene",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",hygiene:0.17},
      next:["form-21-5-0", "form-21-5-1", "form-21-5-2", "form-21-5-3"],
      desc:"The lunar path of the Shadowlynx at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-21-5-0",name:"Verdant Shadowlynx Elder",family:"Shadowlynx",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"mood",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",mood:0.2},
      next:["form-21-6-0", "form-21-6-1", "form-21-6-2", "form-21-6-3"],
      desc:"The verdant path of the Shadowlynx at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-21-5-1",name:"Ember Shadowlynx Elder",family:"Shadowlynx",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"health",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",health:0.2},
      next:["form-21-6-0", "form-21-6-1", "form-21-6-2", "form-21-6-3"],
      desc:"The ember path of the Shadowlynx at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-21-5-2",name:"Tidal Shadowlynx Elder",family:"Shadowlynx",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"hygiene",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",hygiene:0.2},
      next:["form-21-6-0", "form-21-6-1", "form-21-6-2", "form-21-6-3"],
      desc:"The tidal path of the Shadowlynx at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-21-5-3",name:"Lunar Shadowlynx Elder",family:"Shadowlynx",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"bond",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",bond:0.2},
      next:["form-21-6-0", "form-21-6-1", "form-21-6-2", "form-21-6-3"],
      desc:"The lunar path of the Shadowlynx at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-21-6-0",name:"Verdant Shadowlynx Transcendent",family:"Shadowlynx",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"health",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",health:0.23},
      next:[],
      desc:"The verdant path of the Shadowlynx at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-21-6-1",name:"Ember Shadowlynx Transcendent",family:"Shadowlynx",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"hygiene",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",hygiene:0.23},
      next:[],
      desc:"The ember path of the Shadowlynx at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-21-6-2",name:"Tidal Shadowlynx Transcendent",family:"Shadowlynx",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"bond",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",bond:0.23},
      next:[],
      desc:"The tidal path of the Shadowlynx at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-21-6-3",name:"Lunar Shadowlynx Transcendent",family:"Shadowlynx",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"intelligence",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",intelligence:0.23},
      next:[],
      desc:"The lunar path of the Shadowlynx at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-22-0-0",name:"Verdant Pearlturtle Egg",family:"Pearlturtle",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"discipline",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-22-1-0", "form-22-1-1", "form-22-1-2", "form-22-1-3"],
      desc:"The verdant path of the Pearlturtle at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-22-0-1",name:"Ember Pearlturtle Egg",family:"Pearlturtle",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"curiosity",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-22-1-0", "form-22-1-1", "form-22-1-2", "form-22-1-3"],
      desc:"The ember path of the Pearlturtle at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-22-0-2",name:"Tidal Pearlturtle Egg",family:"Pearlturtle",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"satiety",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-22-1-0", "form-22-1-1", "form-22-1-2", "form-22-1-3"],
      desc:"The tidal path of the Pearlturtle at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-22-0-3",name:"Lunar Pearlturtle Egg",family:"Pearlturtle",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"energy",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",energy:0.05},
      next:["form-22-1-0", "form-22-1-1", "form-22-1-2", "form-22-1-3"],
      desc:"The lunar path of the Pearlturtle at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-22-1-0",name:"Verdant Pearlturtle Hatchling",family:"Pearlturtle",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"curiosity",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"crest",curiosity:0.08},
      next:["form-22-2-0", "form-22-2-1", "form-22-2-2", "form-22-2-3"],
      desc:"The verdant path of the Pearlturtle at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-22-1-1",name:"Ember Pearlturtle Hatchling",family:"Pearlturtle",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"satiety",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"crest",satiety:0.08},
      next:["form-22-2-0", "form-22-2-1", "form-22-2-2", "form-22-2-3"],
      desc:"The ember path of the Pearlturtle at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-22-1-2",name:"Tidal Pearlturtle Hatchling",family:"Pearlturtle",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"energy",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"crest",energy:0.08},
      next:["form-22-2-0", "form-22-2-1", "form-22-2-2", "form-22-2-3"],
      desc:"The tidal path of the Pearlturtle at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-22-1-3",name:"Lunar Pearlturtle Hatchling",family:"Pearlturtle",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"mood",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"crest",mood:0.08},
      next:["form-22-2-0", "form-22-2-1", "form-22-2-2", "form-22-2-3"],
      desc:"The lunar path of the Pearlturtle at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-22-2-0",name:"Verdant Pearlturtle Juvenile",family:"Pearlturtle",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"satiety",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"crest",satiety:0.11},
      next:["form-22-3-0", "form-22-3-1", "form-22-3-2", "form-22-3-3"],
      desc:"The verdant path of the Pearlturtle at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-22-2-1",name:"Ember Pearlturtle Juvenile",family:"Pearlturtle",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"energy",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"crest",energy:0.11},
      next:["form-22-3-0", "form-22-3-1", "form-22-3-2", "form-22-3-3"],
      desc:"The ember path of the Pearlturtle at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-22-2-2",name:"Tidal Pearlturtle Juvenile",family:"Pearlturtle",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"mood",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"crest",mood:0.11},
      next:["form-22-3-0", "form-22-3-1", "form-22-3-2", "form-22-3-3"],
      desc:"The tidal path of the Pearlturtle at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-22-2-3",name:"Lunar Pearlturtle Juvenile",family:"Pearlturtle",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"health",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"crest",health:0.11},
      next:["form-22-3-0", "form-22-3-1", "form-22-3-2", "form-22-3-3"],
      desc:"The lunar path of the Pearlturtle at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-22-3-0",name:"Verdant Pearlturtle Adolescent",family:"Pearlturtle",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"energy",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"crest",energy:0.14},
      next:["form-22-4-0", "form-22-4-1", "form-22-4-2", "form-22-4-3"],
      desc:"The verdant path of the Pearlturtle at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-22-3-1",name:"Ember Pearlturtle Adolescent",family:"Pearlturtle",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"mood",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"crest",mood:0.14},
      next:["form-22-4-0", "form-22-4-1", "form-22-4-2", "form-22-4-3"],
      desc:"The ember path of the Pearlturtle at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-22-3-2",name:"Tidal Pearlturtle Adolescent",family:"Pearlturtle",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"health",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"crest",health:0.14},
      next:["form-22-4-0", "form-22-4-1", "form-22-4-2", "form-22-4-3"],
      desc:"The tidal path of the Pearlturtle at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-22-3-3",name:"Lunar Pearlturtle Adolescent",family:"Pearlturtle",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"hygiene",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"crest",hygiene:0.14},
      next:["form-22-4-0", "form-22-4-1", "form-22-4-2", "form-22-4-3"],
      desc:"The lunar path of the Pearlturtle at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-22-4-0",name:"Verdant Pearlturtle Adult",family:"Pearlturtle",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"mood",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"crest",mood:0.17},
      next:["form-22-5-0", "form-22-5-1", "form-22-5-2", "form-22-5-3"],
      desc:"The verdant path of the Pearlturtle at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-22-4-1",name:"Ember Pearlturtle Adult",family:"Pearlturtle",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"health",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"crest",health:0.17},
      next:["form-22-5-0", "form-22-5-1", "form-22-5-2", "form-22-5-3"],
      desc:"The ember path of the Pearlturtle at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-22-4-2",name:"Tidal Pearlturtle Adult",family:"Pearlturtle",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"hygiene",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"crest",hygiene:0.17},
      next:["form-22-5-0", "form-22-5-1", "form-22-5-2", "form-22-5-3"],
      desc:"The tidal path of the Pearlturtle at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-22-4-3",name:"Lunar Pearlturtle Adult",family:"Pearlturtle",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"bond",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"crest",bond:0.17},
      next:["form-22-5-0", "form-22-5-1", "form-22-5-2", "form-22-5-3"],
      desc:"The lunar path of the Pearlturtle at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-22-5-0",name:"Verdant Pearlturtle Elder",family:"Pearlturtle",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"health",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"crest",health:0.2},
      next:["form-22-6-0", "form-22-6-1", "form-22-6-2", "form-22-6-3"],
      desc:"The verdant path of the Pearlturtle at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-22-5-1",name:"Ember Pearlturtle Elder",family:"Pearlturtle",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"hygiene",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"crest",hygiene:0.2},
      next:["form-22-6-0", "form-22-6-1", "form-22-6-2", "form-22-6-3"],
      desc:"The ember path of the Pearlturtle at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-22-5-2",name:"Tidal Pearlturtle Elder",family:"Pearlturtle",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"bond",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"crest",bond:0.2},
      next:["form-22-6-0", "form-22-6-1", "form-22-6-2", "form-22-6-3"],
      desc:"The tidal path of the Pearlturtle at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-22-5-3",name:"Lunar Pearlturtle Elder",family:"Pearlturtle",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"intelligence",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"crest",intelligence:0.2},
      next:["form-22-6-0", "form-22-6-1", "form-22-6-2", "form-22-6-3"],
      desc:"The lunar path of the Pearlturtle at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-22-6-0",name:"Verdant Pearlturtle Transcendent",family:"Pearlturtle",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"hygiene",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"crest",hygiene:0.23},
      next:[],
      desc:"The verdant path of the Pearlturtle at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-22-6-1",name:"Ember Pearlturtle Transcendent",family:"Pearlturtle",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"bond",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"crest",bond:0.23},
      next:[],
      desc:"The ember path of the Pearlturtle at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-22-6-2",name:"Tidal Pearlturtle Transcendent",family:"Pearlturtle",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"intelligence",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"crest",intelligence:0.23},
      next:[],
      desc:"The tidal path of the Pearlturtle at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-22-6-3",name:"Lunar Pearlturtle Transcendent",family:"Pearlturtle",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"strength",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"crest",strength:0.23},
      next:[],
      desc:"The lunar path of the Pearlturtle at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-23-0-0",name:"Verdant Windferret Egg",family:"Windferret",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"curiosity",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-23-1-0", "form-23-1-1", "form-23-1-2", "form-23-1-3"],
      desc:"The verdant path of the Windferret at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-23-0-1",name:"Ember Windferret Egg",family:"Windferret",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"satiety",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-23-1-0", "form-23-1-1", "form-23-1-2", "form-23-1-3"],
      desc:"The ember path of the Windferret at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-23-0-2",name:"Tidal Windferret Egg",family:"Windferret",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"energy",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",energy:0.05},
      next:["form-23-1-0", "form-23-1-1", "form-23-1-2", "form-23-1-3"],
      desc:"The tidal path of the Windferret at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-23-0-3",name:"Lunar Windferret Egg",family:"Windferret",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"mood",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",mood:0.05},
      next:["form-23-1-0", "form-23-1-1", "form-23-1-2", "form-23-1-3"],
      desc:"The lunar path of the Windferret at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-23-1-0",name:"Verdant Windferret Hatchling",family:"Windferret",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"satiety",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"whiskers",satiety:0.08},
      next:["form-23-2-0", "form-23-2-1", "form-23-2-2", "form-23-2-3"],
      desc:"The verdant path of the Windferret at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-23-1-1",name:"Ember Windferret Hatchling",family:"Windferret",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"energy",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"whiskers",energy:0.08},
      next:["form-23-2-0", "form-23-2-1", "form-23-2-2", "form-23-2-3"],
      desc:"The ember path of the Windferret at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-23-1-2",name:"Tidal Windferret Hatchling",family:"Windferret",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"mood",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"whiskers",mood:0.08},
      next:["form-23-2-0", "form-23-2-1", "form-23-2-2", "form-23-2-3"],
      desc:"The tidal path of the Windferret at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-23-1-3",name:"Lunar Windferret Hatchling",family:"Windferret",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"health",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"whiskers",health:0.08},
      next:["form-23-2-0", "form-23-2-1", "form-23-2-2", "form-23-2-3"],
      desc:"The lunar path of the Windferret at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-23-2-0",name:"Verdant Windferret Juvenile",family:"Windferret",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"energy",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"whiskers",energy:0.11},
      next:["form-23-3-0", "form-23-3-1", "form-23-3-2", "form-23-3-3"],
      desc:"The verdant path of the Windferret at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-23-2-1",name:"Ember Windferret Juvenile",family:"Windferret",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"mood",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"whiskers",mood:0.11},
      next:["form-23-3-0", "form-23-3-1", "form-23-3-2", "form-23-3-3"],
      desc:"The ember path of the Windferret at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-23-2-2",name:"Tidal Windferret Juvenile",family:"Windferret",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"health",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"whiskers",health:0.11},
      next:["form-23-3-0", "form-23-3-1", "form-23-3-2", "form-23-3-3"],
      desc:"The tidal path of the Windferret at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-23-2-3",name:"Lunar Windferret Juvenile",family:"Windferret",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"hygiene",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"whiskers",hygiene:0.11},
      next:["form-23-3-0", "form-23-3-1", "form-23-3-2", "form-23-3-3"],
      desc:"The lunar path of the Windferret at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-23-3-0",name:"Verdant Windferret Adolescent",family:"Windferret",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"mood",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"whiskers",mood:0.14},
      next:["form-23-4-0", "form-23-4-1", "form-23-4-2", "form-23-4-3"],
      desc:"The verdant path of the Windferret at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-23-3-1",name:"Ember Windferret Adolescent",family:"Windferret",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"health",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"whiskers",health:0.14},
      next:["form-23-4-0", "form-23-4-1", "form-23-4-2", "form-23-4-3"],
      desc:"The ember path of the Windferret at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-23-3-2",name:"Tidal Windferret Adolescent",family:"Windferret",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"hygiene",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"whiskers",hygiene:0.14},
      next:["form-23-4-0", "form-23-4-1", "form-23-4-2", "form-23-4-3"],
      desc:"The tidal path of the Windferret at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-23-3-3",name:"Lunar Windferret Adolescent",family:"Windferret",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"bond",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"whiskers",bond:0.14},
      next:["form-23-4-0", "form-23-4-1", "form-23-4-2", "form-23-4-3"],
      desc:"The lunar path of the Windferret at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-23-4-0",name:"Verdant Windferret Adult",family:"Windferret",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"health",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"whiskers",health:0.17},
      next:["form-23-5-0", "form-23-5-1", "form-23-5-2", "form-23-5-3"],
      desc:"The verdant path of the Windferret at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-23-4-1",name:"Ember Windferret Adult",family:"Windferret",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"hygiene",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"whiskers",hygiene:0.17},
      next:["form-23-5-0", "form-23-5-1", "form-23-5-2", "form-23-5-3"],
      desc:"The ember path of the Windferret at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-23-4-2",name:"Tidal Windferret Adult",family:"Windferret",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"bond",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"whiskers",bond:0.17},
      next:["form-23-5-0", "form-23-5-1", "form-23-5-2", "form-23-5-3"],
      desc:"The tidal path of the Windferret at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-23-4-3",name:"Lunar Windferret Adult",family:"Windferret",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"intelligence",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"whiskers",intelligence:0.17},
      next:["form-23-5-0", "form-23-5-1", "form-23-5-2", "form-23-5-3"],
      desc:"The lunar path of the Windferret at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-23-5-0",name:"Verdant Windferret Elder",family:"Windferret",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"hygiene",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"whiskers",hygiene:0.2},
      next:["form-23-6-0", "form-23-6-1", "form-23-6-2", "form-23-6-3"],
      desc:"The verdant path of the Windferret at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-23-5-1",name:"Ember Windferret Elder",family:"Windferret",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"bond",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"whiskers",bond:0.2},
      next:["form-23-6-0", "form-23-6-1", "form-23-6-2", "form-23-6-3"],
      desc:"The ember path of the Windferret at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-23-5-2",name:"Tidal Windferret Elder",family:"Windferret",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"intelligence",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"whiskers",intelligence:0.2},
      next:["form-23-6-0", "form-23-6-1", "form-23-6-2", "form-23-6-3"],
      desc:"The tidal path of the Windferret at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-23-5-3",name:"Lunar Windferret Elder",family:"Windferret",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"strength",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"whiskers",strength:0.2},
      next:["form-23-6-0", "form-23-6-1", "form-23-6-2", "form-23-6-3"],
      desc:"The lunar path of the Windferret at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-23-6-0",name:"Verdant Windferret Transcendent",family:"Windferret",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"bond",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"whiskers",bond:0.23},
      next:[],
      desc:"The verdant path of the Windferret at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-23-6-1",name:"Ember Windferret Transcendent",family:"Windferret",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"intelligence",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"whiskers",intelligence:0.23},
      next:[],
      desc:"The ember path of the Windferret at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-23-6-2",name:"Tidal Windferret Transcendent",family:"Windferret",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"strength",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"whiskers",strength:0.23},
      next:[],
      desc:"The tidal path of the Windferret at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-23-6-3",name:"Lunar Windferret Transcendent",family:"Windferret",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"agility",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"whiskers",agility:0.23},
      next:[],
      desc:"The lunar path of the Windferret at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-24-0-0",name:"Verdant Magmacrab Egg",family:"Magmacrab",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"satiety",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-24-1-0", "form-24-1-1", "form-24-1-2", "form-24-1-3"],
      desc:"The verdant path of the Magmacrab at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-24-0-1",name:"Ember Magmacrab Egg",family:"Magmacrab",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"energy",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",energy:0.05},
      next:["form-24-1-0", "form-24-1-1", "form-24-1-2", "form-24-1-3"],
      desc:"The ember path of the Magmacrab at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-24-0-2",name:"Tidal Magmacrab Egg",family:"Magmacrab",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"mood",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",mood:0.05},
      next:["form-24-1-0", "form-24-1-1", "form-24-1-2", "form-24-1-3"],
      desc:"The tidal path of the Magmacrab at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-24-0-3",name:"Lunar Magmacrab Egg",family:"Magmacrab",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"health",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",health:0.05},
      next:["form-24-1-0", "form-24-1-1", "form-24-1-2", "form-24-1-3"],
      desc:"The lunar path of the Magmacrab at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-24-1-0",name:"Verdant Magmacrab Hatchling",family:"Magmacrab",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"energy",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"spines",energy:0.08},
      next:["form-24-2-0", "form-24-2-1", "form-24-2-2", "form-24-2-3"],
      desc:"The verdant path of the Magmacrab at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-24-1-1",name:"Ember Magmacrab Hatchling",family:"Magmacrab",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"mood",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"spines",mood:0.08},
      next:["form-24-2-0", "form-24-2-1", "form-24-2-2", "form-24-2-3"],
      desc:"The ember path of the Magmacrab at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-24-1-2",name:"Tidal Magmacrab Hatchling",family:"Magmacrab",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"health",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"spines",health:0.08},
      next:["form-24-2-0", "form-24-2-1", "form-24-2-2", "form-24-2-3"],
      desc:"The tidal path of the Magmacrab at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-24-1-3",name:"Lunar Magmacrab Hatchling",family:"Magmacrab",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"hygiene",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"spines",hygiene:0.08},
      next:["form-24-2-0", "form-24-2-1", "form-24-2-2", "form-24-2-3"],
      desc:"The lunar path of the Magmacrab at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-24-2-0",name:"Verdant Magmacrab Juvenile",family:"Magmacrab",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"mood",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"spines",mood:0.11},
      next:["form-24-3-0", "form-24-3-1", "form-24-3-2", "form-24-3-3"],
      desc:"The verdant path of the Magmacrab at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-24-2-1",name:"Ember Magmacrab Juvenile",family:"Magmacrab",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"health",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"spines",health:0.11},
      next:["form-24-3-0", "form-24-3-1", "form-24-3-2", "form-24-3-3"],
      desc:"The ember path of the Magmacrab at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-24-2-2",name:"Tidal Magmacrab Juvenile",family:"Magmacrab",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"hygiene",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"spines",hygiene:0.11},
      next:["form-24-3-0", "form-24-3-1", "form-24-3-2", "form-24-3-3"],
      desc:"The tidal path of the Magmacrab at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-24-2-3",name:"Lunar Magmacrab Juvenile",family:"Magmacrab",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"bond",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"spines",bond:0.11},
      next:["form-24-3-0", "form-24-3-1", "form-24-3-2", "form-24-3-3"],
      desc:"The lunar path of the Magmacrab at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-24-3-0",name:"Verdant Magmacrab Adolescent",family:"Magmacrab",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"health",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"spines",health:0.14},
      next:["form-24-4-0", "form-24-4-1", "form-24-4-2", "form-24-4-3"],
      desc:"The verdant path of the Magmacrab at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-24-3-1",name:"Ember Magmacrab Adolescent",family:"Magmacrab",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"hygiene",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"spines",hygiene:0.14},
      next:["form-24-4-0", "form-24-4-1", "form-24-4-2", "form-24-4-3"],
      desc:"The ember path of the Magmacrab at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-24-3-2",name:"Tidal Magmacrab Adolescent",family:"Magmacrab",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"bond",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"spines",bond:0.14},
      next:["form-24-4-0", "form-24-4-1", "form-24-4-2", "form-24-4-3"],
      desc:"The tidal path of the Magmacrab at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-24-3-3",name:"Lunar Magmacrab Adolescent",family:"Magmacrab",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"intelligence",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"spines",intelligence:0.14},
      next:["form-24-4-0", "form-24-4-1", "form-24-4-2", "form-24-4-3"],
      desc:"The lunar path of the Magmacrab at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-24-4-0",name:"Verdant Magmacrab Adult",family:"Magmacrab",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"hygiene",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"spines",hygiene:0.17},
      next:["form-24-5-0", "form-24-5-1", "form-24-5-2", "form-24-5-3"],
      desc:"The verdant path of the Magmacrab at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-24-4-1",name:"Ember Magmacrab Adult",family:"Magmacrab",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"bond",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"spines",bond:0.17},
      next:["form-24-5-0", "form-24-5-1", "form-24-5-2", "form-24-5-3"],
      desc:"The ember path of the Magmacrab at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-24-4-2",name:"Tidal Magmacrab Adult",family:"Magmacrab",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"intelligence",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"spines",intelligence:0.17},
      next:["form-24-5-0", "form-24-5-1", "form-24-5-2", "form-24-5-3"],
      desc:"The tidal path of the Magmacrab at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-24-4-3",name:"Lunar Magmacrab Adult",family:"Magmacrab",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"strength",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"spines",strength:0.17},
      next:["form-24-5-0", "form-24-5-1", "form-24-5-2", "form-24-5-3"],
      desc:"The lunar path of the Magmacrab at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-24-5-0",name:"Verdant Magmacrab Elder",family:"Magmacrab",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"bond",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"spines",bond:0.2},
      next:["form-24-6-0", "form-24-6-1", "form-24-6-2", "form-24-6-3"],
      desc:"The verdant path of the Magmacrab at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-24-5-1",name:"Ember Magmacrab Elder",family:"Magmacrab",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"intelligence",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"spines",intelligence:0.2},
      next:["form-24-6-0", "form-24-6-1", "form-24-6-2", "form-24-6-3"],
      desc:"The ember path of the Magmacrab at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-24-5-2",name:"Tidal Magmacrab Elder",family:"Magmacrab",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"strength",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"spines",strength:0.2},
      next:["form-24-6-0", "form-24-6-1", "form-24-6-2", "form-24-6-3"],
      desc:"The tidal path of the Magmacrab at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-24-5-3",name:"Lunar Magmacrab Elder",family:"Magmacrab",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"agility",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"spines",agility:0.2},
      next:["form-24-6-0", "form-24-6-1", "form-24-6-2", "form-24-6-3"],
      desc:"The lunar path of the Magmacrab at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-24-6-0",name:"Verdant Magmacrab Transcendent",family:"Magmacrab",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"intelligence",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"spines",intelligence:0.23},
      next:[],
      desc:"The verdant path of the Magmacrab at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-24-6-1",name:"Ember Magmacrab Transcendent",family:"Magmacrab",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"strength",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"spines",strength:0.23},
      next:[],
      desc:"The ember path of the Magmacrab at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-24-6-2",name:"Tidal Magmacrab Transcendent",family:"Magmacrab",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"agility",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"spines",agility:0.23},
      next:[],
      desc:"The tidal path of the Magmacrab at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-24-6-3",name:"Lunar Magmacrab Transcendent",family:"Magmacrab",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"creativity",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"spines",creativity:0.23},
      next:[],
      desc:"The lunar path of the Magmacrab at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-25-0-0",name:"Verdant Cloudsheep Egg",family:"Cloudsheep",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"energy",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",energy:0.05},
      next:["form-25-1-0", "form-25-1-1", "form-25-1-2", "form-25-1-3"],
      desc:"The verdant path of the Cloudsheep at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-25-0-1",name:"Ember Cloudsheep Egg",family:"Cloudsheep",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"mood",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",mood:0.05},
      next:["form-25-1-0", "form-25-1-1", "form-25-1-2", "form-25-1-3"],
      desc:"The ember path of the Cloudsheep at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-25-0-2",name:"Tidal Cloudsheep Egg",family:"Cloudsheep",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"health",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",health:0.05},
      next:["form-25-1-0", "form-25-1-1", "form-25-1-2", "form-25-1-3"],
      desc:"The tidal path of the Cloudsheep at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-25-0-3",name:"Lunar Cloudsheep Egg",family:"Cloudsheep",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"hygiene",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",hygiene:0.05},
      next:["form-25-1-0", "form-25-1-1", "form-25-1-2", "form-25-1-3"],
      desc:"The lunar path of the Cloudsheep at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-25-1-0",name:"Verdant Cloudsheep Hatchling",family:"Cloudsheep",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"mood",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"horns",mood:0.08},
      next:["form-25-2-0", "form-25-2-1", "form-25-2-2", "form-25-2-3"],
      desc:"The verdant path of the Cloudsheep at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-25-1-1",name:"Ember Cloudsheep Hatchling",family:"Cloudsheep",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"health",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"horns",health:0.08},
      next:["form-25-2-0", "form-25-2-1", "form-25-2-2", "form-25-2-3"],
      desc:"The ember path of the Cloudsheep at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-25-1-2",name:"Tidal Cloudsheep Hatchling",family:"Cloudsheep",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"hygiene",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"horns",hygiene:0.08},
      next:["form-25-2-0", "form-25-2-1", "form-25-2-2", "form-25-2-3"],
      desc:"The tidal path of the Cloudsheep at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-25-1-3",name:"Lunar Cloudsheep Hatchling",family:"Cloudsheep",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"bond",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"horns",bond:0.08},
      next:["form-25-2-0", "form-25-2-1", "form-25-2-2", "form-25-2-3"],
      desc:"The lunar path of the Cloudsheep at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-25-2-0",name:"Verdant Cloudsheep Juvenile",family:"Cloudsheep",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"health",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"horns",health:0.11},
      next:["form-25-3-0", "form-25-3-1", "form-25-3-2", "form-25-3-3"],
      desc:"The verdant path of the Cloudsheep at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-25-2-1",name:"Ember Cloudsheep Juvenile",family:"Cloudsheep",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"hygiene",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"horns",hygiene:0.11},
      next:["form-25-3-0", "form-25-3-1", "form-25-3-2", "form-25-3-3"],
      desc:"The ember path of the Cloudsheep at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-25-2-2",name:"Tidal Cloudsheep Juvenile",family:"Cloudsheep",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"bond",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"horns",bond:0.11},
      next:["form-25-3-0", "form-25-3-1", "form-25-3-2", "form-25-3-3"],
      desc:"The tidal path of the Cloudsheep at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-25-2-3",name:"Lunar Cloudsheep Juvenile",family:"Cloudsheep",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"intelligence",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"horns",intelligence:0.11},
      next:["form-25-3-0", "form-25-3-1", "form-25-3-2", "form-25-3-3"],
      desc:"The lunar path of the Cloudsheep at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-25-3-0",name:"Verdant Cloudsheep Adolescent",family:"Cloudsheep",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"hygiene",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"horns",hygiene:0.14},
      next:["form-25-4-0", "form-25-4-1", "form-25-4-2", "form-25-4-3"],
      desc:"The verdant path of the Cloudsheep at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-25-3-1",name:"Ember Cloudsheep Adolescent",family:"Cloudsheep",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"bond",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"horns",bond:0.14},
      next:["form-25-4-0", "form-25-4-1", "form-25-4-2", "form-25-4-3"],
      desc:"The ember path of the Cloudsheep at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-25-3-2",name:"Tidal Cloudsheep Adolescent",family:"Cloudsheep",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"intelligence",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"horns",intelligence:0.14},
      next:["form-25-4-0", "form-25-4-1", "form-25-4-2", "form-25-4-3"],
      desc:"The tidal path of the Cloudsheep at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-25-3-3",name:"Lunar Cloudsheep Adolescent",family:"Cloudsheep",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"strength",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"horns",strength:0.14},
      next:["form-25-4-0", "form-25-4-1", "form-25-4-2", "form-25-4-3"],
      desc:"The lunar path of the Cloudsheep at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-25-4-0",name:"Verdant Cloudsheep Adult",family:"Cloudsheep",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"bond",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"horns",bond:0.17},
      next:["form-25-5-0", "form-25-5-1", "form-25-5-2", "form-25-5-3"],
      desc:"The verdant path of the Cloudsheep at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-25-4-1",name:"Ember Cloudsheep Adult",family:"Cloudsheep",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"intelligence",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"horns",intelligence:0.17},
      next:["form-25-5-0", "form-25-5-1", "form-25-5-2", "form-25-5-3"],
      desc:"The ember path of the Cloudsheep at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-25-4-2",name:"Tidal Cloudsheep Adult",family:"Cloudsheep",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"strength",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"horns",strength:0.17},
      next:["form-25-5-0", "form-25-5-1", "form-25-5-2", "form-25-5-3"],
      desc:"The tidal path of the Cloudsheep at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-25-4-3",name:"Lunar Cloudsheep Adult",family:"Cloudsheep",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"agility",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"horns",agility:0.17},
      next:["form-25-5-0", "form-25-5-1", "form-25-5-2", "form-25-5-3"],
      desc:"The lunar path of the Cloudsheep at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-25-5-0",name:"Verdant Cloudsheep Elder",family:"Cloudsheep",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"intelligence",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"horns",intelligence:0.2},
      next:["form-25-6-0", "form-25-6-1", "form-25-6-2", "form-25-6-3"],
      desc:"The verdant path of the Cloudsheep at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-25-5-1",name:"Ember Cloudsheep Elder",family:"Cloudsheep",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"strength",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"horns",strength:0.2},
      next:["form-25-6-0", "form-25-6-1", "form-25-6-2", "form-25-6-3"],
      desc:"The ember path of the Cloudsheep at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-25-5-2",name:"Tidal Cloudsheep Elder",family:"Cloudsheep",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"agility",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"horns",agility:0.2},
      next:["form-25-6-0", "form-25-6-1", "form-25-6-2", "form-25-6-3"],
      desc:"The tidal path of the Cloudsheep at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-25-5-3",name:"Lunar Cloudsheep Elder",family:"Cloudsheep",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"creativity",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"horns",creativity:0.2},
      next:["form-25-6-0", "form-25-6-1", "form-25-6-2", "form-25-6-3"],
      desc:"The lunar path of the Cloudsheep at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-25-6-0",name:"Verdant Cloudsheep Transcendent",family:"Cloudsheep",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"strength",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"horns",strength:0.23},
      next:[],
      desc:"The verdant path of the Cloudsheep at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-25-6-1",name:"Ember Cloudsheep Transcendent",family:"Cloudsheep",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"agility",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"horns",agility:0.23},
      next:[],
      desc:"The ember path of the Cloudsheep at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-25-6-2",name:"Tidal Cloudsheep Transcendent",family:"Cloudsheep",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"creativity",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"horns",creativity:0.23},
      next:[],
      desc:"The tidal path of the Cloudsheep at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-25-6-3",name:"Lunar Cloudsheep Transcendent",family:"Cloudsheep",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"discipline",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"horns",discipline:0.23},
      next:[],
      desc:"The lunar path of the Cloudsheep at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-26-0-0",name:"Verdant Voidbat Egg",family:"Voidbat",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"mood",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",mood:0.05},
      next:["form-26-1-0", "form-26-1-1", "form-26-1-2", "form-26-1-3"],
      desc:"The verdant path of the Voidbat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-26-0-1",name:"Ember Voidbat Egg",family:"Voidbat",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"health",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",health:0.05},
      next:["form-26-1-0", "form-26-1-1", "form-26-1-2", "form-26-1-3"],
      desc:"The ember path of the Voidbat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-26-0-2",name:"Tidal Voidbat Egg",family:"Voidbat",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"hygiene",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-26-1-0", "form-26-1-1", "form-26-1-2", "form-26-1-3"],
      desc:"The tidal path of the Voidbat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-26-0-3",name:"Lunar Voidbat Egg",family:"Voidbat",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"bond",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",bond:0.05},
      next:["form-26-1-0", "form-26-1-1", "form-26-1-2", "form-26-1-3"],
      desc:"The lunar path of the Voidbat at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-26-1-0",name:"Verdant Voidbat Hatchling",family:"Voidbat",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"health",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"wings",health:0.08},
      next:["form-26-2-0", "form-26-2-1", "form-26-2-2", "form-26-2-3"],
      desc:"The verdant path of the Voidbat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-26-1-1",name:"Ember Voidbat Hatchling",family:"Voidbat",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"hygiene",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"wings",hygiene:0.08},
      next:["form-26-2-0", "form-26-2-1", "form-26-2-2", "form-26-2-3"],
      desc:"The ember path of the Voidbat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-26-1-2",name:"Tidal Voidbat Hatchling",family:"Voidbat",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"bond",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"wings",bond:0.08},
      next:["form-26-2-0", "form-26-2-1", "form-26-2-2", "form-26-2-3"],
      desc:"The tidal path of the Voidbat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-26-1-3",name:"Lunar Voidbat Hatchling",family:"Voidbat",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"intelligence",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"wings",intelligence:0.08},
      next:["form-26-2-0", "form-26-2-1", "form-26-2-2", "form-26-2-3"],
      desc:"The lunar path of the Voidbat at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-26-2-0",name:"Verdant Voidbat Juvenile",family:"Voidbat",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"hygiene",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"wings",hygiene:0.11},
      next:["form-26-3-0", "form-26-3-1", "form-26-3-2", "form-26-3-3"],
      desc:"The verdant path of the Voidbat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-26-2-1",name:"Ember Voidbat Juvenile",family:"Voidbat",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"bond",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"wings",bond:0.11},
      next:["form-26-3-0", "form-26-3-1", "form-26-3-2", "form-26-3-3"],
      desc:"The ember path of the Voidbat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-26-2-2",name:"Tidal Voidbat Juvenile",family:"Voidbat",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"intelligence",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"wings",intelligence:0.11},
      next:["form-26-3-0", "form-26-3-1", "form-26-3-2", "form-26-3-3"],
      desc:"The tidal path of the Voidbat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-26-2-3",name:"Lunar Voidbat Juvenile",family:"Voidbat",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"strength",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"wings",strength:0.11},
      next:["form-26-3-0", "form-26-3-1", "form-26-3-2", "form-26-3-3"],
      desc:"The lunar path of the Voidbat at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-26-3-0",name:"Verdant Voidbat Adolescent",family:"Voidbat",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"bond",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"wings",bond:0.14},
      next:["form-26-4-0", "form-26-4-1", "form-26-4-2", "form-26-4-3"],
      desc:"The verdant path of the Voidbat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-26-3-1",name:"Ember Voidbat Adolescent",family:"Voidbat",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"intelligence",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"wings",intelligence:0.14},
      next:["form-26-4-0", "form-26-4-1", "form-26-4-2", "form-26-4-3"],
      desc:"The ember path of the Voidbat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-26-3-2",name:"Tidal Voidbat Adolescent",family:"Voidbat",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"strength",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"wings",strength:0.14},
      next:["form-26-4-0", "form-26-4-1", "form-26-4-2", "form-26-4-3"],
      desc:"The tidal path of the Voidbat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-26-3-3",name:"Lunar Voidbat Adolescent",family:"Voidbat",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"agility",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"wings",agility:0.14},
      next:["form-26-4-0", "form-26-4-1", "form-26-4-2", "form-26-4-3"],
      desc:"The lunar path of the Voidbat at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-26-4-0",name:"Verdant Voidbat Adult",family:"Voidbat",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"intelligence",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"wings",intelligence:0.17},
      next:["form-26-5-0", "form-26-5-1", "form-26-5-2", "form-26-5-3"],
      desc:"The verdant path of the Voidbat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-26-4-1",name:"Ember Voidbat Adult",family:"Voidbat",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"strength",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"wings",strength:0.17},
      next:["form-26-5-0", "form-26-5-1", "form-26-5-2", "form-26-5-3"],
      desc:"The ember path of the Voidbat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-26-4-2",name:"Tidal Voidbat Adult",family:"Voidbat",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"agility",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"wings",agility:0.17},
      next:["form-26-5-0", "form-26-5-1", "form-26-5-2", "form-26-5-3"],
      desc:"The tidal path of the Voidbat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-26-4-3",name:"Lunar Voidbat Adult",family:"Voidbat",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"creativity",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"wings",creativity:0.17},
      next:["form-26-5-0", "form-26-5-1", "form-26-5-2", "form-26-5-3"],
      desc:"The lunar path of the Voidbat at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-26-5-0",name:"Verdant Voidbat Elder",family:"Voidbat",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"strength",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"wings",strength:0.2},
      next:["form-26-6-0", "form-26-6-1", "form-26-6-2", "form-26-6-3"],
      desc:"The verdant path of the Voidbat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-26-5-1",name:"Ember Voidbat Elder",family:"Voidbat",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"agility",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"wings",agility:0.2},
      next:["form-26-6-0", "form-26-6-1", "form-26-6-2", "form-26-6-3"],
      desc:"The ember path of the Voidbat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-26-5-2",name:"Tidal Voidbat Elder",family:"Voidbat",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"creativity",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"wings",creativity:0.2},
      next:["form-26-6-0", "form-26-6-1", "form-26-6-2", "form-26-6-3"],
      desc:"The tidal path of the Voidbat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-26-5-3",name:"Lunar Voidbat Elder",family:"Voidbat",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"discipline",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"wings",discipline:0.2},
      next:["form-26-6-0", "form-26-6-1", "form-26-6-2", "form-26-6-3"],
      desc:"The lunar path of the Voidbat at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-26-6-0",name:"Verdant Voidbat Transcendent",family:"Voidbat",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"agility",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"wings",agility:0.23},
      next:[],
      desc:"The verdant path of the Voidbat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-26-6-1",name:"Ember Voidbat Transcendent",family:"Voidbat",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"creativity",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"wings",creativity:0.23},
      next:[],
      desc:"The ember path of the Voidbat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-26-6-2",name:"Tidal Voidbat Transcendent",family:"Voidbat",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"discipline",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"wings",discipline:0.23},
      next:[],
      desc:"The tidal path of the Voidbat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-26-6-3",name:"Lunar Voidbat Transcendent",family:"Voidbat",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"curiosity",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"wings",curiosity:0.23},
      next:[],
      desc:"The lunar path of the Voidbat at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-27-0-0",name:"Verdant Lotusfrog Egg",family:"Lotusfrog",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"health",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",health:0.05},
      next:["form-27-1-0", "form-27-1-1", "form-27-1-2", "form-27-1-3"],
      desc:"The verdant path of the Lotusfrog at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-27-0-1",name:"Ember Lotusfrog Egg",family:"Lotusfrog",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"hygiene",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-27-1-0", "form-27-1-1", "form-27-1-2", "form-27-1-3"],
      desc:"The ember path of the Lotusfrog at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-27-0-2",name:"Tidal Lotusfrog Egg",family:"Lotusfrog",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"bond",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",bond:0.05},
      next:["form-27-1-0", "form-27-1-1", "form-27-1-2", "form-27-1-3"],
      desc:"The tidal path of the Lotusfrog at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-27-0-3",name:"Lunar Lotusfrog Egg",family:"Lotusfrog",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"intelligence",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",intelligence:0.05},
      next:["form-27-1-0", "form-27-1-1", "form-27-1-2", "form-27-1-3"],
      desc:"The lunar path of the Lotusfrog at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-27-1-0",name:"Verdant Lotusfrog Hatchling",family:"Lotusfrog",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"hygiene",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"frill",hygiene:0.08},
      next:["form-27-2-0", "form-27-2-1", "form-27-2-2", "form-27-2-3"],
      desc:"The verdant path of the Lotusfrog at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-27-1-1",name:"Ember Lotusfrog Hatchling",family:"Lotusfrog",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"bond",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"frill",bond:0.08},
      next:["form-27-2-0", "form-27-2-1", "form-27-2-2", "form-27-2-3"],
      desc:"The ember path of the Lotusfrog at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-27-1-2",name:"Tidal Lotusfrog Hatchling",family:"Lotusfrog",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"intelligence",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"frill",intelligence:0.08},
      next:["form-27-2-0", "form-27-2-1", "form-27-2-2", "form-27-2-3"],
      desc:"The tidal path of the Lotusfrog at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-27-1-3",name:"Lunar Lotusfrog Hatchling",family:"Lotusfrog",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"strength",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"frill",strength:0.08},
      next:["form-27-2-0", "form-27-2-1", "form-27-2-2", "form-27-2-3"],
      desc:"The lunar path of the Lotusfrog at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-27-2-0",name:"Verdant Lotusfrog Juvenile",family:"Lotusfrog",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"bond",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"frill",bond:0.11},
      next:["form-27-3-0", "form-27-3-1", "form-27-3-2", "form-27-3-3"],
      desc:"The verdant path of the Lotusfrog at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-27-2-1",name:"Ember Lotusfrog Juvenile",family:"Lotusfrog",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"intelligence",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"frill",intelligence:0.11},
      next:["form-27-3-0", "form-27-3-1", "form-27-3-2", "form-27-3-3"],
      desc:"The ember path of the Lotusfrog at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-27-2-2",name:"Tidal Lotusfrog Juvenile",family:"Lotusfrog",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"strength",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"frill",strength:0.11},
      next:["form-27-3-0", "form-27-3-1", "form-27-3-2", "form-27-3-3"],
      desc:"The tidal path of the Lotusfrog at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-27-2-3",name:"Lunar Lotusfrog Juvenile",family:"Lotusfrog",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"agility",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"frill",agility:0.11},
      next:["form-27-3-0", "form-27-3-1", "form-27-3-2", "form-27-3-3"],
      desc:"The lunar path of the Lotusfrog at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-27-3-0",name:"Verdant Lotusfrog Adolescent",family:"Lotusfrog",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"intelligence",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"frill",intelligence:0.14},
      next:["form-27-4-0", "form-27-4-1", "form-27-4-2", "form-27-4-3"],
      desc:"The verdant path of the Lotusfrog at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-27-3-1",name:"Ember Lotusfrog Adolescent",family:"Lotusfrog",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"strength",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"frill",strength:0.14},
      next:["form-27-4-0", "form-27-4-1", "form-27-4-2", "form-27-4-3"],
      desc:"The ember path of the Lotusfrog at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-27-3-2",name:"Tidal Lotusfrog Adolescent",family:"Lotusfrog",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"agility",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"frill",agility:0.14},
      next:["form-27-4-0", "form-27-4-1", "form-27-4-2", "form-27-4-3"],
      desc:"The tidal path of the Lotusfrog at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-27-3-3",name:"Lunar Lotusfrog Adolescent",family:"Lotusfrog",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"creativity",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"frill",creativity:0.14},
      next:["form-27-4-0", "form-27-4-1", "form-27-4-2", "form-27-4-3"],
      desc:"The lunar path of the Lotusfrog at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-27-4-0",name:"Verdant Lotusfrog Adult",family:"Lotusfrog",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"strength",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"frill",strength:0.17},
      next:["form-27-5-0", "form-27-5-1", "form-27-5-2", "form-27-5-3"],
      desc:"The verdant path of the Lotusfrog at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-27-4-1",name:"Ember Lotusfrog Adult",family:"Lotusfrog",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"agility",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"frill",agility:0.17},
      next:["form-27-5-0", "form-27-5-1", "form-27-5-2", "form-27-5-3"],
      desc:"The ember path of the Lotusfrog at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-27-4-2",name:"Tidal Lotusfrog Adult",family:"Lotusfrog",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"creativity",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"frill",creativity:0.17},
      next:["form-27-5-0", "form-27-5-1", "form-27-5-2", "form-27-5-3"],
      desc:"The tidal path of the Lotusfrog at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-27-4-3",name:"Lunar Lotusfrog Adult",family:"Lotusfrog",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"discipline",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"frill",discipline:0.17},
      next:["form-27-5-0", "form-27-5-1", "form-27-5-2", "form-27-5-3"],
      desc:"The lunar path of the Lotusfrog at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-27-5-0",name:"Verdant Lotusfrog Elder",family:"Lotusfrog",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"agility",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"frill",agility:0.2},
      next:["form-27-6-0", "form-27-6-1", "form-27-6-2", "form-27-6-3"],
      desc:"The verdant path of the Lotusfrog at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-27-5-1",name:"Ember Lotusfrog Elder",family:"Lotusfrog",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"creativity",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"frill",creativity:0.2},
      next:["form-27-6-0", "form-27-6-1", "form-27-6-2", "form-27-6-3"],
      desc:"The ember path of the Lotusfrog at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-27-5-2",name:"Tidal Lotusfrog Elder",family:"Lotusfrog",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"discipline",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"frill",discipline:0.2},
      next:["form-27-6-0", "form-27-6-1", "form-27-6-2", "form-27-6-3"],
      desc:"The tidal path of the Lotusfrog at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-27-5-3",name:"Lunar Lotusfrog Elder",family:"Lotusfrog",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"curiosity",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"frill",curiosity:0.2},
      next:["form-27-6-0", "form-27-6-1", "form-27-6-2", "form-27-6-3"],
      desc:"The lunar path of the Lotusfrog at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-27-6-0",name:"Verdant Lotusfrog Transcendent",family:"Lotusfrog",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"creativity",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"frill",creativity:0.23},
      next:[],
      desc:"The verdant path of the Lotusfrog at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-27-6-1",name:"Ember Lotusfrog Transcendent",family:"Lotusfrog",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"discipline",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"frill",discipline:0.23},
      next:[],
      desc:"The ember path of the Lotusfrog at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-27-6-2",name:"Tidal Lotusfrog Transcendent",family:"Lotusfrog",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"curiosity",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"frill",curiosity:0.23},
      next:[],
      desc:"The tidal path of the Lotusfrog at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-27-6-3",name:"Lunar Lotusfrog Transcendent",family:"Lotusfrog",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"satiety",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"frill",satiety:0.23},
      next:[],
      desc:"The lunar path of the Lotusfrog at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-28-0-0",name:"Verdant Goldenmole Egg",family:"Goldenmole",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"hygiene",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",hygiene:0.05},
      next:["form-28-1-0", "form-28-1-1", "form-28-1-2", "form-28-1-3"],
      desc:"The verdant path of the Goldenmole at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-28-0-1",name:"Ember Goldenmole Egg",family:"Goldenmole",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"bond",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",bond:0.05},
      next:["form-28-1-0", "form-28-1-1", "form-28-1-2", "form-28-1-3"],
      desc:"The ember path of the Goldenmole at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-28-0-2",name:"Tidal Goldenmole Egg",family:"Goldenmole",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"intelligence",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-28-1-0", "form-28-1-1", "form-28-1-2", "form-28-1-3"],
      desc:"The tidal path of the Goldenmole at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-28-0-3",name:"Lunar Goldenmole Egg",family:"Goldenmole",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"strength",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",strength:0.05},
      next:["form-28-1-0", "form-28-1-1", "form-28-1-2", "form-28-1-3"],
      desc:"The lunar path of the Goldenmole at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-28-1-0",name:"Verdant Goldenmole Hatchling",family:"Goldenmole",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"bond",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"whiskers",bond:0.08},
      next:["form-28-2-0", "form-28-2-1", "form-28-2-2", "form-28-2-3"],
      desc:"The verdant path of the Goldenmole at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-28-1-1",name:"Ember Goldenmole Hatchling",family:"Goldenmole",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"intelligence",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"whiskers",intelligence:0.08},
      next:["form-28-2-0", "form-28-2-1", "form-28-2-2", "form-28-2-3"],
      desc:"The ember path of the Goldenmole at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-28-1-2",name:"Tidal Goldenmole Hatchling",family:"Goldenmole",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"strength",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"whiskers",strength:0.08},
      next:["form-28-2-0", "form-28-2-1", "form-28-2-2", "form-28-2-3"],
      desc:"The tidal path of the Goldenmole at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-28-1-3",name:"Lunar Goldenmole Hatchling",family:"Goldenmole",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"agility",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"whiskers",agility:0.08},
      next:["form-28-2-0", "form-28-2-1", "form-28-2-2", "form-28-2-3"],
      desc:"The lunar path of the Goldenmole at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-28-2-0",name:"Verdant Goldenmole Juvenile",family:"Goldenmole",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"intelligence",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"whiskers",intelligence:0.11},
      next:["form-28-3-0", "form-28-3-1", "form-28-3-2", "form-28-3-3"],
      desc:"The verdant path of the Goldenmole at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-28-2-1",name:"Ember Goldenmole Juvenile",family:"Goldenmole",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"strength",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"whiskers",strength:0.11},
      next:["form-28-3-0", "form-28-3-1", "form-28-3-2", "form-28-3-3"],
      desc:"The ember path of the Goldenmole at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-28-2-2",name:"Tidal Goldenmole Juvenile",family:"Goldenmole",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"agility",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"whiskers",agility:0.11},
      next:["form-28-3-0", "form-28-3-1", "form-28-3-2", "form-28-3-3"],
      desc:"The tidal path of the Goldenmole at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-28-2-3",name:"Lunar Goldenmole Juvenile",family:"Goldenmole",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"creativity",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"whiskers",creativity:0.11},
      next:["form-28-3-0", "form-28-3-1", "form-28-3-2", "form-28-3-3"],
      desc:"The lunar path of the Goldenmole at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-28-3-0",name:"Verdant Goldenmole Adolescent",family:"Goldenmole",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"strength",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"whiskers",strength:0.14},
      next:["form-28-4-0", "form-28-4-1", "form-28-4-2", "form-28-4-3"],
      desc:"The verdant path of the Goldenmole at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-28-3-1",name:"Ember Goldenmole Adolescent",family:"Goldenmole",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"agility",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"whiskers",agility:0.14},
      next:["form-28-4-0", "form-28-4-1", "form-28-4-2", "form-28-4-3"],
      desc:"The ember path of the Goldenmole at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-28-3-2",name:"Tidal Goldenmole Adolescent",family:"Goldenmole",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"creativity",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"whiskers",creativity:0.14},
      next:["form-28-4-0", "form-28-4-1", "form-28-4-2", "form-28-4-3"],
      desc:"The tidal path of the Goldenmole at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-28-3-3",name:"Lunar Goldenmole Adolescent",family:"Goldenmole",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"discipline",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"whiskers",discipline:0.14},
      next:["form-28-4-0", "form-28-4-1", "form-28-4-2", "form-28-4-3"],
      desc:"The lunar path of the Goldenmole at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-28-4-0",name:"Verdant Goldenmole Adult",family:"Goldenmole",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"agility",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"whiskers",agility:0.17},
      next:["form-28-5-0", "form-28-5-1", "form-28-5-2", "form-28-5-3"],
      desc:"The verdant path of the Goldenmole at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-28-4-1",name:"Ember Goldenmole Adult",family:"Goldenmole",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"creativity",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"whiskers",creativity:0.17},
      next:["form-28-5-0", "form-28-5-1", "form-28-5-2", "form-28-5-3"],
      desc:"The ember path of the Goldenmole at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-28-4-2",name:"Tidal Goldenmole Adult",family:"Goldenmole",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"discipline",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"whiskers",discipline:0.17},
      next:["form-28-5-0", "form-28-5-1", "form-28-5-2", "form-28-5-3"],
      desc:"The tidal path of the Goldenmole at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-28-4-3",name:"Lunar Goldenmole Adult",family:"Goldenmole",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"curiosity",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"whiskers",curiosity:0.17},
      next:["form-28-5-0", "form-28-5-1", "form-28-5-2", "form-28-5-3"],
      desc:"The lunar path of the Goldenmole at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-28-5-0",name:"Verdant Goldenmole Elder",family:"Goldenmole",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"creativity",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"whiskers",creativity:0.2},
      next:["form-28-6-0", "form-28-6-1", "form-28-6-2", "form-28-6-3"],
      desc:"The verdant path of the Goldenmole at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-28-5-1",name:"Ember Goldenmole Elder",family:"Goldenmole",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"discipline",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"whiskers",discipline:0.2},
      next:["form-28-6-0", "form-28-6-1", "form-28-6-2", "form-28-6-3"],
      desc:"The ember path of the Goldenmole at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-28-5-2",name:"Tidal Goldenmole Elder",family:"Goldenmole",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"curiosity",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"whiskers",curiosity:0.2},
      next:["form-28-6-0", "form-28-6-1", "form-28-6-2", "form-28-6-3"],
      desc:"The tidal path of the Goldenmole at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-28-5-3",name:"Lunar Goldenmole Elder",family:"Goldenmole",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"satiety",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"whiskers",satiety:0.2},
      next:["form-28-6-0", "form-28-6-1", "form-28-6-2", "form-28-6-3"],
      desc:"The lunar path of the Goldenmole at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-28-6-0",name:"Verdant Goldenmole Transcendent",family:"Goldenmole",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"discipline",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"whiskers",discipline:0.23},
      next:[],
      desc:"The verdant path of the Goldenmole at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-28-6-1",name:"Ember Goldenmole Transcendent",family:"Goldenmole",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"curiosity",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"whiskers",curiosity:0.23},
      next:[],
      desc:"The ember path of the Goldenmole at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-28-6-2",name:"Tidal Goldenmole Transcendent",family:"Goldenmole",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"satiety",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"whiskers",satiety:0.23},
      next:[],
      desc:"The tidal path of the Goldenmole at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-28-6-3",name:"Lunar Goldenmole Transcendent",family:"Goldenmole",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"energy",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"whiskers",energy:0.23},
      next:[],
      desc:"The lunar path of the Goldenmole at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-29-0-0",name:"Verdant Tidalhorse Egg",family:"Tidalhorse",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"bond",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",bond:0.05},
      next:["form-29-1-0", "form-29-1-1", "form-29-1-2", "form-29-1-3"],
      desc:"The verdant path of the Tidalhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-29-0-1",name:"Ember Tidalhorse Egg",family:"Tidalhorse",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"intelligence",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-29-1-0", "form-29-1-1", "form-29-1-2", "form-29-1-3"],
      desc:"The ember path of the Tidalhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-29-0-2",name:"Tidal Tidalhorse Egg",family:"Tidalhorse",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"strength",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",strength:0.05},
      next:["form-29-1-0", "form-29-1-1", "form-29-1-2", "form-29-1-3"],
      desc:"The tidal path of the Tidalhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-29-0-3",name:"Lunar Tidalhorse Egg",family:"Tidalhorse",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"agility",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",agility:0.05},
      next:["form-29-1-0", "form-29-1-1", "form-29-1-2", "form-29-1-3"],
      desc:"The lunar path of the Tidalhorse at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-29-1-0",name:"Verdant Tidalhorse Hatchling",family:"Tidalhorse",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"intelligence",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"fins",intelligence:0.08},
      next:["form-29-2-0", "form-29-2-1", "form-29-2-2", "form-29-2-3"],
      desc:"The verdant path of the Tidalhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-29-1-1",name:"Ember Tidalhorse Hatchling",family:"Tidalhorse",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"strength",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"fins",strength:0.08},
      next:["form-29-2-0", "form-29-2-1", "form-29-2-2", "form-29-2-3"],
      desc:"The ember path of the Tidalhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-29-1-2",name:"Tidal Tidalhorse Hatchling",family:"Tidalhorse",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"agility",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"fins",agility:0.08},
      next:["form-29-2-0", "form-29-2-1", "form-29-2-2", "form-29-2-3"],
      desc:"The tidal path of the Tidalhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-29-1-3",name:"Lunar Tidalhorse Hatchling",family:"Tidalhorse",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"creativity",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"fins",creativity:0.08},
      next:["form-29-2-0", "form-29-2-1", "form-29-2-2", "form-29-2-3"],
      desc:"The lunar path of the Tidalhorse at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-29-2-0",name:"Verdant Tidalhorse Juvenile",family:"Tidalhorse",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"strength",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"fins",strength:0.11},
      next:["form-29-3-0", "form-29-3-1", "form-29-3-2", "form-29-3-3"],
      desc:"The verdant path of the Tidalhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-29-2-1",name:"Ember Tidalhorse Juvenile",family:"Tidalhorse",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"agility",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"fins",agility:0.11},
      next:["form-29-3-0", "form-29-3-1", "form-29-3-2", "form-29-3-3"],
      desc:"The ember path of the Tidalhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-29-2-2",name:"Tidal Tidalhorse Juvenile",family:"Tidalhorse",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"creativity",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"fins",creativity:0.11},
      next:["form-29-3-0", "form-29-3-1", "form-29-3-2", "form-29-3-3"],
      desc:"The tidal path of the Tidalhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-29-2-3",name:"Lunar Tidalhorse Juvenile",family:"Tidalhorse",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"discipline",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"fins",discipline:0.11},
      next:["form-29-3-0", "form-29-3-1", "form-29-3-2", "form-29-3-3"],
      desc:"The lunar path of the Tidalhorse at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-29-3-0",name:"Verdant Tidalhorse Adolescent",family:"Tidalhorse",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"agility",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"fins",agility:0.14},
      next:["form-29-4-0", "form-29-4-1", "form-29-4-2", "form-29-4-3"],
      desc:"The verdant path of the Tidalhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-29-3-1",name:"Ember Tidalhorse Adolescent",family:"Tidalhorse",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"creativity",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"fins",creativity:0.14},
      next:["form-29-4-0", "form-29-4-1", "form-29-4-2", "form-29-4-3"],
      desc:"The ember path of the Tidalhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-29-3-2",name:"Tidal Tidalhorse Adolescent",family:"Tidalhorse",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"discipline",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"fins",discipline:0.14},
      next:["form-29-4-0", "form-29-4-1", "form-29-4-2", "form-29-4-3"],
      desc:"The tidal path of the Tidalhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-29-3-3",name:"Lunar Tidalhorse Adolescent",family:"Tidalhorse",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"curiosity",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"fins",curiosity:0.14},
      next:["form-29-4-0", "form-29-4-1", "form-29-4-2", "form-29-4-3"],
      desc:"The lunar path of the Tidalhorse at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-29-4-0",name:"Verdant Tidalhorse Adult",family:"Tidalhorse",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"creativity",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"fins",creativity:0.17},
      next:["form-29-5-0", "form-29-5-1", "form-29-5-2", "form-29-5-3"],
      desc:"The verdant path of the Tidalhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-29-4-1",name:"Ember Tidalhorse Adult",family:"Tidalhorse",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"discipline",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"fins",discipline:0.17},
      next:["form-29-5-0", "form-29-5-1", "form-29-5-2", "form-29-5-3"],
      desc:"The ember path of the Tidalhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-29-4-2",name:"Tidal Tidalhorse Adult",family:"Tidalhorse",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"curiosity",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"fins",curiosity:0.17},
      next:["form-29-5-0", "form-29-5-1", "form-29-5-2", "form-29-5-3"],
      desc:"The tidal path of the Tidalhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-29-4-3",name:"Lunar Tidalhorse Adult",family:"Tidalhorse",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"satiety",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"fins",satiety:0.17},
      next:["form-29-5-0", "form-29-5-1", "form-29-5-2", "form-29-5-3"],
      desc:"The lunar path of the Tidalhorse at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-29-5-0",name:"Verdant Tidalhorse Elder",family:"Tidalhorse",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"discipline",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"fins",discipline:0.2},
      next:["form-29-6-0", "form-29-6-1", "form-29-6-2", "form-29-6-3"],
      desc:"The verdant path of the Tidalhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-29-5-1",name:"Ember Tidalhorse Elder",family:"Tidalhorse",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"curiosity",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"fins",curiosity:0.2},
      next:["form-29-6-0", "form-29-6-1", "form-29-6-2", "form-29-6-3"],
      desc:"The ember path of the Tidalhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-29-5-2",name:"Tidal Tidalhorse Elder",family:"Tidalhorse",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"satiety",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"fins",satiety:0.2},
      next:["form-29-6-0", "form-29-6-1", "form-29-6-2", "form-29-6-3"],
      desc:"The tidal path of the Tidalhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-29-5-3",name:"Lunar Tidalhorse Elder",family:"Tidalhorse",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"energy",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"fins",energy:0.2},
      next:["form-29-6-0", "form-29-6-1", "form-29-6-2", "form-29-6-3"],
      desc:"The lunar path of the Tidalhorse at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-29-6-0",name:"Verdant Tidalhorse Transcendent",family:"Tidalhorse",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"curiosity",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"fins",curiosity:0.23},
      next:[],
      desc:"The verdant path of the Tidalhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-29-6-1",name:"Ember Tidalhorse Transcendent",family:"Tidalhorse",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"satiety",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"fins",satiety:0.23},
      next:[],
      desc:"The ember path of the Tidalhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-29-6-2",name:"Tidal Tidalhorse Transcendent",family:"Tidalhorse",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"energy",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"fins",energy:0.23},
      next:[],
      desc:"The tidal path of the Tidalhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-29-6-3",name:"Lunar Tidalhorse Transcendent",family:"Tidalhorse",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"mood",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"fins",mood:0.23},
      next:[],
      desc:"The lunar path of the Tidalhorse at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-30-0-0",name:"Verdant Obsidianbear Egg",family:"Obsidianbear",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"intelligence",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",intelligence:0.05},
      next:["form-30-1-0", "form-30-1-1", "form-30-1-2", "form-30-1-3"],
      desc:"The verdant path of the Obsidianbear at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-30-0-1",name:"Ember Obsidianbear Egg",family:"Obsidianbear",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"strength",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",strength:0.05},
      next:["form-30-1-0", "form-30-1-1", "form-30-1-2", "form-30-1-3"],
      desc:"The ember path of the Obsidianbear at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-30-0-2",name:"Tidal Obsidianbear Egg",family:"Obsidianbear",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"agility",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",agility:0.05},
      next:["form-30-1-0", "form-30-1-1", "form-30-1-2", "form-30-1-3"],
      desc:"The tidal path of the Obsidianbear at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-30-0-3",name:"Lunar Obsidianbear Egg",family:"Obsidianbear",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"creativity",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",creativity:0.05},
      next:["form-30-1-0", "form-30-1-1", "form-30-1-2", "form-30-1-3"],
      desc:"The lunar path of the Obsidianbear at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-30-1-0",name:"Verdant Obsidianbear Hatchling",family:"Obsidianbear",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"strength",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",strength:0.08},
      next:["form-30-2-0", "form-30-2-1", "form-30-2-2", "form-30-2-3"],
      desc:"The verdant path of the Obsidianbear at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-30-1-1",name:"Ember Obsidianbear Hatchling",family:"Obsidianbear",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"agility",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",agility:0.08},
      next:["form-30-2-0", "form-30-2-1", "form-30-2-2", "form-30-2-3"],
      desc:"The ember path of the Obsidianbear at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-30-1-2",name:"Tidal Obsidianbear Hatchling",family:"Obsidianbear",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"creativity",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",creativity:0.08},
      next:["form-30-2-0", "form-30-2-1", "form-30-2-2", "form-30-2-3"],
      desc:"The tidal path of the Obsidianbear at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-30-1-3",name:"Lunar Obsidianbear Hatchling",family:"Obsidianbear",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"discipline",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",discipline:0.08},
      next:["form-30-2-0", "form-30-2-1", "form-30-2-2", "form-30-2-3"],
      desc:"The lunar path of the Obsidianbear at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-30-2-0",name:"Verdant Obsidianbear Juvenile",family:"Obsidianbear",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"agility",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",agility:0.11},
      next:["form-30-3-0", "form-30-3-1", "form-30-3-2", "form-30-3-3"],
      desc:"The verdant path of the Obsidianbear at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-30-2-1",name:"Ember Obsidianbear Juvenile",family:"Obsidianbear",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"creativity",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",creativity:0.11},
      next:["form-30-3-0", "form-30-3-1", "form-30-3-2", "form-30-3-3"],
      desc:"The ember path of the Obsidianbear at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-30-2-2",name:"Tidal Obsidianbear Juvenile",family:"Obsidianbear",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"discipline",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",discipline:0.11},
      next:["form-30-3-0", "form-30-3-1", "form-30-3-2", "form-30-3-3"],
      desc:"The tidal path of the Obsidianbear at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-30-2-3",name:"Lunar Obsidianbear Juvenile",family:"Obsidianbear",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"curiosity",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",curiosity:0.11},
      next:["form-30-3-0", "form-30-3-1", "form-30-3-2", "form-30-3-3"],
      desc:"The lunar path of the Obsidianbear at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-30-3-0",name:"Verdant Obsidianbear Adolescent",family:"Obsidianbear",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"creativity",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",creativity:0.14},
      next:["form-30-4-0", "form-30-4-1", "form-30-4-2", "form-30-4-3"],
      desc:"The verdant path of the Obsidianbear at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-30-3-1",name:"Ember Obsidianbear Adolescent",family:"Obsidianbear",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"discipline",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",discipline:0.14},
      next:["form-30-4-0", "form-30-4-1", "form-30-4-2", "form-30-4-3"],
      desc:"The ember path of the Obsidianbear at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-30-3-2",name:"Tidal Obsidianbear Adolescent",family:"Obsidianbear",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"curiosity",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",curiosity:0.14},
      next:["form-30-4-0", "form-30-4-1", "form-30-4-2", "form-30-4-3"],
      desc:"The tidal path of the Obsidianbear at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-30-3-3",name:"Lunar Obsidianbear Adolescent",family:"Obsidianbear",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"satiety",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",satiety:0.14},
      next:["form-30-4-0", "form-30-4-1", "form-30-4-2", "form-30-4-3"],
      desc:"The lunar path of the Obsidianbear at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-30-4-0",name:"Verdant Obsidianbear Adult",family:"Obsidianbear",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"discipline",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",discipline:0.17},
      next:["form-30-5-0", "form-30-5-1", "form-30-5-2", "form-30-5-3"],
      desc:"The verdant path of the Obsidianbear at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-30-4-1",name:"Ember Obsidianbear Adult",family:"Obsidianbear",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"curiosity",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",curiosity:0.17},
      next:["form-30-5-0", "form-30-5-1", "form-30-5-2", "form-30-5-3"],
      desc:"The ember path of the Obsidianbear at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-30-4-2",name:"Tidal Obsidianbear Adult",family:"Obsidianbear",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"satiety",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",satiety:0.17},
      next:["form-30-5-0", "form-30-5-1", "form-30-5-2", "form-30-5-3"],
      desc:"The tidal path of the Obsidianbear at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-30-4-3",name:"Lunar Obsidianbear Adult",family:"Obsidianbear",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"energy",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",energy:0.17},
      next:["form-30-5-0", "form-30-5-1", "form-30-5-2", "form-30-5-3"],
      desc:"The lunar path of the Obsidianbear at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-30-5-0",name:"Verdant Obsidianbear Elder",family:"Obsidianbear",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"curiosity",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",curiosity:0.2},
      next:["form-30-6-0", "form-30-6-1", "form-30-6-2", "form-30-6-3"],
      desc:"The verdant path of the Obsidianbear at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-30-5-1",name:"Ember Obsidianbear Elder",family:"Obsidianbear",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"satiety",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",satiety:0.2},
      next:["form-30-6-0", "form-30-6-1", "form-30-6-2", "form-30-6-3"],
      desc:"The ember path of the Obsidianbear at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-30-5-2",name:"Tidal Obsidianbear Elder",family:"Obsidianbear",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"energy",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",energy:0.2},
      next:["form-30-6-0", "form-30-6-1", "form-30-6-2", "form-30-6-3"],
      desc:"The tidal path of the Obsidianbear at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-30-5-3",name:"Lunar Obsidianbear Elder",family:"Obsidianbear",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"mood",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",mood:0.2},
      next:["form-30-6-0", "form-30-6-1", "form-30-6-2", "form-30-6-3"],
      desc:"The lunar path of the Obsidianbear at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-30-6-0",name:"Verdant Obsidianbear Transcendent",family:"Obsidianbear",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"satiety",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",satiety:0.23},
      next:[],
      desc:"The verdant path of the Obsidianbear at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-30-6-1",name:"Ember Obsidianbear Transcendent",family:"Obsidianbear",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"energy",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",energy:0.23},
      next:[],
      desc:"The ember path of the Obsidianbear at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-30-6-2",name:"Tidal Obsidianbear Transcendent",family:"Obsidianbear",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"mood",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",mood:0.23},
      next:[],
      desc:"The tidal path of the Obsidianbear at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-30-6-3",name:"Lunar Obsidianbear Transcendent",family:"Obsidianbear",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"health",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",health:0.23},
      next:[],
      desc:"The lunar path of the Obsidianbear at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-31-0-0",name:"Verdant Prismbird Egg",family:"Prismbird",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"strength",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",strength:0.05},
      next:["form-31-1-0", "form-31-1-1", "form-31-1-2", "form-31-1-3"],
      desc:"The verdant path of the Prismbird at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-31-0-1",name:"Ember Prismbird Egg",family:"Prismbird",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"agility",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",agility:0.05},
      next:["form-31-1-0", "form-31-1-1", "form-31-1-2", "form-31-1-3"],
      desc:"The ember path of the Prismbird at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-31-0-2",name:"Tidal Prismbird Egg",family:"Prismbird",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"creativity",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-31-1-0", "form-31-1-1", "form-31-1-2", "form-31-1-3"],
      desc:"The tidal path of the Prismbird at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-31-0-3",name:"Lunar Prismbird Egg",family:"Prismbird",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"discipline",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",discipline:0.05},
      next:["form-31-1-0", "form-31-1-1", "form-31-1-2", "form-31-1-3"],
      desc:"The lunar path of the Prismbird at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-31-1-0",name:"Verdant Prismbird Hatchling",family:"Prismbird",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"agility",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"tail-plume",agility:0.08},
      next:["form-31-2-0", "form-31-2-1", "form-31-2-2", "form-31-2-3"],
      desc:"The verdant path of the Prismbird at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-31-1-1",name:"Ember Prismbird Hatchling",family:"Prismbird",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"creativity",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"tail-plume",creativity:0.08},
      next:["form-31-2-0", "form-31-2-1", "form-31-2-2", "form-31-2-3"],
      desc:"The ember path of the Prismbird at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-31-1-2",name:"Tidal Prismbird Hatchling",family:"Prismbird",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"discipline",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"tail-plume",discipline:0.08},
      next:["form-31-2-0", "form-31-2-1", "form-31-2-2", "form-31-2-3"],
      desc:"The tidal path of the Prismbird at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-31-1-3",name:"Lunar Prismbird Hatchling",family:"Prismbird",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"curiosity",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"tail-plume",curiosity:0.08},
      next:["form-31-2-0", "form-31-2-1", "form-31-2-2", "form-31-2-3"],
      desc:"The lunar path of the Prismbird at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-31-2-0",name:"Verdant Prismbird Juvenile",family:"Prismbird",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"creativity",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"tail-plume",creativity:0.11},
      next:["form-31-3-0", "form-31-3-1", "form-31-3-2", "form-31-3-3"],
      desc:"The verdant path of the Prismbird at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-31-2-1",name:"Ember Prismbird Juvenile",family:"Prismbird",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"discipline",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"tail-plume",discipline:0.11},
      next:["form-31-3-0", "form-31-3-1", "form-31-3-2", "form-31-3-3"],
      desc:"The ember path of the Prismbird at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-31-2-2",name:"Tidal Prismbird Juvenile",family:"Prismbird",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"curiosity",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"tail-plume",curiosity:0.11},
      next:["form-31-3-0", "form-31-3-1", "form-31-3-2", "form-31-3-3"],
      desc:"The tidal path of the Prismbird at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-31-2-3",name:"Lunar Prismbird Juvenile",family:"Prismbird",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"satiety",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"tail-plume",satiety:0.11},
      next:["form-31-3-0", "form-31-3-1", "form-31-3-2", "form-31-3-3"],
      desc:"The lunar path of the Prismbird at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-31-3-0",name:"Verdant Prismbird Adolescent",family:"Prismbird",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"discipline",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"tail-plume",discipline:0.14},
      next:["form-31-4-0", "form-31-4-1", "form-31-4-2", "form-31-4-3"],
      desc:"The verdant path of the Prismbird at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-31-3-1",name:"Ember Prismbird Adolescent",family:"Prismbird",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"curiosity",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"tail-plume",curiosity:0.14},
      next:["form-31-4-0", "form-31-4-1", "form-31-4-2", "form-31-4-3"],
      desc:"The ember path of the Prismbird at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-31-3-2",name:"Tidal Prismbird Adolescent",family:"Prismbird",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"satiety",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"tail-plume",satiety:0.14},
      next:["form-31-4-0", "form-31-4-1", "form-31-4-2", "form-31-4-3"],
      desc:"The tidal path of the Prismbird at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-31-3-3",name:"Lunar Prismbird Adolescent",family:"Prismbird",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"energy",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"tail-plume",energy:0.14},
      next:["form-31-4-0", "form-31-4-1", "form-31-4-2", "form-31-4-3"],
      desc:"The lunar path of the Prismbird at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-31-4-0",name:"Verdant Prismbird Adult",family:"Prismbird",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"curiosity",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"tail-plume",curiosity:0.17},
      next:["form-31-5-0", "form-31-5-1", "form-31-5-2", "form-31-5-3"],
      desc:"The verdant path of the Prismbird at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-31-4-1",name:"Ember Prismbird Adult",family:"Prismbird",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"satiety",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"tail-plume",satiety:0.17},
      next:["form-31-5-0", "form-31-5-1", "form-31-5-2", "form-31-5-3"],
      desc:"The ember path of the Prismbird at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-31-4-2",name:"Tidal Prismbird Adult",family:"Prismbird",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"energy",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"tail-plume",energy:0.17},
      next:["form-31-5-0", "form-31-5-1", "form-31-5-2", "form-31-5-3"],
      desc:"The tidal path of the Prismbird at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-31-4-3",name:"Lunar Prismbird Adult",family:"Prismbird",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"mood",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"tail-plume",mood:0.17},
      next:["form-31-5-0", "form-31-5-1", "form-31-5-2", "form-31-5-3"],
      desc:"The lunar path of the Prismbird at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-31-5-0",name:"Verdant Prismbird Elder",family:"Prismbird",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"satiety",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"tail-plume",satiety:0.2},
      next:["form-31-6-0", "form-31-6-1", "form-31-6-2", "form-31-6-3"],
      desc:"The verdant path of the Prismbird at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-31-5-1",name:"Ember Prismbird Elder",family:"Prismbird",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"energy",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"tail-plume",energy:0.2},
      next:["form-31-6-0", "form-31-6-1", "form-31-6-2", "form-31-6-3"],
      desc:"The ember path of the Prismbird at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-31-5-2",name:"Tidal Prismbird Elder",family:"Prismbird",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"mood",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"tail-plume",mood:0.2},
      next:["form-31-6-0", "form-31-6-1", "form-31-6-2", "form-31-6-3"],
      desc:"The tidal path of the Prismbird at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-31-5-3",name:"Lunar Prismbird Elder",family:"Prismbird",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"health",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"tail-plume",health:0.2},
      next:["form-31-6-0", "form-31-6-1", "form-31-6-2", "form-31-6-3"],
      desc:"The lunar path of the Prismbird at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-31-6-0",name:"Verdant Prismbird Transcendent",family:"Prismbird",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"energy",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"tail-plume",energy:0.23},
      next:[],
      desc:"The verdant path of the Prismbird at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-31-6-1",name:"Ember Prismbird Transcendent",family:"Prismbird",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"mood",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"tail-plume",mood:0.23},
      next:[],
      desc:"The ember path of the Prismbird at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-31-6-2",name:"Tidal Prismbird Transcendent",family:"Prismbird",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"health",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"tail-plume",health:0.23},
      next:[],
      desc:"The tidal path of the Prismbird at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-31-6-3",name:"Lunar Prismbird Transcendent",family:"Prismbird",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"hygiene",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"tail-plume",hygiene:0.23},
      next:[],
      desc:"The lunar path of the Prismbird at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-32-0-0",name:"Verdant Sagefox Egg",family:"Sagefox",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"agility",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",agility:0.05},
      next:["form-32-1-0", "form-32-1-1", "form-32-1-2", "form-32-1-3"],
      desc:"The verdant path of the Sagefox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-32-0-1",name:"Ember Sagefox Egg",family:"Sagefox",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"creativity",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-32-1-0", "form-32-1-1", "form-32-1-2", "form-32-1-3"],
      desc:"The ember path of the Sagefox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-32-0-2",name:"Tidal Sagefox Egg",family:"Sagefox",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"discipline",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-32-1-0", "form-32-1-1", "form-32-1-2", "form-32-1-3"],
      desc:"The tidal path of the Sagefox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-32-0-3",name:"Lunar Sagefox Egg",family:"Sagefox",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"curiosity",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",curiosity:0.05},
      next:["form-32-1-0", "form-32-1-1", "form-32-1-2", "form-32-1-3"],
      desc:"The lunar path of the Sagefox at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-32-1-0",name:"Verdant Sagefox Hatchling",family:"Sagefox",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"creativity",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"ears",creativity:0.08},
      next:["form-32-2-0", "form-32-2-1", "form-32-2-2", "form-32-2-3"],
      desc:"The verdant path of the Sagefox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-32-1-1",name:"Ember Sagefox Hatchling",family:"Sagefox",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"discipline",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"ears",discipline:0.08},
      next:["form-32-2-0", "form-32-2-1", "form-32-2-2", "form-32-2-3"],
      desc:"The ember path of the Sagefox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-32-1-2",name:"Tidal Sagefox Hatchling",family:"Sagefox",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"curiosity",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"ears",curiosity:0.08},
      next:["form-32-2-0", "form-32-2-1", "form-32-2-2", "form-32-2-3"],
      desc:"The tidal path of the Sagefox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-32-1-3",name:"Lunar Sagefox Hatchling",family:"Sagefox",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"satiety",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"ears",satiety:0.08},
      next:["form-32-2-0", "form-32-2-1", "form-32-2-2", "form-32-2-3"],
      desc:"The lunar path of the Sagefox at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-32-2-0",name:"Verdant Sagefox Juvenile",family:"Sagefox",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"discipline",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"ears",discipline:0.11},
      next:["form-32-3-0", "form-32-3-1", "form-32-3-2", "form-32-3-3"],
      desc:"The verdant path of the Sagefox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-32-2-1",name:"Ember Sagefox Juvenile",family:"Sagefox",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"curiosity",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"ears",curiosity:0.11},
      next:["form-32-3-0", "form-32-3-1", "form-32-3-2", "form-32-3-3"],
      desc:"The ember path of the Sagefox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-32-2-2",name:"Tidal Sagefox Juvenile",family:"Sagefox",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"satiety",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"ears",satiety:0.11},
      next:["form-32-3-0", "form-32-3-1", "form-32-3-2", "form-32-3-3"],
      desc:"The tidal path of the Sagefox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-32-2-3",name:"Lunar Sagefox Juvenile",family:"Sagefox",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"energy",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"ears",energy:0.11},
      next:["form-32-3-0", "form-32-3-1", "form-32-3-2", "form-32-3-3"],
      desc:"The lunar path of the Sagefox at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-32-3-0",name:"Verdant Sagefox Adolescent",family:"Sagefox",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"curiosity",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"ears",curiosity:0.14},
      next:["form-32-4-0", "form-32-4-1", "form-32-4-2", "form-32-4-3"],
      desc:"The verdant path of the Sagefox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-32-3-1",name:"Ember Sagefox Adolescent",family:"Sagefox",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"satiety",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"ears",satiety:0.14},
      next:["form-32-4-0", "form-32-4-1", "form-32-4-2", "form-32-4-3"],
      desc:"The ember path of the Sagefox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-32-3-2",name:"Tidal Sagefox Adolescent",family:"Sagefox",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"energy",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"ears",energy:0.14},
      next:["form-32-4-0", "form-32-4-1", "form-32-4-2", "form-32-4-3"],
      desc:"The tidal path of the Sagefox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-32-3-3",name:"Lunar Sagefox Adolescent",family:"Sagefox",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"mood",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"ears",mood:0.14},
      next:["form-32-4-0", "form-32-4-1", "form-32-4-2", "form-32-4-3"],
      desc:"The lunar path of the Sagefox at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-32-4-0",name:"Verdant Sagefox Adult",family:"Sagefox",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"satiety",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"ears",satiety:0.17},
      next:["form-32-5-0", "form-32-5-1", "form-32-5-2", "form-32-5-3"],
      desc:"The verdant path of the Sagefox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-32-4-1",name:"Ember Sagefox Adult",family:"Sagefox",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"energy",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"ears",energy:0.17},
      next:["form-32-5-0", "form-32-5-1", "form-32-5-2", "form-32-5-3"],
      desc:"The ember path of the Sagefox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-32-4-2",name:"Tidal Sagefox Adult",family:"Sagefox",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"mood",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"ears",mood:0.17},
      next:["form-32-5-0", "form-32-5-1", "form-32-5-2", "form-32-5-3"],
      desc:"The tidal path of the Sagefox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-32-4-3",name:"Lunar Sagefox Adult",family:"Sagefox",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"health",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"ears",health:0.17},
      next:["form-32-5-0", "form-32-5-1", "form-32-5-2", "form-32-5-3"],
      desc:"The lunar path of the Sagefox at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-32-5-0",name:"Verdant Sagefox Elder",family:"Sagefox",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"energy",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"ears",energy:0.2},
      next:["form-32-6-0", "form-32-6-1", "form-32-6-2", "form-32-6-3"],
      desc:"The verdant path of the Sagefox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-32-5-1",name:"Ember Sagefox Elder",family:"Sagefox",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"mood",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"ears",mood:0.2},
      next:["form-32-6-0", "form-32-6-1", "form-32-6-2", "form-32-6-3"],
      desc:"The ember path of the Sagefox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-32-5-2",name:"Tidal Sagefox Elder",family:"Sagefox",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"health",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"ears",health:0.2},
      next:["form-32-6-0", "form-32-6-1", "form-32-6-2", "form-32-6-3"],
      desc:"The tidal path of the Sagefox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-32-5-3",name:"Lunar Sagefox Elder",family:"Sagefox",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"hygiene",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"ears",hygiene:0.2},
      next:["form-32-6-0", "form-32-6-1", "form-32-6-2", "form-32-6-3"],
      desc:"The lunar path of the Sagefox at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-32-6-0",name:"Verdant Sagefox Transcendent",family:"Sagefox",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"mood",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"ears",mood:0.23},
      next:[],
      desc:"The verdant path of the Sagefox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-32-6-1",name:"Ember Sagefox Transcendent",family:"Sagefox",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"health",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"ears",health:0.23},
      next:[],
      desc:"The ember path of the Sagefox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-32-6-2",name:"Tidal Sagefox Transcendent",family:"Sagefox",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"hygiene",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"ears",hygiene:0.23},
      next:[],
      desc:"The tidal path of the Sagefox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-32-6-3",name:"Lunar Sagefox Transcendent",family:"Sagefox",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"bond",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"ears",bond:0.23},
      next:[],
      desc:"The lunar path of the Sagefox at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-33-0-0",name:"Verdant Brineelk Egg",family:"Brineelk",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"creativity",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",creativity:0.05},
      next:["form-33-1-0", "form-33-1-1", "form-33-1-2", "form-33-1-3"],
      desc:"The verdant path of the Brineelk at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-33-0-1",name:"Ember Brineelk Egg",family:"Brineelk",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"discipline",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-33-1-0", "form-33-1-1", "form-33-1-2", "form-33-1-3"],
      desc:"The ember path of the Brineelk at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-33-0-2",name:"Tidal Brineelk Egg",family:"Brineelk",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"curiosity",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-33-1-0", "form-33-1-1", "form-33-1-2", "form-33-1-3"],
      desc:"The tidal path of the Brineelk at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-33-0-3",name:"Lunar Brineelk Egg",family:"Brineelk",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"satiety",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",satiety:0.05},
      next:["form-33-1-0", "form-33-1-1", "form-33-1-2", "form-33-1-3"],
      desc:"The lunar path of the Brineelk at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-33-1-0",name:"Verdant Brineelk Hatchling",family:"Brineelk",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"discipline",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"antlers",discipline:0.08},
      next:["form-33-2-0", "form-33-2-1", "form-33-2-2", "form-33-2-3"],
      desc:"The verdant path of the Brineelk at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-33-1-1",name:"Ember Brineelk Hatchling",family:"Brineelk",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"curiosity",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"antlers",curiosity:0.08},
      next:["form-33-2-0", "form-33-2-1", "form-33-2-2", "form-33-2-3"],
      desc:"The ember path of the Brineelk at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-33-1-2",name:"Tidal Brineelk Hatchling",family:"Brineelk",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"satiety",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"antlers",satiety:0.08},
      next:["form-33-2-0", "form-33-2-1", "form-33-2-2", "form-33-2-3"],
      desc:"The tidal path of the Brineelk at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-33-1-3",name:"Lunar Brineelk Hatchling",family:"Brineelk",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"energy",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"antlers",energy:0.08},
      next:["form-33-2-0", "form-33-2-1", "form-33-2-2", "form-33-2-3"],
      desc:"The lunar path of the Brineelk at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-33-2-0",name:"Verdant Brineelk Juvenile",family:"Brineelk",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"curiosity",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"antlers",curiosity:0.11},
      next:["form-33-3-0", "form-33-3-1", "form-33-3-2", "form-33-3-3"],
      desc:"The verdant path of the Brineelk at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-33-2-1",name:"Ember Brineelk Juvenile",family:"Brineelk",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"satiety",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"antlers",satiety:0.11},
      next:["form-33-3-0", "form-33-3-1", "form-33-3-2", "form-33-3-3"],
      desc:"The ember path of the Brineelk at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-33-2-2",name:"Tidal Brineelk Juvenile",family:"Brineelk",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"energy",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"antlers",energy:0.11},
      next:["form-33-3-0", "form-33-3-1", "form-33-3-2", "form-33-3-3"],
      desc:"The tidal path of the Brineelk at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-33-2-3",name:"Lunar Brineelk Juvenile",family:"Brineelk",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"mood",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"antlers",mood:0.11},
      next:["form-33-3-0", "form-33-3-1", "form-33-3-2", "form-33-3-3"],
      desc:"The lunar path of the Brineelk at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-33-3-0",name:"Verdant Brineelk Adolescent",family:"Brineelk",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"satiety",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"antlers",satiety:0.14},
      next:["form-33-4-0", "form-33-4-1", "form-33-4-2", "form-33-4-3"],
      desc:"The verdant path of the Brineelk at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-33-3-1",name:"Ember Brineelk Adolescent",family:"Brineelk",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"energy",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"antlers",energy:0.14},
      next:["form-33-4-0", "form-33-4-1", "form-33-4-2", "form-33-4-3"],
      desc:"The ember path of the Brineelk at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-33-3-2",name:"Tidal Brineelk Adolescent",family:"Brineelk",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"mood",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"antlers",mood:0.14},
      next:["form-33-4-0", "form-33-4-1", "form-33-4-2", "form-33-4-3"],
      desc:"The tidal path of the Brineelk at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-33-3-3",name:"Lunar Brineelk Adolescent",family:"Brineelk",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"health",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"antlers",health:0.14},
      next:["form-33-4-0", "form-33-4-1", "form-33-4-2", "form-33-4-3"],
      desc:"The lunar path of the Brineelk at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-33-4-0",name:"Verdant Brineelk Adult",family:"Brineelk",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"energy",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"antlers",energy:0.17},
      next:["form-33-5-0", "form-33-5-1", "form-33-5-2", "form-33-5-3"],
      desc:"The verdant path of the Brineelk at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-33-4-1",name:"Ember Brineelk Adult",family:"Brineelk",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"mood",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"antlers",mood:0.17},
      next:["form-33-5-0", "form-33-5-1", "form-33-5-2", "form-33-5-3"],
      desc:"The ember path of the Brineelk at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-33-4-2",name:"Tidal Brineelk Adult",family:"Brineelk",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"health",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"antlers",health:0.17},
      next:["form-33-5-0", "form-33-5-1", "form-33-5-2", "form-33-5-3"],
      desc:"The tidal path of the Brineelk at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-33-4-3",name:"Lunar Brineelk Adult",family:"Brineelk",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"hygiene",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"antlers",hygiene:0.17},
      next:["form-33-5-0", "form-33-5-1", "form-33-5-2", "form-33-5-3"],
      desc:"The lunar path of the Brineelk at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-33-5-0",name:"Verdant Brineelk Elder",family:"Brineelk",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"mood",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"antlers",mood:0.2},
      next:["form-33-6-0", "form-33-6-1", "form-33-6-2", "form-33-6-3"],
      desc:"The verdant path of the Brineelk at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-33-5-1",name:"Ember Brineelk Elder",family:"Brineelk",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"health",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"antlers",health:0.2},
      next:["form-33-6-0", "form-33-6-1", "form-33-6-2", "form-33-6-3"],
      desc:"The ember path of the Brineelk at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-33-5-2",name:"Tidal Brineelk Elder",family:"Brineelk",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"hygiene",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"antlers",hygiene:0.2},
      next:["form-33-6-0", "form-33-6-1", "form-33-6-2", "form-33-6-3"],
      desc:"The tidal path of the Brineelk at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-33-5-3",name:"Lunar Brineelk Elder",family:"Brineelk",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"bond",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"antlers",bond:0.2},
      next:["form-33-6-0", "form-33-6-1", "form-33-6-2", "form-33-6-3"],
      desc:"The lunar path of the Brineelk at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-33-6-0",name:"Verdant Brineelk Transcendent",family:"Brineelk",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"health",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"antlers",health:0.23},
      next:[],
      desc:"The verdant path of the Brineelk at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-33-6-1",name:"Ember Brineelk Transcendent",family:"Brineelk",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"hygiene",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"antlers",hygiene:0.23},
      next:[],
      desc:"The ember path of the Brineelk at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-33-6-2",name:"Tidal Brineelk Transcendent",family:"Brineelk",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"bond",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"antlers",bond:0.23},
      next:[],
      desc:"The tidal path of the Brineelk at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-33-6-3",name:"Lunar Brineelk Transcendent",family:"Brineelk",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"intelligence",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"antlers",intelligence:0.23},
      next:[],
      desc:"The lunar path of the Brineelk at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-34-0-0",name:"Verdant Honeybadger-kin Egg",family:"Honeybadger-kin",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"discipline",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",discipline:0.05},
      next:["form-34-1-0", "form-34-1-1", "form-34-1-2", "form-34-1-3"],
      desc:"The verdant path of the Honeybadger-kin at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-34-0-1",name:"Ember Honeybadger-kin Egg",family:"Honeybadger-kin",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"curiosity",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-34-1-0", "form-34-1-1", "form-34-1-2", "form-34-1-3"],
      desc:"The ember path of the Honeybadger-kin at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-34-0-2",name:"Tidal Honeybadger-kin Egg",family:"Honeybadger-kin",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"satiety",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-34-1-0", "form-34-1-1", "form-34-1-2", "form-34-1-3"],
      desc:"The tidal path of the Honeybadger-kin at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-34-0-3",name:"Lunar Honeybadger-kin Egg",family:"Honeybadger-kin",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"energy",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",energy:0.05},
      next:["form-34-1-0", "form-34-1-1", "form-34-1-2", "form-34-1-3"],
      desc:"The lunar path of the Honeybadger-kin at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-34-1-0",name:"Verdant Honeybadger-kin Hatchling",family:"Honeybadger-kin",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"curiosity",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"spines",curiosity:0.08},
      next:["form-34-2-0", "form-34-2-1", "form-34-2-2", "form-34-2-3"],
      desc:"The verdant path of the Honeybadger-kin at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-34-1-1",name:"Ember Honeybadger-kin Hatchling",family:"Honeybadger-kin",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"satiety",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"spines",satiety:0.08},
      next:["form-34-2-0", "form-34-2-1", "form-34-2-2", "form-34-2-3"],
      desc:"The ember path of the Honeybadger-kin at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-34-1-2",name:"Tidal Honeybadger-kin Hatchling",family:"Honeybadger-kin",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"energy",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"spines",energy:0.08},
      next:["form-34-2-0", "form-34-2-1", "form-34-2-2", "form-34-2-3"],
      desc:"The tidal path of the Honeybadger-kin at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-34-1-3",name:"Lunar Honeybadger-kin Hatchling",family:"Honeybadger-kin",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"mood",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"spines",mood:0.08},
      next:["form-34-2-0", "form-34-2-1", "form-34-2-2", "form-34-2-3"],
      desc:"The lunar path of the Honeybadger-kin at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-34-2-0",name:"Verdant Honeybadger-kin Juvenile",family:"Honeybadger-kin",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"satiety",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"spines",satiety:0.11},
      next:["form-34-3-0", "form-34-3-1", "form-34-3-2", "form-34-3-3"],
      desc:"The verdant path of the Honeybadger-kin at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-34-2-1",name:"Ember Honeybadger-kin Juvenile",family:"Honeybadger-kin",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"energy",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"spines",energy:0.11},
      next:["form-34-3-0", "form-34-3-1", "form-34-3-2", "form-34-3-3"],
      desc:"The ember path of the Honeybadger-kin at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-34-2-2",name:"Tidal Honeybadger-kin Juvenile",family:"Honeybadger-kin",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"mood",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"spines",mood:0.11},
      next:["form-34-3-0", "form-34-3-1", "form-34-3-2", "form-34-3-3"],
      desc:"The tidal path of the Honeybadger-kin at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-34-2-3",name:"Lunar Honeybadger-kin Juvenile",family:"Honeybadger-kin",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"health",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"spines",health:0.11},
      next:["form-34-3-0", "form-34-3-1", "form-34-3-2", "form-34-3-3"],
      desc:"The lunar path of the Honeybadger-kin at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-34-3-0",name:"Verdant Honeybadger-kin Adolescent",family:"Honeybadger-kin",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"energy",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"spines",energy:0.14},
      next:["form-34-4-0", "form-34-4-1", "form-34-4-2", "form-34-4-3"],
      desc:"The verdant path of the Honeybadger-kin at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-34-3-1",name:"Ember Honeybadger-kin Adolescent",family:"Honeybadger-kin",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"mood",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"spines",mood:0.14},
      next:["form-34-4-0", "form-34-4-1", "form-34-4-2", "form-34-4-3"],
      desc:"The ember path of the Honeybadger-kin at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-34-3-2",name:"Tidal Honeybadger-kin Adolescent",family:"Honeybadger-kin",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"health",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"spines",health:0.14},
      next:["form-34-4-0", "form-34-4-1", "form-34-4-2", "form-34-4-3"],
      desc:"The tidal path of the Honeybadger-kin at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-34-3-3",name:"Lunar Honeybadger-kin Adolescent",family:"Honeybadger-kin",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"hygiene",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"spines",hygiene:0.14},
      next:["form-34-4-0", "form-34-4-1", "form-34-4-2", "form-34-4-3"],
      desc:"The lunar path of the Honeybadger-kin at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-34-4-0",name:"Verdant Honeybadger-kin Adult",family:"Honeybadger-kin",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"mood",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"spines",mood:0.17},
      next:["form-34-5-0", "form-34-5-1", "form-34-5-2", "form-34-5-3"],
      desc:"The verdant path of the Honeybadger-kin at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-34-4-1",name:"Ember Honeybadger-kin Adult",family:"Honeybadger-kin",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"health",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"spines",health:0.17},
      next:["form-34-5-0", "form-34-5-1", "form-34-5-2", "form-34-5-3"],
      desc:"The ember path of the Honeybadger-kin at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-34-4-2",name:"Tidal Honeybadger-kin Adult",family:"Honeybadger-kin",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"hygiene",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"spines",hygiene:0.17},
      next:["form-34-5-0", "form-34-5-1", "form-34-5-2", "form-34-5-3"],
      desc:"The tidal path of the Honeybadger-kin at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-34-4-3",name:"Lunar Honeybadger-kin Adult",family:"Honeybadger-kin",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"bond",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"spines",bond:0.17},
      next:["form-34-5-0", "form-34-5-1", "form-34-5-2", "form-34-5-3"],
      desc:"The lunar path of the Honeybadger-kin at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-34-5-0",name:"Verdant Honeybadger-kin Elder",family:"Honeybadger-kin",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"health",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"spines",health:0.2},
      next:["form-34-6-0", "form-34-6-1", "form-34-6-2", "form-34-6-3"],
      desc:"The verdant path of the Honeybadger-kin at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-34-5-1",name:"Ember Honeybadger-kin Elder",family:"Honeybadger-kin",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"hygiene",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"spines",hygiene:0.2},
      next:["form-34-6-0", "form-34-6-1", "form-34-6-2", "form-34-6-3"],
      desc:"The ember path of the Honeybadger-kin at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-34-5-2",name:"Tidal Honeybadger-kin Elder",family:"Honeybadger-kin",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"bond",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"spines",bond:0.2},
      next:["form-34-6-0", "form-34-6-1", "form-34-6-2", "form-34-6-3"],
      desc:"The tidal path of the Honeybadger-kin at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-34-5-3",name:"Lunar Honeybadger-kin Elder",family:"Honeybadger-kin",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"intelligence",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"spines",intelligence:0.2},
      next:["form-34-6-0", "form-34-6-1", "form-34-6-2", "form-34-6-3"],
      desc:"The lunar path of the Honeybadger-kin at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-34-6-0",name:"Verdant Honeybadger-kin Transcendent",family:"Honeybadger-kin",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"hygiene",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"spines",hygiene:0.23},
      next:[],
      desc:"The verdant path of the Honeybadger-kin at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-34-6-1",name:"Ember Honeybadger-kin Transcendent",family:"Honeybadger-kin",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"bond",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"spines",bond:0.23},
      next:[],
      desc:"The ember path of the Honeybadger-kin at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-34-6-2",name:"Tidal Honeybadger-kin Transcendent",family:"Honeybadger-kin",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"intelligence",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"spines",intelligence:0.23},
      next:[],
      desc:"The tidal path of the Honeybadger-kin at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-34-6-3",name:"Lunar Honeybadger-kin Transcendent",family:"Honeybadger-kin",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"strength",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"spines",strength:0.23},
      next:[],
      desc:"The lunar path of the Honeybadger-kin at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-35-0-0",name:"Verdant Auroraseal Egg",family:"Auroraseal",stage:"egg",branch:"verdant",
      req:{ageDays:0,xp:0,bond:0,stat:"curiosity",statMin:20},
      bonus:{scale:0.25,glow:0.0,appendage:"none",curiosity:0.05},
      next:["form-35-1-0", "form-35-1-1", "form-35-1-2", "form-35-1-3"],
      desc:"The verdant path of the Auroraseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-35-0-1",name:"Ember Auroraseal Egg",family:"Auroraseal",stage:"egg",branch:"ember",
      req:{ageDays:0,xp:25,bond:4,stat:"satiety",statMin:23},
      bonus:{scale:0.3,glow:0.0,appendage:"none",satiety:0.05},
      next:["form-35-1-0", "form-35-1-1", "form-35-1-2", "form-35-1-3"],
      desc:"The ember path of the Auroraseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-35-0-2",name:"Tidal Auroraseal Egg",family:"Auroraseal",stage:"egg",branch:"tidal",
      req:{ageDays:0,xp:50,bond:8,stat:"energy",statMin:26},
      bonus:{scale:0.35,glow:0.0,appendage:"none",energy:0.05},
      next:["form-35-1-0", "form-35-1-1", "form-35-1-2", "form-35-1-3"],
      desc:"The tidal path of the Auroraseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-35-0-3",name:"Lunar Auroraseal Egg",family:"Auroraseal",stage:"egg",branch:"lunar",
      req:{ageDays:0,xp:75,bond:12,stat:"mood",statMin:29},
      bonus:{scale:0.4,glow:0.3,appendage:"none",mood:0.05},
      next:["form-35-1-0", "form-35-1-1", "form-35-1-2", "form-35-1-3"],
      desc:"The lunar path of the Auroraseal at the egg stage. It dreams inside a warm shell, listening to the world."
    },
    {
      id:"form-35-1-0",name:"Verdant Auroraseal Hatchling",family:"Auroraseal",stage:"hatchling",branch:"verdant",
      req:{ageDays:1,xp:40,bond:14,stat:"satiety",statMin:33},
      bonus:{scale:0.53,glow:0.12,appendage:"fins",satiety:0.08},
      next:["form-35-2-0", "form-35-2-1", "form-35-2-2", "form-35-2-3"],
      desc:"The verdant path of the Auroraseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-35-1-1",name:"Ember Auroraseal Hatchling",family:"Auroraseal",stage:"hatchling",branch:"ember",
      req:{ageDays:1,xp:65,bond:18,stat:"energy",statMin:36},
      bonus:{scale:0.58,glow:0.12,appendage:"fins",energy:0.08},
      next:["form-35-2-0", "form-35-2-1", "form-35-2-2", "form-35-2-3"],
      desc:"The ember path of the Auroraseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-35-1-2",name:"Tidal Auroraseal Hatchling",family:"Auroraseal",stage:"hatchling",branch:"tidal",
      req:{ageDays:1,xp:90,bond:22,stat:"mood",statMin:39},
      bonus:{scale:0.63,glow:0.12,appendage:"fins",mood:0.08},
      next:["form-35-2-0", "form-35-2-1", "form-35-2-2", "form-35-2-3"],
      desc:"The tidal path of the Auroraseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-35-1-3",name:"Lunar Auroraseal Hatchling",family:"Auroraseal",stage:"hatchling",branch:"lunar",
      req:{ageDays:1,xp:115,bond:26,stat:"health",statMin:42},
      bonus:{scale:0.68,glow:0.42,appendage:"fins",health:0.08},
      next:["form-35-2-0", "form-35-2-1", "form-35-2-2", "form-35-2-3"],
      desc:"The lunar path of the Auroraseal at the hatchling stage. New senses open daily; everything is food, toy, or mystery."
    },
    {
      id:"form-35-2-0",name:"Verdant Auroraseal Juvenile",family:"Auroraseal",stage:"juvenile",branch:"verdant",
      req:{ageDays:7,xp:160,bond:28,stat:"energy",statMin:46},
      bonus:{scale:0.81,glow:0.24,appendage:"fins",energy:0.11},
      next:["form-35-3-0", "form-35-3-1", "form-35-3-2", "form-35-3-3"],
      desc:"The verdant path of the Auroraseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-35-2-1",name:"Ember Auroraseal Juvenile",family:"Auroraseal",stage:"juvenile",branch:"ember",
      req:{ageDays:7,xp:185,bond:32,stat:"mood",statMin:49},
      bonus:{scale:0.86,glow:0.24,appendage:"fins",mood:0.11},
      next:["form-35-3-0", "form-35-3-1", "form-35-3-2", "form-35-3-3"],
      desc:"The ember path of the Auroraseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-35-2-2",name:"Tidal Auroraseal Juvenile",family:"Auroraseal",stage:"juvenile",branch:"tidal",
      req:{ageDays:7,xp:210,bond:36,stat:"health",statMin:52},
      bonus:{scale:0.91,glow:0.24,appendage:"fins",health:0.11},
      next:["form-35-3-0", "form-35-3-1", "form-35-3-2", "form-35-3-3"],
      desc:"The tidal path of the Auroraseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-35-2-3",name:"Lunar Auroraseal Juvenile",family:"Auroraseal",stage:"juvenile",branch:"lunar",
      req:{ageDays:7,xp:235,bond:40,stat:"hygiene",statMin:55},
      bonus:{scale:0.96,glow:0.54,appendage:"fins",hygiene:0.11},
      next:["form-35-3-0", "form-35-3-1", "form-35-3-2", "form-35-3-3"],
      desc:"The lunar path of the Auroraseal at the juvenile stage. Growth spurts, clumsy limbs, and fierce curiosity."
    },
    {
      id:"form-35-3-0",name:"Verdant Auroraseal Adolescent",family:"Auroraseal",stage:"adolescent",branch:"verdant",
      req:{ageDays:21,xp:360,bond:42,stat:"mood",statMin:59},
      bonus:{scale:1.09,glow:0.36,appendage:"fins",mood:0.14},
      next:["form-35-4-0", "form-35-4-1", "form-35-4-2", "form-35-4-3"],
      desc:"The verdant path of the Auroraseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-35-3-1",name:"Ember Auroraseal Adolescent",family:"Auroraseal",stage:"adolescent",branch:"ember",
      req:{ageDays:21,xp:385,bond:46,stat:"health",statMin:62},
      bonus:{scale:1.14,glow:0.36,appendage:"fins",health:0.14},
      next:["form-35-4-0", "form-35-4-1", "form-35-4-2", "form-35-4-3"],
      desc:"The ember path of the Auroraseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-35-3-2",name:"Tidal Auroraseal Adolescent",family:"Auroraseal",stage:"adolescent",branch:"tidal",
      req:{ageDays:21,xp:410,bond:50,stat:"hygiene",statMin:65},
      bonus:{scale:1.19,glow:0.36,appendage:"fins",hygiene:0.14},
      next:["form-35-4-0", "form-35-4-1", "form-35-4-2", "form-35-4-3"],
      desc:"The tidal path of the Auroraseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-35-3-3",name:"Lunar Auroraseal Adolescent",family:"Auroraseal",stage:"adolescent",branch:"lunar",
      req:{ageDays:21,xp:435,bond:54,stat:"bond",statMin:68},
      bonus:{scale:1.24,glow:0.66,appendage:"fins",bond:0.14},
      next:["form-35-4-0", "form-35-4-1", "form-35-4-2", "form-35-4-3"],
      desc:"The lunar path of the Auroraseal at the adolescent stage. Identity forms: preferences harden into character."
    },
    {
      id:"form-35-4-0",name:"Verdant Auroraseal Adult",family:"Auroraseal",stage:"adult",branch:"verdant",
      req:{ageDays:60,xp:640,bond:56,stat:"health",statMin:72},
      bonus:{scale:1.37,glow:0.48,appendage:"fins",health:0.17},
      next:["form-35-5-0", "form-35-5-1", "form-35-5-2", "form-35-5-3"],
      desc:"The verdant path of the Auroraseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-35-4-1",name:"Ember Auroraseal Adult",family:"Auroraseal",stage:"adult",branch:"ember",
      req:{ageDays:60,xp:665,bond:60,stat:"hygiene",statMin:75},
      bonus:{scale:1.42,glow:0.48,appendage:"fins",hygiene:0.17},
      next:["form-35-5-0", "form-35-5-1", "form-35-5-2", "form-35-5-3"],
      desc:"The ember path of the Auroraseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-35-4-2",name:"Tidal Auroraseal Adult",family:"Auroraseal",stage:"adult",branch:"tidal",
      req:{ageDays:60,xp:690,bond:64,stat:"bond",statMin:78},
      bonus:{scale:1.47,glow:0.48,appendage:"fins",bond:0.17},
      next:["form-35-5-0", "form-35-5-1", "form-35-5-2", "form-35-5-3"],
      desc:"The tidal path of the Auroraseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-35-4-3",name:"Lunar Auroraseal Adult",family:"Auroraseal",stage:"adult",branch:"lunar",
      req:{ageDays:60,xp:715,bond:68,stat:"intelligence",statMin:81},
      bonus:{scale:1.52,glow:0.78,appendage:"fins",intelligence:0.17},
      next:["form-35-5-0", "form-35-5-1", "form-35-5-2", "form-35-5-3"],
      desc:"The lunar path of the Auroraseal at the adult stage. Fully itself — strength, habits, and affections in balance."
    },
    {
      id:"form-35-5-0",name:"Verdant Auroraseal Elder",family:"Auroraseal",stage:"elder",branch:"verdant",
      req:{ageDays:240,xp:1000,bond:70,stat:"hygiene",statMin:85},
      bonus:{scale:1.65,glow:0.6,appendage:"fins",hygiene:0.2},
      next:["form-35-6-0", "form-35-6-1", "form-35-6-2", "form-35-6-3"],
      desc:"The verdant path of the Auroraseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-35-5-1",name:"Ember Auroraseal Elder",family:"Auroraseal",stage:"elder",branch:"ember",
      req:{ageDays:240,xp:1025,bond:74,stat:"bond",statMin:88},
      bonus:{scale:1.7,glow:0.6,appendage:"fins",bond:0.2},
      next:["form-35-6-0", "form-35-6-1", "form-35-6-2", "form-35-6-3"],
      desc:"The ember path of the Auroraseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-35-5-2",name:"Tidal Auroraseal Elder",family:"Auroraseal",stage:"elder",branch:"tidal",
      req:{ageDays:240,xp:1050,bond:78,stat:"intelligence",statMin:91},
      bonus:{scale:1.75,glow:0.6,appendage:"fins",intelligence:0.2},
      next:["form-35-6-0", "form-35-6-1", "form-35-6-2", "form-35-6-3"],
      desc:"The tidal path of the Auroraseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-35-5-3",name:"Lunar Auroraseal Elder",family:"Auroraseal",stage:"elder",branch:"lunar",
      req:{ageDays:240,xp:1075,bond:82,stat:"strength",statMin:94},
      bonus:{scale:1.8,glow:0.9,appendage:"fins",strength:0.2},
      next:["form-35-6-0", "form-35-6-1", "form-35-6-2", "form-35-6-3"],
      desc:"The lunar path of the Auroraseal at the elder stage. Slow, wise, and luminous with memory."
    },
    {
      id:"form-35-6-0",name:"Verdant Auroraseal Transcendent",family:"Auroraseal",stage:"transcendent",branch:"verdant",
      req:{ageDays:720,xp:1440,bond:84,stat:"bond",statMin:98},
      bonus:{scale:1.93,glow:0.72,appendage:"fins",bond:0.23},
      next:[],
      desc:"The verdant path of the Auroraseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-35-6-1",name:"Ember Auroraseal Transcendent",family:"Auroraseal",stage:"transcendent",branch:"ember",
      req:{ageDays:720,xp:1465,bond:88,stat:"intelligence",statMin:98},
      bonus:{scale:1.98,glow:0.72,appendage:"fins",intelligence:0.23},
      next:[],
      desc:"The ember path of the Auroraseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-35-6-2",name:"Tidal Auroraseal Transcendent",family:"Auroraseal",stage:"transcendent",branch:"tidal",
      req:{ageDays:720,xp:1490,bond:92,stat:"strength",statMin:98},
      bonus:{scale:2.03,glow:0.72,appendage:"fins",strength:0.23},
      next:[],
      desc:"The tidal path of the Auroraseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
    {
      id:"form-35-6-3",name:"Lunar Auroraseal Transcendent",family:"Auroraseal",stage:"transcendent",branch:"lunar",
      req:{ageDays:720,xp:1515,bond:95,stat:"agility",statMin:98},
      bonus:{scale:2.08,glow:1.02,appendage:"fins",agility:0.23},
      next:[],
      desc:"The lunar path of the Auroraseal at the transcendent stage. Beyond species: a living constellation of every choice made."
    },
  ];
  D.stages = [
    {
      id:"egg",name:"Egg",minAgeDays:0
    },
    {
      id:"hatchling",name:"Hatchling",minAgeDays:1
    },
    {
      id:"juvenile",name:"Juvenile",minAgeDays:7
    },
    {
      id:"adolescent",name:"Adolescent",minAgeDays:21
    },
    {
      id:"adult",name:"Adult",minAgeDays:60
    },
    {
      id:"elder",name:"Elder",minAgeDays:240
    },
    {
      id:"transcendent",name:"Transcendent",minAgeDays:720
    },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
