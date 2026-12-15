/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   Ecosystem species (2,000), biomes (36), weather (64). Catalog data genuinely consumed by living-logic.js / living-ui.js. Fictional 示意/虛構. */
(function (g) {
  var WB = g.WB = g.WB || {};
  var D = WB.dataLiving = WB.dataLiving || {};
  D.eco = [
    {
      id:"eco-0000",name:"Mosskeeper",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:284,growth:0.137,carrying:587,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.21,health:0.02},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0001",name:"Fernweaver",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:90,growth:0.044,carrying:1992,seasonPeak:"summer"},
      effect:{food:0.31,mood:-0.0,health:-0.04},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0002",name:"Reeddancer",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:209,growth:0.29,carrying:1562,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.33,health:0.13},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0003",name:"Thistlesinger",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:217,growth:0.039,carrying:1604,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.25,health:0.24},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0004",name:"Cloverburrower",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:66,growth:0.286,carrying:575,seasonPeak:"spring"},
      effect:{food:-0.0,mood:0.04,health:0.24},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0005",name:"Bramblegrazer",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:335,growth:0.212,carrying:535,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.31,health:0.15},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0006",name:"Willowhunter",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:29,growth:0.232,carrying:202,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.03,health:0.19},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0007",name:"Alderdrifter",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:152,growth:0.235,carrying:878,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.24,health:0.13},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0008",name:"Birchbloom",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:362,growth:0.042,carrying:740,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.29,health:-0.13},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0009",name:"Junipercap",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:404,growth:0.066,carrying:375,seasonPeak:"summer"},
      effect:{food:-0.0,mood:0.38,health:-0.08},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0010",name:"Heatherfrond",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:299,growth:0.294,carrying:2029,seasonPeak:"autumn"},
      effect:{food:0.4,mood:0.07,health:0.21},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0011",name:"Sedgeroot",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:324,growth:0.194,carrying:620,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.02,health:-0.11},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0012",name:"Lichenshell",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:114,growth:0.187,carrying:1192,seasonPeak:"spring"},
      effect:{food:0.44,mood:0.22,health:-0.13},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0013",name:"Algaewing",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:409,growth:0.067,carrying:642,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.1,health:-0.0},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0014",name:"Kelpfin",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:340,growth:0.046,carrying:1125,seasonPeak:"autumn"},
      effect:{food:0.27,mood:-0.07,health:-0.12},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0015",name:"Coraltail",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:91,growth:0.049,carrying:910,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.3,health:0.02},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0016",name:"Anemonehorn",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:400,growth:0.31,carrying:1407,seasonPeak:"spring"},
      effect:{food:0.34,mood:0.08,health:-0.13},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0017",name:"Barnaclecrest",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:287,growth:0.136,carrying:1219,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.36,health:-0.02},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0018",name:"Musselmane",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:40,growth:0.168,carrying:226,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.37,health:0.24},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0019",name:"Snailpaw",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:219,growth:0.149,carrying:251,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.38,health:0.1},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0020",name:"Beetleeye",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:390,growth:0.2,carrying:551,seasonPeak:"spring"},
      effect:{food:0.34,mood:0.24,health:0.15},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0021",name:"Antsong",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:172,growth:0.227,carrying:1273,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.01,health:0.21},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0022",name:"Beedream",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:112,growth:0.256,carrying:1922,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.27,health:-0.07},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0023",name:"Mothspark",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:230,growth:0.049,carrying:244,seasonPeak:"winter"},
      effect:{food:0.17,mood:-0.02,health:-0.07},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0024",name:"Dragonflyshade",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:126,growth:0.113,carrying:1996,seasonPeak:"spring"},
      effect:{food:0.1,mood:-0.1,health:-0.1},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0025",name:"Froglight",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:82,growth:0.112,carrying:214,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.12,health:-0.09},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0026",name:"Newttide",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:111,growth:0.177,carrying:550,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.34,health:-0.07},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0027",name:"Minnowstone",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:182,growth:0.084,carrying:1801,seasonPeak:"winter"},
      effect:{food:0.18,mood:-0.01,health:0.09},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0028",name:"Crableaf",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:90,growth:0.035,carrying:283,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.35,health:-0.1},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0029",name:"Shrimpseed",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:65,growth:0.1,carrying:1962,seasonPeak:"summer"},
      effect:{food:0.4,mood:-0.09,health:0.0},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0030",name:"Volespore",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:268,growth:0.239,carrying:1122,seasonPeak:"autumn"},
      effect:{food:0.07,mood:0.18,health:0.0},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0031",name:"Shrewweb",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:267,growth:0.1,carrying:1402,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.13,health:0.18},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0032",name:"Sparrownest",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:144,growth:0.204,carrying:2014,seasonPeak:"spring"},
      effect:{food:0.16,mood:-0.0,health:-0.04},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0033",name:"Finchden",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:331,growth:0.304,carrying:1073,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.37,health:-0.15},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0034",name:"Heronpool",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:295,growth:0.227,carrying:747,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:-0.05,health:-0.08},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0035",name:"Owlgrove",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:172,growth:0.088,carrying:1326,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.08,health:0.0},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0036",name:"Foxmarsh",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:278,growth:0.095,carrying:1450,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.25,health:0.0},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0037",name:"Badgercliff",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:41,growth:0.159,carrying:1377,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.13,health:-0.03},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0038",name:"Otterreef",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:142,growth:0.201,carrying:1569,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.38,health:0.22},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0039",name:"Moledune",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:217,growth:0.241,carrying:903,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.36,health:0.21},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0040",name:"Batkeeper",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:288,growth:0.183,carrying:1272,seasonPeak:"spring"},
      effect:{food:0.37,mood:-0.09,health:0.0},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0041",name:"Spiderweaver",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:202,growth:0.202,carrying:1446,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.21,health:-0.12},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0042",name:"Wormdancer",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:222,growth:0.027,carrying:1877,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.08,health:-0.02},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0043",name:"Mushroomsinger",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:196,growth:0.083,carrying:1638,seasonPeak:"winter"},
      effect:{food:0.28,mood:0.33,health:0.01},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0044",name:"Truffleburrower",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:128,growth:0.149,carrying:1870,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.25,health:0.06},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0045",name:"Slime-moldgrazer",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:355,growth:0.166,carrying:1384,seasonPeak:"summer"},
      effect:{food:-0.0,mood:0.05,health:-0.02},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0046",name:"Moss-piglethunter",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:97,growth:0.071,carrying:858,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.26,health:0.17},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0047",name:"Planktondrifter",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:101,growth:0.086,carrying:1499,seasonPeak:"winter"},
      effect:{food:0.44,mood:-0.09,health:0.07},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0048",name:"Jellybloom",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:98,growth:0.131,carrying:992,seasonPeak:"spring"},
      effect:{food:0.21,mood:0.19,health:0.01},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0049",name:"Starfishcap",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:254,growth:0.203,carrying:797,seasonPeak:"summer"},
      effect:{food:0.2,mood:-0.02,health:0.09},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0050",name:"Mossroot",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:45,growth:0.036,carrying:1633,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.11,health:0.08},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0051",name:"Fernshell",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:101,growth:0.071,carrying:1916,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.03,health:-0.09},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0052",name:"Reedwing",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:297,growth:0.21,carrying:2028,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.12,health:-0.11},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0053",name:"Thistlefin",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:110,growth:0.166,carrying:1739,seasonPeak:"summer"},
      effect:{food:0.48,mood:-0.08,health:0.22},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0054",name:"Clovertail",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:273,growth:0.065,carrying:509,seasonPeak:"autumn"},
      effect:{food:0.5,mood:-0.0,health:0.18},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0055",name:"Bramblehorn",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:405,growth:0.138,carrying:1412,seasonPeak:"winter"},
      effect:{food:0.5,mood:-0.08,health:-0.02},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0056",name:"Willowcrest",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:384,growth:0.038,carrying:1561,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.31,health:0.08},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0057",name:"Aldermane",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:200,growth:0.208,carrying:1859,seasonPeak:"summer"},
      effect:{food:0.05,mood:-0.09,health:-0.06},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0058",name:"Birchpaw",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:195,growth:0.113,carrying:189,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.05,health:-0.03},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0059",name:"Junipereye",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:97,growth:0.103,carrying:1722,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.3,health:0.12},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0060",name:"Heathersong",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:336,growth:0.29,carrying:437,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.01,health:0.01},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0061",name:"Sedgedream",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:245,growth:0.026,carrying:1768,seasonPeak:"summer"},
      effect:{food:0.07,mood:-0.04,health:0.23},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0062",name:"Lichenspark",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:30,growth:0.289,carrying:530,seasonPeak:"autumn"},
      effect:{food:0.33,mood:0.04,health:0.04},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0063",name:"Algaeshade",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:336,growth:0.142,carrying:1611,seasonPeak:"winter"},
      effect:{food:0.33,mood:-0.05,health:0.22},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0064",name:"Kelplight",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:101,growth:0.106,carrying:1247,seasonPeak:"spring"},
      effect:{food:0.04,mood:0.09,health:0.02},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0065",name:"Coraltide",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:343,growth:0.065,carrying:444,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.18,health:-0.11},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0066",name:"Anemonestone",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:325,growth:0.068,carrying:1891,seasonPeak:"autumn"},
      effect:{food:0.26,mood:-0.03,health:0.2},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0067",name:"Barnacleleaf",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:257,growth:0.079,carrying:1144,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.35,health:0.21},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0068",name:"Musselseed",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:313,growth:0.24,carrying:1474,seasonPeak:"spring"},
      effect:{food:0.19,mood:-0.01,health:-0.02},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0069",name:"Snailspore",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:311,growth:0.108,carrying:629,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.18,health:0.16},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0070",name:"Beetleweb",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:377,growth:0.283,carrying:223,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.07,health:0.16},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0071",name:"Antnest",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:125,growth:0.141,carrying:112,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.06,health:-0.04},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0072",name:"Beeden",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:149,growth:0.161,carrying:676,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.0,health:-0.01},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0073",name:"Mothpool",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:154,growth:0.065,carrying:1192,seasonPeak:"summer"},
      effect:{food:0.37,mood:-0.07,health:-0.1},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0074",name:"Dragonflygrove",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:363,growth:0.047,carrying:1224,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.08,health:0.19},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0075",name:"Frogmarsh",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:378,growth:0.261,carrying:1613,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.17,health:-0.08},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0076",name:"Newtcliff",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:240,growth:0.136,carrying:1914,seasonPeak:"spring"},
      effect:{food:-0.08,mood:0.16,health:-0.02},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0077",name:"Minnowreef",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:84,growth:0.111,carrying:1076,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.13,health:0.11},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0078",name:"Crabdune",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:137,growth:0.319,carrying:551,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.21,health:-0.02},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0079",name:"Shrimpkeeper",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:343,growth:0.044,carrying:493,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.36,health:-0.03},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0080",name:"Voleweaver",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:371,growth:0.092,carrying:1457,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.25,health:0.15},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0081",name:"Shrewdancer",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:95,growth:0.118,carrying:1992,seasonPeak:"summer"},
      effect:{food:0.5,mood:0.23,health:0.17},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0082",name:"Sparrowsinger",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:208,growth:0.138,carrying:1324,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.24,health:-0.04},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0083",name:"Finchburrower",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:47,growth:0.213,carrying:638,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.05,health:-0.09},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0084",name:"Herongrazer",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:379,growth:0.279,carrying:356,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.36,health:-0.07},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0085",name:"Owlhunter",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:167,growth:0.146,carrying:781,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.08,health:-0.1},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0086",name:"Foxdrifter",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:194,growth:0.286,carrying:1907,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.27,health:0.16},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0087",name:"Badgerbloom",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:214,growth:0.147,carrying:951,seasonPeak:"winter"},
      effect:{food:0.07,mood:-0.01,health:-0.09},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0088",name:"Ottercap",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:178,growth:0.082,carrying:1895,seasonPeak:"spring"},
      effect:{food:0.26,mood:0.24,health:0.01},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0089",name:"Molefrond",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:186,growth:0.139,carrying:1705,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.12,health:0.16},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0090",name:"Batroot",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:182,growth:0.142,carrying:1742,seasonPeak:"autumn"},
      effect:{food:0.07,mood:-0.09,health:-0.05},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0091",name:"Spidershell",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:307,growth:0.21,carrying:773,seasonPeak:"winter"},
      effect:{food:0.17,mood:-0.0,health:0.2},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0092",name:"Wormwing",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:393,growth:0.167,carrying:127,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.19,health:-0.08},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0093",name:"Mushroomfin",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:315,growth:0.214,carrying:639,seasonPeak:"summer"},
      effect:{food:0.45,mood:0.01,health:0.13},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0094",name:"Truffletail",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:360,growth:0.219,carrying:1288,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.23,health:0.05},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0095",name:"Slime-moldhorn",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:369,growth:0.118,carrying:1832,seasonPeak:"winter"},
      effect:{food:0.19,mood:-0.07,health:0.2},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0096",name:"Moss-pigletcrest",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:275,growth:0.291,carrying:639,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.04,health:-0.04},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0097",name:"Planktonmane",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:65,growth:0.292,carrying:135,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.21,health:0.09},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0098",name:"Jellypaw",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:37,growth:0.094,carrying:480,seasonPeak:"autumn"},
      effect:{food:0.33,mood:-0.0,health:0.24},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0099",name:"Starfisheye",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:81,growth:0.123,carrying:335,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.3,health:0.19},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0100",name:"Mossdream",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:145,growth:0.238,carrying:1359,seasonPeak:"spring"},
      effect:{food:0.46,mood:-0.01,health:0.15},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0101",name:"Fernspark",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:381,growth:0.034,carrying:1750,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.31,health:0.07},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0102",name:"Reedshade",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:419,growth:0.266,carrying:501,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.08,health:0.1},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0103",name:"Thistlelight",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:143,growth:0.113,carrying:512,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.24,health:-0.02},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0104",name:"Clovertide",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:97,growth:0.254,carrying:1187,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.24,health:-0.0},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0105",name:"Bramblestone",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:321,growth:0.237,carrying:978,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.1,health:-0.05},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0106",name:"Willowleaf",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:138,growth:0.178,carrying:1729,seasonPeak:"autumn"},
      effect:{food:0.18,mood:-0.01,health:0.04},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0107",name:"Alderseed",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:106,growth:0.158,carrying:773,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.38,health:0.15},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0108",name:"Birchspore",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:31,growth:0.04,carrying:1180,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.13,health:0.15},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0109",name:"Juniperweb",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:240,growth:0.134,carrying:579,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.04,health:-0.02},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0110",name:"Heathernest",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:50,growth:0.247,carrying:1520,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.27,health:-0.01},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0111",name:"Sedgeden",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:417,growth:0.246,carrying:519,seasonPeak:"winter"},
      effect:{food:0.48,mood:-0.03,health:-0.01},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0112",name:"Lichenpool",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:330,growth:0.302,carrying:1128,seasonPeak:"spring"},
      effect:{food:0.42,mood:-0.09,health:0.12},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0113",name:"Algaegrove",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:262,growth:0.199,carrying:665,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.14,health:0.2},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0114",name:"Kelpmarsh",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:282,growth:0.288,carrying:1743,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.26,health:-0.08},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0115",name:"Coralcliff",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:200,growth:0.18,carrying:390,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.34,health:-0.04},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0116",name:"Anemonereef",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:359,growth:0.254,carrying:1161,seasonPeak:"spring"},
      effect:{food:0.17,mood:-0.08,health:0.04},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0117",name:"Barnacledune",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:76,growth:0.041,carrying:910,seasonPeak:"summer"},
      effect:{food:-0.0,mood:0.12,health:-0.03},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0118",name:"Musselkeeper",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:272,growth:0.126,carrying:1300,seasonPeak:"autumn"},
      effect:{food:0.16,mood:-0.01,health:-0.15},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0119",name:"Snailweaver",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:132,growth:0.229,carrying:1689,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.1,health:0.13},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0120",name:"Beetledancer",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:320,growth:0.285,carrying:750,seasonPeak:"spring"},
      effect:{food:0.13,mood:-0.02,health:0.22},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0121",name:"Antsinger",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:212,growth:0.201,carrying:558,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.04,health:-0.06},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0122",name:"Beeburrower",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:312,growth:0.082,carrying:928,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.26,health:0.04},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0123",name:"Mothgrazer",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:381,growth:0.081,carrying:990,seasonPeak:"winter"},
      effect:{food:0.3,mood:0.19,health:0.06},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0124",name:"Dragonflyhunter",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:124,growth:0.079,carrying:680,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.11,health:0.18},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0125",name:"Frogdrifter",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:168,growth:0.074,carrying:1707,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.24,health:0.17},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0126",name:"Newtbloom",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:337,growth:0.045,carrying:320,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.39,health:0.05},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0127",name:"Minnowcap",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:217,growth:0.128,carrying:1842,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.04,health:0.1},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0128",name:"Crabfrond",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:133,growth:0.05,carrying:1538,seasonPeak:"spring"},
      effect:{food:0.32,mood:0.01,health:0.1},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0129",name:"Shrimproot",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:221,growth:0.295,carrying:1055,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.09,health:0.1},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0130",name:"Voleshell",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:348,growth:0.197,carrying:2012,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.25,health:0.04},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0131",name:"Shrewwing",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:154,growth:0.022,carrying:373,seasonPeak:"winter"},
      effect:{food:-0.08,mood:0.12,health:-0.1},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0132",name:"Sparrowfin",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:219,growth:0.273,carrying:702,seasonPeak:"spring"},
      effect:{food:-0.08,mood:0.38,health:0.09},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0133",name:"Finchtail",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:389,growth:0.157,carrying:566,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.01,health:0.19},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0134",name:"Heronhorn",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:226,growth:0.043,carrying:1422,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.33,health:0.18},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0135",name:"Owlcrest",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:150,growth:0.253,carrying:2003,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.16,health:-0.15},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0136",name:"Foxmane",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:165,growth:0.225,carrying:1008,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.16,health:0.05},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0137",name:"Badgerpaw",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:68,growth:0.204,carrying:965,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.02,health:0.12},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0138",name:"Ottereye",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:408,growth:0.186,carrying:876,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.37,health:-0.07},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0139",name:"Molesong",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:186,growth:0.147,carrying:1772,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.34,health:0.17},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0140",name:"Batdream",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:323,growth:0.156,carrying:1916,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.24,health:-0.03},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0141",name:"Spiderspark",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:133,growth:0.126,carrying:1508,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.39,health:0.19},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0142",name:"Wormshade",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:46,growth:0.31,carrying:344,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.36,health:-0.04},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0143",name:"Mushroomlight",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:333,growth:0.191,carrying:312,seasonPeak:"winter"},
      effect:{food:0.39,mood:-0.07,health:-0.0},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0144",name:"Truffletide",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:337,growth:0.265,carrying:1076,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.23,health:0.09},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0145",name:"Slime-moldstone",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:406,growth:0.184,carrying:1215,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.3,health:-0.14},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0146",name:"Moss-pigletleaf",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:406,growth:0.055,carrying:1992,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.21,health:-0.08},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0147",name:"Planktonseed",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:356,growth:0.098,carrying:997,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.36,health:-0.01},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0148",name:"Jellyspore",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:308,growth:0.236,carrying:304,seasonPeak:"spring"},
      effect:{food:0.34,mood:0.05,health:0.06},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0149",name:"Starfishweb",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:209,growth:0.262,carrying:1812,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.32,health:0.06},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0150",name:"Mossden",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:256,growth:0.208,carrying:620,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.23,health:-0.11},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0151",name:"Fernpool",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:349,growth:0.03,carrying:2062,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.16,health:-0.06},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0152",name:"Reedgrove",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:397,growth:0.1,carrying:1136,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.22,health:0.04},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0153",name:"Thistlemarsh",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:414,growth:0.123,carrying:155,seasonPeak:"summer"},
      effect:{food:-0.1,mood:0.09,health:-0.05},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0154",name:"Clovercliff",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:203,growth:0.244,carrying:278,seasonPeak:"autumn"},
      effect:{food:0.5,mood:0.2,health:0.02},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0155",name:"Bramblereef",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:174,growth:0.302,carrying:400,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.33,health:0.23},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0156",name:"Willowdune",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:350,growth:0.259,carrying:1217,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.01,health:-0.02},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0157",name:"Alderkeeper",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:87,growth:0.092,carrying:320,seasonPeak:"summer"},
      effect:{food:-0.06,mood:0.15,health:-0.13},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0158",name:"Birchweaver",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:266,growth:0.224,carrying:1046,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.07,health:0.01},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0159",name:"Juniperdancer",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:164,growth:0.062,carrying:957,seasonPeak:"winter"},
      effect:{food:0.16,mood:-0.05,health:0.11},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0160",name:"Heathersinger",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:369,growth:0.245,carrying:1751,seasonPeak:"spring"},
      effect:{food:0.11,mood:-0.03,health:0.18},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0161",name:"Sedgeburrower",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:256,growth:0.278,carrying:789,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.0,health:0.07},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0162",name:"Lichengrazer",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:230,growth:0.24,carrying:951,seasonPeak:"autumn"},
      effect:{food:0.46,mood:0.16,health:0.18},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0163",name:"Algaehunter",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:64,growth:0.194,carrying:136,seasonPeak:"winter"},
      effect:{food:0.35,mood:0.38,health:0.05},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0164",name:"Kelpdrifter",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:212,growth:0.19,carrying:1195,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.14,health:0.08},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0165",name:"Coralbloom",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:176,growth:0.31,carrying:1786,seasonPeak:"summer"},
      effect:{food:0.42,mood:-0.07,health:-0.08},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0166",name:"Anemonecap",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:79,growth:0.241,carrying:1976,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.2,health:-0.01},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0167",name:"Barnaclefrond",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:28,growth:0.043,carrying:391,seasonPeak:"winter"},
      effect:{food:0.28,mood:0.09,health:0.08},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0168",name:"Musselroot",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:231,growth:0.095,carrying:377,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.24,health:0.13},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0169",name:"Snailshell",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:57,growth:0.293,carrying:837,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.16,health:0.09},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0170",name:"Beetlewing",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:147,growth:0.043,carrying:280,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.37,health:0.18},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0171",name:"Antfin",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:250,growth:0.086,carrying:1472,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.15,health:0.06},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0172",name:"Beetail",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:404,growth:0.038,carrying:1740,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.33,health:0.09},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0173",name:"Mothhorn",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:384,growth:0.074,carrying:682,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.21,health:-0.08},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0174",name:"Dragonflycrest",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:185,growth:0.042,carrying:733,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.37,health:-0.02},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0175",name:"Frogmane",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:27,growth:0.097,carrying:1503,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.22,health:-0.0},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0176",name:"Newtpaw",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:247,growth:0.279,carrying:790,seasonPeak:"spring"},
      effect:{food:0.26,mood:0.19,health:0.22},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0177",name:"Minnoweye",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:166,growth:0.191,carrying:1328,seasonPeak:"summer"},
      effect:{food:0.45,mood:-0.06,health:0.16},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0178",name:"Crabsong",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:95,growth:0.093,carrying:1155,seasonPeak:"autumn"},
      effect:{food:0.31,mood:-0.0,health:-0.04},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0179",name:"Shrimpdream",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:177,growth:0.154,carrying:822,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.29,health:0.08},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0180",name:"Volespark",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:108,growth:0.026,carrying:809,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.33,health:-0.12},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0181",name:"Shrewshade",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:267,growth:0.174,carrying:2051,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.38,health:-0.03},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0182",name:"Sparrowlight",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:390,growth:0.289,carrying:1539,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.21,health:0.04},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0183",name:"Finchtide",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:321,growth:0.083,carrying:1916,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.16,health:0.04},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0184",name:"Heronstone",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:364,growth:0.186,carrying:132,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.03,health:0.1},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0185",name:"Owlleaf",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:172,growth:0.132,carrying:1868,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.13,health:-0.07},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0186",name:"Foxseed",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:407,growth:0.282,carrying:314,seasonPeak:"autumn"},
      effect:{food:0.34,mood:0.19,health:-0.05},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0187",name:"Badgerspore",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:412,growth:0.154,carrying:796,seasonPeak:"winter"},
      effect:{food:0.41,mood:0.34,health:-0.04},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0188",name:"Otterweb",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:121,growth:0.229,carrying:525,seasonPeak:"spring"},
      effect:{food:0.34,mood:0.18,health:0.19},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0189",name:"Molenest",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:115,growth:0.149,carrying:673,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.29,health:-0.03},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0190",name:"Batden",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:337,growth:0.218,carrying:718,seasonPeak:"autumn"},
      effect:{food:0.4,mood:0.4,health:-0.01},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0191",name:"Spiderpool",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:225,growth:0.071,carrying:161,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.23,health:0.05},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0192",name:"Wormgrove",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:258,growth:0.056,carrying:1403,seasonPeak:"spring"},
      effect:{food:0.27,mood:0.04,health:0.01},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0193",name:"Mushroommarsh",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:173,growth:0.316,carrying:1908,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.38,health:0.22},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0194",name:"Trufflecliff",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:372,growth:0.114,carrying:1213,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.4,health:0.08},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0195",name:"Slime-moldreef",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:86,growth:0.233,carrying:598,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.36,health:0.01},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0196",name:"Moss-pigletdune",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:36,growth:0.043,carrying:790,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.36,health:0.2},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0197",name:"Planktonkeeper",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:72,growth:0.248,carrying:918,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.36,health:0.0},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0198",name:"Jellyweaver",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:379,growth:0.295,carrying:440,seasonPeak:"autumn"},
      effect:{food:0.05,mood:-0.06,health:0.04},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0199",name:"Starfishdancer",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:126,growth:0.035,carrying:755,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.15,health:0.01},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0200",name:"Mossburrower",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:157,growth:0.03,carrying:629,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.32,health:0.17},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0201",name:"Ferngrazer",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:346,growth:0.27,carrying:329,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.28,health:0.02},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0202",name:"Reedhunter",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:33,growth:0.098,carrying:773,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.39,health:0.18},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0203",name:"Thistledrifter",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:115,growth:0.055,carrying:514,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.24,health:0.05},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0204",name:"Cloverbloom",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:315,growth:0.161,carrying:1725,seasonPeak:"spring"},
      effect:{food:-0.0,mood:0.34,health:0.11},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0205",name:"Bramblecap",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:404,growth:0.116,carrying:458,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.37,health:-0.15},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0206",name:"Willowfrond",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:386,growth:0.218,carrying:314,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.3,health:0.24},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0207",name:"Alderroot",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:332,growth:0.207,carrying:1114,seasonPeak:"winter"},
      effect:{food:0.42,mood:-0.06,health:0.2},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0208",name:"Birchshell",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:133,growth:0.158,carrying:1369,seasonPeak:"spring"},
      effect:{food:0.11,mood:-0.09,health:-0.12},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0209",name:"Juniperwing",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:110,growth:0.306,carrying:2040,seasonPeak:"summer"},
      effect:{food:-0.06,mood:0.05,health:-0.1},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0210",name:"Heatherfin",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:326,growth:0.109,carrying:1230,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.35,health:0.08},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0211",name:"Sedgetail",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:409,growth:0.11,carrying:513,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.18,health:-0.08},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0212",name:"Lichenhorn",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:90,growth:0.259,carrying:1318,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.01,health:0.12},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0213",name:"Algaecrest",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:39,growth:0.177,carrying:892,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.03,health:-0.11},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0214",name:"Kelpmane",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:57,growth:0.189,carrying:105,seasonPeak:"autumn"},
      effect:{food:0.49,mood:-0.08,health:-0.07},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0215",name:"Coralpaw",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:362,growth:0.082,carrying:598,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.31,health:-0.04},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0216",name:"Anemoneeye",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:349,growth:0.299,carrying:287,seasonPeak:"spring"},
      effect:{food:0.27,mood:0.36,health:-0.08},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0217",name:"Barnaclesong",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:379,growth:0.033,carrying:467,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.07,health:0.17},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0218",name:"Musseldream",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:28,growth:0.091,carrying:275,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.35,health:0.01},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0219",name:"Snailspark",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:188,growth:0.219,carrying:1603,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.11,health:-0.08},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0220",name:"Beetleshade",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:60,growth:0.166,carrying:882,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.1,health:0.04},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0221",name:"Antlight",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:252,growth:0.161,carrying:1350,seasonPeak:"summer"},
      effect:{food:-0.1,mood:0.13,health:0.01},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0222",name:"Beetide",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:255,growth:0.113,carrying:1515,seasonPeak:"autumn"},
      effect:{food:0.35,mood:-0.04,health:0.25},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0223",name:"Mothstone",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:129,growth:0.106,carrying:1795,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.37,health:-0.1},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0224",name:"Dragonflyleaf",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:297,growth:0.315,carrying:602,seasonPeak:"spring"},
      effect:{food:0.48,mood:0.32,health:0.09},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0225",name:"Frogseed",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:41,growth:0.046,carrying:1124,seasonPeak:"summer"},
      effect:{food:0.01,mood:-0.09,health:0.15},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0226",name:"Newtspore",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:400,growth:0.237,carrying:796,seasonPeak:"autumn"},
      effect:{food:0.07,mood:0.18,health:0.07},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0227",name:"Minnowweb",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:73,growth:0.216,carrying:1692,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.35,health:0.13},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0228",name:"Crabnest",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:156,growth:0.047,carrying:1976,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.31,health:0.08},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0229",name:"Shrimpden",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:377,growth:0.261,carrying:247,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.06,health:0.0},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0230",name:"Volepool",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:369,growth:0.079,carrying:377,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.39,health:0.17},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0231",name:"Shrewgrove",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:194,growth:0.25,carrying:452,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.14,health:0.12},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0232",name:"Sparrowmarsh",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:147,growth:0.296,carrying:618,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.24,health:0.21},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0233",name:"Finchcliff",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:284,growth:0.318,carrying:1075,seasonPeak:"summer"},
      effect:{food:0.2,mood:0.34,health:0.06},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0234",name:"Heronreef",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:247,growth:0.162,carrying:1372,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:0.04,health:0.22},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0235",name:"Owldune",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:62,growth:0.184,carrying:1619,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.09,health:-0.05},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0236",name:"Foxkeeper",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:390,growth:0.22,carrying:1575,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.0,health:0.19},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0237",name:"Badgerweaver",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:109,growth:0.146,carrying:352,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.29,health:0.05},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0238",name:"Otterdancer",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:197,growth:0.174,carrying:954,seasonPeak:"autumn"},
      effect:{food:0.37,mood:0.15,health:0.11},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0239",name:"Molesinger",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:111,growth:0.235,carrying:1643,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.25,health:0.05},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0240",name:"Batburrower",role:"fungus",biome:"twilight-marsh",eats:"detritus",
      pop:{base:329,growth:0.085,carrying:764,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.07,health:0.12},
      desc:"A fungus of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0241",name:"Spidergrazer",role:"pollinator",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:43,growth:0.03,carrying:1094,seasonPeak:"summer"},
      effect:{food:-0.04,mood:0.02,health:0.01},
      desc:"A pollinator of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0242",name:"Wormhunter",role:"plant",biome:"pearl-lagoon",eats:"sunlight",
      pop:{base:329,growth:0.156,carrying:1636,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.26,health:-0.09},
      desc:"A plant of the pearl lagoon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0243",name:"Mushroomdrifter",role:"aquatic",biome:"ironwood-forest",eats:"plankton",
      pop:{base:326,growth:0.194,carrying:430,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.35,health:-0.1},
      desc:"A aquatic of the ironwood forest; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0244",name:"Trufflebloom",role:"decomposer",biome:"cloud-orchard",eats:"detritus",
      pop:{base:206,growth:0.101,carrying:2041,seasonPeak:"spring"},
      effect:{food:0.13,mood:0.0,health:0.16},
      desc:"A decomposer of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0245",name:"Slime-moldcap",role:"herbivore",biome:"echoing-grotto",eats:"plant",
      pop:{base:342,growth:0.287,carrying:509,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.13,health:0.09},
      desc:"A herbivore of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0246",name:"Moss-pigletfrond",role:"scavenger",biome:"firefly-vale",eats:"detritus",
      pop:{base:404,growth:0.058,carrying:1100,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.03,health:0.09},
      desc:"A scavenger of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0247",name:"Planktonroot",role:"symbiont",biome:"basalt-columns",eats:"host",
      pop:{base:324,growth:0.303,carrying:693,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.27,health:0.08},
      desc:"A symbiont of the basalt columns; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0248",name:"Jellyshell",role:"predator",biome:"lotus-ponds",eats:"herbivore",
      pop:{base:229,growth:0.031,carrying:1592,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.21,health:0.02},
      desc:"A predator of the lotus ponds; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0249",name:"Starfishwing",role:"seed-disperser",biome:"aurora-tundra",eats:"plant",
      pop:{base:369,growth:0.173,carrying:773,seasonPeak:"summer"},
      effect:{food:0.4,mood:-0.1,health:-0.02},
      desc:"A seed-disperser of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0250",name:"Mosstail",role:"fungus",biome:"spice-terraces",eats:"detritus",
      pop:{base:382,growth:0.302,carrying:1873,seasonPeak:"autumn"},
      effect:{food:0.5,mood:0.21,health:0.03},
      desc:"A fungus of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0251",name:"Fernhorn",role:"pollinator",biome:"glass-beach",eats:"plant",
      pop:{base:259,growth:0.216,carrying:1051,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.35,health:-0.14},
      desc:"A pollinator of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0252",name:"Reedcrest",role:"herbivore",biome:"mosswood",eats:"plant",
      pop:{base:56,growth:0.141,carrying:239,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.09,health:0.11},
      desc:"A herbivore of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0253",name:"Thistlemane",role:"scavenger",biome:"ember-dunes",eats:"detritus",
      pop:{base:50,growth:0.179,carrying:1618,seasonPeak:"summer"},
      effect:{food:0.01,mood:-0.02,health:0.22},
      desc:"A scavenger of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0254",name:"Cloverpaw",role:"symbiont",biome:"frostmere",eats:"host",
      pop:{base:243,growth:0.044,carrying:928,seasonPeak:"autumn"},
      effect:{food:0.25,mood:0.26,health:0.11},
      desc:"A symbiont of the frostmere; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0255",name:"Brambleeye",role:"predator",biome:"coral-shallows",eats:"herbivore",
      pop:{base:360,growth:0.267,carrying:1287,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.18,health:0.11},
      desc:"A predator of the coral shallows; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0256",name:"Willowsong",role:"seed-disperser",biome:"sky-isles",eats:"plant",
      pop:{base:346,growth:0.123,carrying:2090,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.18,health:-0.09},
      desc:"A seed-disperser of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0257",name:"Alderdream",role:"fungus",biome:"obsidian-caves",eats:"detritus",
      pop:{base:41,growth:0.065,carrying:1190,seasonPeak:"summer"},
      effect:{food:-0.09,mood:0.34,health:0.15},
      desc:"A fungus of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0258",name:"Birchspark",role:"pollinator",biome:"golden-steppe",eats:"plant",
      pop:{base:365,growth:0.035,carrying:1738,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.35,health:0.05},
      desc:"A pollinator of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0259",name:"Junipershade",role:"plant",biome:"mistfen",eats:"sunlight",
      pop:{base:184,growth:0.026,carrying:938,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.23,health:-0.03},
      desc:"A plant of the mistfen; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0260",name:"Heatherlight",role:"aquatic",biome:"crystal-grove",eats:"plankton",
      pop:{base:350,growth:0.25,carrying:1474,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.09,health:-0.07},
      desc:"A aquatic of the crystal grove; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0261",name:"Sedgetide",role:"decomposer",biome:"tidal-flats",eats:"detritus",
      pop:{base:41,growth:0.168,carrying:1257,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.16,health:0.13},
      desc:"A decomposer of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0262",name:"Lichenstone",role:"herbivore",biome:"ashen-caldera",eats:"plant",
      pop:{base:46,growth:0.095,carrying:1172,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.06,health:0.24},
      desc:"A herbivore of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0263",name:"Algaeleaf",role:"scavenger",biome:"verdant-canopy",eats:"detritus",
      pop:{base:46,growth:0.034,carrying:1019,seasonPeak:"winter"},
      effect:{food:0.23,mood:0.17,health:0.13},
      desc:"A scavenger of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0264",name:"Kelpseed",role:"symbiont",biome:"moonlit-meadow",eats:"host",
      pop:{base:371,growth:0.31,carrying:1677,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.04,health:0.22},
      desc:"A symbiont of the moonlit meadow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0265",name:"Coralspore",role:"predator",biome:"salt-pans",eats:"herbivore",
      pop:{base:310,growth:0.025,carrying:915,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.09,health:-0.11},
      desc:"A predator of the salt pans; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0266",name:"Anemoneweb",role:"seed-disperser",biome:"bamboo-hollow",eats:"plant",
      pop:{base:372,growth:0.236,carrying:988,seasonPeak:"autumn"},
      effect:{food:0.47,mood:-0.06,health:0.06},
      desc:"A seed-disperser of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0267",name:"Barnaclenest",role:"fungus",biome:"glacier-shelf",eats:"detritus",
      pop:{base:355,growth:0.261,carrying:317,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.36,health:0.07},
      desc:"A fungus of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0268",name:"Musselden",role:"pollinator",biome:"savanna-bloom",eats:"plant",
      pop:{base:248,growth:0.24,carrying:1248,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.09,health:0.11},
      desc:"A pollinator of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0269",name:"Snailpool",role:"plant",biome:"deep-reef",eats:"sunlight",
      pop:{base:369,growth:0.199,carrying:1750,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.31,health:0.23},
      desc:"A plant of the deep reef; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0270",name:"Beetlegrove",role:"aquatic",biome:"pine-highlands",eats:"plankton",
      pop:{base:252,growth:0.228,carrying:1066,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.22,health:0.13},
      desc:"A aquatic of the pine highlands; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0271",name:"Antmarsh",role:"decomposer",biome:"river-delta",eats:"detritus",
      pop:{base:48,growth:0.16,carrying:1920,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.27,health:0.17},
      desc:"A decomposer of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0272",name:"Beecliff",role:"herbivore",biome:"fungal-hollow",eats:"plant",
      pop:{base:91,growth:0.204,carrying:663,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.36,health:-0.13},
      desc:"A herbivore of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0273",name:"Mothreef",role:"scavenger",biome:"storm-coast",eats:"detritus",
      pop:{base:419,growth:0.11,carrying:192,seasonPeak:"summer"},
      effect:{food:0.14,mood:0.03,health:-0.05},
      desc:"A scavenger of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0274",name:"Dragonflydune",role:"symbiont",biome:"sunken-garden",eats:"host",
      pop:{base:287,growth:0.152,carrying:489,seasonPeak:"autumn"},
      effect:{food:0.01,mood:-0.02,health:0.17},
      desc:"A symbiont of the sunken garden; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0275",name:"Frogkeeper",role:"predator",biome:"amber-desert",eats:"herbivore",
      pop:{base:323,growth:0.312,carrying:1062,seasonPeak:"winter"},
      effect:{food:0.3,mood:0.21,health:-0.07},
      desc:"A predator of the amber desert; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0276",name:"Newtweaver",role:"seed-disperser",biome:"twilight-marsh",eats:"plant",
      pop:{base:251,growth:0.263,carrying:196,seasonPeak:"spring"},
      effect:{food:0.18,mood:-0.06,health:-0.14},
      desc:"A seed-disperser of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0277",name:"Minnowdancer",role:"fungus",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:172,growth:0.32,carrying:1287,seasonPeak:"summer"},
      effect:{food:0.14,mood:0.19,health:-0.07},
      desc:"A fungus of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0278",name:"Crabsinger",role:"pollinator",biome:"pearl-lagoon",eats:"plant",
      pop:{base:127,growth:0.049,carrying:1956,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.32,health:-0.04},
      desc:"A pollinator of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0279",name:"Shrimpburrower",role:"plant",biome:"ironwood-forest",eats:"sunlight",
      pop:{base:385,growth:0.259,carrying:464,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.33,health:0.0},
      desc:"A plant of the ironwood forest; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0280",name:"Volegrazer",role:"aquatic",biome:"cloud-orchard",eats:"plankton",
      pop:{base:396,growth:0.138,carrying:653,seasonPeak:"spring"},
      effect:{food:-0.04,mood:0.05,health:0.04},
      desc:"A aquatic of the cloud orchard; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0281",name:"Shrewhunter",role:"decomposer",biome:"echoing-grotto",eats:"detritus",
      pop:{base:82,growth:0.318,carrying:419,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.2,health:-0.11},
      desc:"A decomposer of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0282",name:"Sparrowdrifter",role:"herbivore",biome:"firefly-vale",eats:"plant",
      pop:{base:346,growth:0.234,carrying:573,seasonPeak:"autumn"},
      effect:{food:0.38,mood:-0.06,health:0.13},
      desc:"A herbivore of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0283",name:"Finchbloom",role:"scavenger",biome:"basalt-columns",eats:"detritus",
      pop:{base:298,growth:0.264,carrying:1728,seasonPeak:"winter"},
      effect:{food:0.41,mood:0.13,health:0.21},
      desc:"A scavenger of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0284",name:"Heroncap",role:"symbiont",biome:"lotus-ponds",eats:"host",
      pop:{base:303,growth:0.289,carrying:1236,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.4,health:0.11},
      desc:"A symbiont of the lotus ponds; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0285",name:"Owlfrond",role:"predator",biome:"aurora-tundra",eats:"herbivore",
      pop:{base:218,growth:0.226,carrying:553,seasonPeak:"summer"},
      effect:{food:0.26,mood:-0.0,health:-0.06},
      desc:"A predator of the aurora tundra; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0286",name:"Foxroot",role:"seed-disperser",biome:"spice-terraces",eats:"plant",
      pop:{base:90,growth:0.042,carrying:630,seasonPeak:"autumn"},
      effect:{food:0.44,mood:-0.07,health:-0.08},
      desc:"A seed-disperser of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0287",name:"Badgershell",role:"fungus",biome:"glass-beach",eats:"detritus",
      pop:{base:169,growth:0.141,carrying:1765,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.12,health:0.05},
      desc:"A fungus of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0288",name:"Otterwing",role:"decomposer",biome:"mosswood",eats:"detritus",
      pop:{base:384,growth:0.025,carrying:229,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.18,health:0.11},
      desc:"A decomposer of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0289",name:"Molefin",role:"herbivore",biome:"ember-dunes",eats:"plant",
      pop:{base:33,growth:0.199,carrying:1395,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.14,health:0.12},
      desc:"A herbivore of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0290",name:"Battail",role:"scavenger",biome:"frostmere",eats:"detritus",
      pop:{base:329,growth:0.316,carrying:1636,seasonPeak:"autumn"},
      effect:{food:0.5,mood:0.06,health:0.03},
      desc:"A scavenger of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0291",name:"Spiderhorn",role:"symbiont",biome:"coral-shallows",eats:"host",
      pop:{base:188,growth:0.104,carrying:507,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.22,health:0.11},
      desc:"A symbiont of the coral shallows; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0292",name:"Wormcrest",role:"predator",biome:"sky-isles",eats:"herbivore",
      pop:{base:273,growth:0.047,carrying:153,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.09,health:0.05},
      desc:"A predator of the sky isles; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0293",name:"Mushroommane",role:"seed-disperser",biome:"obsidian-caves",eats:"plant",
      pop:{base:124,growth:0.284,carrying:1882,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.27,health:-0.04},
      desc:"A seed-disperser of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0294",name:"Trufflepaw",role:"fungus",biome:"golden-steppe",eats:"detritus",
      pop:{base:63,growth:0.079,carrying:458,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.02,health:0.19},
      desc:"A fungus of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0295",name:"Slime-moldeye",role:"pollinator",biome:"mistfen",eats:"plant",
      pop:{base:129,growth:0.202,carrying:771,seasonPeak:"winter"},
      effect:{food:0.2,mood:0.29,health:0.06},
      desc:"A pollinator of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0296",name:"Moss-pigletsong",role:"plant",biome:"crystal-grove",eats:"sunlight",
      pop:{base:240,growth:0.296,carrying:1668,seasonPeak:"spring"},
      effect:{food:0.24,mood:-0.09,health:0.12},
      desc:"A plant of the crystal grove; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0297",name:"Planktondream",role:"aquatic",biome:"tidal-flats",eats:"plankton",
      pop:{base:214,growth:0.3,carrying:675,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.18,health:-0.04},
      desc:"A aquatic of the tidal flats; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0298",name:"Jellyspark",role:"decomposer",biome:"ashen-caldera",eats:"detritus",
      pop:{base:75,growth:0.07,carrying:1115,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.37,health:-0.08},
      desc:"A decomposer of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0299",name:"Starfishshade",role:"herbivore",biome:"verdant-canopy",eats:"plant",
      pop:{base:50,growth:0.253,carrying:1988,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.1,health:0.22},
      desc:"A herbivore of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0300",name:"Mosstide",role:"scavenger",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:68,growth:0.259,carrying:1626,seasonPeak:"spring"},
      effect:{food:0.24,mood:-0.0,health:0.22},
      desc:"A scavenger of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0301",name:"Fernstone",role:"symbiont",biome:"salt-pans",eats:"host",
      pop:{base:136,growth:0.201,carrying:1156,seasonPeak:"summer"},
      effect:{food:0.31,mood:-0.0,health:0.22},
      desc:"A symbiont of the salt pans; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0302",name:"Reedleaf",role:"predator",biome:"bamboo-hollow",eats:"herbivore",
      pop:{base:73,growth:0.184,carrying:2045,seasonPeak:"autumn"},
      effect:{food:0.45,mood:-0.08,health:0.1},
      desc:"A predator of the bamboo hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0303",name:"Thistleseed",role:"seed-disperser",biome:"glacier-shelf",eats:"plant",
      pop:{base:286,growth:0.245,carrying:1327,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.31,health:0.04},
      desc:"A seed-disperser of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0304",name:"Cloverspore",role:"fungus",biome:"savanna-bloom",eats:"detritus",
      pop:{base:265,growth:0.184,carrying:1511,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.35,health:-0.0},
      desc:"A fungus of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0305",name:"Brambleweb",role:"pollinator",biome:"deep-reef",eats:"plant",
      pop:{base:210,growth:0.138,carrying:340,seasonPeak:"summer"},
      effect:{food:0.19,mood:-0.05,health:0.19},
      desc:"A pollinator of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0306",name:"Willownest",role:"plant",biome:"pine-highlands",eats:"sunlight",
      pop:{base:404,growth:0.239,carrying:1846,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.21,health:-0.03},
      desc:"A plant of the pine highlands; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0307",name:"Alderden",role:"aquatic",biome:"river-delta",eats:"plankton",
      pop:{base:270,growth:0.032,carrying:1503,seasonPeak:"winter"},
      effect:{food:0.2,mood:0.02,health:0.18},
      desc:"A aquatic of the river delta; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0308",name:"Birchpool",role:"decomposer",biome:"fungal-hollow",eats:"detritus",
      pop:{base:126,growth:0.155,carrying:1167,seasonPeak:"spring"},
      effect:{food:0.02,mood:-0.01,health:-0.03},
      desc:"A decomposer of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0309",name:"Junipergrove",role:"herbivore",biome:"storm-coast",eats:"plant",
      pop:{base:255,growth:0.111,carrying:1168,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.28,health:-0.13},
      desc:"A herbivore of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0310",name:"Heathermarsh",role:"scavenger",biome:"sunken-garden",eats:"detritus",
      pop:{base:400,growth:0.099,carrying:513,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.24,health:0.11},
      desc:"A scavenger of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0311",name:"Sedgecliff",role:"symbiont",biome:"amber-desert",eats:"host",
      pop:{base:416,growth:0.231,carrying:784,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.05,health:0.14},
      desc:"A symbiont of the amber desert; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0312",name:"Lichenreef",role:"predator",biome:"twilight-marsh",eats:"herbivore",
      pop:{base:256,growth:0.123,carrying:1749,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.03,health:0.13},
      desc:"A predator of the twilight marsh; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0313",name:"Algaedune",role:"seed-disperser",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:265,growth:0.12,carrying:433,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.32,health:0.15},
      desc:"A seed-disperser of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0314",name:"Kelpkeeper",role:"fungus",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:355,growth:0.165,carrying:349,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.29,health:0.06},
      desc:"A fungus of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0315",name:"Coralweaver",role:"pollinator",biome:"ironwood-forest",eats:"plant",
      pop:{base:125,growth:0.125,carrying:1075,seasonPeak:"winter"},
      effect:{food:0.28,mood:0.31,health:-0.06},
      desc:"A pollinator of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0316",name:"Anemonedancer",role:"plant",biome:"cloud-orchard",eats:"sunlight",
      pop:{base:215,growth:0.09,carrying:986,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.33,health:0.16},
      desc:"A plant of the cloud orchard; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0317",name:"Barnaclesinger",role:"aquatic",biome:"echoing-grotto",eats:"plankton",
      pop:{base:379,growth:0.069,carrying:847,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.11,health:-0.14},
      desc:"A aquatic of the echoing grotto; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0318",name:"Musselburrower",role:"decomposer",biome:"firefly-vale",eats:"detritus",
      pop:{base:341,growth:0.281,carrying:402,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.07,health:-0.15},
      desc:"A decomposer of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0319",name:"Snailgrazer",role:"herbivore",biome:"basalt-columns",eats:"plant",
      pop:{base:190,growth:0.248,carrying:779,seasonPeak:"winter"},
      effect:{food:0.41,mood:-0.09,health:0.11},
      desc:"A herbivore of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0320",name:"Beetlehunter",role:"scavenger",biome:"lotus-ponds",eats:"detritus",
      pop:{base:139,growth:0.125,carrying:927,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.26,health:0.02},
      desc:"A scavenger of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0321",name:"Antdrifter",role:"symbiont",biome:"aurora-tundra",eats:"host",
      pop:{base:289,growth:0.04,carrying:2077,seasonPeak:"summer"},
      effect:{food:-0.02,mood:-0.07,health:-0.07},
      desc:"A symbiont of the aurora tundra; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0322",name:"Beebloom",role:"predator",biome:"spice-terraces",eats:"herbivore",
      pop:{base:359,growth:0.033,carrying:547,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.04,health:0.22},
      desc:"A predator of the spice terraces; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0323",name:"Mothcap",role:"seed-disperser",biome:"glass-beach",eats:"plant",
      pop:{base:26,growth:0.045,carrying:1566,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.19,health:-0.14},
      desc:"A seed-disperser of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0324",name:"Dragonflyfrond",role:"aquatic",biome:"mosswood",eats:"plankton",
      pop:{base:84,growth:0.319,carrying:564,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.17,health:-0.02},
      desc:"A aquatic of the mosswood; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0325",name:"Frogroot",role:"decomposer",biome:"ember-dunes",eats:"detritus",
      pop:{base:194,growth:0.247,carrying:984,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.22,health:-0.14},
      desc:"A decomposer of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0326",name:"Newtshell",role:"herbivore",biome:"frostmere",eats:"plant",
      pop:{base:43,growth:0.228,carrying:876,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.37,health:0.02},
      desc:"A herbivore of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0327",name:"Minnowwing",role:"scavenger",biome:"coral-shallows",eats:"detritus",
      pop:{base:246,growth:0.251,carrying:1735,seasonPeak:"winter"},
      effect:{food:0.26,mood:-0.08,health:-0.04},
      desc:"A scavenger of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0328",name:"Crabfin",role:"symbiont",biome:"sky-isles",eats:"host",
      pop:{base:53,growth:0.036,carrying:1747,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.25,health:0.15},
      desc:"A symbiont of the sky isles; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0329",name:"Shrimptail",role:"predator",biome:"obsidian-caves",eats:"herbivore",
      pop:{base:311,growth:0.101,carrying:1930,seasonPeak:"summer"},
      effect:{food:0.22,mood:-0.01,health:0.13},
      desc:"A predator of the obsidian caves; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0330",name:"Volehorn",role:"seed-disperser",biome:"golden-steppe",eats:"plant",
      pop:{base:298,growth:0.074,carrying:557,seasonPeak:"autumn"},
      effect:{food:0.25,mood:0.29,health:-0.07},
      desc:"A seed-disperser of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0331",name:"Shrewcrest",role:"fungus",biome:"mistfen",eats:"detritus",
      pop:{base:35,growth:0.098,carrying:1956,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.19,health:0.12},
      desc:"A fungus of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0332",name:"Sparrowmane",role:"pollinator",biome:"crystal-grove",eats:"plant",
      pop:{base:174,growth:0.117,carrying:426,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.4,health:0.13},
      desc:"A pollinator of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0333",name:"Finchpaw",role:"plant",biome:"tidal-flats",eats:"sunlight",
      pop:{base:74,growth:0.259,carrying:458,seasonPeak:"summer"},
      effect:{food:0.09,mood:-0.04,health:-0.11},
      desc:"A plant of the tidal flats; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0334",name:"Heroneye",role:"aquatic",biome:"ashen-caldera",eats:"plankton",
      pop:{base:404,growth:0.16,carrying:1948,seasonPeak:"autumn"},
      effect:{food:0.11,mood:-0.08,health:0.19},
      desc:"A aquatic of the ashen caldera; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0335",name:"Owlsong",role:"decomposer",biome:"verdant-canopy",eats:"detritus",
      pop:{base:95,growth:0.141,carrying:911,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.26,health:0.12},
      desc:"A decomposer of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0336",name:"Foxdream",role:"herbivore",biome:"moonlit-meadow",eats:"plant",
      pop:{base:412,growth:0.255,carrying:1437,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.19,health:0.24},
      desc:"A herbivore of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0337",name:"Badgerspark",role:"scavenger",biome:"salt-pans",eats:"detritus",
      pop:{base:99,growth:0.048,carrying:296,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.11,health:0.01},
      desc:"A scavenger of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0338",name:"Ottershade",role:"symbiont",biome:"bamboo-hollow",eats:"host",
      pop:{base:37,growth:0.09,carrying:1888,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.11,health:-0.0},
      desc:"A symbiont of the bamboo hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0339",name:"Molelight",role:"predator",biome:"glacier-shelf",eats:"herbivore",
      pop:{base:371,growth:0.311,carrying:1571,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.29,health:-0.13},
      desc:"A predator of the glacier shelf; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0340",name:"Battide",role:"seed-disperser",biome:"savanna-bloom",eats:"plant",
      pop:{base:282,growth:0.18,carrying:640,seasonPeak:"spring"},
      effect:{food:0.2,mood:-0.04,health:0.12},
      desc:"A seed-disperser of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0341",name:"Spiderstone",role:"fungus",biome:"deep-reef",eats:"detritus",
      pop:{base:194,growth:0.054,carrying:1953,seasonPeak:"summer"},
      effect:{food:0.5,mood:0.09,health:0.24},
      desc:"A fungus of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0342",name:"Wormleaf",role:"pollinator",biome:"pine-highlands",eats:"plant",
      pop:{base:177,growth:0.262,carrying:830,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.09,health:-0.05},
      desc:"A pollinator of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0343",name:"Mushroomseed",role:"plant",biome:"river-delta",eats:"sunlight",
      pop:{base:286,growth:0.317,carrying:231,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.02,health:0.19},
      desc:"A plant of the river delta; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0344",name:"Trufflespore",role:"aquatic",biome:"fungal-hollow",eats:"plankton",
      pop:{base:368,growth:0.082,carrying:926,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.24,health:-0.08},
      desc:"A aquatic of the fungal hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0345",name:"Slime-moldweb",role:"decomposer",biome:"storm-coast",eats:"detritus",
      pop:{base:231,growth:0.048,carrying:1685,seasonPeak:"summer"},
      effect:{food:0.07,mood:0.21,health:0.16},
      desc:"A decomposer of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0346",name:"Moss-pigletnest",role:"herbivore",biome:"sunken-garden",eats:"plant",
      pop:{base:176,growth:0.026,carrying:1370,seasonPeak:"autumn"},
      effect:{food:0.09,mood:-0.03,health:0.19},
      desc:"A herbivore of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0347",name:"Planktonden",role:"scavenger",biome:"amber-desert",eats:"detritus",
      pop:{base:137,growth:0.211,carrying:192,seasonPeak:"winter"},
      effect:{food:0.48,mood:-0.08,health:0.04},
      desc:"A scavenger of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0348",name:"Jellypool",role:"symbiont",biome:"twilight-marsh",eats:"host",
      pop:{base:226,growth:0.155,carrying:285,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.38,health:0.07},
      desc:"A symbiont of the twilight marsh; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0349",name:"Starfishgrove",role:"predator",biome:"wind-carved-canyon",eats:"herbivore",
      pop:{base:63,growth:0.24,carrying:591,seasonPeak:"summer"},
      effect:{food:0.27,mood:-0.02,health:-0.07},
      desc:"A predator of the wind carved canyon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0350",name:"Mosscliff",role:"seed-disperser",biome:"pearl-lagoon",eats:"plant",
      pop:{base:371,growth:0.195,carrying:395,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.12,health:0.12},
      desc:"A seed-disperser of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0351",name:"Fernreef",role:"fungus",biome:"ironwood-forest",eats:"detritus",
      pop:{base:69,growth:0.141,carrying:1545,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.38,health:0.14},
      desc:"A fungus of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0352",name:"Reeddune",role:"pollinator",biome:"cloud-orchard",eats:"plant",
      pop:{base:374,growth:0.246,carrying:910,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.38,health:0.11},
      desc:"A pollinator of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0353",name:"Thistlekeeper",role:"plant",biome:"echoing-grotto",eats:"sunlight",
      pop:{base:407,growth:0.265,carrying:651,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.17,health:0.17},
      desc:"A plant of the echoing grotto; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0354",name:"Cloverweaver",role:"aquatic",biome:"firefly-vale",eats:"plankton",
      pop:{base:381,growth:0.199,carrying:968,seasonPeak:"autumn"},
      effect:{food:0.4,mood:-0.0,health:0.01},
      desc:"A aquatic of the firefly vale; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0355",name:"Brambledancer",role:"decomposer",biome:"basalt-columns",eats:"detritus",
      pop:{base:197,growth:0.058,carrying:326,seasonPeak:"winter"},
      effect:{food:0.21,mood:-0.05,health:0.03},
      desc:"A decomposer of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0356",name:"Willowsinger",role:"herbivore",biome:"lotus-ponds",eats:"plant",
      pop:{base:84,growth:0.158,carrying:1822,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.08,health:-0.06},
      desc:"A herbivore of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0357",name:"Alderburrower",role:"scavenger",biome:"aurora-tundra",eats:"detritus",
      pop:{base:188,growth:0.038,carrying:1136,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.16,health:-0.06},
      desc:"A scavenger of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0358",name:"Birchgrazer",role:"symbiont",biome:"spice-terraces",eats:"host",
      pop:{base:417,growth:0.274,carrying:1772,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:-0.07,health:-0.06},
      desc:"A symbiont of the spice terraces; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0359",name:"Juniperhunter",role:"predator",biome:"glass-beach",eats:"herbivore",
      pop:{base:240,growth:0.272,carrying:1425,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.19,health:0.13},
      desc:"A predator of the glass beach; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0360",name:"Heatherdrifter",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:309,growth:0.12,carrying:134,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.1,health:0.1},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0361",name:"Sedgebloom",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:256,growth:0.316,carrying:1958,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.17,health:-0.04},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0362",name:"Lichencap",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:261,growth:0.046,carrying:557,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.13,health:0.25},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0363",name:"Algaefrond",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:113,growth:0.127,carrying:563,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.13,health:-0.07},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0364",name:"Kelproot",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:325,growth:0.17,carrying:1688,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.1,health:-0.01},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0365",name:"Coralshell",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:39,growth:0.045,carrying:611,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.37,health:0.02},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0366",name:"Anemonewing",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:122,growth:0.173,carrying:1632,seasonPeak:"autumn"},
      effect:{food:0.1,mood:-0.1,health:-0.01},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0367",name:"Barnaclefin",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:235,growth:0.165,carrying:751,seasonPeak:"winter"},
      effect:{food:0.15,mood:-0.03,health:-0.12},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0368",name:"Musseltail",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:389,growth:0.259,carrying:1787,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.14,health:0.23},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0369",name:"Snailhorn",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:339,growth:0.232,carrying:1383,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.23,health:0.01},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0370",name:"Beetlecrest",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:384,growth:0.165,carrying:931,seasonPeak:"autumn"},
      effect:{food:0.21,mood:0.35,health:-0.11},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0371",name:"Antmane",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:350,growth:0.04,carrying:613,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.02,health:-0.03},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0372",name:"Beepaw",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:330,growth:0.148,carrying:868,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.03,health:0.1},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0373",name:"Motheye",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:126,growth:0.106,carrying:1754,seasonPeak:"summer"},
      effect:{food:-0.04,mood:-0.09,health:0.19},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0374",name:"Dragonflysong",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:295,growth:0.091,carrying:1019,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.22,health:0.21},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0375",name:"Frogdream",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:399,growth:0.025,carrying:2039,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.22,health:0.04},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0376",name:"Newtspark",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:387,growth:0.226,carrying:941,seasonPeak:"spring"},
      effect:{food:0.12,mood:-0.07,health:0.12},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0377",name:"Minnowshade",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:29,growth:0.075,carrying:2059,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.36,health:0.24},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0378",name:"Crablight",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:161,growth:0.291,carrying:1411,seasonPeak:"autumn"},
      effect:{food:0.46,mood:0.18,health:-0.13},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0379",name:"Shrimptide",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:302,growth:0.29,carrying:419,seasonPeak:"winter"},
      effect:{food:-0.09,mood:-0.09,health:0.21},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0380",name:"Volestone",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:310,growth:0.264,carrying:2017,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.18,health:0.13},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0381",name:"Shrewleaf",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:141,growth:0.115,carrying:169,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.27,health:0.08},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0382",name:"Sparrowseed",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:407,growth:0.074,carrying:1949,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.21,health:-0.08},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0383",name:"Finchspore",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:25,growth:0.224,carrying:1084,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.38,health:-0.05},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0384",name:"Heronweb",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:348,growth:0.181,carrying:2038,seasonPeak:"spring"},
      effect:{food:0.14,mood:-0.06,health:-0.06},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0385",name:"Owlnest",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:73,growth:0.106,carrying:257,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.38,health:-0.08},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0386",name:"Foxden",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:90,growth:0.032,carrying:1263,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.1,health:0.07},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0387",name:"Badgerpool",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:207,growth:0.146,carrying:942,seasonPeak:"winter"},
      effect:{food:0.31,mood:0.02,health:0.17},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0388",name:"Ottergrove",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:22,growth:0.056,carrying:809,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.03,health:0.21},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0389",name:"Molemarsh",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:101,growth:0.049,carrying:2059,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.19,health:0.22},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0390",name:"Batcliff",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:103,growth:0.211,carrying:174,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.38,health:0.2},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0391",name:"Spiderreef",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:300,growth:0.078,carrying:1664,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.18,health:0.05},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0392",name:"Wormdune",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:117,growth:0.202,carrying:1298,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.21,health:-0.05},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0393",name:"Mushroomkeeper",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:43,growth:0.1,carrying:913,seasonPeak:"summer"},
      effect:{food:0.35,mood:0.26,health:0.23},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0394",name:"Truffleweaver",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:178,growth:0.119,carrying:1034,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.11,health:-0.02},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0395",name:"Slime-molddancer",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:143,growth:0.052,carrying:1119,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.15,health:0.13},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0396",name:"Moss-pigletsinger",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:76,growth:0.026,carrying:1347,seasonPeak:"spring"},
      effect:{food:0.41,mood:0.11,health:-0.06},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0397",name:"Planktonburrower",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:77,growth:0.157,carrying:531,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.06,health:-0.12},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0398",name:"Jellygrazer",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:398,growth:0.026,carrying:441,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.17,health:0.04},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0399",name:"Starfishhunter",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:380,growth:0.156,carrying:431,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.29,health:0.14},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0400",name:"Mossbloom",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:194,growth:0.179,carrying:1099,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.16,health:-0.01},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0401",name:"Ferncap",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:317,growth:0.25,carrying:330,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.07,health:-0.09},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0402",name:"Reedfrond",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:104,growth:0.151,carrying:995,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.37,health:0.04},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0403",name:"Thistleroot",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:309,growth:0.14,carrying:1799,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.02,health:0.25},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0404",name:"Clovershell",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:324,growth:0.054,carrying:905,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.36,health:-0.08},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0405",name:"Bramblewing",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:189,growth:0.297,carrying:977,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.13,health:0.21},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0406",name:"Willowfin",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:388,growth:0.241,carrying:1277,seasonPeak:"autumn"},
      effect:{food:0.46,mood:-0.1,health:0.24},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0407",name:"Aldertail",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:264,growth:0.047,carrying:1253,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.0,health:-0.14},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0408",name:"Birchhorn",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:120,growth:0.287,carrying:988,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.39,health:0.1},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0409",name:"Junipercrest",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:99,growth:0.273,carrying:539,seasonPeak:"summer"},
      effect:{food:-0.1,mood:-0.05,health:-0.1},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0410",name:"Heathermane",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:35,growth:0.22,carrying:690,seasonPeak:"autumn"},
      effect:{food:0.42,mood:-0.03,health:0.04},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0411",name:"Sedgepaw",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:231,growth:0.236,carrying:1691,seasonPeak:"winter"},
      effect:{food:0.25,mood:-0.05,health:-0.06},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0412",name:"Licheneye",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:209,growth:0.168,carrying:1529,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.11,health:0.08},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0413",name:"Algaesong",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:67,growth:0.201,carrying:1316,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.06,health:0.18},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0414",name:"Kelpdream",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:394,growth:0.257,carrying:466,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.38,health:-0.14},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0415",name:"Coralspark",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:220,growth:0.197,carrying:433,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.11,health:0.15},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0416",name:"Anemoneshade",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:153,growth:0.246,carrying:495,seasonPeak:"spring"},
      effect:{food:0.48,mood:0.18,health:0.11},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0417",name:"Barnaclelight",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:406,growth:0.085,carrying:514,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.28,health:-0.1},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0418",name:"Musseltide",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:384,growth:0.025,carrying:1655,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.06,health:0.01},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0419",name:"Snailstone",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:362,growth:0.226,carrying:728,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.38,health:-0.02},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0420",name:"Beetleleaf",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:222,growth:0.12,carrying:277,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.27,health:-0.15},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0421",name:"Antseed",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:125,growth:0.293,carrying:828,seasonPeak:"summer"},
      effect:{food:-0.1,mood:0.38,health:-0.13},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0422",name:"Beespore",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:325,growth:0.215,carrying:1141,seasonPeak:"autumn"},
      effect:{food:0.1,mood:-0.04,health:-0.01},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0423",name:"Mothweb",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:254,growth:0.076,carrying:527,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.35,health:-0.05},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0424",name:"Dragonflynest",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:203,growth:0.035,carrying:165,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.22,health:-0.09},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0425",name:"Frogden",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:402,growth:0.116,carrying:1142,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.01,health:0.02},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0426",name:"Newtpool",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:200,growth:0.168,carrying:115,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.06,health:0.2},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0427",name:"Minnowgrove",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:119,growth:0.247,carrying:1896,seasonPeak:"winter"},
      effect:{food:0.36,mood:0.07,health:-0.13},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0428",name:"Crabmarsh",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:276,growth:0.104,carrying:1957,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.16,health:0.2},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0429",name:"Shrimpcliff",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:247,growth:0.203,carrying:1699,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.32,health:-0.06},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0430",name:"Volereef",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:69,growth:0.132,carrying:880,seasonPeak:"autumn"},
      effect:{food:0.21,mood:0.25,health:0.02},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0431",name:"Shrewdune",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:202,growth:0.222,carrying:2016,seasonPeak:"winter"},
      effect:{food:0.43,mood:0.21,health:-0.05},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0432",name:"Sparrowkeeper",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:160,growth:0.099,carrying:558,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.13,health:-0.01},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0433",name:"Finchweaver",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:247,growth:0.28,carrying:498,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.08,health:-0.09},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0434",name:"Herondancer",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:99,growth:0.228,carrying:1663,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.34,health:0.12},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0435",name:"Owlsinger",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:101,growth:0.128,carrying:1780,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.03,health:0.01},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0436",name:"Foxburrower",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:329,growth:0.187,carrying:857,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.31,health:-0.1},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0437",name:"Badgergrazer",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:135,growth:0.125,carrying:892,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.37,health:0.09},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0438",name:"Otterhunter",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:70,growth:0.128,carrying:188,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.27,health:-0.13},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0439",name:"Moledrifter",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:82,growth:0.159,carrying:1664,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.06,health:-0.15},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0440",name:"Batbloom",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:52,growth:0.089,carrying:1069,seasonPeak:"spring"},
      effect:{food:0.37,mood:0.07,health:-0.08},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0441",name:"Spidercap",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:294,growth:0.312,carrying:1036,seasonPeak:"summer"},
      effect:{food:-0.04,mood:0.07,health:0.02},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0442",name:"Wormfrond",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:202,growth:0.128,carrying:1582,seasonPeak:"autumn"},
      effect:{food:0.38,mood:-0.03,health:0.15},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0443",name:"Mushroomroot",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:208,growth:0.276,carrying:537,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.31,health:-0.03},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0444",name:"Truffleshell",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:230,growth:0.107,carrying:1666,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.04,health:0.13},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0445",name:"Slime-moldwing",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:32,growth:0.17,carrying:1809,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.26,health:0.11},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0446",name:"Moss-pigletfin",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:217,growth:0.208,carrying:203,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.04,health:0.14},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0447",name:"Planktontail",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:68,growth:0.271,carrying:510,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.33,health:-0.0},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0448",name:"Jellyhorn",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:160,growth:0.053,carrying:1350,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.37,health:0.25},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0449",name:"Starfishcrest",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:190,growth:0.277,carrying:1671,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.27,health:0.23},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0450",name:"Mosspaw",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:234,growth:0.066,carrying:129,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.21,health:-0.08},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0451",name:"Ferneye",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:293,growth:0.158,carrying:1325,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.28,health:0.09},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0452",name:"Reedsong",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:245,growth:0.19,carrying:1088,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.35,health:-0.12},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0453",name:"Thistledream",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:405,growth:0.216,carrying:138,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.09,health:0.16},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0454",name:"Cloverspark",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:350,growth:0.304,carrying:1061,seasonPeak:"autumn"},
      effect:{food:0.4,mood:0.12,health:-0.11},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0455",name:"Brambleshade",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:353,growth:0.041,carrying:132,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.37,health:-0.04},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0456",name:"Willowlight",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:125,growth:0.208,carrying:2053,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.2,health:0.03},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0457",name:"Aldertide",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:287,growth:0.061,carrying:1234,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.02,health:-0.09},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0458",name:"Birchstone",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:306,growth:0.148,carrying:1894,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.36,health:0.12},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0459",name:"Juniperleaf",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:188,growth:0.217,carrying:1507,seasonPeak:"winter"},
      effect:{food:-0.1,mood:0.22,health:-0.03},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0460",name:"Heatherseed",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:165,growth:0.284,carrying:1281,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.12,health:-0.14},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0461",name:"Sedgespore",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:339,growth:0.167,carrying:717,seasonPeak:"summer"},
      effect:{food:0.22,mood:0.08,health:0.05},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0462",name:"Lichenweb",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:65,growth:0.135,carrying:1127,seasonPeak:"autumn"},
      effect:{food:0.17,mood:-0.04,health:0.11},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0463",name:"Algaenest",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:174,growth:0.101,carrying:2044,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.03,health:-0.07},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0464",name:"Kelpden",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:318,growth:0.158,carrying:1694,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.08,health:0.21},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0465",name:"Coralpool",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:340,growth:0.118,carrying:2062,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.07,health:-0.04},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0466",name:"Anemonegrove",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:145,growth:0.25,carrying:1812,seasonPeak:"autumn"},
      effect:{food:0.2,mood:-0.07,health:-0.04},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0467",name:"Barnaclemarsh",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:374,growth:0.268,carrying:1969,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.2,health:0.14},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0468",name:"Musselcliff",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:249,growth:0.065,carrying:1339,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.37,health:0.02},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0469",name:"Snailreef",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:153,growth:0.287,carrying:930,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.05,health:0.02},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0470",name:"Beetledune",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:252,growth:0.264,carrying:1932,seasonPeak:"autumn"},
      effect:{food:0.21,mood:0.35,health:0.04},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0471",name:"Antkeeper",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:61,growth:0.085,carrying:1794,seasonPeak:"winter"},
      effect:{food:0.03,mood:-0.08,health:-0.12},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0472",name:"Beeweaver",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:30,growth:0.125,carrying:1729,seasonPeak:"spring"},
      effect:{food:0.11,mood:-0.09,health:-0.02},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0473",name:"Mothdancer",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:410,growth:0.141,carrying:1656,seasonPeak:"summer"},
      effect:{food:-0.04,mood:0.26,health:-0.05},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0474",name:"Dragonflysinger",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:48,growth:0.168,carrying:249,seasonPeak:"autumn"},
      effect:{food:0.25,mood:0.2,health:0.15},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0475",name:"Frogburrower",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:308,growth:0.228,carrying:822,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.2,health:0.21},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0476",name:"Newtgrazer",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:402,growth:0.047,carrying:1539,seasonPeak:"spring"},
      effect:{food:0.05,mood:-0.01,health:-0.08},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0477",name:"Minnowhunter",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:250,growth:0.163,carrying:141,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.22,health:0.02},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0478",name:"Crabdrifter",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:297,growth:0.257,carrying:2074,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.32,health:0.13},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0479",name:"Shrimpbloom",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:29,growth:0.17,carrying:1653,seasonPeak:"winter"},
      effect:{food:0.08,mood:-0.01,health:-0.07},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0480",name:"Volecap",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:378,growth:0.291,carrying:206,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.16,health:0.19},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0481",name:"Shrewfrond",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:20,growth:0.138,carrying:1170,seasonPeak:"summer"},
      effect:{food:0.14,mood:0.1,health:0.02},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0482",name:"Sparrowroot",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:225,growth:0.11,carrying:978,seasonPeak:"autumn"},
      effect:{food:0.46,mood:-0.02,health:-0.14},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0483",name:"Finchshell",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:279,growth:0.234,carrying:1003,seasonPeak:"winter"},
      effect:{food:0.43,mood:0.1,health:-0.09},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0484",name:"Heronwing",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:154,growth:0.111,carrying:1006,seasonPeak:"spring"},
      effect:{food:0.14,mood:-0.07,health:0.16},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0485",name:"Owlfin",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:32,growth:0.082,carrying:203,seasonPeak:"summer"},
      effect:{food:0.45,mood:0.11,health:-0.02},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0486",name:"Foxtail",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:108,growth:0.072,carrying:1808,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.0,health:0.14},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0487",name:"Badgerhorn",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:97,growth:0.06,carrying:416,seasonPeak:"winter"},
      effect:{food:0.33,mood:-0.0,health:0.0},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0488",name:"Ottercrest",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:94,growth:0.247,carrying:1842,seasonPeak:"spring"},
      effect:{food:0.41,mood:0.16,health:0.1},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0489",name:"Molemane",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:240,growth:0.281,carrying:339,seasonPeak:"summer"},
      effect:{food:0.08,mood:-0.06,health:0.22},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0490",name:"Batpaw",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:177,growth:0.277,carrying:2065,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.1,health:0.01},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0491",name:"Spidereye",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:60,growth:0.316,carrying:971,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.22,health:0.19},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0492",name:"Wormsong",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:333,growth:0.037,carrying:1640,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.19,health:-0.13},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0493",name:"Mushroomdream",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:232,growth:0.291,carrying:536,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.05,health:0.19},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0494",name:"Trufflespark",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:179,growth:0.082,carrying:617,seasonPeak:"autumn"},
      effect:{food:0.19,mood:0.3,health:-0.09},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0495",name:"Slime-moldshade",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:242,growth:0.103,carrying:1198,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.12,health:0.07},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0496",name:"Moss-pigletlight",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:44,growth:0.158,carrying:1885,seasonPeak:"spring"},
      effect:{food:0.23,mood:-0.05,health:0.09},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0497",name:"Planktontide",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:320,growth:0.028,carrying:1576,seasonPeak:"summer"},
      effect:{food:0.25,mood:0.36,health:0.06},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0498",name:"Jellystone",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:413,growth:0.098,carrying:1055,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.23,health:0.01},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0499",name:"Starfishleaf",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:317,growth:0.254,carrying:1259,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.34,health:-0.04},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0500",name:"Mossspore",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:320,growth:0.071,carrying:1292,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.39,health:-0.09},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0501",name:"Fernweb",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:402,growth:0.19,carrying:1278,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.22,health:0.17},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0502",name:"Reednest",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:30,growth:0.284,carrying:550,seasonPeak:"autumn"},
      effect:{food:0.17,mood:0.16,health:0.22},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0503",name:"Thistleden",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:66,growth:0.223,carrying:1706,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.22,health:0.05},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0504",name:"Cloverpool",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:213,growth:0.183,carrying:964,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.02,health:-0.12},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0505",name:"Bramblegrove",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:197,growth:0.272,carrying:1832,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.03,health:-0.1},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0506",name:"Willowmarsh",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:124,growth:0.193,carrying:2074,seasonPeak:"autumn"},
      effect:{food:0.25,mood:0.15,health:0.1},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0507",name:"Aldercliff",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:159,growth:0.247,carrying:831,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.33,health:0.01},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0508",name:"Birchreef",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:205,growth:0.215,carrying:493,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.0,health:0.17},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0509",name:"Juniperdune",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:59,growth:0.082,carrying:1321,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.02,health:-0.03},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0510",name:"Heatherkeeper",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:97,growth:0.172,carrying:1891,seasonPeak:"autumn"},
      effect:{food:0.37,mood:-0.09,health:0.22},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0511",name:"Sedgeweaver",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:207,growth:0.315,carrying:943,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.37,health:0.15},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0512",name:"Lichendancer",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:83,growth:0.239,carrying:1198,seasonPeak:"spring"},
      effect:{food:0.39,mood:0.12,health:-0.12},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0513",name:"Algaesinger",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:260,growth:0.239,carrying:1582,seasonPeak:"summer"},
      effect:{food:0.37,mood:-0.09,health:-0.11},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0514",name:"Kelpburrower",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:168,growth:0.169,carrying:495,seasonPeak:"autumn"},
      effect:{food:0.02,mood:-0.1,health:-0.11},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0515",name:"Coralgrazer",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:146,growth:0.144,carrying:478,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.38,health:0.15},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0516",name:"Anemonehunter",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:338,growth:0.156,carrying:1640,seasonPeak:"spring"},
      effect:{food:-0.04,mood:0.09,health:0.05},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0517",name:"Barnacledrifter",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:77,growth:0.241,carrying:408,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.37,health:-0.02},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0518",name:"Musselbloom",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:113,growth:0.306,carrying:847,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.27,health:0.04},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0519",name:"Snailcap",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:152,growth:0.125,carrying:693,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.16,health:-0.13},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0520",name:"Beetlefrond",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:199,growth:0.02,carrying:1396,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.09,health:-0.12},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0521",name:"Antroot",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:208,growth:0.286,carrying:1448,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.35,health:-0.12},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0522",name:"Beeshell",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:224,growth:0.037,carrying:1479,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.18,health:0.24},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0523",name:"Mothwing",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:291,growth:0.254,carrying:530,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.1,health:0.08},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0524",name:"Dragonflyfin",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:192,growth:0.157,carrying:953,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.29,health:0.05},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0525",name:"Frogtail",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:215,growth:0.184,carrying:155,seasonPeak:"summer"},
      effect:{food:0.5,mood:0.39,health:0.04},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0526",name:"Newthorn",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:158,growth:0.06,carrying:2018,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.1,health:-0.08},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0527",name:"Minnowcrest",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:270,growth:0.084,carrying:1944,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.08,health:0.11},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0528",name:"Crabmane",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:377,growth:0.188,carrying:1767,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.27,health:-0.01},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0529",name:"Shrimppaw",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:82,growth:0.124,carrying:768,seasonPeak:"summer"},
      effect:{food:0.47,mood:-0.01,health:0.11},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0530",name:"Voleeye",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:226,growth:0.319,carrying:1902,seasonPeak:"autumn"},
      effect:{food:0.38,mood:-0.08,health:0.19},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0531",name:"Shrewsong",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:69,growth:0.02,carrying:493,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.29,health:0.02},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0532",name:"Sparrowdream",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:140,growth:0.245,carrying:978,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.34,health:0.23},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0533",name:"Finchspark",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:278,growth:0.312,carrying:763,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.08,health:0.04},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0534",name:"Heronshade",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:289,growth:0.292,carrying:1120,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.06,health:0.04},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0535",name:"Owllight",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:307,growth:0.16,carrying:405,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.16,health:-0.1},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0536",name:"Foxtide",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:56,growth:0.208,carrying:1241,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.4,health:-0.08},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0537",name:"Badgerstone",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:210,growth:0.216,carrying:843,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.16,health:0.09},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0538",name:"Otterleaf",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:164,growth:0.129,carrying:1631,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.1,health:0.14},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0539",name:"Moleseed",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:60,growth:0.127,carrying:864,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.05,health:0.15},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0540",name:"Batspore",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:58,growth:0.261,carrying:1464,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.03,health:0.04},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0541",name:"Spiderweb",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:345,growth:0.215,carrying:1248,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.32,health:0.24},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0542",name:"Wormnest",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:170,growth:0.318,carrying:2004,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.38,health:0.21},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0543",name:"Mushroomden",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:247,growth:0.095,carrying:1697,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.29,health:-0.07},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0544",name:"Trufflepool",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:377,growth:0.127,carrying:379,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.22,health:-0.09},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0545",name:"Slime-moldgrove",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:73,growth:0.1,carrying:1976,seasonPeak:"summer"},
      effect:{food:0.13,mood:-0.03,health:0.21},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0546",name:"Moss-pigletmarsh",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:349,growth:0.028,carrying:1074,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.02,health:0.22},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0547",name:"Planktoncliff",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:139,growth:0.134,carrying:1408,seasonPeak:"winter"},
      effect:{food:0.23,mood:-0.01,health:-0.15},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0548",name:"Jellyreef",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:96,growth:0.044,carrying:1543,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.29,health:0.2},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0549",name:"Starfishdune",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:318,growth:0.313,carrying:640,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.03,health:-0.15},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0550",name:"Mossweaver",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:60,growth:0.319,carrying:645,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.16,health:0.05},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0551",name:"Ferndancer",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:199,growth:0.058,carrying:327,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.12,health:-0.14},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0552",name:"Reedsinger",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:87,growth:0.205,carrying:305,seasonPeak:"spring"},
      effect:{food:0.01,mood:-0.08,health:-0.06},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0553",name:"Thistleburrower",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:79,growth:0.063,carrying:976,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.31,health:-0.15},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0554",name:"Clovergrazer",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:286,growth:0.074,carrying:667,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.25,health:0.02},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0555",name:"Bramblehunter",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:379,growth:0.197,carrying:335,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.06,health:0.1},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0556",name:"Willowdrifter",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:278,growth:0.109,carrying:1391,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.0,health:0.23},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0557",name:"Alderbloom",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:406,growth:0.176,carrying:1056,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.2,health:-0.14},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0558",name:"Birchcap",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:189,growth:0.276,carrying:677,seasonPeak:"autumn"},
      effect:{food:0.43,mood:0.3,health:0.1},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0559",name:"Juniperfrond",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:63,growth:0.225,carrying:124,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.06,health:-0.05},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0560",name:"Heatherroot",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:194,growth:0.105,carrying:1113,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.32,health:0.19},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0561",name:"Sedgeshell",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:411,growth:0.133,carrying:1837,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.36,health:0.23},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0562",name:"Lichenwing",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:69,growth:0.236,carrying:1336,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.16,health:-0.14},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0563",name:"Algaefin",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:286,growth:0.122,carrying:559,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.15,health:0.18},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0564",name:"Kelptail",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:268,growth:0.114,carrying:1019,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.27,health:0.01},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0565",name:"Coralhorn",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:344,growth:0.075,carrying:1599,seasonPeak:"summer"},
      effect:{food:-0.04,mood:-0.09,health:-0.11},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0566",name:"Anemonecrest",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:390,growth:0.271,carrying:812,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.08,health:0.07},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0567",name:"Barnaclemane",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:104,growth:0.03,carrying:1703,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.03,health:-0.07},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0568",name:"Musselpaw",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:266,growth:0.151,carrying:1627,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.26,health:-0.06},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0569",name:"Snaileye",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:274,growth:0.072,carrying:1298,seasonPeak:"summer"},
      effect:{food:0.25,mood:0.17,health:0.03},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0570",name:"Beetlesong",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:243,growth:0.088,carrying:1284,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.11,health:0.12},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0571",name:"Antdream",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:115,growth:0.029,carrying:494,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.22,health:0.23},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0572",name:"Beespark",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:244,growth:0.036,carrying:805,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.33,health:0.08},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0573",name:"Mothshade",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:173,growth:0.161,carrying:1672,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.14,health:0.19},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0574",name:"Dragonflylight",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:192,growth:0.28,carrying:274,seasonPeak:"autumn"},
      effect:{food:0.38,mood:-0.06,health:0.0},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0575",name:"Frogtide",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:250,growth:0.076,carrying:1426,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.04,health:0.07},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0576",name:"Newtstone",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:355,growth:0.109,carrying:1126,seasonPeak:"spring"},
      effect:{food:-0.04,mood:-0.08,health:0.06},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0577",name:"Minnowleaf",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:22,growth:0.158,carrying:1703,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.33,health:0.22},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0578",name:"Crabseed",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:229,growth:0.243,carrying:1801,seasonPeak:"autumn"},
      effect:{food:0.45,mood:0.12,health:0.18},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0579",name:"Shrimpspore",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:148,growth:0.226,carrying:1377,seasonPeak:"winter"},
      effect:{food:0.49,mood:-0.08,health:-0.14},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0580",name:"Voleweb",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:342,growth:0.101,carrying:228,seasonPeak:"spring"},
      effect:{food:-0.04,mood:-0.08,health:-0.13},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0581",name:"Shrewnest",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:354,growth:0.311,carrying:1847,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.15,health:0.09},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0582",name:"Sparrowden",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:38,growth:0.257,carrying:1631,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.35,health:-0.06},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0583",name:"Finchpool",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:168,growth:0.183,carrying:703,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.02,health:0.24},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0584",name:"Herongrove",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:365,growth:0.104,carrying:137,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.24,health:0.08},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0585",name:"Owlmarsh",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:259,growth:0.2,carrying:1168,seasonPeak:"summer"},
      effect:{food:-0.01,mood:0.03,health:0.16},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0586",name:"Foxcliff",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:127,growth:0.174,carrying:256,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.33,health:0.13},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0587",name:"Badgerreef",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:138,growth:0.031,carrying:188,seasonPeak:"winter"},
      effect:{food:0.36,mood:0.2,health:0.16},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0588",name:"Otterdune",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:339,growth:0.294,carrying:2018,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.04,health:0.11},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0589",name:"Molekeeper",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:202,growth:0.038,carrying:849,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.26,health:-0.0},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0590",name:"Batweaver",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:116,growth:0.261,carrying:1225,seasonPeak:"autumn"},
      effect:{food:0.38,mood:-0.1,health:-0.04},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0591",name:"Spiderdancer",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:207,growth:0.183,carrying:569,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.14,health:0.03},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0592",name:"Wormsinger",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:44,growth:0.033,carrying:544,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.01,health:-0.09},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0593",name:"Mushroomburrower",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:242,growth:0.177,carrying:1879,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.27,health:-0.14},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0594",name:"Trufflegrazer",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:354,growth:0.089,carrying:1802,seasonPeak:"autumn"},
      effect:{food:0.0,mood:0.25,health:0.07},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0595",name:"Slime-moldhunter",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:373,growth:0.143,carrying:869,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.39,health:-0.12},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0596",name:"Moss-pigletdrifter",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:300,growth:0.206,carrying:1785,seasonPeak:"spring"},
      effect:{food:0.35,mood:-0.04,health:-0.09},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0597",name:"Planktonbloom",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:22,growth:0.048,carrying:1696,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.38,health:-0.08},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0598",name:"Jellycap",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:162,growth:0.195,carrying:224,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.31,health:0.12},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0599",name:"Starfishfrond",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:21,growth:0.116,carrying:753,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.11,health:0.24},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0600",name:"Mossshell",role:"fungus",biome:"twilight-marsh",eats:"detritus",
      pop:{base:289,growth:0.132,carrying:1255,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.17,health:0.06},
      desc:"A fungus of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0601",name:"Fernwing",role:"pollinator",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:306,growth:0.116,carrying:501,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.4,health:-0.15},
      desc:"A pollinator of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0602",name:"Reedfin",role:"plant",biome:"pearl-lagoon",eats:"sunlight",
      pop:{base:173,growth:0.222,carrying:1119,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.32,health:0.18},
      desc:"A plant of the pearl lagoon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0603",name:"Thistletail",role:"aquatic",biome:"ironwood-forest",eats:"plankton",
      pop:{base:126,growth:0.117,carrying:1738,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.03,health:-0.1},
      desc:"A aquatic of the ironwood forest; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0604",name:"Cloverhorn",role:"decomposer",biome:"cloud-orchard",eats:"detritus",
      pop:{base:134,growth:0.236,carrying:1762,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.14,health:0.17},
      desc:"A decomposer of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0605",name:"Bramblecrest",role:"herbivore",biome:"echoing-grotto",eats:"plant",
      pop:{base:356,growth:0.319,carrying:672,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.26,health:0.18},
      desc:"A herbivore of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0606",name:"Willowmane",role:"scavenger",biome:"firefly-vale",eats:"detritus",
      pop:{base:349,growth:0.247,carrying:289,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.34,health:0.0},
      desc:"A scavenger of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0607",name:"Alderpaw",role:"symbiont",biome:"basalt-columns",eats:"host",
      pop:{base:140,growth:0.079,carrying:1049,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.04,health:0.05},
      desc:"A symbiont of the basalt columns; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0608",name:"Bircheye",role:"predator",biome:"lotus-ponds",eats:"herbivore",
      pop:{base:198,growth:0.1,carrying:302,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.16,health:-0.14},
      desc:"A predator of the lotus ponds; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0609",name:"Junipersong",role:"seed-disperser",biome:"aurora-tundra",eats:"plant",
      pop:{base:411,growth:0.115,carrying:1711,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.15,health:-0.05},
      desc:"A seed-disperser of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0610",name:"Heatherdream",role:"fungus",biome:"spice-terraces",eats:"detritus",
      pop:{base:64,growth:0.062,carrying:1489,seasonPeak:"autumn"},
      effect:{food:-0.1,mood:0.27,health:0.22},
      desc:"A fungus of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0611",name:"Sedgespark",role:"pollinator",biome:"glass-beach",eats:"plant",
      pop:{base:97,growth:0.196,carrying:417,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.16,health:-0.11},
      desc:"A pollinator of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0612",name:"Lichenshade",role:"herbivore",biome:"mosswood",eats:"plant",
      pop:{base:269,growth:0.277,carrying:790,seasonPeak:"spring"},
      effect:{food:-0.03,mood:-0.05,health:-0.11},
      desc:"A herbivore of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0613",name:"Algaelight",role:"scavenger",biome:"ember-dunes",eats:"detritus",
      pop:{base:419,growth:0.038,carrying:319,seasonPeak:"summer"},
      effect:{food:-0.1,mood:-0.09,health:0.07},
      desc:"A scavenger of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0614",name:"Kelptide",role:"symbiont",biome:"frostmere",eats:"host",
      pop:{base:274,growth:0.102,carrying:996,seasonPeak:"autumn"},
      effect:{food:0.16,mood:0.12,health:-0.07},
      desc:"A symbiont of the frostmere; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0615",name:"Coralstone",role:"predator",biome:"coral-shallows",eats:"herbivore",
      pop:{base:112,growth:0.28,carrying:1121,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.3,health:0.03},
      desc:"A predator of the coral shallows; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0616",name:"Anemoneleaf",role:"seed-disperser",biome:"sky-isles",eats:"plant",
      pop:{base:302,growth:0.127,carrying:2083,seasonPeak:"spring"},
      effect:{food:0.22,mood:-0.08,health:0.01},
      desc:"A seed-disperser of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0617",name:"Barnacleseed",role:"fungus",biome:"obsidian-caves",eats:"detritus",
      pop:{base:45,growth:0.149,carrying:1593,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.37,health:0.07},
      desc:"A fungus of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0618",name:"Musselspore",role:"pollinator",biome:"golden-steppe",eats:"plant",
      pop:{base:198,growth:0.273,carrying:1025,seasonPeak:"autumn"},
      effect:{food:0.04,mood:-0.07,health:0.17},
      desc:"A pollinator of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0619",name:"Snailweb",role:"plant",biome:"mistfen",eats:"sunlight",
      pop:{base:340,growth:0.107,carrying:266,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.07,health:0.1},
      desc:"A plant of the mistfen; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0620",name:"Beetlenest",role:"aquatic",biome:"crystal-grove",eats:"plankton",
      pop:{base:172,growth:0.259,carrying:1919,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.15,health:-0.13},
      desc:"A aquatic of the crystal grove; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0621",name:"Antden",role:"decomposer",biome:"tidal-flats",eats:"detritus",
      pop:{base:263,growth:0.211,carrying:1791,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.02,health:-0.07},
      desc:"A decomposer of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0622",name:"Beepool",role:"herbivore",biome:"ashen-caldera",eats:"plant",
      pop:{base:69,growth:0.07,carrying:1350,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.24,health:0.06},
      desc:"A herbivore of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0623",name:"Mothgrove",role:"scavenger",biome:"verdant-canopy",eats:"detritus",
      pop:{base:380,growth:0.154,carrying:1668,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.04,health:0.07},
      desc:"A scavenger of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0624",name:"Dragonflymarsh",role:"symbiont",biome:"moonlit-meadow",eats:"host",
      pop:{base:247,growth:0.215,carrying:212,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.09,health:0.24},
      desc:"A symbiont of the moonlit meadow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0625",name:"Frogcliff",role:"predator",biome:"salt-pans",eats:"herbivore",
      pop:{base:113,growth:0.301,carrying:138,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.32,health:-0.03},
      desc:"A predator of the salt pans; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0626",name:"Newtreef",role:"seed-disperser",biome:"bamboo-hollow",eats:"plant",
      pop:{base:105,growth:0.319,carrying:587,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.38,health:0.04},
      desc:"A seed-disperser of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0627",name:"Minnowdune",role:"fungus",biome:"glacier-shelf",eats:"detritus",
      pop:{base:392,growth:0.205,carrying:725,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.2,health:0.11},
      desc:"A fungus of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0628",name:"Crabkeeper",role:"pollinator",biome:"savanna-bloom",eats:"plant",
      pop:{base:203,growth:0.068,carrying:110,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.18,health:-0.06},
      desc:"A pollinator of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0629",name:"Shrimpweaver",role:"plant",biome:"deep-reef",eats:"sunlight",
      pop:{base:155,growth:0.11,carrying:1678,seasonPeak:"summer"},
      effect:{food:-0.05,mood:-0.1,health:0.16},
      desc:"A plant of the deep reef; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0630",name:"Voledancer",role:"aquatic",biome:"pine-highlands",eats:"plankton",
      pop:{base:82,growth:0.272,carrying:142,seasonPeak:"autumn"},
      effect:{food:0.07,mood:-0.09,health:-0.09},
      desc:"A aquatic of the pine highlands; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0631",name:"Shrewsinger",role:"decomposer",biome:"river-delta",eats:"detritus",
      pop:{base:234,growth:0.025,carrying:1611,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.35,health:0.22},
      desc:"A decomposer of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0632",name:"Sparrowburrower",role:"herbivore",biome:"fungal-hollow",eats:"plant",
      pop:{base:44,growth:0.312,carrying:845,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.34,health:-0.03},
      desc:"A herbivore of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0633",name:"Finchgrazer",role:"scavenger",biome:"storm-coast",eats:"detritus",
      pop:{base:247,growth:0.256,carrying:494,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.35,health:-0.09},
      desc:"A scavenger of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0634",name:"Heronhunter",role:"symbiont",biome:"sunken-garden",eats:"host",
      pop:{base:213,growth:0.076,carrying:1597,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.35,health:-0.1},
      desc:"A symbiont of the sunken garden; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0635",name:"Owldrifter",role:"predator",biome:"amber-desert",eats:"herbivore",
      pop:{base:327,growth:0.309,carrying:1045,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.01,health:0.18},
      desc:"A predator of the amber desert; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0636",name:"Foxbloom",role:"seed-disperser",biome:"twilight-marsh",eats:"plant",
      pop:{base:56,growth:0.066,carrying:743,seasonPeak:"spring"},
      effect:{food:-0.0,mood:0.37,health:0.09},
      desc:"A seed-disperser of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0637",name:"Badgercap",role:"fungus",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:166,growth:0.292,carrying:864,seasonPeak:"summer"},
      effect:{food:0.35,mood:0.26,health:-0.08},
      desc:"A fungus of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0638",name:"Otterfrond",role:"pollinator",biome:"pearl-lagoon",eats:"plant",
      pop:{base:52,growth:0.163,carrying:191,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.08,health:0.07},
      desc:"A pollinator of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0639",name:"Moleroot",role:"plant",biome:"ironwood-forest",eats:"sunlight",
      pop:{base:220,growth:0.229,carrying:106,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.4,health:0.03},
      desc:"A plant of the ironwood forest; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0640",name:"Batshell",role:"aquatic",biome:"cloud-orchard",eats:"plankton",
      pop:{base:52,growth:0.05,carrying:1469,seasonPeak:"spring"},
      effect:{food:0.3,mood:-0.03,health:-0.07},
      desc:"A aquatic of the cloud orchard; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0641",name:"Spiderwing",role:"decomposer",biome:"echoing-grotto",eats:"detritus",
      pop:{base:26,growth:0.139,carrying:511,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.23,health:0.02},
      desc:"A decomposer of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0642",name:"Wormfin",role:"herbivore",biome:"firefly-vale",eats:"plant",
      pop:{base:124,growth:0.183,carrying:579,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.1,health:-0.0},
      desc:"A herbivore of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0643",name:"Mushroomtail",role:"scavenger",biome:"basalt-columns",eats:"detritus",
      pop:{base:233,growth:0.115,carrying:434,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.09,health:-0.09},
      desc:"A scavenger of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0644",name:"Trufflehorn",role:"symbiont",biome:"lotus-ponds",eats:"host",
      pop:{base:124,growth:0.078,carrying:726,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.27,health:-0.03},
      desc:"A symbiont of the lotus ponds; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0645",name:"Slime-moldcrest",role:"predator",biome:"aurora-tundra",eats:"herbivore",
      pop:{base:355,growth:0.302,carrying:1945,seasonPeak:"summer"},
      effect:{food:0.23,mood:-0.03,health:-0.1},
      desc:"A predator of the aurora tundra; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0646",name:"Moss-pigletmane",role:"seed-disperser",biome:"spice-terraces",eats:"plant",
      pop:{base:202,growth:0.179,carrying:835,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.26,health:-0.01},
      desc:"A seed-disperser of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0647",name:"Planktonpaw",role:"fungus",biome:"glass-beach",eats:"detritus",
      pop:{base:145,growth:0.138,carrying:1046,seasonPeak:"winter"},
      effect:{food:0.2,mood:0.03,health:-0.01},
      desc:"A fungus of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0648",name:"Jellyeye",role:"decomposer",biome:"mosswood",eats:"detritus",
      pop:{base:208,growth:0.273,carrying:166,seasonPeak:"spring"},
      effect:{food:0.48,mood:0.11,health:0.1},
      desc:"A decomposer of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0649",name:"Starfishsong",role:"herbivore",biome:"ember-dunes",eats:"plant",
      pop:{base:178,growth:0.149,carrying:1945,seasonPeak:"summer"},
      effect:{food:0.45,mood:0.19,health:-0.09},
      desc:"A herbivore of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0650",name:"Mossspark",role:"scavenger",biome:"frostmere",eats:"detritus",
      pop:{base:314,growth:0.227,carrying:798,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.31,health:-0.0},
      desc:"A scavenger of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0651",name:"Fernshade",role:"symbiont",biome:"coral-shallows",eats:"host",
      pop:{base:290,growth:0.316,carrying:1891,seasonPeak:"winter"},
      effect:{food:0.39,mood:-0.04,health:-0.14},
      desc:"A symbiont of the coral shallows; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0652",name:"Reedlight",role:"predator",biome:"sky-isles",eats:"herbivore",
      pop:{base:159,growth:0.263,carrying:1907,seasonPeak:"spring"},
      effect:{food:0.13,mood:0.39,health:-0.08},
      desc:"A predator of the sky isles; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0653",name:"Thistletide",role:"seed-disperser",biome:"obsidian-caves",eats:"plant",
      pop:{base:295,growth:0.058,carrying:1342,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.32,health:0.18},
      desc:"A seed-disperser of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0654",name:"Cloverstone",role:"fungus",biome:"golden-steppe",eats:"detritus",
      pop:{base:319,growth:0.178,carrying:972,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.16,health:-0.14},
      desc:"A fungus of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0655",name:"Brambleleaf",role:"pollinator",biome:"mistfen",eats:"plant",
      pop:{base:140,growth:0.114,carrying:723,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.1,health:-0.0},
      desc:"A pollinator of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0656",name:"Willowseed",role:"plant",biome:"crystal-grove",eats:"sunlight",
      pop:{base:100,growth:0.089,carrying:685,seasonPeak:"spring"},
      effect:{food:0.29,mood:-0.07,health:0.23},
      desc:"A plant of the crystal grove; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0657",name:"Alderspore",role:"aquatic",biome:"tidal-flats",eats:"plankton",
      pop:{base:203,growth:0.098,carrying:105,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.16,health:0.08},
      desc:"A aquatic of the tidal flats; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0658",name:"Birchweb",role:"decomposer",biome:"ashen-caldera",eats:"detritus",
      pop:{base:404,growth:0.185,carrying:244,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.17,health:0.21},
      desc:"A decomposer of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0659",name:"Junipernest",role:"herbivore",biome:"verdant-canopy",eats:"plant",
      pop:{base:314,growth:0.098,carrying:1854,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.1,health:0.07},
      desc:"A herbivore of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0660",name:"Heatherden",role:"scavenger",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:233,growth:0.048,carrying:2026,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.19,health:0.23},
      desc:"A scavenger of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0661",name:"Sedgepool",role:"symbiont",biome:"salt-pans",eats:"host",
      pop:{base:257,growth:0.121,carrying:1192,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.19,health:0.12},
      desc:"A symbiont of the salt pans; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0662",name:"Lichengrove",role:"predator",biome:"bamboo-hollow",eats:"herbivore",
      pop:{base:283,growth:0.037,carrying:787,seasonPeak:"autumn"},
      effect:{food:-0.1,mood:0.29,health:0.18},
      desc:"A predator of the bamboo hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0663",name:"Algaemarsh",role:"seed-disperser",biome:"glacier-shelf",eats:"plant",
      pop:{base:392,growth:0.23,carrying:654,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.08,health:0.05},
      desc:"A seed-disperser of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0664",name:"Kelpcliff",role:"fungus",biome:"savanna-bloom",eats:"detritus",
      pop:{base:291,growth:0.073,carrying:1774,seasonPeak:"spring"},
      effect:{food:0.32,mood:-0.03,health:-0.07},
      desc:"A fungus of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0665",name:"Coralreef",role:"pollinator",biome:"deep-reef",eats:"plant",
      pop:{base:148,growth:0.091,carrying:1746,seasonPeak:"summer"},
      effect:{food:0.05,mood:-0.01,health:0.09},
      desc:"A pollinator of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0666",name:"Anemonedune",role:"plant",biome:"pine-highlands",eats:"sunlight",
      pop:{base:91,growth:0.191,carrying:1772,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.24,health:0.24},
      desc:"A plant of the pine highlands; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0667",name:"Barnaclekeeper",role:"aquatic",biome:"river-delta",eats:"plankton",
      pop:{base:356,growth:0.261,carrying:265,seasonPeak:"winter"},
      effect:{food:0.25,mood:-0.09,health:0.04},
      desc:"A aquatic of the river delta; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0668",name:"Musselweaver",role:"decomposer",biome:"fungal-hollow",eats:"detritus",
      pop:{base:221,growth:0.124,carrying:234,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.25,health:-0.09},
      desc:"A decomposer of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0669",name:"Snaildancer",role:"herbivore",biome:"storm-coast",eats:"plant",
      pop:{base:58,growth:0.255,carrying:317,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.08,health:-0.07},
      desc:"A herbivore of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0670",name:"Beetlesinger",role:"scavenger",biome:"sunken-garden",eats:"detritus",
      pop:{base:156,growth:0.094,carrying:1794,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.11,health:-0.13},
      desc:"A scavenger of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0671",name:"Antburrower",role:"symbiont",biome:"amber-desert",eats:"host",
      pop:{base:86,growth:0.297,carrying:1481,seasonPeak:"winter"},
      effect:{food:0.3,mood:0.2,health:0.01},
      desc:"A symbiont of the amber desert; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0672",name:"Beegrazer",role:"predator",biome:"twilight-marsh",eats:"herbivore",
      pop:{base:157,growth:0.313,carrying:1973,seasonPeak:"spring"},
      effect:{food:0.44,mood:0.23,health:0.25},
      desc:"A predator of the twilight marsh; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0673",name:"Mothhunter",role:"seed-disperser",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:169,growth:0.127,carrying:651,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.06,health:0.04},
      desc:"A seed-disperser of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0674",name:"Dragonflydrifter",role:"fungus",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:177,growth:0.056,carrying:1759,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.06,health:0.11},
      desc:"A fungus of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0675",name:"Frogbloom",role:"pollinator",biome:"ironwood-forest",eats:"plant",
      pop:{base:34,growth:0.285,carrying:1935,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.02,health:0.22},
      desc:"A pollinator of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0676",name:"Newtcap",role:"plant",biome:"cloud-orchard",eats:"sunlight",
      pop:{base:57,growth:0.195,carrying:1599,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.26,health:0.22},
      desc:"A plant of the cloud orchard; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0677",name:"Minnowfrond",role:"aquatic",biome:"echoing-grotto",eats:"plankton",
      pop:{base:86,growth:0.268,carrying:1368,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.23,health:-0.01},
      desc:"A aquatic of the echoing grotto; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0678",name:"Crabroot",role:"decomposer",biome:"firefly-vale",eats:"detritus",
      pop:{base:158,growth:0.087,carrying:1593,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.26,health:-0.04},
      desc:"A decomposer of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0679",name:"Shrimpshell",role:"herbivore",biome:"basalt-columns",eats:"plant",
      pop:{base:298,growth:0.139,carrying:2087,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.27,health:0.16},
      desc:"A herbivore of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0680",name:"Volewing",role:"scavenger",biome:"lotus-ponds",eats:"detritus",
      pop:{base:274,growth:0.272,carrying:1036,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.33,health:-0.11},
      desc:"A scavenger of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0681",name:"Shrewfin",role:"symbiont",biome:"aurora-tundra",eats:"host",
      pop:{base:330,growth:0.247,carrying:1784,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.22,health:0.12},
      desc:"A symbiont of the aurora tundra; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0682",name:"Sparrowtail",role:"predator",biome:"spice-terraces",eats:"herbivore",
      pop:{base:313,growth:0.114,carrying:803,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.23,health:-0.07},
      desc:"A predator of the spice terraces; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0683",name:"Finchhorn",role:"seed-disperser",biome:"glass-beach",eats:"plant",
      pop:{base:131,growth:0.076,carrying:1701,seasonPeak:"winter"},
      effect:{food:0.32,mood:0.37,health:0.03},
      desc:"A seed-disperser of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0684",name:"Heroncrest",role:"aquatic",biome:"mosswood",eats:"plankton",
      pop:{base:64,growth:0.209,carrying:235,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.26,health:0.05},
      desc:"A aquatic of the mosswood; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0685",name:"Owlmane",role:"decomposer",biome:"ember-dunes",eats:"detritus",
      pop:{base:144,growth:0.129,carrying:1676,seasonPeak:"summer"},
      effect:{food:0.45,mood:-0.02,health:0.2},
      desc:"A decomposer of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0686",name:"Foxpaw",role:"herbivore",biome:"frostmere",eats:"plant",
      pop:{base:89,growth:0.284,carrying:657,seasonPeak:"autumn"},
      effect:{food:0.33,mood:-0.02,health:0.21},
      desc:"A herbivore of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0687",name:"Badgereye",role:"scavenger",biome:"coral-shallows",eats:"detritus",
      pop:{base:83,growth:0.026,carrying:998,seasonPeak:"winter"},
      effect:{food:-0.06,mood:0.13,health:-0.14},
      desc:"A scavenger of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0688",name:"Ottersong",role:"symbiont",biome:"sky-isles",eats:"host",
      pop:{base:187,growth:0.172,carrying:570,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.16,health:-0.07},
      desc:"A symbiont of the sky isles; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0689",name:"Moledream",role:"predator",biome:"obsidian-caves",eats:"herbivore",
      pop:{base:55,growth:0.236,carrying:1043,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.0,health:-0.03},
      desc:"A predator of the obsidian caves; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0690",name:"Batspark",role:"seed-disperser",biome:"golden-steppe",eats:"plant",
      pop:{base:295,growth:0.27,carrying:1192,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.01,health:0.11},
      desc:"A seed-disperser of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0691",name:"Spidershade",role:"fungus",biome:"mistfen",eats:"detritus",
      pop:{base:326,growth:0.254,carrying:1842,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.14,health:0.06},
      desc:"A fungus of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0692",name:"Wormlight",role:"pollinator",biome:"crystal-grove",eats:"plant",
      pop:{base:149,growth:0.292,carrying:1686,seasonPeak:"spring"},
      effect:{food:0.16,mood:-0.08,health:-0.03},
      desc:"A pollinator of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0693",name:"Mushroomtide",role:"plant",biome:"tidal-flats",eats:"sunlight",
      pop:{base:356,growth:0.199,carrying:1882,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.02,health:-0.1},
      desc:"A plant of the tidal flats; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0694",name:"Trufflestone",role:"aquatic",biome:"ashen-caldera",eats:"plankton",
      pop:{base:42,growth:0.272,carrying:1346,seasonPeak:"autumn"},
      effect:{food:0.07,mood:0.03,health:-0.02},
      desc:"A aquatic of the ashen caldera; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0695",name:"Slime-moldleaf",role:"decomposer",biome:"verdant-canopy",eats:"detritus",
      pop:{base:308,growth:0.037,carrying:1841,seasonPeak:"winter"},
      effect:{food:0.32,mood:-0.08,health:-0.14},
      desc:"A decomposer of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0696",name:"Moss-pigletseed",role:"herbivore",biome:"moonlit-meadow",eats:"plant",
      pop:{base:53,growth:0.058,carrying:1168,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.18,health:0.11},
      desc:"A herbivore of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0697",name:"Planktonspore",role:"scavenger",biome:"salt-pans",eats:"detritus",
      pop:{base:389,growth:0.08,carrying:1036,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.22,health:0.14},
      desc:"A scavenger of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0698",name:"Jellyweb",role:"symbiont",biome:"bamboo-hollow",eats:"host",
      pop:{base:308,growth:0.098,carrying:250,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.27,health:-0.02},
      desc:"A symbiont of the bamboo hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0699",name:"Starfishnest",role:"predator",biome:"glacier-shelf",eats:"herbivore",
      pop:{base:189,growth:0.215,carrying:1981,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.33,health:0.17},
      desc:"A predator of the glacier shelf; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0700",name:"Mosspool",role:"seed-disperser",biome:"savanna-bloom",eats:"plant",
      pop:{base:241,growth:0.071,carrying:624,seasonPeak:"spring"},
      effect:{food:0.24,mood:-0.03,health:-0.02},
      desc:"A seed-disperser of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0701",name:"Ferngrove",role:"fungus",biome:"deep-reef",eats:"detritus",
      pop:{base:85,growth:0.115,carrying:554,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.34,health:-0.14},
      desc:"A fungus of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0702",name:"Reedmarsh",role:"pollinator",biome:"pine-highlands",eats:"plant",
      pop:{base:290,growth:0.305,carrying:1792,seasonPeak:"autumn"},
      effect:{food:0.08,mood:0.02,health:0.19},
      desc:"A pollinator of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0703",name:"Thistlecliff",role:"plant",biome:"river-delta",eats:"sunlight",
      pop:{base:252,growth:0.277,carrying:1519,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.01,health:0.1},
      desc:"A plant of the river delta; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0704",name:"Cloverreef",role:"aquatic",biome:"fungal-hollow",eats:"plankton",
      pop:{base:158,growth:0.251,carrying:1918,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.02,health:0.13},
      desc:"A aquatic of the fungal hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0705",name:"Brambledune",role:"decomposer",biome:"storm-coast",eats:"detritus",
      pop:{base:239,growth:0.223,carrying:1537,seasonPeak:"summer"},
      effect:{food:0.2,mood:-0.08,health:0.17},
      desc:"A decomposer of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0706",name:"Willowkeeper",role:"herbivore",biome:"sunken-garden",eats:"plant",
      pop:{base:301,growth:0.24,carrying:1885,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.09,health:0.2},
      desc:"A herbivore of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0707",name:"Alderweaver",role:"scavenger",biome:"amber-desert",eats:"detritus",
      pop:{base:52,growth:0.311,carrying:1029,seasonPeak:"winter"},
      effect:{food:0.16,mood:-0.09,health:0.0},
      desc:"A scavenger of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0708",name:"Birchdancer",role:"symbiont",biome:"twilight-marsh",eats:"host",
      pop:{base:380,growth:0.263,carrying:1628,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.1,health:-0.13},
      desc:"A symbiont of the twilight marsh; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0709",name:"Junipersinger",role:"predator",biome:"wind-carved-canyon",eats:"herbivore",
      pop:{base:86,growth:0.16,carrying:1551,seasonPeak:"summer"},
      effect:{food:-0.04,mood:-0.06,health:0.01},
      desc:"A predator of the wind carved canyon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0710",name:"Heatherburrower",role:"seed-disperser",biome:"pearl-lagoon",eats:"plant",
      pop:{base:145,growth:0.102,carrying:1014,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.21,health:-0.06},
      desc:"A seed-disperser of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0711",name:"Sedgegrazer",role:"fungus",biome:"ironwood-forest",eats:"detritus",
      pop:{base:249,growth:0.302,carrying:1304,seasonPeak:"winter"},
      effect:{food:0.42,mood:-0.07,health:0.22},
      desc:"A fungus of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0712",name:"Lichenhunter",role:"pollinator",biome:"cloud-orchard",eats:"plant",
      pop:{base:211,growth:0.286,carrying:1109,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.21,health:0.11},
      desc:"A pollinator of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0713",name:"Algaedrifter",role:"plant",biome:"echoing-grotto",eats:"sunlight",
      pop:{base:228,growth:0.263,carrying:250,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.04,health:0.15},
      desc:"A plant of the echoing grotto; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0714",name:"Kelpbloom",role:"aquatic",biome:"firefly-vale",eats:"plankton",
      pop:{base:282,growth:0.059,carrying:1411,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.31,health:0.23},
      desc:"A aquatic of the firefly vale; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0715",name:"Coralcap",role:"decomposer",biome:"basalt-columns",eats:"detritus",
      pop:{base:36,growth:0.081,carrying:1214,seasonPeak:"winter"},
      effect:{food:0.2,mood:0.32,health:0.15},
      desc:"A decomposer of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0716",name:"Anemonefrond",role:"herbivore",biome:"lotus-ponds",eats:"plant",
      pop:{base:180,growth:0.193,carrying:860,seasonPeak:"spring"},
      effect:{food:-0.1,mood:0.11,health:-0.13},
      desc:"A herbivore of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0717",name:"Barnacleroot",role:"scavenger",biome:"aurora-tundra",eats:"detritus",
      pop:{base:86,growth:0.121,carrying:1262,seasonPeak:"summer"},
      effect:{food:0.45,mood:-0.01,health:0.19},
      desc:"A scavenger of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0718",name:"Musselshell",role:"symbiont",biome:"spice-terraces",eats:"host",
      pop:{base:316,growth:0.129,carrying:1302,seasonPeak:"autumn"},
      effect:{food:0.45,mood:0.18,health:0.23},
      desc:"A symbiont of the spice terraces; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0719",name:"Snailwing",role:"predator",biome:"glass-beach",eats:"herbivore",
      pop:{base:129,growth:0.051,carrying:2009,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.33,health:0.03},
      desc:"A predator of the glass beach; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0720",name:"Beetlefin",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:271,growth:0.252,carrying:1679,seasonPeak:"spring"},
      effect:{food:0.27,mood:-0.06,health:-0.14},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0721",name:"Anttail",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:194,growth:0.132,carrying:346,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.08,health:-0.09},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0722",name:"Beehorn",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:41,growth:0.048,carrying:572,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.24,health:0.11},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0723",name:"Mothcrest",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:336,growth:0.18,carrying:1739,seasonPeak:"winter"},
      effect:{food:0.43,mood:-0.07,health:0.23},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0724",name:"Dragonflymane",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:235,growth:0.045,carrying:2037,seasonPeak:"spring"},
      effect:{food:-0.09,mood:-0.05,health:0.06},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0725",name:"Frogpaw",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:173,growth:0.145,carrying:1180,seasonPeak:"summer"},
      effect:{food:0.31,mood:-0.06,health:0.24},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0726",name:"Newteye",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:60,growth:0.107,carrying:2094,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.32,health:0.12},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0727",name:"Minnowsong",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:115,growth:0.256,carrying:160,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.22,health:0.11},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0728",name:"Crabdream",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:298,growth:0.165,carrying:869,seasonPeak:"spring"},
      effect:{food:-0.1,mood:0.15,health:-0.01},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0729",name:"Shrimpspark",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:222,growth:0.035,carrying:2016,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.39,health:0.01},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0730",name:"Voleshade",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:315,growth:0.107,carrying:1047,seasonPeak:"autumn"},
      effect:{food:0.29,mood:0.35,health:0.08},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0731",name:"Shrewlight",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:323,growth:0.176,carrying:943,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.38,health:0.11},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0732",name:"Sparrowtide",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:208,growth:0.051,carrying:657,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.27,health:0.04},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0733",name:"Finchstone",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:375,growth:0.231,carrying:1551,seasonPeak:"summer"},
      effect:{food:-0.09,mood:0.04,health:0.15},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0734",name:"Heronleaf",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:106,growth:0.131,carrying:1984,seasonPeak:"autumn"},
      effect:{food:0.34,mood:0.16,health:-0.11},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0735",name:"Owlseed",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:88,growth:0.268,carrying:807,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.02,health:0.13},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0736",name:"Foxspore",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:352,growth:0.118,carrying:782,seasonPeak:"spring"},
      effect:{food:0.5,mood:0.37,health:0.22},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0737",name:"Badgerweb",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:400,growth:0.064,carrying:908,seasonPeak:"summer"},
      effect:{food:-0.06,mood:0.13,health:-0.05},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0738",name:"Otternest",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:370,growth:0.038,carrying:1645,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.37,health:0.04},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0739",name:"Moleden",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:39,growth:0.29,carrying:281,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.02,health:0.11},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0740",name:"Batpool",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:246,growth:0.201,carrying:656,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.23,health:0.18},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0741",name:"Spidergrove",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:130,growth:0.252,carrying:1901,seasonPeak:"summer"},
      effect:{food:0.14,mood:-0.09,health:0.07},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0742",name:"Wormmarsh",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:231,growth:0.138,carrying:518,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.2,health:0.21},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0743",name:"Mushroomcliff",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:326,growth:0.278,carrying:1066,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.31,health:-0.07},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0744",name:"Trufflereef",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:260,growth:0.021,carrying:2004,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.01,health:0.07},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0745",name:"Slime-molddune",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:100,growth:0.08,carrying:1183,seasonPeak:"summer"},
      effect:{food:-0.09,mood:0.05,health:0.22},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0746",name:"Moss-pigletkeeper",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:317,growth:0.083,carrying:339,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.27,health:0.02},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0747",name:"Planktonweaver",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:296,growth:0.133,carrying:1438,seasonPeak:"winter"},
      effect:{food:0.19,mood:0.09,health:-0.12},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0748",name:"Jellydancer",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:125,growth:0.143,carrying:625,seasonPeak:"spring"},
      effect:{food:-0.01,mood:-0.03,health:-0.02},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0749",name:"Starfishsinger",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:197,growth:0.298,carrying:334,seasonPeak:"summer"},
      effect:{food:-0.05,mood:-0.04,health:0.19},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0750",name:"Mossgrazer",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:186,growth:0.17,carrying:333,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:-0.08,health:-0.09},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0751",name:"Fernhunter",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:95,growth:0.215,carrying:395,seasonPeak:"winter"},
      effect:{food:0.19,mood:-0.07,health:0.21},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0752",name:"Reeddrifter",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:226,growth:0.273,carrying:1656,seasonPeak:"spring"},
      effect:{food:0.21,mood:0.12,health:0.0},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0753",name:"Thistlebloom",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:286,growth:0.088,carrying:1614,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.17,health:0.09},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0754",name:"Clovercap",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:286,growth:0.121,carrying:1552,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.26,health:0.01},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0755",name:"Bramblefrond",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:116,growth:0.311,carrying:282,seasonPeak:"winter"},
      effect:{food:-0.06,mood:0.16,health:-0.06},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0756",name:"Willowroot",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:233,growth:0.117,carrying:120,seasonPeak:"spring"},
      effect:{food:0.37,mood:-0.09,health:-0.03},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0757",name:"Aldershell",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:368,growth:0.127,carrying:1452,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.19,health:0.21},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0758",name:"Birchwing",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:240,growth:0.238,carrying:1687,seasonPeak:"autumn"},
      effect:{food:0.48,mood:-0.05,health:0.05},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0759",name:"Juniperfin",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:236,growth:0.312,carrying:263,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.17,health:0.24},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0760",name:"Heathertail",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:34,growth:0.295,carrying:370,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.17,health:0.17},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0761",name:"Sedgehorn",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:178,growth:0.196,carrying:300,seasonPeak:"summer"},
      effect:{food:0.34,mood:-0.04,health:0.09},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0762",name:"Lichencrest",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:127,growth:0.085,carrying:1620,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.3,health:-0.05},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0763",name:"Algaemane",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:50,growth:0.088,carrying:811,seasonPeak:"winter"},
      effect:{food:0.2,mood:-0.07,health:0.11},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0764",name:"Kelppaw",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:345,growth:0.073,carrying:1304,seasonPeak:"spring"},
      effect:{food:-0.07,mood:-0.04,health:0.16},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0765",name:"Coraleye",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:30,growth:0.025,carrying:1987,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.31,health:0.08},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0766",name:"Anemonesong",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:335,growth:0.288,carrying:1212,seasonPeak:"autumn"},
      effect:{food:0.22,mood:-0.01,health:0.04},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0767",name:"Barnacledream",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:200,growth:0.133,carrying:1856,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.19,health:-0.03},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0768",name:"Musselspark",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:316,growth:0.208,carrying:429,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.32,health:0.02},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0769",name:"Snailshade",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:398,growth:0.158,carrying:1062,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.34,health:0.06},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0770",name:"Beetlelight",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:37,growth:0.277,carrying:1627,seasonPeak:"autumn"},
      effect:{food:0.33,mood:0.3,health:-0.06},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0771",name:"Anttide",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:298,growth:0.181,carrying:1944,seasonPeak:"winter"},
      effect:{food:0.25,mood:-0.08,health:-0.06},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0772",name:"Beestone",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:126,growth:0.154,carrying:910,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.04,health:-0.08},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0773",name:"Mothleaf",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:240,growth:0.098,carrying:1236,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.29,health:0.06},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0774",name:"Dragonflyseed",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:179,growth:0.172,carrying:1626,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.07,health:-0.03},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0775",name:"Frogspore",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:397,growth:0.169,carrying:1206,seasonPeak:"winter"},
      effect:{food:0.1,mood:-0.05,health:0.12},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0776",name:"Newtweb",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:100,growth:0.091,carrying:1021,seasonPeak:"spring"},
      effect:{food:0.26,mood:0.3,health:0.24},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0777",name:"Minnownest",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:130,growth:0.191,carrying:681,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.38,health:-0.06},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0778",name:"Crabden",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:211,growth:0.034,carrying:223,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.34,health:0.21},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0779",name:"Shrimppool",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:361,growth:0.207,carrying:1125,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.16,health:-0.04},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0780",name:"Volegrove",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:248,growth:0.15,carrying:2065,seasonPeak:"spring"},
      effect:{food:0.08,mood:-0.02,health:0.08},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0781",name:"Shrewmarsh",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:107,growth:0.299,carrying:429,seasonPeak:"summer"},
      effect:{food:0.09,mood:-0.04,health:0.17},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0782",name:"Sparrowcliff",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:186,growth:0.034,carrying:1575,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.37,health:0.23},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0783",name:"Finchreef",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:417,growth:0.163,carrying:1583,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.03,health:0.16},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0784",name:"Herondune",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:337,growth:0.075,carrying:855,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.02,health:0.21},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0785",name:"Owlkeeper",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:254,growth:0.22,carrying:1671,seasonPeak:"summer"},
      effect:{food:-0.02,mood:-0.09,health:0.02},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0786",name:"Foxweaver",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:34,growth:0.22,carrying:757,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.0,health:0.13},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0787",name:"Badgerdancer",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:248,growth:0.049,carrying:741,seasonPeak:"winter"},
      effect:{food:0.2,mood:0.17,health:0.16},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0788",name:"Ottersinger",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:316,growth:0.022,carrying:1071,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.01,health:-0.01},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0789",name:"Moleburrower",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:187,growth:0.08,carrying:1164,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.33,health:0.08},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0790",name:"Batgrazer",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:153,growth:0.218,carrying:1369,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.2,health:0.21},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0791",name:"Spiderhunter",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:195,growth:0.04,carrying:389,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.26,health:0.08},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0792",name:"Wormdrifter",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:54,growth:0.058,carrying:454,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.15,health:-0.12},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0793",name:"Mushroombloom",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:133,growth:0.068,carrying:1864,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.18,health:0.05},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0794",name:"Trufflecap",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:378,growth:0.081,carrying:197,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.04,health:-0.12},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0795",name:"Slime-moldfrond",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:42,growth:0.025,carrying:1699,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.31,health:0.07},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0796",name:"Moss-pigletroot",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:83,growth:0.03,carrying:1125,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.15,health:-0.1},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0797",name:"Planktonshell",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:305,growth:0.129,carrying:933,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.37,health:-0.0},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0798",name:"Jellywing",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:246,growth:0.181,carrying:1762,seasonPeak:"autumn"},
      effect:{food:0.1,mood:-0.09,health:0.07},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0799",name:"Starfishfin",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:308,growth:0.199,carrying:159,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.37,health:-0.07},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0800",name:"Mosshorn",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:348,growth:0.268,carrying:1040,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.04,health:-0.07},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0801",name:"Ferncrest",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:343,growth:0.229,carrying:1817,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.3,health:0.21},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0802",name:"Reedmane",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:367,growth:0.2,carrying:176,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.02,health:-0.08},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0803",name:"Thistlepaw",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:71,growth:0.199,carrying:219,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.04,health:0.11},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0804",name:"Clovereye",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:284,growth:0.039,carrying:1991,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.01,health:-0.02},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0805",name:"Bramblesong",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:419,growth:0.105,carrying:319,seasonPeak:"summer"},
      effect:{food:-0.05,mood:-0.07,health:-0.05},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0806",name:"Willowdream",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:174,growth:0.178,carrying:1365,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.02,health:0.03},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0807",name:"Alderspark",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:72,growth:0.299,carrying:977,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.31,health:-0.12},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0808",name:"Birchshade",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:187,growth:0.048,carrying:385,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.33,health:0.04},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0809",name:"Juniperlight",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:407,growth:0.026,carrying:1337,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.02,health:0.01},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0810",name:"Heathertide",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:331,growth:0.041,carrying:605,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.31,health:-0.0},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0811",name:"Sedgestone",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:245,growth:0.187,carrying:116,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.0,health:-0.1},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0812",name:"Lichenleaf",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:324,growth:0.239,carrying:582,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.39,health:-0.04},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0813",name:"Algaeseed",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:185,growth:0.218,carrying:835,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.27,health:-0.07},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0814",name:"Kelpspore",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:340,growth:0.282,carrying:1198,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.19,health:-0.09},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0815",name:"Coralweb",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:388,growth:0.086,carrying:2010,seasonPeak:"winter"},
      effect:{food:0.21,mood:-0.02,health:0.04},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0816",name:"Anemonenest",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:268,growth:0.273,carrying:799,seasonPeak:"spring"},
      effect:{food:-0.09,mood:-0.01,health:-0.1},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0817",name:"Barnacleden",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:196,growth:0.186,carrying:1805,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.04,health:-0.0},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0818",name:"Musselpool",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:64,growth:0.062,carrying:1156,seasonPeak:"autumn"},
      effect:{food:0.29,mood:-0.05,health:-0.03},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0819",name:"Snailgrove",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:20,growth:0.112,carrying:1419,seasonPeak:"winter"},
      effect:{food:0.29,mood:-0.07,health:0.19},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0820",name:"Beetlemarsh",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:289,growth:0.294,carrying:762,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.06,health:-0.05},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0821",name:"Antcliff",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:211,growth:0.164,carrying:1033,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.1,health:0.12},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0822",name:"Beereef",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:400,growth:0.176,carrying:1207,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.11,health:0.18},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0823",name:"Mothdune",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:159,growth:0.181,carrying:2069,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.17,health:0.12},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0824",name:"Dragonflykeeper",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:149,growth:0.107,carrying:664,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.13,health:0.13},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0825",name:"Frogweaver",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:163,growth:0.319,carrying:679,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.16,health:0.16},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0826",name:"Newtdancer",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:374,growth:0.046,carrying:1999,seasonPeak:"autumn"},
      effect:{food:0.42,mood:0.25,health:0.04},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0827",name:"Minnowsinger",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:205,growth:0.276,carrying:1580,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.08,health:0.12},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0828",name:"Crabburrower",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:342,growth:0.047,carrying:1784,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.25,health:0.19},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0829",name:"Shrimpgrazer",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:249,growth:0.077,carrying:605,seasonPeak:"summer"},
      effect:{food:0.36,mood:0.12,health:0.1},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0830",name:"Volehunter",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:301,growth:0.15,carrying:630,seasonPeak:"autumn"},
      effect:{food:0.34,mood:0.32,health:0.17},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0831",name:"Shrewdrifter",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:23,growth:0.111,carrying:903,seasonPeak:"winter"},
      effect:{food:-0.09,mood:-0.01,health:0.21},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0832",name:"Sparrowbloom",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:370,growth:0.112,carrying:2048,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.2,health:-0.08},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0833",name:"Finchcap",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:120,growth:0.263,carrying:1947,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.27,health:-0.05},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0834",name:"Heronfrond",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:188,growth:0.038,carrying:105,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.3,health:-0.15},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0835",name:"Owlroot",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:288,growth:0.158,carrying:281,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.34,health:0.17},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0836",name:"Foxshell",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:369,growth:0.152,carrying:1229,seasonPeak:"spring"},
      effect:{food:0.43,mood:-0.05,health:0.07},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0837",name:"Badgerwing",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:56,growth:0.189,carrying:1273,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.23,health:0.25},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0838",name:"Otterfin",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:163,growth:0.259,carrying:2052,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.25,health:0.04},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0839",name:"Moletail",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:220,growth:0.203,carrying:1232,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.15,health:0.06},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0840",name:"Bathorn",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:335,growth:0.239,carrying:1088,seasonPeak:"spring"},
      effect:{food:0.03,mood:-0.04,health:-0.14},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0841",name:"Spidercrest",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:331,growth:0.278,carrying:402,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.32,health:-0.09},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0842",name:"Wormmane",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:391,growth:0.196,carrying:700,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.02,health:0.01},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0843",name:"Mushroompaw",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:409,growth:0.05,carrying:1252,seasonPeak:"winter"},
      effect:{food:0.15,mood:-0.07,health:0.06},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0844",name:"Truffleeye",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:66,growth:0.223,carrying:568,seasonPeak:"spring"},
      effect:{food:-0.08,mood:0.33,health:0.07},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0845",name:"Slime-moldsong",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:249,growth:0.314,carrying:1641,seasonPeak:"summer"},
      effect:{food:0.45,mood:-0.08,health:0.24},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0846",name:"Moss-pigletdream",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:404,growth:0.222,carrying:2069,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.2,health:-0.12},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0847",name:"Planktonspark",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:188,growth:0.278,carrying:853,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.2,health:0.23},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0848",name:"Jellyshade",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:410,growth:0.295,carrying:1367,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.01,health:-0.08},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0849",name:"Starfishlight",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:51,growth:0.198,carrying:426,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.01,health:0.09},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0850",name:"Mossstone",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:131,growth:0.042,carrying:1753,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.11,health:0.2},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0851",name:"Fernleaf",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:106,growth:0.095,carrying:1391,seasonPeak:"winter"},
      effect:{food:0.0,mood:-0.03,health:0.21},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0852",name:"Reedseed",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:396,growth:0.204,carrying:1401,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.28,health:0.22},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0853",name:"Thistlespore",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:75,growth:0.139,carrying:1036,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.17,health:0.22},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0854",name:"Cloverweb",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:338,growth:0.269,carrying:567,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.28,health:0.08},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0855",name:"Bramblenest",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:270,growth:0.087,carrying:494,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.08,health:0.24},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0856",name:"Willowden",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:81,growth:0.247,carrying:2036,seasonPeak:"spring"},
      effect:{food:0.07,mood:-0.09,health:0.02},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0857",name:"Alderpool",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:69,growth:0.089,carrying:1953,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.19,health:0.05},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0858",name:"Birchgrove",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:39,growth:0.184,carrying:1594,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.17,health:0.13},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0859",name:"Junipermarsh",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:242,growth:0.248,carrying:825,seasonPeak:"winter"},
      effect:{food:0.41,mood:0.06,health:0.05},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0860",name:"Heathercliff",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:137,growth:0.258,carrying:2088,seasonPeak:"spring"},
      effect:{food:0.47,mood:-0.09,health:-0.0},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0861",name:"Sedgereef",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:378,growth:0.296,carrying:1444,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.17,health:0.19},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0862",name:"Lichendune",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:384,growth:0.303,carrying:1660,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.05,health:-0.09},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0863",name:"Algaekeeper",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:328,growth:0.091,carrying:495,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.12,health:-0.04},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0864",name:"Kelpweaver",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:234,growth:0.186,carrying:558,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.03,health:0.08},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0865",name:"Coraldancer",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:413,growth:0.129,carrying:1160,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.39,health:0.13},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0866",name:"Anemonesinger",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:188,growth:0.175,carrying:875,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.29,health:0.09},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0867",name:"Barnacleburrower",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:166,growth:0.078,carrying:868,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.15,health:-0.01},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0868",name:"Musselgrazer",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:313,growth:0.284,carrying:2054,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.36,health:0.12},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0869",name:"Snailhunter",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:282,growth:0.228,carrying:581,seasonPeak:"summer"},
      effect:{food:0.22,mood:-0.07,health:0.03},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0870",name:"Beetledrifter",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:372,growth:0.147,carrying:1365,seasonPeak:"autumn"},
      effect:{food:0.25,mood:-0.01,health:0.2},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0871",name:"Antbloom",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:374,growth:0.118,carrying:918,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.25,health:0.12},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0872",name:"Beecap",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:53,growth:0.025,carrying:1482,seasonPeak:"spring"},
      effect:{food:-0.01,mood:-0.04,health:0.18},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0873",name:"Mothfrond",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:276,growth:0.179,carrying:838,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.13,health:-0.02},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0874",name:"Dragonflyroot",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:252,growth:0.032,carrying:930,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.3,health:0.15},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0875",name:"Frogshell",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:20,growth:0.217,carrying:127,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.09,health:0.04},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0876",name:"Newtwing",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:237,growth:0.082,carrying:581,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.15,health:0.09},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0877",name:"Minnowfin",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:379,growth:0.239,carrying:1421,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.22,health:0.24},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0878",name:"Crabtail",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:383,growth:0.197,carrying:1657,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.31,health:0.0},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0879",name:"Shrimphorn",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:253,growth:0.116,carrying:656,seasonPeak:"winter"},
      effect:{food:0.32,mood:0.3,health:0.18},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0880",name:"Volecrest",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:90,growth:0.02,carrying:1585,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.39,health:0.02},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0881",name:"Shrewmane",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:133,growth:0.07,carrying:1755,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.34,health:0.09},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0882",name:"Sparrowpaw",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:29,growth:0.269,carrying:1332,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.07,health:0.14},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0883",name:"Fincheye",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:339,growth:0.067,carrying:1163,seasonPeak:"winter"},
      effect:{food:0.1,mood:-0.0,health:0.18},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0884",name:"Heronsong",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:255,growth:0.026,carrying:1400,seasonPeak:"spring"},
      effect:{food:0.05,mood:-0.09,health:-0.03},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0885",name:"Owldream",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:377,growth:0.205,carrying:953,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.33,health:0.18},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0886",name:"Foxspark",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:360,growth:0.17,carrying:1174,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.36,health:-0.11},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0887",name:"Badgershade",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:180,growth:0.109,carrying:1117,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.35,health:-0.06},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0888",name:"Otterlight",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:354,growth:0.298,carrying:1021,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.38,health:-0.06},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0889",name:"Moletide",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:101,growth:0.124,carrying:260,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.28,health:0.1},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0890",name:"Batstone",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:261,growth:0.037,carrying:265,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.15,health:0.12},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0891",name:"Spiderleaf",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:239,growth:0.045,carrying:1743,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.01,health:-0.08},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0892",name:"Wormseed",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:161,growth:0.112,carrying:1124,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.4,health:0.18},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0893",name:"Mushroomspore",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:165,growth:0.276,carrying:1952,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.26,health:0.11},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0894",name:"Truffleweb",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:330,growth:0.103,carrying:639,seasonPeak:"autumn"},
      effect:{food:0.16,mood:0.07,health:0.21},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0895",name:"Slime-moldnest",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:358,growth:0.109,carrying:282,seasonPeak:"winter"},
      effect:{food:0.31,mood:0.2,health:-0.02},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0896",name:"Moss-pigletden",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:256,growth:0.317,carrying:1940,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.21,health:0.14},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0897",name:"Planktonpool",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:107,growth:0.125,carrying:1607,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.17,health:0.14},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0898",name:"Jellygrove",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:251,growth:0.093,carrying:1349,seasonPeak:"autumn"},
      effect:{food:0.29,mood:0.4,health:-0.04},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0899",name:"Starfishmarsh",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:338,growth:0.253,carrying:1620,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.38,health:-0.06},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0900",name:"Mossreef",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:405,growth:0.295,carrying:685,seasonPeak:"spring"},
      effect:{food:0.48,mood:-0.09,health:-0.11},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0901",name:"Ferndune",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:225,growth:0.19,carrying:1386,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.17,health:-0.0},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0902",name:"Reedkeeper",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:365,growth:0.224,carrying:652,seasonPeak:"autumn"},
      effect:{food:0.33,mood:0.33,health:0.01},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0903",name:"Thistleweaver",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:58,growth:0.283,carrying:330,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.2,health:0.13},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0904",name:"Cloverdancer",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:238,growth:0.067,carrying:1181,seasonPeak:"spring"},
      effect:{food:0.21,mood:0.06,health:-0.02},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0905",name:"Bramblesinger",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:300,growth:0.153,carrying:2023,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.25,health:0.04},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0906",name:"Willowburrower",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:270,growth:0.138,carrying:1694,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.09,health:-0.01},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0907",name:"Aldergrazer",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:404,growth:0.269,carrying:207,seasonPeak:"winter"},
      effect:{food:0.47,mood:-0.02,health:0.11},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0908",name:"Birchhunter",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:362,growth:0.029,carrying:1658,seasonPeak:"spring"},
      effect:{food:0.38,mood:-0.02,health:0.08},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0909",name:"Juniperdrifter",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:210,growth:0.112,carrying:404,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.24,health:0.23},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0910",name:"Heatherbloom",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:282,growth:0.115,carrying:1881,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.3,health:0.17},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0911",name:"Sedgecap",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:233,growth:0.287,carrying:1489,seasonPeak:"winter"},
      effect:{food:0.38,mood:-0.06,health:-0.01},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0912",name:"Lichenfrond",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:117,growth:0.243,carrying:573,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.28,health:-0.09},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0913",name:"Algaeroot",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:282,growth:0.063,carrying:810,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.07,health:0.04},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0914",name:"Kelpshell",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:163,growth:0.27,carrying:1383,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.07,health:0.06},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0915",name:"Coralwing",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:131,growth:0.035,carrying:256,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.0,health:0.15},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0916",name:"Anemonefin",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:234,growth:0.082,carrying:1366,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.2,health:0.23},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0917",name:"Barnacletail",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:50,growth:0.143,carrying:2092,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.25,health:0.18},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0918",name:"Musselhorn",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:141,growth:0.029,carrying:1722,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.15,health:-0.08},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0919",name:"Snailcrest",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:267,growth:0.216,carrying:549,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.33,health:-0.08},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0920",name:"Beetlemane",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:289,growth:0.283,carrying:776,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.21,health:-0.09},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0921",name:"Antpaw",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:342,growth:0.212,carrying:233,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.28,health:-0.03},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0922",name:"Beeeye",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:337,growth:0.161,carrying:282,seasonPeak:"autumn"},
      effect:{food:-0.1,mood:0.38,health:-0.04},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0923",name:"Mothsong",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:142,growth:0.213,carrying:264,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.29,health:0.02},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0924",name:"Dragonflydream",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:189,growth:0.207,carrying:1297,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.14,health:-0.05},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0925",name:"Frogspark",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:64,growth:0.113,carrying:623,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.38,health:0.23},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0926",name:"Newtshade",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:293,growth:0.306,carrying:536,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.07,health:0.05},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0927",name:"Minnowlight",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:252,growth:0.267,carrying:1823,seasonPeak:"winter"},
      effect:{food:0.19,mood:0.01,health:-0.08},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0928",name:"Crabtide",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:173,growth:0.147,carrying:496,seasonPeak:"spring"},
      effect:{food:0.2,mood:-0.08,health:-0.02},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0929",name:"Shrimpstone",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:23,growth:0.269,carrying:2064,seasonPeak:"summer"},
      effect:{food:0.23,mood:-0.07,health:0.12},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0930",name:"Voleleaf",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:367,growth:0.095,carrying:1044,seasonPeak:"autumn"},
      effect:{food:0.19,mood:0.28,health:-0.06},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0931",name:"Shrewseed",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:193,growth:0.245,carrying:547,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.28,health:0.14},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0932",name:"Sparrowspore",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:104,growth:0.047,carrying:1107,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.05,health:0.02},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0933",name:"Finchweb",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:218,growth:0.048,carrying:1166,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.36,health:0.19},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0934",name:"Heronnest",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:286,growth:0.318,carrying:1613,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.08,health:0.05},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0935",name:"Owlden",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:325,growth:0.152,carrying:1892,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.31,health:0.18},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0936",name:"Foxpool",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:404,growth:0.088,carrying:1368,seasonPeak:"spring"},
      effect:{food:0.28,mood:0.14,health:0.07},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0937",name:"Badgergrove",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:86,growth:0.091,carrying:108,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.28,health:-0.08},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0938",name:"Ottermarsh",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:62,growth:0.152,carrying:1337,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.26,health:-0.13},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0939",name:"Molecliff",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:260,growth:0.116,carrying:935,seasonPeak:"winter"},
      effect:{food:-0.08,mood:-0.01,health:-0.14},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0940",name:"Batreef",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:337,growth:0.088,carrying:1579,seasonPeak:"spring"},
      effect:{food:0.02,mood:-0.02,health:0.11},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0941",name:"Spiderdune",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:388,growth:0.179,carrying:680,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.24,health:0.12},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0942",name:"Wormkeeper",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:298,growth:0.12,carrying:1285,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.2,health:-0.12},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0943",name:"Mushroomweaver",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:273,growth:0.083,carrying:929,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.07,health:-0.1},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0944",name:"Truffledancer",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:91,growth:0.244,carrying:1897,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.33,health:0.18},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0945",name:"Slime-moldsinger",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:401,growth:0.178,carrying:289,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.18,health:0.16},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0946",name:"Moss-pigletburrower",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:348,growth:0.314,carrying:1105,seasonPeak:"autumn"},
      effect:{food:0.35,mood:-0.06,health:-0.07},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0947",name:"Planktongrazer",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:271,growth:0.286,carrying:1174,seasonPeak:"winter"},
      effect:{food:0.35,mood:0.25,health:-0.07},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0948",name:"Jellyhunter",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:288,growth:0.051,carrying:953,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.37,health:-0.07},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0949",name:"Starfishdrifter",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:376,growth:0.225,carrying:1056,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.1,health:0.19},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0950",name:"Mosscap",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:199,growth:0.185,carrying:892,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.24,health:0.16},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0951",name:"Fernfrond",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:21,growth:0.07,carrying:553,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.34,health:0.12},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0952",name:"Reedroot",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:144,growth:0.076,carrying:213,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.15,health:-0.06},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0953",name:"Thistleshell",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:354,growth:0.177,carrying:687,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.4,health:0.23},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0954",name:"Cloverwing",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:141,growth:0.227,carrying:1554,seasonPeak:"autumn"},
      effect:{food:0.39,mood:0.32,health:0.25},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0955",name:"Bramblefin",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:177,growth:0.023,carrying:847,seasonPeak:"winter"},
      effect:{food:0.34,mood:-0.02,health:0.1},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0956",name:"Willowtail",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:179,growth:0.146,carrying:232,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.34,health:0.14},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0957",name:"Alderhorn",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:366,growth:0.313,carrying:1413,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.12,health:0.02},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0958",name:"Birchcrest",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:153,growth:0.187,carrying:523,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.26,health:-0.05},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0959",name:"Junipermane",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:81,growth:0.138,carrying:1266,seasonPeak:"winter"},
      effect:{food:0.02,mood:-0.08,health:0.19},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0960",name:"Heatherpaw",role:"fungus",biome:"twilight-marsh",eats:"detritus",
      pop:{base:90,growth:0.151,carrying:681,seasonPeak:"spring"},
      effect:{food:0.45,mood:-0.01,health:0.18},
      desc:"A fungus of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0961",name:"Sedgeeye",role:"pollinator",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:375,growth:0.021,carrying:1355,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.31,health:0.14},
      desc:"A pollinator of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0962",name:"Lichensong",role:"plant",biome:"pearl-lagoon",eats:"sunlight",
      pop:{base:393,growth:0.096,carrying:578,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.25,health:0.08},
      desc:"A plant of the pearl lagoon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0963",name:"Algaedream",role:"aquatic",biome:"ironwood-forest",eats:"plankton",
      pop:{base:414,growth:0.231,carrying:561,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.13,health:0.09},
      desc:"A aquatic of the ironwood forest; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0964",name:"Kelpspark",role:"decomposer",biome:"cloud-orchard",eats:"detritus",
      pop:{base:48,growth:0.186,carrying:1858,seasonPeak:"spring"},
      effect:{food:0.04,mood:0.13,health:0.18},
      desc:"A decomposer of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0965",name:"Coralshade",role:"herbivore",biome:"echoing-grotto",eats:"plant",
      pop:{base:208,growth:0.102,carrying:218,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.27,health:-0.09},
      desc:"A herbivore of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0966",name:"Anemonelight",role:"scavenger",biome:"firefly-vale",eats:"detritus",
      pop:{base:172,growth:0.289,carrying:1577,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.06,health:-0.11},
      desc:"A scavenger of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0967",name:"Barnacletide",role:"symbiont",biome:"basalt-columns",eats:"host",
      pop:{base:64,growth:0.284,carrying:543,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.03,health:0.0},
      desc:"A symbiont of the basalt columns; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0968",name:"Musselstone",role:"predator",biome:"lotus-ponds",eats:"herbivore",
      pop:{base:284,growth:0.144,carrying:1606,seasonPeak:"spring"},
      effect:{food:0.09,mood:-0.07,health:0.06},
      desc:"A predator of the lotus ponds; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0969",name:"Snailleaf",role:"seed-disperser",biome:"aurora-tundra",eats:"plant",
      pop:{base:110,growth:0.129,carrying:164,seasonPeak:"summer"},
      effect:{food:0.03,mood:-0.04,health:-0.14},
      desc:"A seed-disperser of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0970",name:"Beetleseed",role:"fungus",biome:"spice-terraces",eats:"detritus",
      pop:{base:78,growth:0.109,carrying:688,seasonPeak:"autumn"},
      effect:{food:0.46,mood:0.15,health:-0.14},
      desc:"A fungus of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0971",name:"Antspore",role:"pollinator",biome:"glass-beach",eats:"plant",
      pop:{base:168,growth:0.319,carrying:1849,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.1,health:-0.09},
      desc:"A pollinator of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0972",name:"Beeweb",role:"herbivore",biome:"mosswood",eats:"plant",
      pop:{base:411,growth:0.211,carrying:1056,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.04,health:0.12},
      desc:"A herbivore of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0973",name:"Mothnest",role:"scavenger",biome:"ember-dunes",eats:"detritus",
      pop:{base:266,growth:0.069,carrying:1086,seasonPeak:"summer"},
      effect:{food:0.38,mood:-0.08,health:0.05},
      desc:"A scavenger of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0974",name:"Dragonflyden",role:"symbiont",biome:"frostmere",eats:"host",
      pop:{base:188,growth:0.31,carrying:619,seasonPeak:"autumn"},
      effect:{food:0.31,mood:0.21,health:-0.05},
      desc:"A symbiont of the frostmere; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0975",name:"Frogpool",role:"predator",biome:"coral-shallows",eats:"herbivore",
      pop:{base:316,growth:0.153,carrying:378,seasonPeak:"winter"},
      effect:{food:0.23,mood:0.21,health:0.13},
      desc:"A predator of the coral shallows; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0976",name:"Newtgrove",role:"seed-disperser",biome:"sky-isles",eats:"plant",
      pop:{base:310,growth:0.304,carrying:1282,seasonPeak:"spring"},
      effect:{food:0.27,mood:-0.05,health:-0.09},
      desc:"A seed-disperser of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0977",name:"Minnowmarsh",role:"fungus",biome:"obsidian-caves",eats:"detritus",
      pop:{base:32,growth:0.105,carrying:509,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.1,health:-0.08},
      desc:"A fungus of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0978",name:"Crabcliff",role:"pollinator",biome:"golden-steppe",eats:"plant",
      pop:{base:213,growth:0.131,carrying:1426,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.05,health:-0.11},
      desc:"A pollinator of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0979",name:"Shrimpreef",role:"plant",biome:"mistfen",eats:"sunlight",
      pop:{base:188,growth:0.061,carrying:614,seasonPeak:"winter"},
      effect:{food:0.32,mood:0.13,health:-0.1},
      desc:"A plant of the mistfen; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0980",name:"Voledune",role:"aquatic",biome:"crystal-grove",eats:"plankton",
      pop:{base:105,growth:0.274,carrying:309,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.29,health:0.13},
      desc:"A aquatic of the crystal grove; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0981",name:"Shrewkeeper",role:"decomposer",biome:"tidal-flats",eats:"detritus",
      pop:{base:193,growth:0.281,carrying:484,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.15,health:0.15},
      desc:"A decomposer of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0982",name:"Sparrowweaver",role:"herbivore",biome:"ashen-caldera",eats:"plant",
      pop:{base:368,growth:0.174,carrying:1868,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.19,health:0.08},
      desc:"A herbivore of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0983",name:"Finchdancer",role:"scavenger",biome:"verdant-canopy",eats:"detritus",
      pop:{base:241,growth:0.163,carrying:1871,seasonPeak:"winter"},
      effect:{food:0.31,mood:0.07,health:-0.1},
      desc:"A scavenger of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0984",name:"Heronsinger",role:"symbiont",biome:"moonlit-meadow",eats:"host",
      pop:{base:71,growth:0.141,carrying:1114,seasonPeak:"spring"},
      effect:{food:0.13,mood:0.03,health:0.13},
      desc:"A symbiont of the moonlit meadow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0985",name:"Owlburrower",role:"predator",biome:"salt-pans",eats:"herbivore",
      pop:{base:359,growth:0.274,carrying:808,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.15,health:0.1},
      desc:"A predator of the salt pans; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0986",name:"Foxgrazer",role:"seed-disperser",biome:"bamboo-hollow",eats:"plant",
      pop:{base:51,growth:0.175,carrying:1205,seasonPeak:"autumn"},
      effect:{food:0.17,mood:0.29,health:0.08},
      desc:"A seed-disperser of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0987",name:"Badgerhunter",role:"fungus",biome:"glacier-shelf",eats:"detritus",
      pop:{base:185,growth:0.149,carrying:280,seasonPeak:"winter"},
      effect:{food:0.24,mood:-0.06,health:0.01},
      desc:"A fungus of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0988",name:"Otterdrifter",role:"pollinator",biome:"savanna-bloom",eats:"plant",
      pop:{base:156,growth:0.271,carrying:782,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.16,health:0.21},
      desc:"A pollinator of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0989",name:"Molebloom",role:"plant",biome:"deep-reef",eats:"sunlight",
      pop:{base:419,growth:0.212,carrying:2031,seasonPeak:"summer"},
      effect:{food:-0.09,mood:0.08,health:0.03},
      desc:"A plant of the deep reef; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-0990",name:"Batcap",role:"aquatic",biome:"pine-highlands",eats:"plankton",
      pop:{base:306,growth:0.241,carrying:1314,seasonPeak:"autumn"},
      effect:{food:0.21,mood:0.22,health:0.01},
      desc:"A aquatic of the pine highlands; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-0991",name:"Spiderfrond",role:"decomposer",biome:"river-delta",eats:"detritus",
      pop:{base:299,growth:0.078,carrying:1485,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.08,health:0.16},
      desc:"A decomposer of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0992",name:"Wormroot",role:"herbivore",biome:"fungal-hollow",eats:"plant",
      pop:{base:89,growth:0.19,carrying:1098,seasonPeak:"spring"},
      effect:{food:0.18,mood:-0.03,health:0.14},
      desc:"A herbivore of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0993",name:"Mushroomshell",role:"scavenger",biome:"storm-coast",eats:"detritus",
      pop:{base:295,growth:0.213,carrying:154,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.28,health:0.24},
      desc:"A scavenger of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0994",name:"Trufflewing",role:"symbiont",biome:"sunken-garden",eats:"host",
      pop:{base:79,growth:0.276,carrying:1283,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.19,health:0.14},
      desc:"A symbiont of the sunken garden; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-0995",name:"Slime-moldfin",role:"predator",biome:"amber-desert",eats:"herbivore",
      pop:{base:148,growth:0.045,carrying:1428,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.3,health:0.1},
      desc:"A predator of the amber desert; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-0996",name:"Moss-piglettail",role:"seed-disperser",biome:"twilight-marsh",eats:"plant",
      pop:{base:140,growth:0.149,carrying:1736,seasonPeak:"spring"},
      effect:{food:-0.02,mood:-0.06,health:-0.04},
      desc:"A seed-disperser of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0997",name:"Planktonhorn",role:"fungus",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:112,growth:0.1,carrying:1459,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.1,health:0.2},
      desc:"A fungus of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-0998",name:"Jellycrest",role:"pollinator",biome:"pearl-lagoon",eats:"plant",
      pop:{base:380,growth:0.138,carrying:744,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.33,health:0.12},
      desc:"A pollinator of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-0999",name:"Starfishmane",role:"plant",biome:"ironwood-forest",eats:"sunlight",
      pop:{base:81,growth:0.305,carrying:1124,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.27,health:-0.01},
      desc:"A plant of the ironwood forest; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1000",name:"Mosseye of Cloud Orchard",role:"aquatic",biome:"cloud-orchard",eats:"plankton",
      pop:{base:67,growth:0.166,carrying:135,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.36,health:0.14},
      desc:"A aquatic of the cloud orchard; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1001",name:"Fernsong of Echoing Grotto",role:"decomposer",biome:"echoing-grotto",eats:"detritus",
      pop:{base:156,growth:0.068,carrying:1432,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.13,health:0.21},
      desc:"A decomposer of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1002",name:"Reeddream of Firefly Vale",role:"herbivore",biome:"firefly-vale",eats:"plant",
      pop:{base:240,growth:0.113,carrying:267,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.3,health:-0.08},
      desc:"A herbivore of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1003",name:"Thistlespark of Basalt Columns",role:"scavenger",biome:"basalt-columns",eats:"detritus",
      pop:{base:209,growth:0.214,carrying:463,seasonPeak:"winter"},
      effect:{food:0.43,mood:0.33,health:-0.14},
      desc:"A scavenger of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1004",name:"Clovershade of Lotus Ponds",role:"symbiont",biome:"lotus-ponds",eats:"host",
      pop:{base:37,growth:0.12,carrying:101,seasonPeak:"spring"},
      effect:{food:0.08,mood:-0.01,health:0.1},
      desc:"A symbiont of the lotus ponds; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1005",name:"Bramblelight of Aurora Tundra",role:"predator",biome:"aurora-tundra",eats:"herbivore",
      pop:{base:345,growth:0.127,carrying:946,seasonPeak:"summer"},
      effect:{food:0.34,mood:-0.07,health:-0.05},
      desc:"A predator of the aurora tundra; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1006",name:"Willowtide of Spice Terraces",role:"seed-disperser",biome:"spice-terraces",eats:"plant",
      pop:{base:301,growth:0.036,carrying:1610,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.06,health:0.1},
      desc:"A seed-disperser of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1007",name:"Alderstone of Glass Beach",role:"fungus",biome:"glass-beach",eats:"detritus",
      pop:{base:70,growth:0.303,carrying:1802,seasonPeak:"winter"},
      effect:{food:0.35,mood:-0.07,health:-0.02},
      desc:"A fungus of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1008",name:"Birchleaf of Mosswood",role:"decomposer",biome:"mosswood",eats:"detritus",
      pop:{base:334,growth:0.225,carrying:1169,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.02,health:0.12},
      desc:"A decomposer of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1009",name:"Juniperseed of Ember Dunes",role:"herbivore",biome:"ember-dunes",eats:"plant",
      pop:{base:303,growth:0.07,carrying:1918,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.17,health:-0.03},
      desc:"A herbivore of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1010",name:"Heatherspore of Frostmere",role:"scavenger",biome:"frostmere",eats:"detritus",
      pop:{base:278,growth:0.205,carrying:1037,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.18,health:0.08},
      desc:"A scavenger of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1011",name:"Sedgeweb of Coral Shallows",role:"symbiont",biome:"coral-shallows",eats:"host",
      pop:{base:163,growth:0.055,carrying:1162,seasonPeak:"winter"},
      effect:{food:0.31,mood:0.04,health:-0.09},
      desc:"A symbiont of the coral shallows; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1012",name:"Lichennest of Sky Isles",role:"predator",biome:"sky-isles",eats:"herbivore",
      pop:{base:42,growth:0.183,carrying:2045,seasonPeak:"spring"},
      effect:{food:0.35,mood:-0.02,health:0.04},
      desc:"A predator of the sky isles; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1013",name:"Algaeden of Obsidian Caves",role:"seed-disperser",biome:"obsidian-caves",eats:"plant",
      pop:{base:94,growth:0.157,carrying:606,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.22,health:0.04},
      desc:"A seed-disperser of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1014",name:"Kelppool of Golden Steppe",role:"fungus",biome:"golden-steppe",eats:"detritus",
      pop:{base:92,growth:0.247,carrying:1648,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.38,health:0.06},
      desc:"A fungus of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1015",name:"Coralgrove of Mistfen",role:"pollinator",biome:"mistfen",eats:"plant",
      pop:{base:224,growth:0.24,carrying:1269,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.02,health:-0.07},
      desc:"A pollinator of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1016",name:"Anemonemarsh of Crystal Grove",role:"plant",biome:"crystal-grove",eats:"sunlight",
      pop:{base:282,growth:0.103,carrying:1927,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.36,health:-0.01},
      desc:"A plant of the crystal grove; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1017",name:"Barnaclecliff of Tidal Flats",role:"aquatic",biome:"tidal-flats",eats:"plankton",
      pop:{base:89,growth:0.094,carrying:1212,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.0,health:0.18},
      desc:"A aquatic of the tidal flats; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1018",name:"Musselreef of Ashen Caldera",role:"decomposer",biome:"ashen-caldera",eats:"detritus",
      pop:{base:388,growth:0.242,carrying:1852,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.03,health:0.24},
      desc:"A decomposer of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1019",name:"Snaildune of Verdant Canopy",role:"herbivore",biome:"verdant-canopy",eats:"plant",
      pop:{base:42,growth:0.209,carrying:1014,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.27,health:-0.04},
      desc:"A herbivore of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1020",name:"Beetlekeeper of Moonlit Meadow",role:"scavenger",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:37,growth:0.301,carrying:835,seasonPeak:"spring"},
      effect:{food:0.04,mood:0.09,health:-0.06},
      desc:"A scavenger of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1021",name:"Antweaver of Salt Pans",role:"symbiont",biome:"salt-pans",eats:"host",
      pop:{base:53,growth:0.274,carrying:521,seasonPeak:"summer"},
      effect:{food:-0.04,mood:0.35,health:0.17},
      desc:"A symbiont of the salt pans; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1022",name:"Beedancer of Bamboo Hollow",role:"predator",biome:"bamboo-hollow",eats:"herbivore",
      pop:{base:357,growth:0.292,carrying:904,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.37,health:0.07},
      desc:"A predator of the bamboo hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1023",name:"Mothsinger of Glacier Shelf",role:"seed-disperser",biome:"glacier-shelf",eats:"plant",
      pop:{base:55,growth:0.09,carrying:2064,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.04,health:0.17},
      desc:"A seed-disperser of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1024",name:"Dragonflyburrower of Savanna Bloom",role:"fungus",biome:"savanna-bloom",eats:"detritus",
      pop:{base:289,growth:0.047,carrying:1314,seasonPeak:"spring"},
      effect:{food:0.32,mood:0.4,health:0.14},
      desc:"A fungus of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1025",name:"Froggrazer of Deep Reef",role:"pollinator",biome:"deep-reef",eats:"plant",
      pop:{base:200,growth:0.187,carrying:696,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.3,health:0.06},
      desc:"A pollinator of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1026",name:"Newthunter of Pine Highlands",role:"plant",biome:"pine-highlands",eats:"sunlight",
      pop:{base:339,growth:0.317,carrying:753,seasonPeak:"autumn"},
      effect:{food:0.06,mood:-0.09,health:-0.1},
      desc:"A plant of the pine highlands; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1027",name:"Minnowdrifter of River Delta",role:"aquatic",biome:"river-delta",eats:"plankton",
      pop:{base:287,growth:0.266,carrying:138,seasonPeak:"winter"},
      effect:{food:0.0,mood:0.16,health:0.15},
      desc:"A aquatic of the river delta; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1028",name:"Crabbloom of Fungal Hollow",role:"decomposer",biome:"fungal-hollow",eats:"detritus",
      pop:{base:263,growth:0.181,carrying:965,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.12,health:-0.04},
      desc:"A decomposer of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1029",name:"Shrimpcap of Storm Coast",role:"herbivore",biome:"storm-coast",eats:"plant",
      pop:{base:86,growth:0.198,carrying:677,seasonPeak:"summer"},
      effect:{food:-0.01,mood:-0.02,health:-0.09},
      desc:"A herbivore of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1030",name:"Volefrond of Sunken Garden",role:"scavenger",biome:"sunken-garden",eats:"detritus",
      pop:{base:92,growth:0.102,carrying:880,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.33,health:0.18},
      desc:"A scavenger of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1031",name:"Shrewroot of Amber Desert",role:"symbiont",biome:"amber-desert",eats:"host",
      pop:{base:193,growth:0.215,carrying:115,seasonPeak:"winter"},
      effect:{food:0.36,mood:0.33,health:-0.08},
      desc:"A symbiont of the amber desert; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1032",name:"Sparrowshell of Twilight Marsh",role:"predator",biome:"twilight-marsh",eats:"herbivore",
      pop:{base:145,growth:0.3,carrying:350,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.28,health:-0.14},
      desc:"A predator of the twilight marsh; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1033",name:"Finchwing of Wind Carved Canyon",role:"seed-disperser",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:388,growth:0.03,carrying:138,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.11,health:0.05},
      desc:"A seed-disperser of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1034",name:"Heronfin of Pearl Lagoon",role:"fungus",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:219,growth:0.13,carrying:734,seasonPeak:"autumn"},
      effect:{food:0.4,mood:0.36,health:-0.01},
      desc:"A fungus of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1035",name:"Owltail of Ironwood Forest",role:"pollinator",biome:"ironwood-forest",eats:"plant",
      pop:{base:362,growth:0.146,carrying:1726,seasonPeak:"winter"},
      effect:{food:-0.09,mood:-0.05,health:0.25},
      desc:"A pollinator of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1036",name:"Foxhorn of Cloud Orchard",role:"plant",biome:"cloud-orchard",eats:"sunlight",
      pop:{base:170,growth:0.214,carrying:1506,seasonPeak:"spring"},
      effect:{food:-0.02,mood:-0.03,health:0.19},
      desc:"A plant of the cloud orchard; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1037",name:"Badgercrest of Echoing Grotto",role:"aquatic",biome:"echoing-grotto",eats:"plankton",
      pop:{base:408,growth:0.123,carrying:165,seasonPeak:"summer"},
      effect:{food:0.16,mood:-0.01,health:0.24},
      desc:"A aquatic of the echoing grotto; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1038",name:"Ottermane of Firefly Vale",role:"decomposer",biome:"firefly-vale",eats:"detritus",
      pop:{base:171,growth:0.234,carrying:120,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.26,health:0.08},
      desc:"A decomposer of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1039",name:"Molepaw of Basalt Columns",role:"herbivore",biome:"basalt-columns",eats:"plant",
      pop:{base:239,growth:0.059,carrying:349,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.29,health:0.21},
      desc:"A herbivore of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1040",name:"Bateye of Lotus Ponds",role:"scavenger",biome:"lotus-ponds",eats:"detritus",
      pop:{base:300,growth:0.091,carrying:796,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.4,health:0.03},
      desc:"A scavenger of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1041",name:"Spidersong of Aurora Tundra",role:"symbiont",biome:"aurora-tundra",eats:"host",
      pop:{base:136,growth:0.13,carrying:927,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.26,health:0.08},
      desc:"A symbiont of the aurora tundra; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1042",name:"Wormdream of Spice Terraces",role:"predator",biome:"spice-terraces",eats:"herbivore",
      pop:{base:415,growth:0.052,carrying:1147,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:-0.02,health:0.04},
      desc:"A predator of the spice terraces; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1043",name:"Mushroomspark of Glass Beach",role:"seed-disperser",biome:"glass-beach",eats:"plant",
      pop:{base:314,growth:0.136,carrying:1242,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.22,health:0.05},
      desc:"A seed-disperser of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1044",name:"Truffleshade of Mosswood",role:"aquatic",biome:"mosswood",eats:"plankton",
      pop:{base:283,growth:0.027,carrying:1743,seasonPeak:"spring"},
      effect:{food:0.37,mood:0.15,health:0.15},
      desc:"A aquatic of the mosswood; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1045",name:"Slime-moldlight of Ember Dunes",role:"decomposer",biome:"ember-dunes",eats:"detritus",
      pop:{base:165,growth:0.279,carrying:1508,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.03,health:0.13},
      desc:"A decomposer of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1046",name:"Moss-piglettide of Frostmere",role:"herbivore",biome:"frostmere",eats:"plant",
      pop:{base:205,growth:0.082,carrying:276,seasonPeak:"autumn"},
      effect:{food:0.4,mood:0.14,health:0.16},
      desc:"A herbivore of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1047",name:"Planktonstone of Coral Shallows",role:"scavenger",biome:"coral-shallows",eats:"detritus",
      pop:{base:331,growth:0.251,carrying:310,seasonPeak:"winter"},
      effect:{food:0.43,mood:0.15,health:0.21},
      desc:"A scavenger of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1048",name:"Jellyleaf of Sky Isles",role:"symbiont",biome:"sky-isles",eats:"host",
      pop:{base:271,growth:0.179,carrying:1635,seasonPeak:"spring"},
      effect:{food:0.27,mood:0.13,health:-0.02},
      desc:"A symbiont of the sky isles; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1049",name:"Starfishseed of Obsidian Caves",role:"predator",biome:"obsidian-caves",eats:"herbivore",
      pop:{base:289,growth:0.165,carrying:2090,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.06,health:0.09},
      desc:"A predator of the obsidian caves; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1050",name:"Mossweb of Golden Steppe",role:"seed-disperser",biome:"golden-steppe",eats:"plant",
      pop:{base:36,growth:0.152,carrying:1058,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.08,health:0.08},
      desc:"A seed-disperser of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1051",name:"Fernnest of Mistfen",role:"fungus",biome:"mistfen",eats:"detritus",
      pop:{base:327,growth:0.231,carrying:1215,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.18,health:0.08},
      desc:"A fungus of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1052",name:"Reedden of Crystal Grove",role:"pollinator",biome:"crystal-grove",eats:"plant",
      pop:{base:62,growth:0.246,carrying:415,seasonPeak:"spring"},
      effect:{food:0.05,mood:-0.02,health:0.15},
      desc:"A pollinator of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1053",name:"Thistlepool of Tidal Flats",role:"plant",biome:"tidal-flats",eats:"sunlight",
      pop:{base:166,growth:0.02,carrying:119,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.07,health:-0.14},
      desc:"A plant of the tidal flats; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1054",name:"Clovergrove of Ashen Caldera",role:"aquatic",biome:"ashen-caldera",eats:"plankton",
      pop:{base:354,growth:0.315,carrying:2098,seasonPeak:"autumn"},
      effect:{food:0.43,mood:0.4,health:-0.13},
      desc:"A aquatic of the ashen caldera; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1055",name:"Bramblemarsh of Verdant Canopy",role:"decomposer",biome:"verdant-canopy",eats:"detritus",
      pop:{base:292,growth:0.258,carrying:1845,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.01,health:0.02},
      desc:"A decomposer of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1056",name:"Willowcliff of Moonlit Meadow",role:"herbivore",biome:"moonlit-meadow",eats:"plant",
      pop:{base:149,growth:0.198,carrying:1573,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.12,health:-0.04},
      desc:"A herbivore of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1057",name:"Alderreef of Salt Pans",role:"scavenger",biome:"salt-pans",eats:"detritus",
      pop:{base:309,growth:0.281,carrying:1750,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.23,health:-0.11},
      desc:"A scavenger of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1058",name:"Birchdune of Bamboo Hollow",role:"symbiont",biome:"bamboo-hollow",eats:"host",
      pop:{base:419,growth:0.299,carrying:1695,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.1,health:0.01},
      desc:"A symbiont of the bamboo hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1059",name:"Juniperkeeper of Glacier Shelf",role:"predator",biome:"glacier-shelf",eats:"herbivore",
      pop:{base:66,growth:0.2,carrying:313,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.13,health:0.18},
      desc:"A predator of the glacier shelf; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1060",name:"Heatherweaver of Savanna Bloom",role:"seed-disperser",biome:"savanna-bloom",eats:"plant",
      pop:{base:209,growth:0.117,carrying:1629,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.12,health:-0.15},
      desc:"A seed-disperser of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1061",name:"Sedgedancer of Deep Reef",role:"fungus",biome:"deep-reef",eats:"detritus",
      pop:{base:376,growth:0.3,carrying:1758,seasonPeak:"summer"},
      effect:{food:-0.0,mood:0.08,health:0.01},
      desc:"A fungus of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1062",name:"Lichensinger of Pine Highlands",role:"pollinator",biome:"pine-highlands",eats:"plant",
      pop:{base:294,growth:0.195,carrying:1965,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.17,health:-0.06},
      desc:"A pollinator of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1063",name:"Algaeburrower of River Delta",role:"plant",biome:"river-delta",eats:"sunlight",
      pop:{base:192,growth:0.148,carrying:1990,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.02,health:0.12},
      desc:"A plant of the river delta; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1064",name:"Kelpgrazer of Fungal Hollow",role:"aquatic",biome:"fungal-hollow",eats:"plankton",
      pop:{base:130,growth:0.077,carrying:1029,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.31,health:-0.07},
      desc:"A aquatic of the fungal hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1065",name:"Coralhunter of Storm Coast",role:"decomposer",biome:"storm-coast",eats:"detritus",
      pop:{base:182,growth:0.083,carrying:1526,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.24,health:0.05},
      desc:"A decomposer of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1066",name:"Anemonedrifter of Sunken Garden",role:"herbivore",biome:"sunken-garden",eats:"plant",
      pop:{base:83,growth:0.227,carrying:1479,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.12,health:0.15},
      desc:"A herbivore of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1067",name:"Barnaclebloom of Amber Desert",role:"scavenger",biome:"amber-desert",eats:"detritus",
      pop:{base:163,growth:0.221,carrying:1275,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.36,health:0.03},
      desc:"A scavenger of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1068",name:"Musselcap of Twilight Marsh",role:"symbiont",biome:"twilight-marsh",eats:"host",
      pop:{base:54,growth:0.307,carrying:1423,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.19,health:-0.12},
      desc:"A symbiont of the twilight marsh; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1069",name:"Snailfrond of Wind Carved Canyon",role:"predator",biome:"wind-carved-canyon",eats:"herbivore",
      pop:{base:233,growth:0.027,carrying:503,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.3,health:0.2},
      desc:"A predator of the wind carved canyon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1070",name:"Beetleroot of Pearl Lagoon",role:"seed-disperser",biome:"pearl-lagoon",eats:"plant",
      pop:{base:29,growth:0.242,carrying:595,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.38,health:0.07},
      desc:"A seed-disperser of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1071",name:"Antshell of Ironwood Forest",role:"fungus",biome:"ironwood-forest",eats:"detritus",
      pop:{base:237,growth:0.265,carrying:787,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.35,health:0.16},
      desc:"A fungus of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1072",name:"Beewing of Cloud Orchard",role:"pollinator",biome:"cloud-orchard",eats:"plant",
      pop:{base:336,growth:0.121,carrying:1381,seasonPeak:"spring"},
      effect:{food:0.47,mood:-0.08,health:0.09},
      desc:"A pollinator of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1073",name:"Mothfin of Echoing Grotto",role:"plant",biome:"echoing-grotto",eats:"sunlight",
      pop:{base:26,growth:0.123,carrying:1277,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.37,health:0.16},
      desc:"A plant of the echoing grotto; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1074",name:"Dragonflytail of Firefly Vale",role:"aquatic",biome:"firefly-vale",eats:"plankton",
      pop:{base:230,growth:0.053,carrying:358,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.04,health:0.2},
      desc:"A aquatic of the firefly vale; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1075",name:"Froghorn of Basalt Columns",role:"decomposer",biome:"basalt-columns",eats:"detritus",
      pop:{base:99,growth:0.066,carrying:1171,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.25,health:0.11},
      desc:"A decomposer of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1076",name:"Newtcrest of Lotus Ponds",role:"herbivore",biome:"lotus-ponds",eats:"plant",
      pop:{base:85,growth:0.271,carrying:373,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.06,health:-0.14},
      desc:"A herbivore of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1077",name:"Minnowmane of Aurora Tundra",role:"scavenger",biome:"aurora-tundra",eats:"detritus",
      pop:{base:284,growth:0.102,carrying:806,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.0,health:-0.01},
      desc:"A scavenger of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1078",name:"Crabpaw of Spice Terraces",role:"symbiont",biome:"spice-terraces",eats:"host",
      pop:{base:287,growth:0.163,carrying:256,seasonPeak:"autumn"},
      effect:{food:0.37,mood:0.12,health:-0.03},
      desc:"A symbiont of the spice terraces; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1079",name:"Shrimpeye of Glass Beach",role:"predator",biome:"glass-beach",eats:"herbivore",
      pop:{base:269,growth:0.101,carrying:187,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.24,health:0.02},
      desc:"A predator of the glass beach; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1080",name:"Volesong of Mosswood",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:378,growth:0.066,carrying:1518,seasonPeak:"spring"},
      effect:{food:0.19,mood:-0.05,health:-0.08},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1081",name:"Shrewdream of Ember Dunes",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:203,growth:0.213,carrying:1287,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.27,health:-0.04},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1082",name:"Sparrowspark of Frostmere",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:361,growth:0.119,carrying:1065,seasonPeak:"autumn"},
      effect:{food:0.37,mood:0.39,health:-0.02},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1083",name:"Finchshade of Coral Shallows",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:322,growth:0.182,carrying:1719,seasonPeak:"winter"},
      effect:{food:0.35,mood:0.35,health:-0.06},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1084",name:"Heronlight of Sky Isles",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:280,growth:0.249,carrying:567,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.23,health:0.09},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1085",name:"Owltide of Obsidian Caves",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:302,growth:0.163,carrying:1226,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.06,health:-0.01},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1086",name:"Foxstone of Golden Steppe",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:160,growth:0.243,carrying:1760,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.14,health:-0.04},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1087",name:"Badgerleaf of Mistfen",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:287,growth:0.306,carrying:1570,seasonPeak:"winter"},
      effect:{food:0.06,mood:-0.03,health:0.24},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1088",name:"Otterseed of Crystal Grove",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:231,growth:0.093,carrying:2007,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.35,health:0.03},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1089",name:"Molespore of Tidal Flats",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:29,growth:0.312,carrying:1421,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.13,health:-0.05},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1090",name:"Batweb of Ashen Caldera",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:388,growth:0.195,carrying:257,seasonPeak:"autumn"},
      effect:{food:0.46,mood:0.28,health:-0.01},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1091",name:"Spidernest of Verdant Canopy",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:266,growth:0.27,carrying:155,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.16,health:0.08},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1092",name:"Wormden of Moonlit Meadow",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:332,growth:0.307,carrying:1330,seasonPeak:"spring"},
      effect:{food:0.49,mood:0.05,health:-0.07},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1093",name:"Mushroompool of Salt Pans",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:101,growth:0.296,carrying:454,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.29,health:-0.12},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1094",name:"Trufflegrove of Bamboo Hollow",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:216,growth:0.045,carrying:615,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.14,health:-0.09},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1095",name:"Slime-moldmarsh of Glacier Shelf",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:300,growth:0.223,carrying:1103,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.17,health:0.06},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1096",name:"Moss-pigletcliff of Savanna Bloom",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:177,growth:0.187,carrying:1470,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.32,health:0.09},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1097",name:"Planktonreef of Deep Reef",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:195,growth:0.124,carrying:1450,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.31,health:-0.09},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1098",name:"Jellydune of Pine Highlands",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:357,growth:0.28,carrying:1954,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.27,health:0.07},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1099",name:"Starfishkeeper of River Delta",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:33,growth:0.124,carrying:958,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.32,health:0.14},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1100",name:"Mossdancer of Fungal Hollow",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:327,growth:0.118,carrying:1861,seasonPeak:"spring"},
      effect:{food:0.05,mood:-0.06,health:0.04},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1101",name:"Fernsinger of Storm Coast",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:401,growth:0.116,carrying:1060,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.04,health:0.17},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1102",name:"Reedburrower of Sunken Garden",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:33,growth:0.238,carrying:1800,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.13,health:0.03},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1103",name:"Thistlegrazer of Amber Desert",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:382,growth:0.276,carrying:1564,seasonPeak:"winter"},
      effect:{food:-0.09,mood:-0.04,health:-0.05},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1104",name:"Cloverhunter of Twilight Marsh",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:302,growth:0.313,carrying:516,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.02,health:-0.09},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1105",name:"Brambledrifter of Wind Carved Canyon",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:228,growth:0.164,carrying:512,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.35,health:0.11},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1106",name:"Willowbloom of Pearl Lagoon",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:216,growth:0.162,carrying:367,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.23,health:0.06},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1107",name:"Aldercap of Ironwood Forest",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:78,growth:0.21,carrying:620,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.38,health:-0.14},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1108",name:"Birchfrond of Cloud Orchard",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:263,growth:0.054,carrying:392,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.21,health:0.2},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1109",name:"Juniperroot of Echoing Grotto",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:357,growth:0.145,carrying:409,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.02,health:0.24},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1110",name:"Heathershell of Firefly Vale",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:228,growth:0.297,carrying:530,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.32,health:0.03},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1111",name:"Sedgewing of Basalt Columns",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:173,growth:0.107,carrying:1520,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.39,health:0.11},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1112",name:"Lichenfin of Lotus Ponds",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:265,growth:0.065,carrying:1910,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.17,health:0.05},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1113",name:"Algaetail of Aurora Tundra",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:161,growth:0.239,carrying:1465,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.2,health:0.16},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1114",name:"Kelphorn of Spice Terraces",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:137,growth:0.128,carrying:1994,seasonPeak:"autumn"},
      effect:{food:0.17,mood:-0.01,health:-0.14},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1115",name:"Coralcrest of Glass Beach",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:336,growth:0.141,carrying:205,seasonPeak:"winter"},
      effect:{food:0.14,mood:-0.09,health:0.17},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1116",name:"Anemonemane of Mosswood",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:355,growth:0.309,carrying:1826,seasonPeak:"spring"},
      effect:{food:0.33,mood:-0.04,health:0.01},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1117",name:"Barnaclepaw of Ember Dunes",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:329,growth:0.304,carrying:1270,seasonPeak:"summer"},
      effect:{food:0.28,mood:-0.05,health:-0.04},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1118",name:"Musseleye of Frostmere",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:254,growth:0.021,carrying:320,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.05,health:-0.11},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1119",name:"Snailsong of Coral Shallows",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:263,growth:0.033,carrying:1706,seasonPeak:"winter"},
      effect:{food:-0.08,mood:-0.03,health:0.22},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1120",name:"Beetledream of Sky Isles",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:218,growth:0.28,carrying:1160,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.33,health:0.17},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1121",name:"Antspark of Obsidian Caves",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:56,growth:0.235,carrying:2080,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.37,health:0.02},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1122",name:"Beeshade of Golden Steppe",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:368,growth:0.223,carrying:1112,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.26,health:0.1},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1123",name:"Mothlight of Mistfen",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:70,growth:0.298,carrying:470,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.18,health:0.04},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1124",name:"Dragonflytide of Crystal Grove",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:334,growth:0.139,carrying:1752,seasonPeak:"spring"},
      effect:{food:0.3,mood:-0.1,health:0.09},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1125",name:"Frogstone of Tidal Flats",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:380,growth:0.076,carrying:1365,seasonPeak:"summer"},
      effect:{food:0.5,mood:0.28,health:0.22},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1126",name:"Newtleaf of Ashen Caldera",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:242,growth:0.092,carrying:1131,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.22,health:0.18},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1127",name:"Minnowseed of Verdant Canopy",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:260,growth:0.199,carrying:1201,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.36,health:0.06},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1128",name:"Crabspore of Moonlit Meadow",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:284,growth:0.182,carrying:633,seasonPeak:"spring"},
      effect:{food:0.22,mood:-0.06,health:0.07},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1129",name:"Shrimpweb of Salt Pans",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:333,growth:0.223,carrying:1728,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.28,health:0.02},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1130",name:"Volenest of Bamboo Hollow",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:241,growth:0.062,carrying:1976,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.03,health:0.02},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1131",name:"Shrewden of Glacier Shelf",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:69,growth:0.239,carrying:461,seasonPeak:"winter"},
      effect:{food:0.14,mood:-0.05,health:0.13},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1132",name:"Sparrowpool of Savanna Bloom",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:109,growth:0.285,carrying:1644,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.09,health:0.16},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1133",name:"Finchgrove of Deep Reef",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:88,growth:0.243,carrying:1826,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.27,health:-0.14},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1134",name:"Heronmarsh of Pine Highlands",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:51,growth:0.094,carrying:1555,seasonPeak:"autumn"},
      effect:{food:0.4,mood:0.04,health:-0.1},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1135",name:"Owlcliff of River Delta",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:383,growth:0.021,carrying:1177,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.23,health:0.14},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1136",name:"Foxreef of Fungal Hollow",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:45,growth:0.278,carrying:1139,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.35,health:0.18},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1137",name:"Badgerdune of Storm Coast",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:238,growth:0.253,carrying:1400,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.38,health:-0.03},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1138",name:"Otterkeeper of Sunken Garden",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:93,growth:0.116,carrying:845,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.05,health:0.19},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1139",name:"Moleweaver of Amber Desert",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:117,growth:0.057,carrying:292,seasonPeak:"winter"},
      effect:{food:0.11,mood:-0.09,health:-0.1},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1140",name:"Batdancer of Twilight Marsh",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:237,growth:0.175,carrying:220,seasonPeak:"spring"},
      effect:{food:0.44,mood:0.27,health:-0.12},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1141",name:"Spidersinger of Wind Carved Canyon",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:92,growth:0.116,carrying:2059,seasonPeak:"summer"},
      effect:{food:0.35,mood:0.39,health:-0.01},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1142",name:"Wormburrower of Pearl Lagoon",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:74,growth:0.126,carrying:452,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.29,health:-0.13},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1143",name:"Mushroomgrazer of Ironwood Forest",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:288,growth:0.185,carrying:1922,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.18,health:0.17},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1144",name:"Trufflehunter of Cloud Orchard",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:30,growth:0.146,carrying:1598,seasonPeak:"spring"},
      effect:{food:0.21,mood:0.07,health:0.24},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1145",name:"Slime-molddrifter of Echoing Grotto",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:314,growth:0.233,carrying:229,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.35,health:0.21},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1146",name:"Moss-pigletbloom of Firefly Vale",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:173,growth:0.173,carrying:573,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.14,health:0.1},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1147",name:"Planktoncap of Basalt Columns",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:260,growth:0.075,carrying:1197,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.03,health:0.24},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1148",name:"Jellyfrond of Lotus Ponds",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:313,growth:0.037,carrying:917,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.15,health:-0.01},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1149",name:"Starfishroot of Aurora Tundra",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:314,growth:0.193,carrying:272,seasonPeak:"summer"},
      effect:{food:0.46,mood:-0.04,health:0.21},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1150",name:"Mosswing of Spice Terraces",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:171,growth:0.108,carrying:415,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.38,health:0.23},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1151",name:"Fernfin of Glass Beach",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:235,growth:0.178,carrying:158,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.2,health:0.08},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1152",name:"Reedtail of Mosswood",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:258,growth:0.132,carrying:1336,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.38,health:0.19},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1153",name:"Thistlehorn of Ember Dunes",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:288,growth:0.25,carrying:652,seasonPeak:"summer"},
      effect:{food:0.15,mood:0.14,health:-0.1},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1154",name:"Clovercrest of Frostmere",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:135,growth:0.09,carrying:1093,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.06,health:0.11},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1155",name:"Bramblemane of Coral Shallows",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:132,growth:0.225,carrying:1375,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.32,health:0.15},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1156",name:"Willowpaw of Sky Isles",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:282,growth:0.124,carrying:110,seasonPeak:"spring"},
      effect:{food:0.49,mood:-0.07,health:0.2},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1157",name:"Aldereye of Obsidian Caves",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:30,growth:0.298,carrying:1423,seasonPeak:"summer"},
      effect:{food:0.34,mood:-0.08,health:0.21},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1158",name:"Birchsong of Golden Steppe",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:152,growth:0.038,carrying:146,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.18,health:-0.11},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1159",name:"Juniperdream of Mistfen",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:287,growth:0.11,carrying:1431,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.32,health:-0.04},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1160",name:"Heatherspark of Crystal Grove",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:356,growth:0.268,carrying:233,seasonPeak:"spring"},
      effect:{food:0.48,mood:-0.07,health:0.09},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1161",name:"Sedgeshade of Tidal Flats",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:412,growth:0.112,carrying:2013,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.04,health:0.05},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1162",name:"Lichenlight of Ashen Caldera",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:23,growth:0.066,carrying:878,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.22,health:0.14},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1163",name:"Algaetide of Verdant Canopy",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:78,growth:0.194,carrying:1654,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.18,health:-0.14},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1164",name:"Kelpstone of Moonlit Meadow",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:33,growth:0.318,carrying:2016,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.14,health:-0.1},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1165",name:"Coralleaf of Salt Pans",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:154,growth:0.155,carrying:449,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.05,health:0.09},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1166",name:"Anemoneseed of Bamboo Hollow",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:51,growth:0.169,carrying:961,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.01,health:0.17},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1167",name:"Barnaclespore of Glacier Shelf",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:139,growth:0.235,carrying:949,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.02,health:-0.06},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1168",name:"Musselweb of Savanna Bloom",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:412,growth:0.169,carrying:981,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.05,health:0.12},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1169",name:"Snailnest of Deep Reef",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:394,growth:0.208,carrying:1869,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.19,health:-0.09},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1170",name:"Beetleden of Pine Highlands",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:321,growth:0.177,carrying:1561,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.36,health:-0.11},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1171",name:"Antpool of River Delta",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:135,growth:0.027,carrying:1705,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.35,health:0.1},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1172",name:"Beegrove of Fungal Hollow",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:150,growth:0.05,carrying:345,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.17,health:0.09},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1173",name:"Mothmarsh of Storm Coast",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:277,growth:0.319,carrying:1153,seasonPeak:"summer"},
      effect:{food:0.4,mood:-0.09,health:0.21},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1174",name:"Dragonflycliff of Sunken Garden",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:342,growth:0.265,carrying:1773,seasonPeak:"autumn"},
      effect:{food:-0.1,mood:-0.07,health:0.21},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1175",name:"Frogreef of Amber Desert",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:203,growth:0.172,carrying:1349,seasonPeak:"winter"},
      effect:{food:-0.01,mood:-0.0,health:0.23},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1176",name:"Newtdune of Twilight Marsh",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:64,growth:0.256,carrying:333,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.26,health:0.06},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1177",name:"Minnowkeeper of Wind Carved Canyon",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:399,growth:0.047,carrying:176,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.01,health:0.22},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1178",name:"Crabweaver of Pearl Lagoon",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:135,growth:0.188,carrying:1535,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.18,health:0.23},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1179",name:"Shrimpdancer of Ironwood Forest",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:21,growth:0.287,carrying:628,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.09,health:0.22},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1180",name:"Volesinger of Cloud Orchard",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:27,growth:0.065,carrying:771,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.36,health:0.16},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1181",name:"Shrewburrower of Echoing Grotto",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:178,growth:0.128,carrying:2016,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.27,health:0.19},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1182",name:"Sparrowgrazer of Firefly Vale",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:90,growth:0.124,carrying:174,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.2,health:0.04},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1183",name:"Finchhunter of Basalt Columns",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:232,growth:0.091,carrying:100,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.11,health:0.03},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1184",name:"Herondrifter of Lotus Ponds",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:31,growth:0.193,carrying:1023,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.14,health:0.23},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1185",name:"Owlbloom of Aurora Tundra",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:283,growth:0.173,carrying:848,seasonPeak:"summer"},
      effect:{food:0.35,mood:0.14,health:0.19},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1186",name:"Foxcap of Spice Terraces",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:266,growth:0.198,carrying:1891,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.31,health:-0.11},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1187",name:"Badgerfrond of Glass Beach",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:211,growth:0.039,carrying:604,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.18,health:0.03},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1188",name:"Otterroot of Mosswood",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:39,growth:0.302,carrying:985,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.01,health:0.06},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1189",name:"Moleshell of Ember Dunes",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:22,growth:0.159,carrying:1301,seasonPeak:"summer"},
      effect:{food:0.42,mood:-0.09,health:0.1},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1190",name:"Batwing of Frostmere",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:45,growth:0.178,carrying:2023,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.38,health:-0.11},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1191",name:"Spiderfin of Coral Shallows",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:262,growth:0.243,carrying:966,seasonPeak:"winter"},
      effect:{food:-0.08,mood:0.3,health:0.16},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1192",name:"Wormtail of Sky Isles",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:30,growth:0.031,carrying:757,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.28,health:0.24},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1193",name:"Mushroomhorn of Obsidian Caves",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:48,growth:0.059,carrying:607,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.35,health:0.25},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1194",name:"Trufflecrest of Golden Steppe",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:156,growth:0.064,carrying:1884,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:-0.02,health:0.04},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1195",name:"Slime-moldmane of Mistfen",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:102,growth:0.039,carrying:1943,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.26,health:0.12},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1196",name:"Moss-pigletpaw of Crystal Grove",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:396,growth:0.274,carrying:841,seasonPeak:"spring"},
      effect:{food:0.39,mood:0.09,health:-0.07},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1197",name:"Planktoneye of Tidal Flats",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:272,growth:0.085,carrying:325,seasonPeak:"summer"},
      effect:{food:0.48,mood:-0.08,health:0.05},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1198",name:"Jellysong of Ashen Caldera",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:346,growth:0.079,carrying:485,seasonPeak:"autumn"},
      effect:{food:0.39,mood:-0.02,health:0.14},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1199",name:"Starfishdream of Verdant Canopy",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:98,growth:0.096,carrying:1222,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.14,health:-0.14},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1200",name:"Mossshade of Moonlit Meadow",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:184,growth:0.136,carrying:903,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.28,health:0.14},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1201",name:"Fernlight of Salt Pans",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:330,growth:0.125,carrying:634,seasonPeak:"summer"},
      effect:{food:0.49,mood:0.16,health:-0.13},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1202",name:"Reedtide of Bamboo Hollow",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:173,growth:0.108,carrying:1408,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:-0.07,health:-0.09},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1203",name:"Thistlestone of Glacier Shelf",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:201,growth:0.216,carrying:1452,seasonPeak:"winter"},
      effect:{food:0.24,mood:-0.08,health:0.17},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1204",name:"Cloverleaf of Savanna Bloom",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:149,growth:0.241,carrying:735,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.25,health:0.04},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1205",name:"Brambleseed of Deep Reef",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:198,growth:0.314,carrying:257,seasonPeak:"summer"},
      effect:{food:0.35,mood:-0.1,health:0.12},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1206",name:"Willowspore of Pine Highlands",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:296,growth:0.29,carrying:1980,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.06,health:-0.04},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1207",name:"Alderweb of River Delta",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:362,growth:0.041,carrying:249,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.38,health:0.15},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1208",name:"Birchnest of Fungal Hollow",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:132,growth:0.029,carrying:1092,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.14,health:0.05},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1209",name:"Juniperden of Storm Coast",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:81,growth:0.277,carrying:483,seasonPeak:"summer"},
      effect:{food:0.3,mood:-0.07,health:-0.12},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1210",name:"Heatherpool of Sunken Garden",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:361,growth:0.092,carrying:1627,seasonPeak:"autumn"},
      effect:{food:0.08,mood:0.19,health:-0.06},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1211",name:"Sedgegrove of Amber Desert",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:27,growth:0.216,carrying:1311,seasonPeak:"winter"},
      effect:{food:0.2,mood:-0.07,health:0.12},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1212",name:"Lichenmarsh of Twilight Marsh",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:277,growth:0.123,carrying:516,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.4,health:-0.09},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1213",name:"Algaecliff of Wind Carved Canyon",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:304,growth:0.271,carrying:608,seasonPeak:"summer"},
      effect:{food:0.22,mood:-0.08,health:0.16},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1214",name:"Kelpreef of Pearl Lagoon",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:334,growth:0.212,carrying:1460,seasonPeak:"autumn"},
      effect:{food:0.35,mood:-0.01,health:0.07},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1215",name:"Coraldune of Ironwood Forest",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:254,growth:0.188,carrying:761,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.36,health:-0.14},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1216",name:"Anemonekeeper of Cloud Orchard",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:220,growth:0.202,carrying:1865,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.04,health:0.02},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1217",name:"Barnacleweaver of Echoing Grotto",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:146,growth:0.029,carrying:1244,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.27,health:0.06},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1218",name:"Musseldancer of Firefly Vale",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:195,growth:0.223,carrying:435,seasonPeak:"autumn"},
      effect:{food:0.05,mood:-0.07,health:0.1},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1219",name:"Snailsinger of Basalt Columns",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:317,growth:0.23,carrying:1018,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.36,health:0.04},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1220",name:"Beetleburrower of Lotus Ponds",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:285,growth:0.197,carrying:1567,seasonPeak:"spring"},
      effect:{food:0.01,mood:-0.01,health:-0.03},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1221",name:"Antgrazer of Aurora Tundra",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:247,growth:0.031,carrying:1121,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.18,health:0.15},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1222",name:"Beehunter of Spice Terraces",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:178,growth:0.185,carrying:1735,seasonPeak:"autumn"},
      effect:{food:0.39,mood:0.13,health:0.1},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1223",name:"Mothdrifter of Glass Beach",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:269,growth:0.199,carrying:827,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.21,health:-0.09},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1224",name:"Dragonflybloom of Mosswood",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:87,growth:0.265,carrying:853,seasonPeak:"spring"},
      effect:{food:0.43,mood:0.32,health:-0.11},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1225",name:"Frogcap of Ember Dunes",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:201,growth:0.253,carrying:1107,seasonPeak:"summer"},
      effect:{food:0.48,mood:-0.03,health:-0.12},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1226",name:"Newtfrond of Frostmere",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:366,growth:0.17,carrying:380,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.08,health:-0.1},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1227",name:"Minnowroot of Coral Shallows",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:111,growth:0.157,carrying:850,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.08,health:0.13},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1228",name:"Crabshell of Sky Isles",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:92,growth:0.035,carrying:879,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.38,health:0.21},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1229",name:"Shrimpwing of Obsidian Caves",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:166,growth:0.074,carrying:1206,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.13,health:0.01},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1230",name:"Volefin of Golden Steppe",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:315,growth:0.038,carrying:780,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.37,health:0.11},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1231",name:"Shrewtail of Mistfen",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:22,growth:0.273,carrying:918,seasonPeak:"winter"},
      effect:{food:0.28,mood:0.04,health:-0.14},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1232",name:"Sparrowhorn of Crystal Grove",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:147,growth:0.25,carrying:1641,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.09,health:0.18},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1233",name:"Finchcrest of Tidal Flats",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:182,growth:0.282,carrying:765,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.07,health:0.22},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1234",name:"Heronmane of Ashen Caldera",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:81,growth:0.293,carrying:1721,seasonPeak:"autumn"},
      effect:{food:0.08,mood:0.36,health:-0.09},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1235",name:"Owlpaw of Verdant Canopy",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:108,growth:0.052,carrying:516,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.09,health:0.23},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1236",name:"Foxeye of Moonlit Meadow",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:212,growth:0.098,carrying:1469,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.03,health:0.13},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1237",name:"Badgersong of Salt Pans",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:291,growth:0.231,carrying:1377,seasonPeak:"summer"},
      effect:{food:0.22,mood:0.09,health:-0.01},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1238",name:"Otterdream of Bamboo Hollow",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:163,growth:0.191,carrying:1009,seasonPeak:"autumn"},
      effect:{food:0.26,mood:-0.09,health:-0.04},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1239",name:"Molespark of Glacier Shelf",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:240,growth:0.318,carrying:1466,seasonPeak:"winter"},
      effect:{food:0.41,mood:0.1,health:0.07},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1240",name:"Batshade of Savanna Bloom",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:300,growth:0.021,carrying:1496,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.29,health:0.18},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1241",name:"Spiderlight of Deep Reef",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:324,growth:0.033,carrying:180,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.17,health:-0.12},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1242",name:"Wormtide of Pine Highlands",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:331,growth:0.056,carrying:682,seasonPeak:"autumn"},
      effect:{food:0.25,mood:0.29,health:-0.05},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1243",name:"Mushroomstone of River Delta",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:276,growth:0.285,carrying:1892,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.13,health:-0.07},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1244",name:"Truffleleaf of Fungal Hollow",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:308,growth:0.228,carrying:1913,seasonPeak:"spring"},
      effect:{food:0.28,mood:0.04,health:0.23},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1245",name:"Slime-moldseed of Storm Coast",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:328,growth:0.085,carrying:1204,seasonPeak:"summer"},
      effect:{food:0.46,mood:-0.09,health:0.19},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1246",name:"Moss-pigletspore of Sunken Garden",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:224,growth:0.232,carrying:985,seasonPeak:"autumn"},
      effect:{food:0.28,mood:-0.05,health:0.05},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1247",name:"Planktonweb of Amber Desert",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:234,growth:0.17,carrying:1471,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.39,health:-0.01},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1248",name:"Jellynest of Twilight Marsh",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:343,growth:0.209,carrying:1535,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.11,health:0.13},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1249",name:"Starfishden of Wind Carved Canyon",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:362,growth:0.262,carrying:2020,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.12,health:0.06},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1250",name:"Mossgrove of Pearl Lagoon",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:180,growth:0.317,carrying:1033,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.03,health:0.22},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1251",name:"Fernmarsh of Ironwood Forest",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:145,growth:0.206,carrying:2095,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.16,health:-0.05},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1252",name:"Reedcliff of Cloud Orchard",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:250,growth:0.295,carrying:1559,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.15,health:0.19},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1253",name:"Thistlereef of Echoing Grotto",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:207,growth:0.199,carrying:1376,seasonPeak:"summer"},
      effect:{food:0.06,mood:-0.02,health:-0.03},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1254",name:"Cloverdune of Firefly Vale",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:341,growth:0.15,carrying:1846,seasonPeak:"autumn"},
      effect:{food:0.32,mood:-0.04,health:0.1},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1255",name:"Bramblekeeper of Basalt Columns",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:160,growth:0.12,carrying:1880,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.03,health:0.22},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1256",name:"Willowweaver of Lotus Ponds",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:272,growth:0.258,carrying:1628,seasonPeak:"spring"},
      effect:{food:0.04,mood:0.22,health:-0.0},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1257",name:"Alderdancer of Aurora Tundra",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:29,growth:0.217,carrying:274,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.28,health:-0.13},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1258",name:"Birchsinger of Spice Terraces",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:306,growth:0.021,carrying:1724,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.01,health:0.04},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1259",name:"Juniperburrower of Glass Beach",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:328,growth:0.224,carrying:1701,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.2,health:0.04},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1260",name:"Heathergrazer of Mosswood",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:183,growth:0.073,carrying:2068,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.1,health:-0.08},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1261",name:"Sedgehunter of Ember Dunes",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:308,growth:0.138,carrying:1797,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.37,health:-0.13},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1262",name:"Lichendrifter of Frostmere",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:281,growth:0.142,carrying:749,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.1,health:-0.09},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1263",name:"Algaebloom of Coral Shallows",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:211,growth:0.247,carrying:821,seasonPeak:"winter"},
      effect:{food:0.14,mood:-0.07,health:0.14},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1264",name:"Kelpcap of Sky Isles",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:257,growth:0.307,carrying:175,seasonPeak:"spring"},
      effect:{food:0.1,mood:-0.04,health:0.18},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1265",name:"Coralfrond of Obsidian Caves",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:59,growth:0.213,carrying:1151,seasonPeak:"summer"},
      effect:{food:0.47,mood:-0.04,health:-0.04},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1266",name:"Anemoneroot of Golden Steppe",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:346,growth:0.053,carrying:982,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.34,health:0.24},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1267",name:"Barnacleshell of Mistfen",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:386,growth:0.216,carrying:381,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.09,health:0.14},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1268",name:"Musselwing of Crystal Grove",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:230,growth:0.263,carrying:219,seasonPeak:"spring"},
      effect:{food:0.39,mood:0.33,health:0.11},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1269",name:"Snailfin of Tidal Flats",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:134,growth:0.205,carrying:164,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.02,health:-0.09},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1270",name:"Beetletail of Ashen Caldera",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:20,growth:0.267,carrying:1910,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.36,health:-0.05},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1271",name:"Anthorn of Verdant Canopy",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:371,growth:0.055,carrying:1877,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.37,health:0.19},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1272",name:"Beecrest of Moonlit Meadow",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:394,growth:0.268,carrying:2024,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.18,health:-0.0},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1273",name:"Mothmane of Salt Pans",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:253,growth:0.26,carrying:1766,seasonPeak:"summer"},
      effect:{food:0.22,mood:-0.05,health:-0.1},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1274",name:"Dragonflypaw of Bamboo Hollow",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:347,growth:0.21,carrying:1202,seasonPeak:"autumn"},
      effect:{food:0.45,mood:0.05,health:0.22},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1275",name:"Frogeye of Glacier Shelf",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:158,growth:0.282,carrying:1054,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.23,health:0.07},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1276",name:"Newtsong of Savanna Bloom",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:129,growth:0.036,carrying:819,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.31,health:-0.04},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1277",name:"Minnowdream of Deep Reef",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:52,growth:0.275,carrying:284,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.31,health:-0.01},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1278",name:"Crabspark of Pine Highlands",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:207,growth:0.288,carrying:544,seasonPeak:"autumn"},
      effect:{food:0.49,mood:-0.06,health:-0.04},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1279",name:"Shrimpshade of River Delta",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:386,growth:0.097,carrying:1305,seasonPeak:"winter"},
      effect:{food:0.02,mood:-0.07,health:0.24},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1280",name:"Volelight of Fungal Hollow",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:282,growth:0.063,carrying:1419,seasonPeak:"spring"},
      effect:{food:0.12,mood:-0.07,health:-0.1},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1281",name:"Shrewtide of Storm Coast",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:147,growth:0.164,carrying:244,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.03,health:0.24},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1282",name:"Sparrowstone of Sunken Garden",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:311,growth:0.179,carrying:1555,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.38,health:0.15},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1283",name:"Finchleaf of Amber Desert",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:409,growth:0.098,carrying:543,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.31,health:-0.07},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1284",name:"Heronseed of Twilight Marsh",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:214,growth:0.301,carrying:638,seasonPeak:"spring"},
      effect:{food:0.41,mood:0.37,health:0.11},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1285",name:"Owlspore of Wind Carved Canyon",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:208,growth:0.131,carrying:875,seasonPeak:"summer"},
      effect:{food:0.43,mood:-0.01,health:0.14},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1286",name:"Foxweb of Pearl Lagoon",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:371,growth:0.181,carrying:261,seasonPeak:"autumn"},
      effect:{food:0.25,mood:0.26,health:0.08},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1287",name:"Badgernest of Ironwood Forest",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:257,growth:0.166,carrying:1019,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.21,health:0.14},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1288",name:"Otterden of Cloud Orchard",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:195,growth:0.139,carrying:369,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.06,health:-0.05},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1289",name:"Molepool of Echoing Grotto",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:152,growth:0.299,carrying:1993,seasonPeak:"summer"},
      effect:{food:-0.0,mood:0.34,health:0.07},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1290",name:"Batgrove of Firefly Vale",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:150,growth:0.294,carrying:222,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.36,health:0.11},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1291",name:"Spidermarsh of Basalt Columns",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:88,growth:0.074,carrying:1618,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.12,health:0.16},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1292",name:"Wormcliff of Lotus Ponds",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:153,growth:0.317,carrying:2020,seasonPeak:"spring"},
      effect:{food:0.35,mood:-0.02,health:0.11},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1293",name:"Mushroomreef of Aurora Tundra",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:92,growth:0.29,carrying:1306,seasonPeak:"summer"},
      effect:{food:-0.01,mood:0.06,health:0.07},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1294",name:"Truffledune of Spice Terraces",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:289,growth:0.207,carrying:1052,seasonPeak:"autumn"},
      effect:{food:0.29,mood:-0.08,health:-0.11},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1295",name:"Slime-moldkeeper of Glass Beach",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:344,growth:0.139,carrying:1645,seasonPeak:"winter"},
      effect:{food:-0.05,mood:-0.05,health:-0.12},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1296",name:"Moss-pigletweaver of Mosswood",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:287,growth:0.129,carrying:293,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.02,health:0.17},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1297",name:"Planktondancer of Ember Dunes",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:399,growth:0.28,carrying:387,seasonPeak:"summer"},
      effect:{food:-0.09,mood:-0.03,health:-0.02},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1298",name:"Jellysinger of Frostmere",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:284,growth:0.203,carrying:229,seasonPeak:"autumn"},
      effect:{food:0.45,mood:-0.01,health:0.22},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1299",name:"Starfishburrower of Coral Shallows",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:231,growth:0.123,carrying:1993,seasonPeak:"winter"},
      effect:{food:0.17,mood:-0.07,health:-0.11},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1300",name:"Mosshunter of Sky Isles",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:45,growth:0.043,carrying:2047,seasonPeak:"spring"},
      effect:{food:0.2,mood:-0.09,health:0.02},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1301",name:"Ferndrifter of Obsidian Caves",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:91,growth:0.104,carrying:618,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.02,health:-0.13},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1302",name:"Reedbloom of Golden Steppe",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:305,growth:0.119,carrying:473,seasonPeak:"autumn"},
      effect:{food:0.42,mood:-0.06,health:0.16},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1303",name:"Thistlecap of Mistfen",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:253,growth:0.106,carrying:1618,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.11,health:0.01},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1304",name:"Cloverfrond of Crystal Grove",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:210,growth:0.315,carrying:2095,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.27,health:0.02},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1305",name:"Brambleroot of Tidal Flats",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:168,growth:0.225,carrying:1349,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.23,health:-0.12},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1306",name:"Willowshell of Ashen Caldera",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:399,growth:0.057,carrying:653,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.16,health:0.06},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1307",name:"Alderwing of Verdant Canopy",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:195,growth:0.024,carrying:1431,seasonPeak:"winter"},
      effect:{food:0.35,mood:0.19,health:0.24},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1308",name:"Birchfin of Moonlit Meadow",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:25,growth:0.068,carrying:1421,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.17,health:0.09},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1309",name:"Junipertail of Salt Pans",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:195,growth:0.236,carrying:648,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.18,health:-0.09},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1310",name:"Heatherhorn of Bamboo Hollow",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:147,growth:0.169,carrying:1067,seasonPeak:"autumn"},
      effect:{food:0.49,mood:-0.09,health:0.22},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1311",name:"Sedgecrest of Glacier Shelf",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:92,growth:0.177,carrying:825,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.14,health:-0.08},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1312",name:"Lichenmane of Savanna Bloom",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:257,growth:0.301,carrying:1679,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.12,health:0.13},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1313",name:"Algaepaw of Deep Reef",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:133,growth:0.304,carrying:937,seasonPeak:"summer"},
      effect:{food:0.37,mood:-0.02,health:-0.09},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1314",name:"Kelpeye of Pine Highlands",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:110,growth:0.021,carrying:1894,seasonPeak:"autumn"},
      effect:{food:0.47,mood:-0.06,health:-0.11},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1315",name:"Coralsong of River Delta",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:303,growth:0.034,carrying:383,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.1,health:0.16},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1316",name:"Anemonedream of Fungal Hollow",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:360,growth:0.063,carrying:1200,seasonPeak:"spring"},
      effect:{food:0.3,mood:-0.03,health:0.1},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1317",name:"Barnaclespark of Storm Coast",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:66,growth:0.17,carrying:1242,seasonPeak:"summer"},
      effect:{food:0.41,mood:-0.09,health:0.08},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1318",name:"Musselshade of Sunken Garden",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:50,growth:0.257,carrying:999,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.08,health:0.08},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1319",name:"Snaillight of Amber Desert",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:266,growth:0.308,carrying:1620,seasonPeak:"winter"},
      effect:{food:0.29,mood:0.26,health:0.2},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1320",name:"Beetletide of Twilight Marsh",role:"fungus",biome:"twilight-marsh",eats:"detritus",
      pop:{base:274,growth:0.241,carrying:104,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.35,health:0.18},
      desc:"A fungus of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1321",name:"Antstone of Wind Carved Canyon",role:"pollinator",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:406,growth:0.127,carrying:1833,seasonPeak:"summer"},
      effect:{food:0.4,mood:-0.09,health:0.19},
      desc:"A pollinator of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1322",name:"Beeleaf of Pearl Lagoon",role:"plant",biome:"pearl-lagoon",eats:"sunlight",
      pop:{base:77,growth:0.039,carrying:131,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.05,health:-0.01},
      desc:"A plant of the pearl lagoon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1323",name:"Mothseed of Ironwood Forest",role:"aquatic",biome:"ironwood-forest",eats:"plankton",
      pop:{base:223,growth:0.2,carrying:838,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.37,health:0.09},
      desc:"A aquatic of the ironwood forest; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1324",name:"Dragonflyspore of Cloud Orchard",role:"decomposer",biome:"cloud-orchard",eats:"detritus",
      pop:{base:227,growth:0.15,carrying:342,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.06,health:0.01},
      desc:"A decomposer of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1325",name:"Frogweb of Echoing Grotto",role:"herbivore",biome:"echoing-grotto",eats:"plant",
      pop:{base:77,growth:0.132,carrying:1297,seasonPeak:"summer"},
      effect:{food:0.19,mood:-0.02,health:0.03},
      desc:"A herbivore of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1326",name:"Newtnest of Firefly Vale",role:"scavenger",biome:"firefly-vale",eats:"detritus",
      pop:{base:22,growth:0.151,carrying:1279,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.01,health:0.13},
      desc:"A scavenger of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1327",name:"Minnowden of Basalt Columns",role:"symbiont",biome:"basalt-columns",eats:"host",
      pop:{base:316,growth:0.209,carrying:1167,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.35,health:0.17},
      desc:"A symbiont of the basalt columns; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1328",name:"Crabpool of Lotus Ponds",role:"predator",biome:"lotus-ponds",eats:"herbivore",
      pop:{base:26,growth:0.229,carrying:1757,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.06,health:0.01},
      desc:"A predator of the lotus ponds; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1329",name:"Shrimpgrove of Aurora Tundra",role:"seed-disperser",biome:"aurora-tundra",eats:"plant",
      pop:{base:301,growth:0.021,carrying:1412,seasonPeak:"summer"},
      effect:{food:0.4,mood:-0.05,health:0.2},
      desc:"A seed-disperser of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1330",name:"Volemarsh of Spice Terraces",role:"fungus",biome:"spice-terraces",eats:"detritus",
      pop:{base:38,growth:0.103,carrying:806,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.11,health:-0.13},
      desc:"A fungus of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1331",name:"Shrewcliff of Glass Beach",role:"pollinator",biome:"glass-beach",eats:"plant",
      pop:{base:394,growth:0.078,carrying:1165,seasonPeak:"winter"},
      effect:{food:0.28,mood:0.07,health:-0.02},
      desc:"A pollinator of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1332",name:"Sparrowreef of Mosswood",role:"herbivore",biome:"mosswood",eats:"plant",
      pop:{base:50,growth:0.278,carrying:333,seasonPeak:"spring"},
      effect:{food:0.22,mood:-0.08,health:0.13},
      desc:"A herbivore of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1333",name:"Finchdune of Ember Dunes",role:"scavenger",biome:"ember-dunes",eats:"detritus",
      pop:{base:79,growth:0.098,carrying:1974,seasonPeak:"summer"},
      effect:{food:-0.03,mood:-0.04,health:0.08},
      desc:"A scavenger of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1334",name:"Heronkeeper of Frostmere",role:"symbiont",biome:"frostmere",eats:"host",
      pop:{base:94,growth:0.025,carrying:1340,seasonPeak:"autumn"},
      effect:{food:0.43,mood:0.05,health:0.15},
      desc:"A symbiont of the frostmere; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1335",name:"Owlweaver of Coral Shallows",role:"predator",biome:"coral-shallows",eats:"herbivore",
      pop:{base:152,growth:0.135,carrying:765,seasonPeak:"winter"},
      effect:{food:0.21,mood:-0.03,health:0.09},
      desc:"A predator of the coral shallows; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1336",name:"Foxdancer of Sky Isles",role:"seed-disperser",biome:"sky-isles",eats:"plant",
      pop:{base:105,growth:0.254,carrying:1604,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.21,health:0.22},
      desc:"A seed-disperser of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1337",name:"Badgersinger of Obsidian Caves",role:"fungus",biome:"obsidian-caves",eats:"detritus",
      pop:{base:117,growth:0.143,carrying:806,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.19,health:-0.07},
      desc:"A fungus of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1338",name:"Otterburrower of Golden Steppe",role:"pollinator",biome:"golden-steppe",eats:"plant",
      pop:{base:376,growth:0.194,carrying:1693,seasonPeak:"autumn"},
      effect:{food:0.11,mood:-0.02,health:0.15},
      desc:"A pollinator of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1339",name:"Molegrazer of Mistfen",role:"plant",biome:"mistfen",eats:"sunlight",
      pop:{base:272,growth:0.078,carrying:122,seasonPeak:"winter"},
      effect:{food:0.2,mood:-0.07,health:-0.1},
      desc:"A plant of the mistfen; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1340",name:"Bathunter of Crystal Grove",role:"aquatic",biome:"crystal-grove",eats:"plankton",
      pop:{base:72,growth:0.177,carrying:1042,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.23,health:-0.13},
      desc:"A aquatic of the crystal grove; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1341",name:"Spiderdrifter of Tidal Flats",role:"decomposer",biome:"tidal-flats",eats:"detritus",
      pop:{base:389,growth:0.183,carrying:1357,seasonPeak:"summer"},
      effect:{food:0.25,mood:0.39,health:-0.02},
      desc:"A decomposer of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1342",name:"Wormbloom of Ashen Caldera",role:"herbivore",biome:"ashen-caldera",eats:"plant",
      pop:{base:174,growth:0.098,carrying:1338,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.03,health:-0.05},
      desc:"A herbivore of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1343",name:"Mushroomcap of Verdant Canopy",role:"scavenger",biome:"verdant-canopy",eats:"detritus",
      pop:{base:115,growth:0.22,carrying:1125,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.28,health:-0.08},
      desc:"A scavenger of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1344",name:"Trufflefrond of Moonlit Meadow",role:"symbiont",biome:"moonlit-meadow",eats:"host",
      pop:{base:99,growth:0.256,carrying:931,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.18,health:0.15},
      desc:"A symbiont of the moonlit meadow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1345",name:"Slime-moldroot of Salt Pans",role:"predator",biome:"salt-pans",eats:"herbivore",
      pop:{base:373,growth:0.297,carrying:1726,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.34,health:-0.07},
      desc:"A predator of the salt pans; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1346",name:"Moss-pigletshell of Bamboo Hollow",role:"seed-disperser",biome:"bamboo-hollow",eats:"plant",
      pop:{base:364,growth:0.026,carrying:1536,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.38,health:0.23},
      desc:"A seed-disperser of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1347",name:"Planktonwing of Glacier Shelf",role:"fungus",biome:"glacier-shelf",eats:"detritus",
      pop:{base:92,growth:0.117,carrying:599,seasonPeak:"winter"},
      effect:{food:0.18,mood:-0.06,health:-0.07},
      desc:"A fungus of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1348",name:"Jellyfin of Savanna Bloom",role:"pollinator",biome:"savanna-bloom",eats:"plant",
      pop:{base:151,growth:0.231,carrying:1319,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.37,health:-0.06},
      desc:"A pollinator of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1349",name:"Starfishtail of Deep Reef",role:"plant",biome:"deep-reef",eats:"sunlight",
      pop:{base:156,growth:0.144,carrying:128,seasonPeak:"summer"},
      effect:{food:0.08,mood:0.33,health:0.03},
      desc:"A plant of the deep reef; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1350",name:"Mosscrest of Pine Highlands",role:"aquatic",biome:"pine-highlands",eats:"plankton",
      pop:{base:269,growth:0.181,carrying:150,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.33,health:-0.05},
      desc:"A aquatic of the pine highlands; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1351",name:"Fernmane of River Delta",role:"decomposer",biome:"river-delta",eats:"detritus",
      pop:{base:339,growth:0.24,carrying:1355,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.01,health:-0.1},
      desc:"A decomposer of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1352",name:"Reedpaw of Fungal Hollow",role:"herbivore",biome:"fungal-hollow",eats:"plant",
      pop:{base:214,growth:0.155,carrying:1760,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.01,health:-0.02},
      desc:"A herbivore of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1353",name:"Thistleeye of Storm Coast",role:"scavenger",biome:"storm-coast",eats:"detritus",
      pop:{base:272,growth:0.179,carrying:726,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.02,health:0.02},
      desc:"A scavenger of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1354",name:"Cloversong of Sunken Garden",role:"symbiont",biome:"sunken-garden",eats:"host",
      pop:{base:113,growth:0.109,carrying:757,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.08,health:0.18},
      desc:"A symbiont of the sunken garden; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1355",name:"Brambledream of Amber Desert",role:"predator",biome:"amber-desert",eats:"herbivore",
      pop:{base:350,growth:0.194,carrying:1312,seasonPeak:"winter"},
      effect:{food:0.41,mood:0.4,health:0.01},
      desc:"A predator of the amber desert; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1356",name:"Willowspark of Twilight Marsh",role:"seed-disperser",biome:"twilight-marsh",eats:"plant",
      pop:{base:349,growth:0.174,carrying:1513,seasonPeak:"spring"},
      effect:{food:0.16,mood:0.29,health:-0.12},
      desc:"A seed-disperser of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1357",name:"Aldershade of Wind Carved Canyon",role:"fungus",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:396,growth:0.136,carrying:1011,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.2,health:-0.0},
      desc:"A fungus of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1358",name:"Birchlight of Pearl Lagoon",role:"pollinator",biome:"pearl-lagoon",eats:"plant",
      pop:{base:390,growth:0.277,carrying:1536,seasonPeak:"autumn"},
      effect:{food:0.45,mood:-0.03,health:-0.06},
      desc:"A pollinator of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1359",name:"Junipertide of Ironwood Forest",role:"plant",biome:"ironwood-forest",eats:"sunlight",
      pop:{base:51,growth:0.088,carrying:1893,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.11,health:-0.1},
      desc:"A plant of the ironwood forest; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1360",name:"Heatherstone of Cloud Orchard",role:"aquatic",biome:"cloud-orchard",eats:"plankton",
      pop:{base:180,growth:0.147,carrying:1381,seasonPeak:"spring"},
      effect:{food:0.07,mood:0.11,health:-0.08},
      desc:"A aquatic of the cloud orchard; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1361",name:"Sedgeleaf of Echoing Grotto",role:"decomposer",biome:"echoing-grotto",eats:"detritus",
      pop:{base:247,growth:0.068,carrying:1853,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.14,health:0.24},
      desc:"A decomposer of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1362",name:"Lichenseed of Firefly Vale",role:"herbivore",biome:"firefly-vale",eats:"plant",
      pop:{base:382,growth:0.168,carrying:1456,seasonPeak:"autumn"},
      effect:{food:0.5,mood:0.18,health:-0.03},
      desc:"A herbivore of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1363",name:"Algaespore of Basalt Columns",role:"scavenger",biome:"basalt-columns",eats:"detritus",
      pop:{base:314,growth:0.034,carrying:748,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.23,health:-0.11},
      desc:"A scavenger of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1364",name:"Kelpweb of Lotus Ponds",role:"symbiont",biome:"lotus-ponds",eats:"host",
      pop:{base:409,growth:0.092,carrying:1326,seasonPeak:"spring"},
      effect:{food:0.02,mood:-0.07,health:0.11},
      desc:"A symbiont of the lotus ponds; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1365",name:"Coralnest of Aurora Tundra",role:"predator",biome:"aurora-tundra",eats:"herbivore",
      pop:{base:99,growth:0.071,carrying:1448,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.36,health:0.16},
      desc:"A predator of the aurora tundra; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1366",name:"Anemoneden of Spice Terraces",role:"seed-disperser",biome:"spice-terraces",eats:"plant",
      pop:{base:119,growth:0.286,carrying:1841,seasonPeak:"autumn"},
      effect:{food:0.4,mood:-0.06,health:0.15},
      desc:"A seed-disperser of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1367",name:"Barnaclepool of Glass Beach",role:"fungus",biome:"glass-beach",eats:"detritus",
      pop:{base:299,growth:0.113,carrying:1076,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.2,health:-0.14},
      desc:"A fungus of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1368",name:"Musselgrove of Mosswood",role:"decomposer",biome:"mosswood",eats:"detritus",
      pop:{base:151,growth:0.108,carrying:754,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.13,health:0.02},
      desc:"A decomposer of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1369",name:"Snailmarsh of Ember Dunes",role:"herbivore",biome:"ember-dunes",eats:"plant",
      pop:{base:223,growth:0.223,carrying:2036,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.27,health:-0.04},
      desc:"A herbivore of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1370",name:"Beetlecliff of Frostmere",role:"scavenger",biome:"frostmere",eats:"detritus",
      pop:{base:204,growth:0.238,carrying:1760,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.16,health:-0.13},
      desc:"A scavenger of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1371",name:"Antreef of Coral Shallows",role:"symbiont",biome:"coral-shallows",eats:"host",
      pop:{base:356,growth:0.262,carrying:1090,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.28,health:0.07},
      desc:"A symbiont of the coral shallows; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1372",name:"Beedune of Sky Isles",role:"predator",biome:"sky-isles",eats:"herbivore",
      pop:{base:98,growth:0.313,carrying:165,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.35,health:-0.14},
      desc:"A predator of the sky isles; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1373",name:"Mothkeeper of Obsidian Caves",role:"seed-disperser",biome:"obsidian-caves",eats:"plant",
      pop:{base:43,growth:0.167,carrying:2019,seasonPeak:"summer"},
      effect:{food:-0.1,mood:-0.03,health:-0.12},
      desc:"A seed-disperser of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1374",name:"Dragonflyweaver of Golden Steppe",role:"fungus",biome:"golden-steppe",eats:"detritus",
      pop:{base:271,growth:0.205,carrying:1164,seasonPeak:"autumn"},
      effect:{food:0.08,mood:-0.06,health:0.21},
      desc:"A fungus of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1375",name:"Frogdancer of Mistfen",role:"pollinator",biome:"mistfen",eats:"plant",
      pop:{base:20,growth:0.15,carrying:502,seasonPeak:"winter"},
      effect:{food:0.35,mood:0.35,health:0.25},
      desc:"A pollinator of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1376",name:"Newtsinger of Crystal Grove",role:"plant",biome:"crystal-grove",eats:"sunlight",
      pop:{base:393,growth:0.055,carrying:1126,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.39,health:0.13},
      desc:"A plant of the crystal grove; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1377",name:"Minnowburrower of Tidal Flats",role:"aquatic",biome:"tidal-flats",eats:"plankton",
      pop:{base:33,growth:0.083,carrying:840,seasonPeak:"summer"},
      effect:{food:0.2,mood:0.31,health:0.18},
      desc:"A aquatic of the tidal flats; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1378",name:"Crabgrazer of Ashen Caldera",role:"decomposer",biome:"ashen-caldera",eats:"detritus",
      pop:{base:177,growth:0.142,carrying:668,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.32,health:0.05},
      desc:"A decomposer of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1379",name:"Shrimphunter of Verdant Canopy",role:"herbivore",biome:"verdant-canopy",eats:"plant",
      pop:{base:325,growth:0.05,carrying:254,seasonPeak:"winter"},
      effect:{food:0.43,mood:0.16,health:0.22},
      desc:"A herbivore of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1380",name:"Voledrifter of Moonlit Meadow",role:"scavenger",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:273,growth:0.037,carrying:1592,seasonPeak:"spring"},
      effect:{food:0.01,mood:-0.07,health:-0.08},
      desc:"A scavenger of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1381",name:"Shrewbloom of Salt Pans",role:"symbiont",biome:"salt-pans",eats:"host",
      pop:{base:176,growth:0.03,carrying:1595,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.35,health:-0.0},
      desc:"A symbiont of the salt pans; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1382",name:"Sparrowcap of Bamboo Hollow",role:"predator",biome:"bamboo-hollow",eats:"herbivore",
      pop:{base:371,growth:0.29,carrying:1868,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.0,health:0.15},
      desc:"A predator of the bamboo hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1383",name:"Finchfrond of Glacier Shelf",role:"seed-disperser",biome:"glacier-shelf",eats:"plant",
      pop:{base:359,growth:0.082,carrying:1255,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.32,health:-0.07},
      desc:"A seed-disperser of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1384",name:"Heronroot of Savanna Bloom",role:"fungus",biome:"savanna-bloom",eats:"detritus",
      pop:{base:48,growth:0.252,carrying:152,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.12,health:0.18},
      desc:"A fungus of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1385",name:"Owlshell of Deep Reef",role:"pollinator",biome:"deep-reef",eats:"plant",
      pop:{base:195,growth:0.079,carrying:129,seasonPeak:"summer"},
      effect:{food:0.16,mood:-0.02,health:-0.14},
      desc:"A pollinator of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1386",name:"Foxwing of Pine Highlands",role:"plant",biome:"pine-highlands",eats:"sunlight",
      pop:{base:279,growth:0.108,carrying:1713,seasonPeak:"autumn"},
      effect:{food:0.46,mood:-0.08,health:0.06},
      desc:"A plant of the pine highlands; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1387",name:"Badgerfin of River Delta",role:"aquatic",biome:"river-delta",eats:"plankton",
      pop:{base:28,growth:0.059,carrying:1140,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.02,health:0.12},
      desc:"A aquatic of the river delta; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1388",name:"Ottertail of Fungal Hollow",role:"decomposer",biome:"fungal-hollow",eats:"detritus",
      pop:{base:142,growth:0.029,carrying:354,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.08,health:-0.01},
      desc:"A decomposer of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1389",name:"Molehorn of Storm Coast",role:"herbivore",biome:"storm-coast",eats:"plant",
      pop:{base:35,growth:0.313,carrying:1956,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.19,health:0.16},
      desc:"A herbivore of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1390",name:"Batcrest of Sunken Garden",role:"scavenger",biome:"sunken-garden",eats:"detritus",
      pop:{base:37,growth:0.143,carrying:1802,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.35,health:0.01},
      desc:"A scavenger of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1391",name:"Spidermane of Amber Desert",role:"symbiont",biome:"amber-desert",eats:"host",
      pop:{base:169,growth:0.182,carrying:511,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.08,health:-0.08},
      desc:"A symbiont of the amber desert; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1392",name:"Wormpaw of Twilight Marsh",role:"predator",biome:"twilight-marsh",eats:"herbivore",
      pop:{base:284,growth:0.128,carrying:326,seasonPeak:"spring"},
      effect:{food:-0.04,mood:-0.06,health:0.01},
      desc:"A predator of the twilight marsh; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1393",name:"Mushroomeye of Wind Carved Canyon",role:"seed-disperser",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:413,growth:0.243,carrying:381,seasonPeak:"summer"},
      effect:{food:-0.01,mood:0.33,health:0.13},
      desc:"A seed-disperser of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1394",name:"Trufflesong of Pearl Lagoon",role:"fungus",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:171,growth:0.053,carrying:1261,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.27,health:-0.04},
      desc:"A fungus of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1395",name:"Slime-molddream of Ironwood Forest",role:"pollinator",biome:"ironwood-forest",eats:"plant",
      pop:{base:368,growth:0.208,carrying:935,seasonPeak:"winter"},
      effect:{food:0.31,mood:0.31,health:0.11},
      desc:"A pollinator of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1396",name:"Moss-pigletspark of Cloud Orchard",role:"plant",biome:"cloud-orchard",eats:"sunlight",
      pop:{base:169,growth:0.195,carrying:1911,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.38,health:-0.12},
      desc:"A plant of the cloud orchard; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1397",name:"Planktonshade of Echoing Grotto",role:"aquatic",biome:"echoing-grotto",eats:"plankton",
      pop:{base:173,growth:0.209,carrying:1224,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.11,health:-0.1},
      desc:"A aquatic of the echoing grotto; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1398",name:"Jellylight of Firefly Vale",role:"decomposer",biome:"firefly-vale",eats:"detritus",
      pop:{base:44,growth:0.206,carrying:561,seasonPeak:"autumn"},
      effect:{food:0.45,mood:0.02,health:-0.05},
      desc:"A decomposer of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1399",name:"Starfishtide of Basalt Columns",role:"herbivore",biome:"basalt-columns",eats:"plant",
      pop:{base:132,growth:0.178,carrying:2071,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.2,health:0.13},
      desc:"A herbivore of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1400",name:"Mossleaf of Lotus Ponds",role:"scavenger",biome:"lotus-ponds",eats:"detritus",
      pop:{base:395,growth:0.108,carrying:233,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.27,health:-0.01},
      desc:"A scavenger of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1401",name:"Fernseed of Aurora Tundra",role:"symbiont",biome:"aurora-tundra",eats:"host",
      pop:{base:45,growth:0.162,carrying:220,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.37,health:0.08},
      desc:"A symbiont of the aurora tundra; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1402",name:"Reedspore of Spice Terraces",role:"predator",biome:"spice-terraces",eats:"herbivore",
      pop:{base:37,growth:0.161,carrying:1920,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.05,health:-0.03},
      desc:"A predator of the spice terraces; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1403",name:"Thistleweb of Glass Beach",role:"seed-disperser",biome:"glass-beach",eats:"plant",
      pop:{base:100,growth:0.31,carrying:1350,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.17,health:-0.11},
      desc:"A seed-disperser of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1404",name:"Clovernest of Mosswood",role:"aquatic",biome:"mosswood",eats:"plankton",
      pop:{base:302,growth:0.234,carrying:1557,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.09,health:-0.08},
      desc:"A aquatic of the mosswood; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1405",name:"Brambleden of Ember Dunes",role:"decomposer",biome:"ember-dunes",eats:"detritus",
      pop:{base:134,growth:0.135,carrying:274,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.12,health:0.05},
      desc:"A decomposer of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1406",name:"Willowpool of Frostmere",role:"herbivore",biome:"frostmere",eats:"plant",
      pop:{base:340,growth:0.272,carrying:1647,seasonPeak:"autumn"},
      effect:{food:0.0,mood:0.05,health:-0.13},
      desc:"A herbivore of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1407",name:"Aldergrove of Coral Shallows",role:"scavenger",biome:"coral-shallows",eats:"detritus",
      pop:{base:225,growth:0.044,carrying:1455,seasonPeak:"winter"},
      effect:{food:0.12,mood:-0.08,health:-0.04},
      desc:"A scavenger of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1408",name:"Birchmarsh of Sky Isles",role:"symbiont",biome:"sky-isles",eats:"host",
      pop:{base:332,growth:0.276,carrying:814,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.1,health:0.04},
      desc:"A symbiont of the sky isles; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1409",name:"Junipercliff of Obsidian Caves",role:"predator",biome:"obsidian-caves",eats:"herbivore",
      pop:{base:263,growth:0.276,carrying:1459,seasonPeak:"summer"},
      effect:{food:0.05,mood:-0.06,health:0.01},
      desc:"A predator of the obsidian caves; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1410",name:"Heatherreef of Golden Steppe",role:"seed-disperser",biome:"golden-steppe",eats:"plant",
      pop:{base:202,growth:0.089,carrying:231,seasonPeak:"autumn"},
      effect:{food:0.14,mood:-0.03,health:-0.12},
      desc:"A seed-disperser of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1411",name:"Sedgedune of Mistfen",role:"fungus",biome:"mistfen",eats:"detritus",
      pop:{base:144,growth:0.152,carrying:1409,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.17,health:0.22},
      desc:"A fungus of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1412",name:"Lichenkeeper of Crystal Grove",role:"pollinator",biome:"crystal-grove",eats:"plant",
      pop:{base:265,growth:0.193,carrying:1545,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.25,health:-0.04},
      desc:"A pollinator of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1413",name:"Algaeweaver of Tidal Flats",role:"plant",biome:"tidal-flats",eats:"sunlight",
      pop:{base:179,growth:0.316,carrying:2046,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.17,health:-0.04},
      desc:"A plant of the tidal flats; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1414",name:"Kelpdancer of Ashen Caldera",role:"aquatic",biome:"ashen-caldera",eats:"plankton",
      pop:{base:318,growth:0.025,carrying:1538,seasonPeak:"autumn"},
      effect:{food:0.08,mood:0.12,health:-0.02},
      desc:"A aquatic of the ashen caldera; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1415",name:"Coralsinger of Verdant Canopy",role:"decomposer",biome:"verdant-canopy",eats:"detritus",
      pop:{base:228,growth:0.041,carrying:302,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.09,health:0.17},
      desc:"A decomposer of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1416",name:"Anemoneburrower of Moonlit Meadow",role:"herbivore",biome:"moonlit-meadow",eats:"plant",
      pop:{base:252,growth:0.123,carrying:2055,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.05,health:-0.12},
      desc:"A herbivore of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1417",name:"Barnaclegrazer of Salt Pans",role:"scavenger",biome:"salt-pans",eats:"detritus",
      pop:{base:368,growth:0.068,carrying:912,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.05,health:-0.08},
      desc:"A scavenger of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1418",name:"Musselhunter of Bamboo Hollow",role:"symbiont",biome:"bamboo-hollow",eats:"host",
      pop:{base:175,growth:0.122,carrying:1575,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.35,health:0.21},
      desc:"A symbiont of the bamboo hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1419",name:"Snaildrifter of Glacier Shelf",role:"predator",biome:"glacier-shelf",eats:"herbivore",
      pop:{base:293,growth:0.181,carrying:730,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.25,health:0.24},
      desc:"A predator of the glacier shelf; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1420",name:"Beetlebloom of Savanna Bloom",role:"seed-disperser",biome:"savanna-bloom",eats:"plant",
      pop:{base:262,growth:0.113,carrying:160,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.09,health:-0.11},
      desc:"A seed-disperser of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1421",name:"Antcap of Deep Reef",role:"fungus",biome:"deep-reef",eats:"detritus",
      pop:{base:378,growth:0.102,carrying:1004,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.17,health:0.09},
      desc:"A fungus of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1422",name:"Beefrond of Pine Highlands",role:"pollinator",biome:"pine-highlands",eats:"plant",
      pop:{base:178,growth:0.25,carrying:1916,seasonPeak:"autumn"},
      effect:{food:0.42,mood:0.31,health:-0.1},
      desc:"A pollinator of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1423",name:"Mothroot of River Delta",role:"plant",biome:"river-delta",eats:"sunlight",
      pop:{base:202,growth:0.119,carrying:213,seasonPeak:"winter"},
      effect:{food:0.46,mood:-0.0,health:0.08},
      desc:"A plant of the river delta; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1424",name:"Dragonflyshell of Fungal Hollow",role:"aquatic",biome:"fungal-hollow",eats:"plankton",
      pop:{base:277,growth:0.256,carrying:1804,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.15,health:0.22},
      desc:"A aquatic of the fungal hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1425",name:"Frogwing of Storm Coast",role:"decomposer",biome:"storm-coast",eats:"detritus",
      pop:{base:100,growth:0.318,carrying:105,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.34,health:-0.05},
      desc:"A decomposer of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1426",name:"Newtfin of Sunken Garden",role:"herbivore",biome:"sunken-garden",eats:"plant",
      pop:{base:357,growth:0.082,carrying:1261,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.34,health:0.15},
      desc:"A herbivore of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1427",name:"Minnowtail of Amber Desert",role:"scavenger",biome:"amber-desert",eats:"detritus",
      pop:{base:412,growth:0.176,carrying:471,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.26,health:0.06},
      desc:"A scavenger of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1428",name:"Crabhorn of Twilight Marsh",role:"symbiont",biome:"twilight-marsh",eats:"host",
      pop:{base:52,growth:0.214,carrying:1123,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.37,health:-0.11},
      desc:"A symbiont of the twilight marsh; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1429",name:"Shrimpcrest of Wind Carved Canyon",role:"predator",biome:"wind-carved-canyon",eats:"herbivore",
      pop:{base:182,growth:0.075,carrying:783,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.34,health:0.09},
      desc:"A predator of the wind carved canyon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1430",name:"Volemane of Pearl Lagoon",role:"seed-disperser",biome:"pearl-lagoon",eats:"plant",
      pop:{base:147,growth:0.051,carrying:1979,seasonPeak:"autumn"},
      effect:{food:0.23,mood:-0.05,health:-0.07},
      desc:"A seed-disperser of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1431",name:"Shrewpaw of Ironwood Forest",role:"fungus",biome:"ironwood-forest",eats:"detritus",
      pop:{base:104,growth:0.269,carrying:1156,seasonPeak:"winter"},
      effect:{food:-0.08,mood:0.36,health:0.21},
      desc:"A fungus of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1432",name:"Sparroweye of Cloud Orchard",role:"pollinator",biome:"cloud-orchard",eats:"plant",
      pop:{base:173,growth:0.204,carrying:986,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.28,health:0.1},
      desc:"A pollinator of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1433",name:"Finchsong of Echoing Grotto",role:"plant",biome:"echoing-grotto",eats:"sunlight",
      pop:{base:50,growth:0.289,carrying:714,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.1,health:-0.13},
      desc:"A plant of the echoing grotto; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1434",name:"Herondream of Firefly Vale",role:"aquatic",biome:"firefly-vale",eats:"plankton",
      pop:{base:198,growth:0.294,carrying:304,seasonPeak:"autumn"},
      effect:{food:0.16,mood:0.03,health:-0.14},
      desc:"A aquatic of the firefly vale; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1435",name:"Owlspark of Basalt Columns",role:"decomposer",biome:"basalt-columns",eats:"detritus",
      pop:{base:239,growth:0.222,carrying:339,seasonPeak:"winter"},
      effect:{food:0.0,mood:0.22,health:0.05},
      desc:"A decomposer of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1436",name:"Foxshade of Lotus Ponds",role:"herbivore",biome:"lotus-ponds",eats:"plant",
      pop:{base:184,growth:0.036,carrying:1411,seasonPeak:"spring"},
      effect:{food:-0.01,mood:-0.02,health:-0.13},
      desc:"A herbivore of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1437",name:"Badgerlight of Aurora Tundra",role:"scavenger",biome:"aurora-tundra",eats:"detritus",
      pop:{base:378,growth:0.163,carrying:2038,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.02,health:-0.03},
      desc:"A scavenger of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1438",name:"Ottertide of Spice Terraces",role:"symbiont",biome:"spice-terraces",eats:"host",
      pop:{base:278,growth:0.298,carrying:2030,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.01,health:-0.07},
      desc:"A symbiont of the spice terraces; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1439",name:"Molestone of Glass Beach",role:"predator",biome:"glass-beach",eats:"herbivore",
      pop:{base:365,growth:0.205,carrying:1667,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.11,health:0.16},
      desc:"A predator of the glass beach; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1440",name:"Batleaf of Mosswood",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:358,growth:0.225,carrying:1450,seasonPeak:"spring"},
      effect:{food:0.43,mood:0.26,health:0.19},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1441",name:"Spiderseed of Ember Dunes",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:43,growth:0.142,carrying:882,seasonPeak:"summer"},
      effect:{food:0.14,mood:-0.08,health:-0.07},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1442",name:"Wormspore of Frostmere",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:206,growth:0.249,carrying:249,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.2,health:0.15},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1443",name:"Mushroomweb of Coral Shallows",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:27,growth:0.029,carrying:1685,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.03,health:0.08},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1444",name:"Trufflenest of Sky Isles",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:290,growth:0.082,carrying:593,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.09,health:0.13},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1445",name:"Slime-moldden of Obsidian Caves",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:259,growth:0.087,carrying:751,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.18,health:-0.05},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1446",name:"Moss-pigletpool of Golden Steppe",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:358,growth:0.126,carrying:478,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.13,health:0.23},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1447",name:"Planktongrove of Mistfen",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:359,growth:0.051,carrying:1300,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.36,health:0.22},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1448",name:"Jellymarsh of Crystal Grove",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:74,growth:0.165,carrying:1019,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.21,health:0.12},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1449",name:"Starfishcliff of Tidal Flats",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:212,growth:0.198,carrying:1715,seasonPeak:"summer"},
      effect:{food:0.02,mood:0.09,health:-0.08},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1450",name:"Mossdune of Ashen Caldera",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:354,growth:0.213,carrying:443,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.33,health:0.12},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1451",name:"Fernkeeper of Verdant Canopy",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:147,growth:0.16,carrying:1246,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.16,health:-0.04},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1452",name:"Reedweaver of Moonlit Meadow",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:217,growth:0.204,carrying:1737,seasonPeak:"spring"},
      effect:{food:0.29,mood:-0.01,health:0.21},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1453",name:"Thistledancer of Salt Pans",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:387,growth:0.218,carrying:1596,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.07,health:0.12},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1454",name:"Cloversinger of Bamboo Hollow",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:291,growth:0.136,carrying:1452,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.11,health:0.24},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1455",name:"Brambleburrower of Glacier Shelf",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:84,growth:0.1,carrying:1277,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.23,health:-0.07},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1456",name:"Willowgrazer of Savanna Bloom",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:371,growth:0.049,carrying:196,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.2,health:-0.08},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1457",name:"Alderhunter of Deep Reef",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:391,growth:0.025,carrying:1200,seasonPeak:"summer"},
      effect:{food:0.22,mood:0.32,health:0.1},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1458",name:"Birchdrifter of Pine Highlands",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:47,growth:0.277,carrying:1992,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.3,health:0.18},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1459",name:"Juniperbloom of River Delta",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:30,growth:0.087,carrying:909,seasonPeak:"winter"},
      effect:{food:0.19,mood:-0.09,health:0.02},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1460",name:"Heathercap of Fungal Hollow",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:42,growth:0.069,carrying:1214,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.21,health:-0.05},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1461",name:"Sedgefrond of Storm Coast",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:31,growth:0.078,carrying:1728,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.18,health:-0.1},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1462",name:"Lichenroot of Sunken Garden",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:125,growth:0.062,carrying:1021,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.23,health:-0.14},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1463",name:"Algaeshell of Amber Desert",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:99,growth:0.09,carrying:1381,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.04,health:-0.09},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1464",name:"Kelpwing of Twilight Marsh",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:187,growth:0.218,carrying:137,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.15,health:0.19},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1465",name:"Coralfin of Wind Carved Canyon",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:226,growth:0.143,carrying:1680,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.02,health:-0.08},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1466",name:"Anemonetail of Pearl Lagoon",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:35,growth:0.244,carrying:1894,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.2,health:-0.05},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1467",name:"Barnaclehorn of Ironwood Forest",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:367,growth:0.305,carrying:1577,seasonPeak:"winter"},
      effect:{food:-0.03,mood:-0.01,health:0.1},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1468",name:"Musselcrest of Cloud Orchard",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:264,growth:0.285,carrying:729,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.01,health:0.01},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1469",name:"Snailmane of Echoing Grotto",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:367,growth:0.231,carrying:1309,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.18,health:0.17},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1470",name:"Beetlepaw of Firefly Vale",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:87,growth:0.294,carrying:206,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.21,health:0.05},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1471",name:"Anteye of Basalt Columns",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:213,growth:0.047,carrying:990,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.33,health:0.02},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1472",name:"Beesong of Lotus Ponds",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:403,growth:0.085,carrying:1929,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.3,health:-0.15},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1473",name:"Mothdream of Aurora Tundra",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:41,growth:0.041,carrying:157,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.1,health:0.23},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1474",name:"Dragonflyspark of Spice Terraces",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:49,growth:0.204,carrying:1227,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.09,health:0.02},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1475",name:"Frogshade of Glass Beach",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:278,growth:0.134,carrying:973,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.09,health:-0.03},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1476",name:"Newtlight of Mosswood",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:396,growth:0.186,carrying:1501,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.23,health:-0.05},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1477",name:"Minnowtide of Ember Dunes",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:95,growth:0.213,carrying:1767,seasonPeak:"summer"},
      effect:{food:-0.05,mood:-0.02,health:0.0},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1478",name:"Crabstone of Frostmere",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:133,growth:0.209,carrying:1099,seasonPeak:"autumn"},
      effect:{food:0.16,mood:0.0,health:-0.15},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1479",name:"Shrimpleaf of Coral Shallows",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:200,growth:0.281,carrying:1225,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.14,health:0.2},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1480",name:"Voleseed of Sky Isles",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:354,growth:0.309,carrying:169,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.21,health:0.1},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1481",name:"Shrewspore of Obsidian Caves",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:383,growth:0.251,carrying:1307,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.28,health:-0.03},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1482",name:"Sparrowweb of Golden Steppe",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:185,growth:0.024,carrying:1768,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.38,health:-0.06},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1483",name:"Finchnest of Mistfen",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:111,growth:0.127,carrying:275,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.34,health:-0.01},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1484",name:"Heronden of Crystal Grove",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:42,growth:0.074,carrying:1325,seasonPeak:"spring"},
      effect:{food:-0.1,mood:-0.06,health:-0.06},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1485",name:"Owlpool of Tidal Flats",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:277,growth:0.222,carrying:1442,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.05,health:-0.13},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1486",name:"Foxgrove of Ashen Caldera",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:348,growth:0.063,carrying:297,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.3,health:0.15},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1487",name:"Badgermarsh of Verdant Canopy",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:313,growth:0.031,carrying:1145,seasonPeak:"winter"},
      effect:{food:0.2,mood:0.14,health:-0.07},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1488",name:"Ottercliff of Moonlit Meadow",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:155,growth:0.298,carrying:660,seasonPeak:"spring"},
      effect:{food:0.32,mood:0.06,health:0.16},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1489",name:"Molereef of Salt Pans",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:97,growth:0.268,carrying:1424,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.23,health:-0.12},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1490",name:"Batdune of Bamboo Hollow",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:260,growth:0.182,carrying:2044,seasonPeak:"autumn"},
      effect:{food:0.16,mood:0.38,health:0.19},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1491",name:"Spiderkeeper of Glacier Shelf",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:113,growth:0.082,carrying:870,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.13,health:-0.05},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1492",name:"Wormweaver of Savanna Bloom",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:231,growth:0.033,carrying:896,seasonPeak:"spring"},
      effect:{food:0.28,mood:0.13,health:-0.14},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1493",name:"Mushroomdancer of Deep Reef",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:391,growth:0.185,carrying:673,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.12,health:0.18},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1494",name:"Trufflesinger of Pine Highlands",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:260,growth:0.284,carrying:173,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.13,health:-0.12},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1495",name:"Slime-moldburrower of River Delta",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:327,growth:0.276,carrying:1788,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.35,health:-0.11},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1496",name:"Moss-pigletgrazer of Fungal Hollow",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:95,growth:0.265,carrying:600,seasonPeak:"spring"},
      effect:{food:-0.1,mood:0.36,health:0.05},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1497",name:"Planktonhunter of Storm Coast",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:361,growth:0.107,carrying:1317,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.08,health:0.12},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1498",name:"Jellydrifter of Sunken Garden",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:56,growth:0.257,carrying:1340,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.21,health:-0.06},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1499",name:"Starfishbloom of Amber Desert",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:400,growth:0.143,carrying:775,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.26,health:0.2},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1500",name:"Mossfrond of Twilight Marsh",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:293,growth:0.268,carrying:927,seasonPeak:"spring"},
      effect:{food:0.01,mood:-0.03,health:0.06},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1501",name:"Fernroot of Wind Carved Canyon",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:136,growth:0.24,carrying:1803,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.37,health:0.09},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1502",name:"Reedshell of Pearl Lagoon",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:109,growth:0.106,carrying:1982,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.34,health:0.04},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1503",name:"Thistlewing of Ironwood Forest",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:68,growth:0.236,carrying:754,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.06,health:0.11},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1504",name:"Cloverfin of Cloud Orchard",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:179,growth:0.255,carrying:1229,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.33,health:-0.05},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1505",name:"Brambletail of Echoing Grotto",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:385,growth:0.06,carrying:1895,seasonPeak:"summer"},
      effect:{food:0.35,mood:0.04,health:-0.03},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1506",name:"Willowhorn of Firefly Vale",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:100,growth:0.239,carrying:1371,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.35,health:0.21},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1507",name:"Aldercrest of Basalt Columns",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:327,growth:0.263,carrying:1154,seasonPeak:"winter"},
      effect:{food:0.06,mood:-0.09,health:0.13},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1508",name:"Birchmane of Lotus Ponds",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:85,growth:0.175,carrying:1802,seasonPeak:"spring"},
      effect:{food:0.13,mood:0.09,health:0.19},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1509",name:"Juniperpaw of Aurora Tundra",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:244,growth:0.194,carrying:1617,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.23,health:-0.12},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1510",name:"Heathereye of Spice Terraces",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:241,growth:0.274,carrying:1523,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:-0.01,health:-0.04},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1511",name:"Sedgesong of Glass Beach",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:334,growth:0.093,carrying:444,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.16,health:0.22},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1512",name:"Lichendream of Mosswood",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:87,growth:0.116,carrying:1689,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.02,health:0.24},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1513",name:"Algaespark of Ember Dunes",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:361,growth:0.215,carrying:1122,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.01,health:0.19},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1514",name:"Kelpshade of Frostmere",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:134,growth:0.023,carrying:851,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.21,health:0.17},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1515",name:"Corallight of Coral Shallows",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:409,growth:0.186,carrying:2051,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.02,health:0.2},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1516",name:"Anemonetide of Sky Isles",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:62,growth:0.262,carrying:1984,seasonPeak:"spring"},
      effect:{food:0.21,mood:0.31,health:0.14},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1517",name:"Barnaclestone of Obsidian Caves",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:184,growth:0.297,carrying:1678,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.11,health:0.05},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1518",name:"Musselleaf of Golden Steppe",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:53,growth:0.164,carrying:296,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.3,health:0.05},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1519",name:"Snailseed of Mistfen",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:340,growth:0.087,carrying:1084,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.34,health:-0.1},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1520",name:"Beetlespore of Crystal Grove",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:232,growth:0.212,carrying:1428,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.04,health:-0.1},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1521",name:"Antweb of Tidal Flats",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:49,growth:0.092,carrying:1054,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.33,health:0.18},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1522",name:"Beenest of Ashen Caldera",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:32,growth:0.249,carrying:923,seasonPeak:"autumn"},
      effect:{food:0.42,mood:-0.03,health:0.2},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1523",name:"Mothden of Verdant Canopy",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:321,growth:0.315,carrying:2021,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.14,health:0.02},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1524",name:"Dragonflypool of Moonlit Meadow",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:224,growth:0.134,carrying:1231,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.07,health:0.03},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1525",name:"Froggrove of Salt Pans",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:71,growth:0.032,carrying:1318,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.32,health:0.16},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1526",name:"Newtmarsh of Bamboo Hollow",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:106,growth:0.286,carrying:854,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.1,health:0.16},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1527",name:"Minnowcliff of Glacier Shelf",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:191,growth:0.274,carrying:1785,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.17,health:0.19},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1528",name:"Crabreef of Savanna Bloom",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:375,growth:0.042,carrying:955,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.33,health:0.02},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1529",name:"Shrimpdune of Deep Reef",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:301,growth:0.114,carrying:1320,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.16,health:0.03},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1530",name:"Volekeeper of Pine Highlands",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:20,growth:0.129,carrying:1461,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.18,health:-0.1},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1531",name:"Shrewweaver of River Delta",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:83,growth:0.06,carrying:1278,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.38,health:0.17},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1532",name:"Sparrowdancer of Fungal Hollow",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:23,growth:0.279,carrying:1679,seasonPeak:"spring"},
      effect:{food:0.49,mood:0.05,health:0.13},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1533",name:"Finchsinger of Storm Coast",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:343,growth:0.078,carrying:517,seasonPeak:"summer"},
      effect:{food:0.14,mood:0.31,health:-0.0},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1534",name:"Heronburrower of Sunken Garden",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:320,growth:0.144,carrying:669,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:-0.01,health:-0.11},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1535",name:"Owlgrazer of Amber Desert",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:284,growth:0.111,carrying:1944,seasonPeak:"winter"},
      effect:{food:0.41,mood:0.13,health:0.23},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1536",name:"Foxhunter of Twilight Marsh",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:154,growth:0.289,carrying:851,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.27,health:0.17},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1537",name:"Badgerdrifter of Wind Carved Canyon",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:200,growth:0.046,carrying:1116,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.27,health:-0.03},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1538",name:"Otterbloom of Pearl Lagoon",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:82,growth:0.153,carrying:909,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.18,health:-0.1},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1539",name:"Molecap of Ironwood Forest",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:240,growth:0.226,carrying:907,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.02,health:0.18},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1540",name:"Batfrond of Cloud Orchard",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:101,growth:0.123,carrying:1837,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.12,health:0.03},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1541",name:"Spiderroot of Echoing Grotto",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:210,growth:0.297,carrying:1792,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.27,health:0.16},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1542",name:"Wormshell of Firefly Vale",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:231,growth:0.214,carrying:1806,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.28,health:-0.08},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1543",name:"Mushroomwing of Basalt Columns",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:413,growth:0.031,carrying:137,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.4,health:0.15},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1544",name:"Trufflefin of Lotus Ponds",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:270,growth:0.214,carrying:1039,seasonPeak:"spring"},
      effect:{food:-0.02,mood:-0.09,health:0.01},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1545",name:"Slime-moldtail of Aurora Tundra",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:159,growth:0.191,carrying:891,seasonPeak:"summer"},
      effect:{food:0.08,mood:-0.04,health:0.02},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1546",name:"Moss-piglethorn of Spice Terraces",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:35,growth:0.163,carrying:921,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.25,health:0.1},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1547",name:"Planktoncrest of Glass Beach",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:315,growth:0.274,carrying:539,seasonPeak:"winter"},
      effect:{food:0.32,mood:0.13,health:-0.15},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1548",name:"Jellymane of Mosswood",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:357,growth:0.287,carrying:1820,seasonPeak:"spring"},
      effect:{food:0.34,mood:0.21,health:-0.04},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1549",name:"Starfishpaw of Ember Dunes",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:318,growth:0.059,carrying:948,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.16,health:0.02},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1550",name:"Mosssong of Frostmere",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:347,growth:0.275,carrying:197,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.09,health:0.15},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1551",name:"Ferndream of Coral Shallows",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:399,growth:0.095,carrying:466,seasonPeak:"winter"},
      effect:{food:0.0,mood:0.11,health:0.22},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1552",name:"Reedspark of Sky Isles",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:259,growth:0.297,carrying:1514,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.24,health:0.22},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1553",name:"Thistleshade of Obsidian Caves",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:80,growth:0.256,carrying:1325,seasonPeak:"summer"},
      effect:{food:0.32,mood:0.01,health:-0.13},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1554",name:"Cloverlight of Golden Steppe",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:170,growth:0.182,carrying:620,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.38,health:-0.03},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1555",name:"Brambletide of Mistfen",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:233,growth:0.116,carrying:1824,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.2,health:0.08},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1556",name:"Willowstone of Crystal Grove",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:217,growth:0.117,carrying:719,seasonPeak:"spring"},
      effect:{food:0.28,mood:0.21,health:-0.15},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1557",name:"Alderleaf of Tidal Flats",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:209,growth:0.135,carrying:740,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.32,health:0.11},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1558",name:"Birchseed of Ashen Caldera",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:283,growth:0.164,carrying:116,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.31,health:-0.01},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1559",name:"Juniperspore of Verdant Canopy",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:277,growth:0.23,carrying:631,seasonPeak:"winter"},
      effect:{food:-0.1,mood:0.09,health:0.19},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1560",name:"Heatherweb of Moonlit Meadow",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:273,growth:0.272,carrying:534,seasonPeak:"spring"},
      effect:{food:0.29,mood:-0.01,health:-0.03},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1561",name:"Sedgenest of Salt Pans",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:312,growth:0.023,carrying:1201,seasonPeak:"summer"},
      effect:{food:0.16,mood:-0.09,health:0.22},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1562",name:"Lichenden of Bamboo Hollow",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:234,growth:0.098,carrying:169,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:-0.02,health:-0.12},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1563",name:"Algaepool of Glacier Shelf",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:48,growth:0.13,carrying:2015,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.14,health:0.21},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1564",name:"Kelpgrove of Savanna Bloom",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:86,growth:0.193,carrying:1750,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.05,health:-0.09},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1565",name:"Coralmarsh of Deep Reef",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:28,growth:0.066,carrying:1340,seasonPeak:"summer"},
      effect:{food:0.15,mood:-0.07,health:0.03},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1566",name:"Anemonecliff of Pine Highlands",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:213,growth:0.159,carrying:527,seasonPeak:"autumn"},
      effect:{food:-0.1,mood:0.0,health:0.11},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1567",name:"Barnaclereef of River Delta",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:274,growth:0.026,carrying:2055,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.38,health:-0.09},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1568",name:"Musseldune of Fungal Hollow",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:389,growth:0.093,carrying:1189,seasonPeak:"spring"},
      effect:{food:0.44,mood:0.02,health:0.16},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1569",name:"Snailkeeper of Storm Coast",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:274,growth:0.035,carrying:540,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.06,health:0.04},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1570",name:"Beetleweaver of Sunken Garden",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:384,growth:0.294,carrying:1082,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:0.0,health:-0.02},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1571",name:"Antdancer of Amber Desert",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:350,growth:0.306,carrying:1438,seasonPeak:"winter"},
      effect:{food:0.44,mood:-0.01,health:0.08},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1572",name:"Beesinger of Twilight Marsh",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:327,growth:0.305,carrying:1893,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.32,health:0.05},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1573",name:"Mothburrower of Wind Carved Canyon",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:24,growth:0.248,carrying:208,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.23,health:0.14},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1574",name:"Dragonflygrazer of Pearl Lagoon",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:333,growth:0.118,carrying:1157,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.08,health:-0.08},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1575",name:"Froghunter of Ironwood Forest",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:93,growth:0.029,carrying:2039,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.22,health:0.08},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1576",name:"Newtdrifter of Cloud Orchard",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:84,growth:0.159,carrying:500,seasonPeak:"spring"},
      effect:{food:0.47,mood:-0.05,health:-0.11},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1577",name:"Minnowbloom of Echoing Grotto",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:241,growth:0.133,carrying:1508,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.04,health:0.21},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1578",name:"Crabcap of Firefly Vale",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:189,growth:0.272,carrying:472,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.29,health:0.17},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1579",name:"Shrimpfrond of Basalt Columns",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:384,growth:0.07,carrying:920,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.39,health:-0.14},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1580",name:"Voleroot of Lotus Ponds",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:104,growth:0.214,carrying:1535,seasonPeak:"spring"},
      effect:{food:0.06,mood:-0.05,health:0.03},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1581",name:"Shrewshell of Aurora Tundra",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:61,growth:0.124,carrying:1841,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.27,health:-0.1},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1582",name:"Sparrowwing of Spice Terraces",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:335,growth:0.073,carrying:1940,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.38,health:-0.12},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1583",name:"Finchfin of Glass Beach",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:367,growth:0.026,carrying:880,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.08,health:-0.1},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1584",name:"Herontail of Mosswood",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:306,growth:0.215,carrying:695,seasonPeak:"spring"},
      effect:{food:-0.08,mood:0.39,health:0.05},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1585",name:"Owlhorn of Ember Dunes",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:266,growth:0.059,carrying:900,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.31,health:-0.02},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1586",name:"Foxcrest of Frostmere",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:373,growth:0.231,carrying:297,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.01,health:-0.07},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1587",name:"Badgermane of Coral Shallows",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:359,growth:0.119,carrying:374,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.38,health:0.08},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1588",name:"Otterpaw of Sky Isles",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:144,growth:0.044,carrying:505,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.29,health:0.19},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1589",name:"Moleeye of Obsidian Caves",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:165,growth:0.163,carrying:436,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.16,health:0.07},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1590",name:"Batsong of Golden Steppe",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:407,growth:0.313,carrying:1400,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:0.35,health:-0.14},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1591",name:"Spiderdream of Mistfen",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:386,growth:0.252,carrying:1956,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.0,health:0.15},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1592",name:"Wormspark of Crystal Grove",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:358,growth:0.08,carrying:1333,seasonPeak:"spring"},
      effect:{food:0.15,mood:-0.08,health:-0.08},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1593",name:"Mushroomshade of Tidal Flats",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:106,growth:0.253,carrying:640,seasonPeak:"summer"},
      effect:{food:0.3,mood:-0.07,health:0.12},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1594",name:"Trufflelight of Ashen Caldera",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:381,growth:0.222,carrying:1582,seasonPeak:"autumn"},
      effect:{food:0.27,mood:-0.01,health:-0.05},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1595",name:"Slime-moldtide of Verdant Canopy",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:276,growth:0.194,carrying:1940,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.34,health:-0.08},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1596",name:"Moss-pigletstone of Moonlit Meadow",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:231,growth:0.087,carrying:1336,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.4,health:0.11},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1597",name:"Planktonleaf of Salt Pans",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:106,growth:0.175,carrying:382,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.2,health:0.14},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1598",name:"Jellyseed of Bamboo Hollow",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:313,growth:0.24,carrying:573,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.18,health:-0.08},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1599",name:"Starfishspore of Glacier Shelf",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:205,growth:0.305,carrying:1550,seasonPeak:"winter"},
      effect:{food:0.5,mood:0.38,health:0.09},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1600",name:"Mossnest of Savanna Bloom",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:132,growth:0.106,carrying:1391,seasonPeak:"spring"},
      effect:{food:0.41,mood:-0.09,health:-0.05},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1601",name:"Fernden of Deep Reef",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:333,growth:0.261,carrying:109,seasonPeak:"summer"},
      effect:{food:-0.1,mood:0.33,health:0.07},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1602",name:"Reedpool of Pine Highlands",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:261,growth:0.118,carrying:598,seasonPeak:"autumn"},
      effect:{food:0.19,mood:0.24,health:-0.0},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1603",name:"Thistlegrove of River Delta",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:151,growth:0.294,carrying:1959,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.31,health:0.19},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1604",name:"Clovermarsh of Fungal Hollow",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:129,growth:0.177,carrying:1460,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.19,health:0.03},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1605",name:"Bramblecliff of Storm Coast",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:191,growth:0.244,carrying:2072,seasonPeak:"summer"},
      effect:{food:0.36,mood:0.27,health:0.2},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1606",name:"Willowreef of Sunken Garden",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:210,growth:0.231,carrying:898,seasonPeak:"autumn"},
      effect:{food:0.21,mood:0.38,health:0.21},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1607",name:"Alderdune of Amber Desert",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:262,growth:0.034,carrying:1651,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.31,health:0.13},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1608",name:"Birchkeeper of Twilight Marsh",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:305,growth:0.249,carrying:1191,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.32,health:0.05},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1609",name:"Juniperweaver of Wind Carved Canyon",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:233,growth:0.304,carrying:252,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.12,health:-0.09},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1610",name:"Heatherdancer of Pearl Lagoon",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:28,growth:0.281,carrying:1510,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.07,health:-0.08},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1611",name:"Sedgesinger of Ironwood Forest",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:267,growth:0.272,carrying:1375,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.01,health:0.12},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1612",name:"Lichenburrower of Cloud Orchard",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:299,growth:0.277,carrying:1308,seasonPeak:"spring"},
      effect:{food:0.28,mood:0.03,health:0.0},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1613",name:"Algaegrazer of Echoing Grotto",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:85,growth:0.2,carrying:1594,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.04,health:-0.09},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1614",name:"Kelphunter of Firefly Vale",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:27,growth:0.153,carrying:1800,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.2,health:0.05},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1615",name:"Coraldrifter of Basalt Columns",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:369,growth:0.033,carrying:284,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.36,health:0.23},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1616",name:"Anemonebloom of Lotus Ponds",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:340,growth:0.147,carrying:798,seasonPeak:"spring"},
      effect:{food:0.28,mood:0.39,health:-0.02},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1617",name:"Barnaclecap of Aurora Tundra",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:181,growth:0.186,carrying:934,seasonPeak:"summer"},
      effect:{food:0.14,mood:0.19,health:-0.08},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1618",name:"Musselfrond of Spice Terraces",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:97,growth:0.241,carrying:681,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.0,health:-0.07},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1619",name:"Snailroot of Glass Beach",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:286,growth:0.236,carrying:596,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.39,health:-0.14},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1620",name:"Beetleshell of Mosswood",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:169,growth:0.275,carrying:1978,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.27,health:-0.14},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1621",name:"Antwing of Ember Dunes",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:169,growth:0.039,carrying:1802,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.36,health:0.02},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1622",name:"Beefin of Frostmere",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:30,growth:0.165,carrying:1531,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:-0.07,health:0.23},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1623",name:"Mothtail of Coral Shallows",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:58,growth:0.185,carrying:561,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.17,health:0.16},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1624",name:"Dragonflyhorn of Sky Isles",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:184,growth:0.318,carrying:1984,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.32,health:0.03},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1625",name:"Frogcrest of Obsidian Caves",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:94,growth:0.222,carrying:1444,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.29,health:0.01},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1626",name:"Newtmane of Golden Steppe",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:380,growth:0.217,carrying:1099,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.1,health:0.23},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1627",name:"Minnowpaw of Mistfen",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:289,growth:0.224,carrying:674,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.15,health:0.05},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1628",name:"Crabeye of Crystal Grove",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:310,growth:0.097,carrying:1754,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.24,health:0.07},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1629",name:"Shrimpsong of Tidal Flats",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:400,growth:0.044,carrying:2037,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.2,health:0.04},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1630",name:"Voledream of Ashen Caldera",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:329,growth:0.238,carrying:448,seasonPeak:"autumn"},
      effect:{food:0.23,mood:-0.04,health:-0.13},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1631",name:"Shrewspark of Verdant Canopy",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:111,growth:0.131,carrying:1583,seasonPeak:"winter"},
      effect:{food:-0.02,mood:-0.0,health:-0.08},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1632",name:"Sparrowshade of Moonlit Meadow",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:301,growth:0.2,carrying:450,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.21,health:0.14},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1633",name:"Finchlight of Salt Pans",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:97,growth:0.312,carrying:1190,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.28,health:0.13},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1634",name:"Herontide of Bamboo Hollow",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:237,growth:0.066,carrying:321,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.24,health:0.04},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1635",name:"Owlstone of Glacier Shelf",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:90,growth:0.127,carrying:294,seasonPeak:"winter"},
      effect:{food:0.02,mood:-0.04,health:0.09},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1636",name:"Foxleaf of Savanna Bloom",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:48,growth:0.105,carrying:959,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.02,health:-0.04},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1637",name:"Badgerseed of Deep Reef",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:153,growth:0.241,carrying:368,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.39,health:0.14},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1638",name:"Otterspore of Pine Highlands",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:298,growth:0.108,carrying:1872,seasonPeak:"autumn"},
      effect:{food:0.1,mood:-0.09,health:0.05},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1639",name:"Moleweb of River Delta",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:77,growth:0.192,carrying:526,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.1,health:0.22},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1640",name:"Batnest of Fungal Hollow",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:270,growth:0.227,carrying:163,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.04,health:0.06},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1641",name:"Spiderden of Storm Coast",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:271,growth:0.258,carrying:1983,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.12,health:-0.13},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1642",name:"Wormpool of Sunken Garden",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:164,growth:0.315,carrying:2015,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.24,health:-0.15},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1643",name:"Mushroomgrove of Amber Desert",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:52,growth:0.238,carrying:358,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.23,health:0.24},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1644",name:"Trufflemarsh of Twilight Marsh",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:39,growth:0.194,carrying:859,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.07,health:0.11},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1645",name:"Slime-moldcliff of Wind Carved Canyon",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:331,growth:0.109,carrying:1320,seasonPeak:"summer"},
      effect:{food:0.23,mood:-0.1,health:0.21},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1646",name:"Moss-pigletreef of Pearl Lagoon",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:338,growth:0.233,carrying:2000,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.22,health:-0.01},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1647",name:"Planktondune of Ironwood Forest",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:369,growth:0.079,carrying:1179,seasonPeak:"winter"},
      effect:{food:0.43,mood:-0.08,health:0.21},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1648",name:"Jellykeeper of Cloud Orchard",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:112,growth:0.166,carrying:576,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.01,health:0.18},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1649",name:"Starfishweaver of Echoing Grotto",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:219,growth:0.258,carrying:1865,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.27,health:-0.03},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1650",name:"Mosssinger of Firefly Vale",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:141,growth:0.035,carrying:1953,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.02,health:0.05},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1651",name:"Fernburrower of Basalt Columns",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:265,growth:0.185,carrying:2042,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.03,health:0.15},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1652",name:"Reedgrazer of Lotus Ponds",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:367,growth:0.024,carrying:1721,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.1,health:0.05},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1653",name:"Thistlehunter of Aurora Tundra",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:76,growth:0.317,carrying:1063,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.24,health:0.25},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1654",name:"Cloverdrifter of Spice Terraces",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:163,growth:0.247,carrying:1870,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.13,health:-0.08},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1655",name:"Bramblebloom of Glass Beach",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:261,growth:0.065,carrying:2072,seasonPeak:"winter"},
      effect:{food:0.5,mood:0.03,health:0.11},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1656",name:"Willowcap of Mosswood",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:383,growth:0.168,carrying:836,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.02,health:-0.11},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1657",name:"Alderfrond of Ember Dunes",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:170,growth:0.314,carrying:1134,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.34,health:0.09},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1658",name:"Birchroot of Frostmere",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:345,growth:0.023,carrying:823,seasonPeak:"autumn"},
      effect:{food:0.16,mood:0.06,health:0.07},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1659",name:"Junipershell of Coral Shallows",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:87,growth:0.05,carrying:1526,seasonPeak:"winter"},
      effect:{food:0.21,mood:-0.04,health:0.15},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1660",name:"Heatherwing of Sky Isles",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:107,growth:0.108,carrying:960,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.38,health:-0.13},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1661",name:"Sedgefin of Obsidian Caves",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:60,growth:0.103,carrying:1368,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.02,health:0.12},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1662",name:"Lichentail of Golden Steppe",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:419,growth:0.29,carrying:329,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.07,health:0.1},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1663",name:"Algaehorn of Mistfen",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:65,growth:0.119,carrying:1668,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.27,health:-0.11},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1664",name:"Kelpcrest of Crystal Grove",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:70,growth:0.068,carrying:1562,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.39,health:-0.02},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1665",name:"Coralmane of Tidal Flats",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:335,growth:0.204,carrying:1392,seasonPeak:"summer"},
      effect:{food:0.2,mood:0.38,health:0.06},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1666",name:"Anemonepaw of Ashen Caldera",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:55,growth:0.109,carrying:1540,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.22,health:0.03},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1667",name:"Barnacleeye of Verdant Canopy",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:181,growth:0.111,carrying:775,seasonPeak:"winter"},
      effect:{food:0.04,mood:-0.05,health:0.09},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1668",name:"Musselsong of Moonlit Meadow",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:46,growth:0.293,carrying:1605,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.24,health:0.04},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1669",name:"Snaildream of Salt Pans",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:99,growth:0.176,carrying:1297,seasonPeak:"summer"},
      effect:{food:0.45,mood:0.3,health:0.24},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1670",name:"Beetlespark of Bamboo Hollow",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:254,growth:0.045,carrying:430,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.23,health:0.11},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1671",name:"Antshade of Glacier Shelf",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:228,growth:0.153,carrying:1829,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.22,health:0.06},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1672",name:"Beelight of Savanna Bloom",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:125,growth:0.283,carrying:374,seasonPeak:"spring"},
      effect:{food:-0.06,mood:-0.03,health:0.23},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1673",name:"Mothtide of Deep Reef",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:108,growth:0.063,carrying:1482,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.25,health:0.11},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1674",name:"Dragonflystone of Pine Highlands",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:340,growth:0.14,carrying:1634,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.38,health:-0.05},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1675",name:"Frogleaf of River Delta",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:315,growth:0.293,carrying:219,seasonPeak:"winter"},
      effect:{food:0.48,mood:-0.09,health:0.15},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1676",name:"Newtseed of Fungal Hollow",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:144,growth:0.087,carrying:1026,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.26,health:-0.01},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1677",name:"Minnowspore of Storm Coast",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:173,growth:0.295,carrying:155,seasonPeak:"summer"},
      effect:{food:-0.04,mood:-0.02,health:0.21},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1678",name:"Crabweb of Sunken Garden",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:129,growth:0.24,carrying:1901,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.29,health:-0.11},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1679",name:"Shrimpnest of Amber Desert",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:349,growth:0.147,carrying:1399,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.04,health:0.15},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1680",name:"Voleden of Twilight Marsh",role:"fungus",biome:"twilight-marsh",eats:"detritus",
      pop:{base:72,growth:0.174,carrying:1309,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.33,health:0.19},
      desc:"A fungus of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1681",name:"Shrewpool of Wind Carved Canyon",role:"pollinator",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:94,growth:0.065,carrying:922,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.16,health:0.19},
      desc:"A pollinator of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1682",name:"Sparrowgrove of Pearl Lagoon",role:"plant",biome:"pearl-lagoon",eats:"sunlight",
      pop:{base:327,growth:0.312,carrying:284,seasonPeak:"autumn"},
      effect:{food:0.37,mood:0.26,health:0.07},
      desc:"A plant of the pearl lagoon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1683",name:"Finchmarsh of Ironwood Forest",role:"aquatic",biome:"ironwood-forest",eats:"plankton",
      pop:{base:293,growth:0.283,carrying:271,seasonPeak:"winter"},
      effect:{food:0.03,mood:-0.04,health:0.13},
      desc:"A aquatic of the ironwood forest; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1684",name:"Heroncliff of Cloud Orchard",role:"decomposer",biome:"cloud-orchard",eats:"detritus",
      pop:{base:142,growth:0.155,carrying:834,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.24,health:0.15},
      desc:"A decomposer of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1685",name:"Owlreef of Echoing Grotto",role:"herbivore",biome:"echoing-grotto",eats:"plant",
      pop:{base:409,growth:0.05,carrying:2002,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.28,health:0.2},
      desc:"A herbivore of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1686",name:"Foxdune of Firefly Vale",role:"scavenger",biome:"firefly-vale",eats:"detritus",
      pop:{base:178,growth:0.32,carrying:1187,seasonPeak:"autumn"},
      effect:{food:0.14,mood:-0.07,health:-0.11},
      desc:"A scavenger of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1687",name:"Badgerkeeper of Basalt Columns",role:"symbiont",biome:"basalt-columns",eats:"host",
      pop:{base:185,growth:0.188,carrying:676,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.06,health:0.12},
      desc:"A symbiont of the basalt columns; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1688",name:"Otterweaver of Lotus Ponds",role:"predator",biome:"lotus-ponds",eats:"herbivore",
      pop:{base:55,growth:0.195,carrying:363,seasonPeak:"spring"},
      effect:{food:0.33,mood:-0.02,health:-0.11},
      desc:"A predator of the lotus ponds; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1689",name:"Moledancer of Aurora Tundra",role:"seed-disperser",biome:"aurora-tundra",eats:"plant",
      pop:{base:400,growth:0.089,carrying:1252,seasonPeak:"summer"},
      effect:{food:0.26,mood:0.07,health:0.16},
      desc:"A seed-disperser of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1690",name:"Batsinger of Spice Terraces",role:"fungus",biome:"spice-terraces",eats:"detritus",
      pop:{base:253,growth:0.315,carrying:669,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.14,health:-0.06},
      desc:"A fungus of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1691",name:"Spiderburrower of Glass Beach",role:"pollinator",biome:"glass-beach",eats:"plant",
      pop:{base:355,growth:0.101,carrying:1161,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.05,health:-0.04},
      desc:"A pollinator of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1692",name:"Wormgrazer of Mosswood",role:"herbivore",biome:"mosswood",eats:"plant",
      pop:{base:298,growth:0.231,carrying:1922,seasonPeak:"spring"},
      effect:{food:0.4,mood:0.26,health:-0.14},
      desc:"A herbivore of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1693",name:"Mushroomhunter of Ember Dunes",role:"scavenger",biome:"ember-dunes",eats:"detritus",
      pop:{base:250,growth:0.183,carrying:1753,seasonPeak:"summer"},
      effect:{food:0.15,mood:0.21,health:0.07},
      desc:"A scavenger of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1694",name:"Truffledrifter of Frostmere",role:"symbiont",biome:"frostmere",eats:"host",
      pop:{base:78,growth:0.198,carrying:969,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.08,health:-0.04},
      desc:"A symbiont of the frostmere; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1695",name:"Slime-moldbloom of Coral Shallows",role:"predator",biome:"coral-shallows",eats:"herbivore",
      pop:{base:206,growth:0.165,carrying:2015,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.02,health:0.16},
      desc:"A predator of the coral shallows; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1696",name:"Moss-pigletcap of Sky Isles",role:"seed-disperser",biome:"sky-isles",eats:"plant",
      pop:{base:62,growth:0.133,carrying:1654,seasonPeak:"spring"},
      effect:{food:0.2,mood:-0.09,health:0.22},
      desc:"A seed-disperser of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1697",name:"Planktonfrond of Obsidian Caves",role:"fungus",biome:"obsidian-caves",eats:"detritus",
      pop:{base:382,growth:0.058,carrying:977,seasonPeak:"summer"},
      effect:{food:0.35,mood:0.06,health:0.15},
      desc:"A fungus of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1698",name:"Jellyroot of Golden Steppe",role:"pollinator",biome:"golden-steppe",eats:"plant",
      pop:{base:45,growth:0.269,carrying:563,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.35,health:0.12},
      desc:"A pollinator of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1699",name:"Starfishshell of Mistfen",role:"plant",biome:"mistfen",eats:"sunlight",
      pop:{base:206,growth:0.317,carrying:1298,seasonPeak:"winter"},
      effect:{food:0.45,mood:0.36,health:0.19},
      desc:"A plant of the mistfen; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1700",name:"Mossfin of Crystal Grove",role:"aquatic",biome:"crystal-grove",eats:"plankton",
      pop:{base:310,growth:0.254,carrying:700,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.08,health:-0.05},
      desc:"A aquatic of the crystal grove; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1701",name:"Ferntail of Tidal Flats",role:"decomposer",biome:"tidal-flats",eats:"detritus",
      pop:{base:388,growth:0.064,carrying:321,seasonPeak:"summer"},
      effect:{food:-0.09,mood:-0.1,health:0.06},
      desc:"A decomposer of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1702",name:"Reedhorn of Ashen Caldera",role:"herbivore",biome:"ashen-caldera",eats:"plant",
      pop:{base:309,growth:0.276,carrying:2083,seasonPeak:"autumn"},
      effect:{food:0.09,mood:-0.03,health:0.02},
      desc:"A herbivore of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1703",name:"Thistlecrest of Verdant Canopy",role:"scavenger",biome:"verdant-canopy",eats:"detritus",
      pop:{base:232,growth:0.145,carrying:711,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.0,health:-0.07},
      desc:"A scavenger of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1704",name:"Clovermane of Moonlit Meadow",role:"symbiont",biome:"moonlit-meadow",eats:"host",
      pop:{base:210,growth:0.204,carrying:1909,seasonPeak:"spring"},
      effect:{food:0.43,mood:-0.03,health:-0.12},
      desc:"A symbiont of the moonlit meadow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1705",name:"Bramblepaw of Salt Pans",role:"predator",biome:"salt-pans",eats:"herbivore",
      pop:{base:100,growth:0.065,carrying:423,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.09,health:-0.05},
      desc:"A predator of the salt pans; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1706",name:"Willoweye of Bamboo Hollow",role:"seed-disperser",biome:"bamboo-hollow",eats:"plant",
      pop:{base:273,growth:0.192,carrying:1997,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.23,health:-0.1},
      desc:"A seed-disperser of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1707",name:"Aldersong of Glacier Shelf",role:"fungus",biome:"glacier-shelf",eats:"detritus",
      pop:{base:229,growth:0.294,carrying:577,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.33,health:0.05},
      desc:"A fungus of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1708",name:"Birchdream of Savanna Bloom",role:"pollinator",biome:"savanna-bloom",eats:"plant",
      pop:{base:239,growth:0.035,carrying:483,seasonPeak:"spring"},
      effect:{food:0.38,mood:-0.08,health:0.16},
      desc:"A pollinator of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1709",name:"Juniperspark of Deep Reef",role:"plant",biome:"deep-reef",eats:"sunlight",
      pop:{base:377,growth:0.097,carrying:853,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.26,health:0.25},
      desc:"A plant of the deep reef; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1710",name:"Heathershade of Pine Highlands",role:"aquatic",biome:"pine-highlands",eats:"plankton",
      pop:{base:215,growth:0.31,carrying:1200,seasonPeak:"autumn"},
      effect:{food:0.29,mood:0.17,health:-0.14},
      desc:"A aquatic of the pine highlands; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1711",name:"Sedgelight of River Delta",role:"decomposer",biome:"river-delta",eats:"detritus",
      pop:{base:268,growth:0.274,carrying:1842,seasonPeak:"winter"},
      effect:{food:0.3,mood:0.37,health:-0.11},
      desc:"A decomposer of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1712",name:"Lichentide of Fungal Hollow",role:"herbivore",biome:"fungal-hollow",eats:"plant",
      pop:{base:223,growth:0.281,carrying:1549,seasonPeak:"spring"},
      effect:{food:0.13,mood:-0.09,health:-0.02},
      desc:"A herbivore of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1713",name:"Algaestone of Storm Coast",role:"scavenger",biome:"storm-coast",eats:"detritus",
      pop:{base:158,growth:0.273,carrying:479,seasonPeak:"summer"},
      effect:{food:0.4,mood:-0.04,health:0.14},
      desc:"A scavenger of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1714",name:"Kelpleaf of Sunken Garden",role:"symbiont",biome:"sunken-garden",eats:"host",
      pop:{base:191,growth:0.198,carrying:2050,seasonPeak:"autumn"},
      effect:{food:-0.05,mood:0.1,health:0.01},
      desc:"A symbiont of the sunken garden; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1715",name:"Coralseed of Amber Desert",role:"predator",biome:"amber-desert",eats:"herbivore",
      pop:{base:101,growth:0.293,carrying:1647,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.21,health:-0.07},
      desc:"A predator of the amber desert; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1716",name:"Anemonespore of Twilight Marsh",role:"seed-disperser",biome:"twilight-marsh",eats:"plant",
      pop:{base:73,growth:0.178,carrying:1010,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.18,health:0.2},
      desc:"A seed-disperser of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1717",name:"Barnacleweb of Wind Carved Canyon",role:"fungus",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:103,growth:0.268,carrying:1797,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.35,health:-0.15},
      desc:"A fungus of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1718",name:"Musselnest of Pearl Lagoon",role:"pollinator",biome:"pearl-lagoon",eats:"plant",
      pop:{base:364,growth:0.173,carrying:717,seasonPeak:"autumn"},
      effect:{food:0.29,mood:0.01,health:-0.1},
      desc:"A pollinator of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1719",name:"Snailden of Ironwood Forest",role:"plant",biome:"ironwood-forest",eats:"sunlight",
      pop:{base:245,growth:0.042,carrying:706,seasonPeak:"winter"},
      effect:{food:0.05,mood:-0.04,health:0.07},
      desc:"A plant of the ironwood forest; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1720",name:"Beetlepool of Cloud Orchard",role:"aquatic",biome:"cloud-orchard",eats:"plankton",
      pop:{base:45,growth:0.142,carrying:691,seasonPeak:"spring"},
      effect:{food:0.27,mood:0.01,health:0.09},
      desc:"A aquatic of the cloud orchard; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1721",name:"Antgrove of Echoing Grotto",role:"decomposer",biome:"echoing-grotto",eats:"detritus",
      pop:{base:353,growth:0.175,carrying:929,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.09,health:-0.1},
      desc:"A decomposer of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1722",name:"Beemarsh of Firefly Vale",role:"herbivore",biome:"firefly-vale",eats:"plant",
      pop:{base:310,growth:0.041,carrying:2035,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.08,health:0.09},
      desc:"A herbivore of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1723",name:"Mothcliff of Basalt Columns",role:"scavenger",biome:"basalt-columns",eats:"detritus",
      pop:{base:297,growth:0.274,carrying:2030,seasonPeak:"winter"},
      effect:{food:0.42,mood:-0.07,health:-0.13},
      desc:"A scavenger of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1724",name:"Dragonflyreef of Lotus Ponds",role:"symbiont",biome:"lotus-ponds",eats:"host",
      pop:{base:76,growth:0.214,carrying:1036,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.02,health:-0.01},
      desc:"A symbiont of the lotus ponds; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1725",name:"Frogdune of Aurora Tundra",role:"predator",biome:"aurora-tundra",eats:"herbivore",
      pop:{base:356,growth:0.194,carrying:1862,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.04,health:-0.12},
      desc:"A predator of the aurora tundra; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1726",name:"Newtkeeper of Spice Terraces",role:"seed-disperser",biome:"spice-terraces",eats:"plant",
      pop:{base:211,growth:0.08,carrying:557,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.23,health:0.04},
      desc:"A seed-disperser of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1727",name:"Minnowweaver of Glass Beach",role:"fungus",biome:"glass-beach",eats:"detritus",
      pop:{base:104,growth:0.061,carrying:1578,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.32,health:0.21},
      desc:"A fungus of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1728",name:"Crabdancer of Mosswood",role:"decomposer",biome:"mosswood",eats:"detritus",
      pop:{base:149,growth:0.136,carrying:2037,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.06,health:0.23},
      desc:"A decomposer of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1729",name:"Shrimpsinger of Ember Dunes",role:"herbivore",biome:"ember-dunes",eats:"plant",
      pop:{base:33,growth:0.096,carrying:1184,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.2,health:-0.12},
      desc:"A herbivore of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1730",name:"Voleburrower of Frostmere",role:"scavenger",biome:"frostmere",eats:"detritus",
      pop:{base:350,growth:0.151,carrying:1789,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.34,health:0.13},
      desc:"A scavenger of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1731",name:"Shrewgrazer of Coral Shallows",role:"symbiont",biome:"coral-shallows",eats:"host",
      pop:{base:173,growth:0.184,carrying:1776,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.35,health:-0.0},
      desc:"A symbiont of the coral shallows; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1732",name:"Sparrowhunter of Sky Isles",role:"predator",biome:"sky-isles",eats:"herbivore",
      pop:{base:404,growth:0.316,carrying:352,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.24,health:-0.03},
      desc:"A predator of the sky isles; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1733",name:"Finchdrifter of Obsidian Caves",role:"seed-disperser",biome:"obsidian-caves",eats:"plant",
      pop:{base:293,growth:0.292,carrying:231,seasonPeak:"summer"},
      effect:{food:0.39,mood:-0.03,health:0.17},
      desc:"A seed-disperser of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1734",name:"Heronbloom of Golden Steppe",role:"fungus",biome:"golden-steppe",eats:"detritus",
      pop:{base:330,growth:0.295,carrying:2057,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.17,health:-0.06},
      desc:"A fungus of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1735",name:"Owlcap of Mistfen",role:"pollinator",biome:"mistfen",eats:"plant",
      pop:{base:394,growth:0.224,carrying:1957,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.09,health:0.21},
      desc:"A pollinator of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1736",name:"Foxfrond of Crystal Grove",role:"plant",biome:"crystal-grove",eats:"sunlight",
      pop:{base:383,growth:0.241,carrying:1415,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.29,health:-0.05},
      desc:"A plant of the crystal grove; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1737",name:"Badgerroot of Tidal Flats",role:"aquatic",biome:"tidal-flats",eats:"plankton",
      pop:{base:352,growth:0.044,carrying:352,seasonPeak:"summer"},
      effect:{food:-0.03,mood:0.39,health:0.22},
      desc:"A aquatic of the tidal flats; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1738",name:"Ottershell of Ashen Caldera",role:"decomposer",biome:"ashen-caldera",eats:"detritus",
      pop:{base:268,growth:0.165,carrying:1390,seasonPeak:"autumn"},
      effect:{food:0.43,mood:0.23,health:-0.14},
      desc:"A decomposer of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1739",name:"Molewing of Verdant Canopy",role:"herbivore",biome:"verdant-canopy",eats:"plant",
      pop:{base:248,growth:0.046,carrying:1379,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.31,health:0.19},
      desc:"A herbivore of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1740",name:"Batfin of Moonlit Meadow",role:"scavenger",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:300,growth:0.127,carrying:1460,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.27,health:0.04},
      desc:"A scavenger of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1741",name:"Spidertail of Salt Pans",role:"symbiont",biome:"salt-pans",eats:"host",
      pop:{base:316,growth:0.101,carrying:133,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.37,health:-0.02},
      desc:"A symbiont of the salt pans; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1742",name:"Wormhorn of Bamboo Hollow",role:"predator",biome:"bamboo-hollow",eats:"herbivore",
      pop:{base:38,growth:0.057,carrying:1484,seasonPeak:"autumn"},
      effect:{food:0.01,mood:-0.07,health:0.01},
      desc:"A predator of the bamboo hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1743",name:"Mushroomcrest of Glacier Shelf",role:"seed-disperser",biome:"glacier-shelf",eats:"plant",
      pop:{base:56,growth:0.086,carrying:1382,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.28,health:0.04},
      desc:"A seed-disperser of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1744",name:"Trufflemane of Savanna Bloom",role:"fungus",biome:"savanna-bloom",eats:"detritus",
      pop:{base:226,growth:0.255,carrying:1195,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.17,health:-0.11},
      desc:"A fungus of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1745",name:"Slime-moldpaw of Deep Reef",role:"pollinator",biome:"deep-reef",eats:"plant",
      pop:{base:138,growth:0.2,carrying:1822,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.3,health:0.21},
      desc:"A pollinator of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1746",name:"Moss-pigleteye of Pine Highlands",role:"plant",biome:"pine-highlands",eats:"sunlight",
      pop:{base:72,growth:0.212,carrying:673,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.28,health:0.06},
      desc:"A plant of the pine highlands; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1747",name:"Planktonsong of River Delta",role:"aquatic",biome:"river-delta",eats:"plankton",
      pop:{base:334,growth:0.186,carrying:1403,seasonPeak:"winter"},
      effect:{food:0.08,mood:-0.09,health:-0.03},
      desc:"A aquatic of the river delta; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1748",name:"Jellydream of Fungal Hollow",role:"decomposer",biome:"fungal-hollow",eats:"detritus",
      pop:{base:350,growth:0.139,carrying:1136,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.22,health:-0.09},
      desc:"A decomposer of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1749",name:"Starfishspark of Storm Coast",role:"herbivore",biome:"storm-coast",eats:"plant",
      pop:{base:241,growth:0.19,carrying:481,seasonPeak:"summer"},
      effect:{food:0.25,mood:-0.06,health:-0.1},
      desc:"A herbivore of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1750",name:"Mosslight of Sunken Garden",role:"scavenger",biome:"sunken-garden",eats:"detritus",
      pop:{base:366,growth:0.037,carrying:1887,seasonPeak:"autumn"},
      effect:{food:0.27,mood:-0.07,health:-0.01},
      desc:"A scavenger of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1751",name:"Ferntide of Amber Desert",role:"symbiont",biome:"amber-desert",eats:"host",
      pop:{base:341,growth:0.31,carrying:1117,seasonPeak:"winter"},
      effect:{food:0.36,mood:0.04,health:-0.04},
      desc:"A symbiont of the amber desert; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1752",name:"Reedstone of Twilight Marsh",role:"predator",biome:"twilight-marsh",eats:"herbivore",
      pop:{base:272,growth:0.027,carrying:1352,seasonPeak:"spring"},
      effect:{food:0.17,mood:-0.02,health:0.07},
      desc:"A predator of the twilight marsh; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1753",name:"Thistleleaf of Wind Carved Canyon",role:"seed-disperser",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:165,growth:0.14,carrying:1315,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.17,health:-0.12},
      desc:"A seed-disperser of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1754",name:"Cloverseed of Pearl Lagoon",role:"fungus",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:414,growth:0.033,carrying:1995,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.15,health:-0.05},
      desc:"A fungus of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1755",name:"Bramblespore of Ironwood Forest",role:"pollinator",biome:"ironwood-forest",eats:"plant",
      pop:{base:158,growth:0.245,carrying:290,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.11,health:0.06},
      desc:"A pollinator of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1756",name:"Willowweb of Cloud Orchard",role:"plant",biome:"cloud-orchard",eats:"sunlight",
      pop:{base:366,growth:0.32,carrying:1639,seasonPeak:"spring"},
      effect:{food:0.49,mood:0.35,health:0.19},
      desc:"A plant of the cloud orchard; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1757",name:"Aldernest of Echoing Grotto",role:"aquatic",biome:"echoing-grotto",eats:"plankton",
      pop:{base:171,growth:0.139,carrying:321,seasonPeak:"summer"},
      effect:{food:-0.06,mood:0.36,health:0.22},
      desc:"A aquatic of the echoing grotto; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1758",name:"Birchden of Firefly Vale",role:"decomposer",biome:"firefly-vale",eats:"detritus",
      pop:{base:52,growth:0.314,carrying:1576,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.06,health:0.04},
      desc:"A decomposer of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1759",name:"Juniperpool of Basalt Columns",role:"herbivore",biome:"basalt-columns",eats:"plant",
      pop:{base:131,growth:0.259,carrying:687,seasonPeak:"winter"},
      effect:{food:0.5,mood:0.14,health:0.14},
      desc:"A herbivore of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1760",name:"Heathergrove of Lotus Ponds",role:"scavenger",biome:"lotus-ponds",eats:"detritus",
      pop:{base:351,growth:0.27,carrying:738,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.1,health:-0.06},
      desc:"A scavenger of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1761",name:"Sedgemarsh of Aurora Tundra",role:"symbiont",biome:"aurora-tundra",eats:"host",
      pop:{base:144,growth:0.298,carrying:1519,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.09,health:0.15},
      desc:"A symbiont of the aurora tundra; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1762",name:"Lichencliff of Spice Terraces",role:"predator",biome:"spice-terraces",eats:"herbivore",
      pop:{base:184,growth:0.218,carrying:1767,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.38,health:0.14},
      desc:"A predator of the spice terraces; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1763",name:"Algaereef of Glass Beach",role:"seed-disperser",biome:"glass-beach",eats:"plant",
      pop:{base:313,growth:0.045,carrying:652,seasonPeak:"winter"},
      effect:{food:-0.08,mood:0.31,health:0.1},
      desc:"A seed-disperser of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1764",name:"Kelpdune of Mosswood",role:"aquatic",biome:"mosswood",eats:"plankton",
      pop:{base:180,growth:0.036,carrying:470,seasonPeak:"spring"},
      effect:{food:0.24,mood:-0.04,health:0.13},
      desc:"A aquatic of the mosswood; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1765",name:"Coralkeeper of Ember Dunes",role:"decomposer",biome:"ember-dunes",eats:"detritus",
      pop:{base:411,growth:0.309,carrying:432,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.26,health:0.1},
      desc:"A decomposer of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1766",name:"Anemoneweaver of Frostmere",role:"herbivore",biome:"frostmere",eats:"plant",
      pop:{base:405,growth:0.277,carrying:1991,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.35,health:0.1},
      desc:"A herbivore of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1767",name:"Barnacledancer of Coral Shallows",role:"scavenger",biome:"coral-shallows",eats:"detritus",
      pop:{base:294,growth:0.069,carrying:524,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.09,health:0.14},
      desc:"A scavenger of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1768",name:"Musselsinger of Sky Isles",role:"symbiont",biome:"sky-isles",eats:"host",
      pop:{base:230,growth:0.074,carrying:1922,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.1,health:0.06},
      desc:"A symbiont of the sky isles; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1769",name:"Snailburrower of Obsidian Caves",role:"predator",biome:"obsidian-caves",eats:"herbivore",
      pop:{base:92,growth:0.268,carrying:1551,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.09,health:0.04},
      desc:"A predator of the obsidian caves; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1770",name:"Beetlegrazer of Golden Steppe",role:"seed-disperser",biome:"golden-steppe",eats:"plant",
      pop:{base:324,growth:0.313,carrying:1550,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:-0.04,health:0.15},
      desc:"A seed-disperser of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1771",name:"Anthunter of Mistfen",role:"fungus",biome:"mistfen",eats:"detritus",
      pop:{base:248,growth:0.121,carrying:1247,seasonPeak:"winter"},
      effect:{food:0.36,mood:-0.06,health:-0.1},
      desc:"A fungus of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1772",name:"Beedrifter of Crystal Grove",role:"pollinator",biome:"crystal-grove",eats:"plant",
      pop:{base:178,growth:0.12,carrying:1455,seasonPeak:"spring"},
      effect:{food:0.16,mood:-0.02,health:-0.14},
      desc:"A pollinator of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1773",name:"Mothbloom of Tidal Flats",role:"plant",biome:"tidal-flats",eats:"sunlight",
      pop:{base:355,growth:0.2,carrying:1317,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.34,health:0.21},
      desc:"A plant of the tidal flats; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1774",name:"Dragonflycap of Ashen Caldera",role:"aquatic",biome:"ashen-caldera",eats:"plankton",
      pop:{base:284,growth:0.303,carrying:595,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.16,health:-0.04},
      desc:"A aquatic of the ashen caldera; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1775",name:"Frogfrond of Verdant Canopy",role:"decomposer",biome:"verdant-canopy",eats:"detritus",
      pop:{base:411,growth:0.177,carrying:776,seasonPeak:"winter"},
      effect:{food:0.08,mood:-0.01,health:-0.07},
      desc:"A decomposer of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1776",name:"Newtroot of Moonlit Meadow",role:"herbivore",biome:"moonlit-meadow",eats:"plant",
      pop:{base:383,growth:0.26,carrying:1178,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.22,health:-0.03},
      desc:"A herbivore of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1777",name:"Minnowshell of Salt Pans",role:"scavenger",biome:"salt-pans",eats:"detritus",
      pop:{base:80,growth:0.12,carrying:1319,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.22,health:0.24},
      desc:"A scavenger of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1778",name:"Crabwing of Bamboo Hollow",role:"symbiont",biome:"bamboo-hollow",eats:"host",
      pop:{base:218,growth:0.064,carrying:240,seasonPeak:"autumn"},
      effect:{food:0.45,mood:-0.02,health:0.06},
      desc:"A symbiont of the bamboo hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1779",name:"Shrimpfin of Glacier Shelf",role:"predator",biome:"glacier-shelf",eats:"herbivore",
      pop:{base:180,growth:0.101,carrying:1247,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.18,health:-0.07},
      desc:"A predator of the glacier shelf; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1780",name:"Voletail of Savanna Bloom",role:"seed-disperser",biome:"savanna-bloom",eats:"plant",
      pop:{base:215,growth:0.078,carrying:471,seasonPeak:"spring"},
      effect:{food:0.11,mood:0.14,health:-0.07},
      desc:"A seed-disperser of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1781",name:"Shrewhorn of Deep Reef",role:"fungus",biome:"deep-reef",eats:"detritus",
      pop:{base:21,growth:0.134,carrying:633,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.26,health:0.12},
      desc:"A fungus of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1782",name:"Sparrowcrest of Pine Highlands",role:"pollinator",biome:"pine-highlands",eats:"plant",
      pop:{base:90,growth:0.055,carrying:2035,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.17,health:-0.02},
      desc:"A pollinator of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1783",name:"Finchmane of River Delta",role:"plant",biome:"river-delta",eats:"sunlight",
      pop:{base:343,growth:0.258,carrying:304,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.22,health:0.21},
      desc:"A plant of the river delta; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1784",name:"Heronpaw of Fungal Hollow",role:"aquatic",biome:"fungal-hollow",eats:"plankton",
      pop:{base:155,growth:0.027,carrying:1317,seasonPeak:"spring"},
      effect:{food:-0.04,mood:0.28,health:-0.07},
      desc:"A aquatic of the fungal hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1785",name:"Owleye of Storm Coast",role:"decomposer",biome:"storm-coast",eats:"detritus",
      pop:{base:265,growth:0.314,carrying:890,seasonPeak:"summer"},
      effect:{food:-0.04,mood:-0.01,health:0.22},
      desc:"A decomposer of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1786",name:"Foxsong of Sunken Garden",role:"herbivore",biome:"sunken-garden",eats:"plant",
      pop:{base:275,growth:0.054,carrying:989,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.35,health:0.02},
      desc:"A herbivore of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1787",name:"Badgerdream of Amber Desert",role:"scavenger",biome:"amber-desert",eats:"detritus",
      pop:{base:253,growth:0.081,carrying:328,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.04,health:0.17},
      desc:"A scavenger of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1788",name:"Otterspark of Twilight Marsh",role:"symbiont",biome:"twilight-marsh",eats:"host",
      pop:{base:240,growth:0.104,carrying:639,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.15,health:0.13},
      desc:"A symbiont of the twilight marsh; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1789",name:"Moleshade of Wind Carved Canyon",role:"predator",biome:"wind-carved-canyon",eats:"herbivore",
      pop:{base:357,growth:0.24,carrying:1868,seasonPeak:"summer"},
      effect:{food:0.15,mood:-0.03,health:0.23},
      desc:"A predator of the wind carved canyon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1790",name:"Batlight of Pearl Lagoon",role:"seed-disperser",biome:"pearl-lagoon",eats:"plant",
      pop:{base:375,growth:0.312,carrying:1507,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.36,health:-0.06},
      desc:"A seed-disperser of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1791",name:"Spidertide of Ironwood Forest",role:"fungus",biome:"ironwood-forest",eats:"detritus",
      pop:{base:42,growth:0.314,carrying:2003,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.38,health:0.06},
      desc:"A fungus of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1792",name:"Wormstone of Cloud Orchard",role:"pollinator",biome:"cloud-orchard",eats:"plant",
      pop:{base:269,growth:0.222,carrying:981,seasonPeak:"spring"},
      effect:{food:0.39,mood:0.14,health:-0.1},
      desc:"A pollinator of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1793",name:"Mushroomleaf of Echoing Grotto",role:"plant",biome:"echoing-grotto",eats:"sunlight",
      pop:{base:139,growth:0.144,carrying:494,seasonPeak:"summer"},
      effect:{food:-0.05,mood:-0.08,health:0.17},
      desc:"A plant of the echoing grotto; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1794",name:"Truffleseed of Firefly Vale",role:"aquatic",biome:"firefly-vale",eats:"plankton",
      pop:{base:183,growth:0.119,carrying:187,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.4,health:0.16},
      desc:"A aquatic of the firefly vale; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1795",name:"Slime-moldspore of Basalt Columns",role:"decomposer",biome:"basalt-columns",eats:"detritus",
      pop:{base:368,growth:0.158,carrying:1370,seasonPeak:"winter"},
      effect:{food:0.37,mood:-0.0,health:-0.06},
      desc:"A decomposer of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1796",name:"Moss-pigletweb of Lotus Ponds",role:"herbivore",biome:"lotus-ponds",eats:"plant",
      pop:{base:118,growth:0.211,carrying:1443,seasonPeak:"spring"},
      effect:{food:0.44,mood:0.21,health:0.13},
      desc:"A herbivore of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1797",name:"Planktonnest of Aurora Tundra",role:"scavenger",biome:"aurora-tundra",eats:"detritus",
      pop:{base:416,growth:0.306,carrying:718,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.14,health:0.01},
      desc:"A scavenger of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1798",name:"Jellyden of Spice Terraces",role:"symbiont",biome:"spice-terraces",eats:"host",
      pop:{base:252,growth:0.216,carrying:1792,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.19,health:-0.06},
      desc:"A symbiont of the spice terraces; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1799",name:"Starfishpool of Glass Beach",role:"predator",biome:"glass-beach",eats:"herbivore",
      pop:{base:33,growth:0.098,carrying:1387,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.09,health:-0.1},
      desc:"A predator of the glass beach; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1800",name:"Mossmarsh of Mosswood",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:351,growth:0.213,carrying:1948,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.29,health:0.15},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1801",name:"Ferncliff of Ember Dunes",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:130,growth:0.225,carrying:627,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.2,health:-0.14},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1802",name:"Reedreef of Frostmere",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:382,growth:0.023,carrying:1923,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.36,health:0.16},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1803",name:"Thistledune of Coral Shallows",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:339,growth:0.208,carrying:736,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.29,health:0.05},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1804",name:"Cloverkeeper of Sky Isles",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:411,growth:0.301,carrying:911,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.04,health:-0.06},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1805",name:"Brambleweaver of Obsidian Caves",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:241,growth:0.087,carrying:1767,seasonPeak:"summer"},
      effect:{food:0.04,mood:0.3,health:-0.02},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1806",name:"Willowdancer of Golden Steppe",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:159,growth:0.2,carrying:850,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.06,health:0.22},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1807",name:"Aldersinger of Mistfen",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:217,growth:0.101,carrying:812,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.06,health:0.18},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1808",name:"Birchburrower of Crystal Grove",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:255,growth:0.266,carrying:453,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.0,health:0.23},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1809",name:"Junipergrazer of Tidal Flats",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:362,growth:0.191,carrying:447,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.08,health:-0.09},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1810",name:"Heatherhunter of Ashen Caldera",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:315,growth:0.25,carrying:409,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.11,health:-0.09},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1811",name:"Sedgedrifter of Verdant Canopy",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:350,growth:0.216,carrying:1202,seasonPeak:"winter"},
      effect:{food:0.33,mood:-0.09,health:0.18},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1812",name:"Lichenbloom of Moonlit Meadow",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:125,growth:0.099,carrying:774,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.21,health:0.24},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1813",name:"Algaecap of Salt Pans",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:61,growth:0.137,carrying:1483,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.08,health:0.19},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1814",name:"Kelpfrond of Bamboo Hollow",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:345,growth:0.195,carrying:779,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.21,health:-0.13},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1815",name:"Coralroot of Glacier Shelf",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:224,growth:0.264,carrying:2068,seasonPeak:"winter"},
      effect:{food:0.28,mood:0.3,health:-0.0},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1816",name:"Anemoneshell of Savanna Bloom",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:334,growth:0.208,carrying:428,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.14,health:0.04},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1817",name:"Barnaclewing of Deep Reef",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:65,growth:0.27,carrying:1553,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.26,health:-0.02},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1818",name:"Musselfin of Pine Highlands",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:125,growth:0.179,carrying:648,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.21,health:0.06},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1819",name:"Snailtail of River Delta",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:317,growth:0.049,carrying:1085,seasonPeak:"winter"},
      effect:{food:0.19,mood:-0.06,health:0.14},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1820",name:"Beetlehorn of Fungal Hollow",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:109,growth:0.073,carrying:1854,seasonPeak:"spring"},
      effect:{food:0.43,mood:0.2,health:0.19},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1821",name:"Antcrest of Storm Coast",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:204,growth:0.039,carrying:1581,seasonPeak:"summer"},
      effect:{food:-0.09,mood:0.12,health:-0.05},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1822",name:"Beemane of Sunken Garden",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:400,growth:0.049,carrying:200,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:-0.08,health:-0.04},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1823",name:"Mothpaw of Amber Desert",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:298,growth:0.279,carrying:731,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.38,health:-0.03},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1824",name:"Dragonflyeye of Twilight Marsh",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:387,growth:0.215,carrying:579,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.27,health:0.15},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1825",name:"Frogsong of Wind Carved Canyon",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:314,growth:0.3,carrying:2017,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.29,health:0.16},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1826",name:"Newtdream of Pearl Lagoon",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:250,growth:0.081,carrying:1940,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.25,health:-0.09},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1827",name:"Minnowspark of Ironwood Forest",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:291,growth:0.151,carrying:917,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.12,health:0.15},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1828",name:"Crabshade of Cloud Orchard",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:371,growth:0.233,carrying:1120,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.01,health:-0.12},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1829",name:"Shrimplight of Echoing Grotto",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:152,growth:0.137,carrying:1837,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.31,health:0.23},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1830",name:"Voletide of Firefly Vale",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:331,growth:0.203,carrying:764,seasonPeak:"autumn"},
      effect:{food:0.39,mood:0.03,health:0.11},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1831",name:"Shrewstone of Basalt Columns",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:134,growth:0.102,carrying:274,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.01,health:0.17},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1832",name:"Sparrowleaf of Lotus Ponds",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:59,growth:0.14,carrying:2006,seasonPeak:"spring"},
      effect:{food:0.3,mood:0.19,health:-0.01},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1833",name:"Finchseed of Aurora Tundra",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:145,growth:0.144,carrying:1349,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.13,health:0.25},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1834",name:"Heronspore of Spice Terraces",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:66,growth:0.041,carrying:2063,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.27,health:-0.03},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1835",name:"Owlweb of Glass Beach",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:62,growth:0.119,carrying:1469,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.07,health:-0.09},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1836",name:"Foxnest of Mosswood",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:171,growth:0.287,carrying:277,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.1,health:-0.06},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1837",name:"Badgerden of Ember Dunes",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:206,growth:0.243,carrying:190,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.34,health:0.22},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1838",name:"Otterpool of Frostmere",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:107,growth:0.085,carrying:1719,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.38,health:-0.09},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1839",name:"Molegrove of Coral Shallows",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:98,growth:0.025,carrying:559,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.17,health:-0.12},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1840",name:"Batmarsh of Sky Isles",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:84,growth:0.047,carrying:2077,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.34,health:-0.08},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1841",name:"Spidercliff of Obsidian Caves",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:220,growth:0.149,carrying:606,seasonPeak:"summer"},
      effect:{food:0.06,mood:-0.09,health:0.1},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1842",name:"Wormreef of Golden Steppe",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:113,growth:0.295,carrying:1089,seasonPeak:"autumn"},
      effect:{food:0.17,mood:0.28,health:0.18},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1843",name:"Mushroomdune of Mistfen",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:179,growth:0.243,carrying:1382,seasonPeak:"winter"},
      effect:{food:0.23,mood:-0.09,health:-0.11},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1844",name:"Trufflekeeper of Crystal Grove",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:45,growth:0.08,carrying:1038,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.23,health:0.09},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1845",name:"Slime-moldweaver of Tidal Flats",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:400,growth:0.145,carrying:2027,seasonPeak:"summer"},
      effect:{food:0.1,mood:-0.04,health:0.0},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1846",name:"Moss-pigletdancer of Ashen Caldera",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:141,growth:0.272,carrying:1737,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.07,health:0.03},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1847",name:"Planktonsinger of Verdant Canopy",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:343,growth:0.285,carrying:1181,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.08,health:-0.06},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1848",name:"Jellyburrower of Moonlit Meadow",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:218,growth:0.32,carrying:269,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.27,health:0.08},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1849",name:"Starfishgrazer of Salt Pans",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:365,growth:0.096,carrying:849,seasonPeak:"summer"},
      effect:{food:0.27,mood:-0.09,health:0.14},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1850",name:"Mossdrifter of Bamboo Hollow",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:20,growth:0.118,carrying:1925,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.4,health:0.09},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1851",name:"Fernbloom of Glacier Shelf",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:267,growth:0.183,carrying:660,seasonPeak:"winter"},
      effect:{food:0.3,mood:-0.02,health:-0.08},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1852",name:"Reedcap of Savanna Bloom",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:323,growth:0.151,carrying:2018,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.25,health:0.17},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1853",name:"Thistlefrond of Deep Reef",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:364,growth:0.276,carrying:178,seasonPeak:"summer"},
      effect:{food:-0.04,mood:-0.09,health:0.0},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1854",name:"Cloverroot of Pine Highlands",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:48,growth:0.044,carrying:1965,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.32,health:0.11},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1855",name:"Brambleshell of River Delta",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:135,growth:0.111,carrying:1931,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.35,health:0.23},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1856",name:"Willowwing of Fungal Hollow",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:295,growth:0.234,carrying:765,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.09,health:-0.15},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1857",name:"Alderfin of Storm Coast",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:399,growth:0.119,carrying:1026,seasonPeak:"summer"},
      effect:{food:0.44,mood:0.0,health:-0.05},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1858",name:"Birchtail of Sunken Garden",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:231,growth:0.083,carrying:201,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.38,health:0.09},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1859",name:"Juniperhorn of Amber Desert",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:189,growth:0.183,carrying:793,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.38,health:0.17},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1860",name:"Heathercrest of Twilight Marsh",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:161,growth:0.042,carrying:1677,seasonPeak:"spring"},
      effect:{food:0.31,mood:-0.03,health:0.19},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1861",name:"Sedgemane of Wind Carved Canyon",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:152,growth:0.214,carrying:114,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.32,health:0.07},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1862",name:"Lichenpaw of Pearl Lagoon",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:77,growth:0.16,carrying:1737,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.3,health:0.21},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1863",name:"Algaeeye of Ironwood Forest",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:167,growth:0.219,carrying:2078,seasonPeak:"winter"},
      effect:{food:0.27,mood:-0.01,health:0.18},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1864",name:"Kelpsong of Cloud Orchard",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:188,growth:0.277,carrying:129,seasonPeak:"spring"},
      effect:{food:0.04,mood:0.26,health:-0.13},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1865",name:"Coraldream of Echoing Grotto",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:123,growth:0.07,carrying:1595,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.26,health:0.07},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1866",name:"Anemonespark of Firefly Vale",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:337,growth:0.283,carrying:1630,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.36,health:0.17},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1867",name:"Barnacleshade of Basalt Columns",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:117,growth:0.239,carrying:2085,seasonPeak:"winter"},
      effect:{food:0.49,mood:0.19,health:0.03},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1868",name:"Mussellight of Lotus Ponds",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:169,growth:0.062,carrying:491,seasonPeak:"spring"},
      effect:{food:0.16,mood:-0.08,health:-0.01},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1869",name:"Snailtide of Aurora Tundra",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:298,growth:0.082,carrying:279,seasonPeak:"summer"},
      effect:{food:0.24,mood:-0.05,health:0.18},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1870",name:"Beetlestone of Spice Terraces",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:313,growth:0.18,carrying:2067,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.09,health:0.06},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1871",name:"Antleaf of Glass Beach",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:404,growth:0.06,carrying:422,seasonPeak:"winter"},
      effect:{food:-0.06,mood:0.04,health:-0.09},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1872",name:"Beeseed of Mosswood",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:103,growth:0.17,carrying:603,seasonPeak:"spring"},
      effect:{food:-0.1,mood:0.3,health:-0.11},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1873",name:"Mothspore of Ember Dunes",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:401,growth:0.179,carrying:1339,seasonPeak:"summer"},
      effect:{food:-0.09,mood:-0.03,health:-0.03},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1874",name:"Dragonflyweb of Frostmere",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:127,growth:0.234,carrying:545,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.07,health:0.16},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1875",name:"Frognest of Coral Shallows",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:133,growth:0.119,carrying:1982,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.08,health:0.14},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1876",name:"Newtden of Sky Isles",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:155,growth:0.058,carrying:688,seasonPeak:"spring"},
      effect:{food:-0.0,mood:-0.09,health:0.09},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1877",name:"Minnowpool of Obsidian Caves",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:278,growth:0.08,carrying:853,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.08,health:-0.07},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1878",name:"Crabgrove of Golden Steppe",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:206,growth:0.162,carrying:1638,seasonPeak:"autumn"},
      effect:{food:0.41,mood:-0.04,health:0.01},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1879",name:"Shrimpmarsh of Mistfen",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:324,growth:0.092,carrying:2029,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.36,health:-0.14},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1880",name:"Volecliff of Crystal Grove",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:252,growth:0.149,carrying:574,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.08,health:0.06},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1881",name:"Shrewreef of Tidal Flats",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:387,growth:0.071,carrying:203,seasonPeak:"summer"},
      effect:{food:0.2,mood:0.32,health:0.11},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1882",name:"Sparrowdune of Ashen Caldera",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:358,growth:0.271,carrying:1569,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.37,health:0.14},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1883",name:"Finchkeeper of Verdant Canopy",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:245,growth:0.155,carrying:265,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.21,health:-0.02},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1884",name:"Heronweaver of Moonlit Meadow",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:304,growth:0.093,carrying:674,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.05,health:-0.05},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1885",name:"Owldancer of Salt Pans",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:358,growth:0.164,carrying:1087,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.31,health:-0.09},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1886",name:"Foxsinger of Bamboo Hollow",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:72,growth:0.24,carrying:843,seasonPeak:"autumn"},
      effect:{food:0.33,mood:-0.01,health:0.08},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1887",name:"Badgerburrower of Glacier Shelf",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:40,growth:0.167,carrying:207,seasonPeak:"winter"},
      effect:{food:0.36,mood:0.15,health:0.1},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1888",name:"Ottergrazer of Savanna Bloom",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:289,growth:0.12,carrying:716,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.36,health:-0.07},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1889",name:"Molehunter of Deep Reef",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:413,growth:0.276,carrying:1400,seasonPeak:"summer"},
      effect:{food:0.12,mood:-0.07,health:-0.0},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1890",name:"Batdrifter of Pine Highlands",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:177,growth:0.175,carrying:1988,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.35,health:0.2},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1891",name:"Spiderbloom of River Delta",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:156,growth:0.226,carrying:942,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.23,health:-0.04},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1892",name:"Wormcap of Fungal Hollow",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:268,growth:0.176,carrying:119,seasonPeak:"spring"},
      effect:{food:0.05,mood:-0.01,health:0.16},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1893",name:"Mushroomfrond of Storm Coast",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:39,growth:0.132,carrying:977,seasonPeak:"summer"},
      effect:{food:0.03,mood:-0.06,health:-0.15},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1894",name:"Truffleroot of Sunken Garden",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:34,growth:0.131,carrying:404,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.01,health:-0.07},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1895",name:"Slime-moldshell of Amber Desert",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:154,growth:0.08,carrying:1858,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.2,health:0.2},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1896",name:"Moss-pigletwing of Twilight Marsh",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:389,growth:0.254,carrying:2021,seasonPeak:"spring"},
      effect:{food:0.39,mood:0.38,health:-0.01},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1897",name:"Planktonfin of Wind Carved Canyon",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:369,growth:0.082,carrying:1625,seasonPeak:"summer"},
      effect:{food:0.24,mood:-0.09,health:0.14},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1898",name:"Jellytail of Pearl Lagoon",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:51,growth:0.027,carrying:1975,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.32,health:0.14},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1899",name:"Starfishhorn of Ironwood Forest",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:353,growth:0.032,carrying:194,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.24,health:0.19},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1900",name:"Mossmane of Cloud Orchard",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:242,growth:0.196,carrying:603,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.38,health:0.24},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1901",name:"Fernpaw of Echoing Grotto",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:133,growth:0.103,carrying:1869,seasonPeak:"summer"},
      effect:{food:-0.03,mood:-0.09,health:-0.09},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1902",name:"Reedeye of Firefly Vale",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:123,growth:0.294,carrying:1525,seasonPeak:"autumn"},
      effect:{food:0.18,mood:-0.09,health:0.02},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1903",name:"Thistlesong of Basalt Columns",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:155,growth:0.275,carrying:582,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.07,health:-0.06},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1904",name:"Cloverdream of Lotus Ponds",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:66,growth:0.027,carrying:1253,seasonPeak:"spring"},
      effect:{food:0.04,mood:0.26,health:0.22},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1905",name:"Bramblespark of Aurora Tundra",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:206,growth:0.095,carrying:1374,seasonPeak:"summer"},
      effect:{food:0.25,mood:0.07,health:0.21},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1906",name:"Willowshade of Spice Terraces",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:283,growth:0.3,carrying:1682,seasonPeak:"autumn"},
      effect:{food:0.39,mood:0.05,health:0.15},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1907",name:"Alderlight of Glass Beach",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:334,growth:0.082,carrying:1556,seasonPeak:"winter"},
      effect:{food:0.35,mood:-0.09,health:-0.07},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1908",name:"Birchtide of Mosswood",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:382,growth:0.226,carrying:1948,seasonPeak:"spring"},
      effect:{food:0.43,mood:0.34,health:0.02},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1909",name:"Juniperstone of Ember Dunes",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:410,growth:0.144,carrying:407,seasonPeak:"summer"},
      effect:{food:0.15,mood:0.05,health:-0.09},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1910",name:"Heatherleaf of Frostmere",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:299,growth:0.299,carrying:309,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.1,health:-0.01},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1911",name:"Sedgeseed of Coral Shallows",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:182,growth:0.245,carrying:1604,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.39,health:0.16},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1912",name:"Lichenspore of Sky Isles",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:134,growth:0.139,carrying:1239,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.04,health:-0.02},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1913",name:"Algaeweb of Obsidian Caves",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:323,growth:0.057,carrying:1441,seasonPeak:"summer"},
      effect:{food:0.36,mood:-0.07,health:-0.07},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1914",name:"Kelpnest of Golden Steppe",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:393,growth:0.155,carrying:822,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.13,health:0.18},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1915",name:"Coralden of Mistfen",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:213,growth:0.211,carrying:567,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.33,health:-0.11},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1916",name:"Anemonepool of Crystal Grove",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:169,growth:0.159,carrying:539,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.39,health:0.13},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1917",name:"Barnaclegrove of Tidal Flats",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:399,growth:0.306,carrying:1855,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.06,health:0.21},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1918",name:"Musselmarsh of Ashen Caldera",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:396,growth:0.166,carrying:535,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.26,health:-0.12},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1919",name:"Snailcliff of Verdant Canopy",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:228,growth:0.276,carrying:1071,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.09,health:0.02},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1920",name:"Beetlereef of Moonlit Meadow",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:280,growth:0.15,carrying:699,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.08,health:-0.03},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1921",name:"Antdune of Salt Pans",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:153,growth:0.307,carrying:1733,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.24,health:0.09},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1922",name:"Beekeeper of Bamboo Hollow",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:158,growth:0.254,carrying:1829,seasonPeak:"autumn"},
      effect:{food:0.4,mood:-0.05,health:0.11},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1923",name:"Mothweaver of Glacier Shelf",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:392,growth:0.199,carrying:1769,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.31,health:0.01},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1924",name:"Dragonflydancer of Savanna Bloom",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:373,growth:0.236,carrying:1135,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.14,health:0.09},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1925",name:"Frogsinger of Deep Reef",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:167,growth:0.088,carrying:1523,seasonPeak:"summer"},
      effect:{food:0.16,mood:-0.03,health:-0.02},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1926",name:"Newtburrower of Pine Highlands",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:143,growth:0.255,carrying:1966,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.22,health:0.06},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1927",name:"Minnowgrazer of River Delta",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:240,growth:0.282,carrying:853,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.16,health:0.16},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1928",name:"Crabhunter of Fungal Hollow",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:263,growth:0.29,carrying:406,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.09,health:-0.04},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1929",name:"Shrimpdrifter of Storm Coast",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:163,growth:0.211,carrying:1041,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.14,health:-0.03},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1930",name:"Volebloom of Sunken Garden",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:142,growth:0.206,carrying:204,seasonPeak:"autumn"},
      effect:{food:0.43,mood:0.4,health:0.22},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1931",name:"Shrewcap of Amber Desert",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:408,growth:0.314,carrying:689,seasonPeak:"winter"},
      effect:{food:0.47,mood:-0.08,health:-0.05},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1932",name:"Sparrowfrond of Twilight Marsh",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:34,growth:0.221,carrying:1454,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.06,health:-0.02},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1933",name:"Finchroot of Wind Carved Canyon",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:127,growth:0.266,carrying:530,seasonPeak:"summer"},
      effect:{food:0.07,mood:0.02,health:0.0},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1934",name:"Heronshell of Pearl Lagoon",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:362,growth:0.128,carrying:1369,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.2,health:0.05},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1935",name:"Owlwing of Ironwood Forest",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:149,growth:0.253,carrying:872,seasonPeak:"winter"},
      effect:{food:-0.0,mood:0.22,health:0.04},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1936",name:"Foxfin of Cloud Orchard",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:283,growth:0.268,carrying:1602,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.08,health:-0.14},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1937",name:"Badgertail of Echoing Grotto",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:364,growth:0.144,carrying:987,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.1,health:0.18},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1938",name:"Otterhorn of Firefly Vale",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:271,growth:0.058,carrying:922,seasonPeak:"autumn"},
      effect:{food:0.19,mood:0.35,health:0.23},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1939",name:"Molecrest of Basalt Columns",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:202,growth:0.16,carrying:142,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.36,health:-0.12},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1940",name:"Batmane of Lotus Ponds",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:28,growth:0.122,carrying:1175,seasonPeak:"spring"},
      effect:{food:0.2,mood:0.19,health:-0.15},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1941",name:"Spiderpaw of Aurora Tundra",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:199,growth:0.137,carrying:791,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.06,health:-0.13},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1942",name:"Wormeye of Spice Terraces",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:81,growth:0.248,carrying:1425,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.27,health:0.24},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1943",name:"Mushroomsong of Glass Beach",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:261,growth:0.252,carrying:1527,seasonPeak:"winter"},
      effect:{food:-0.08,mood:0.38,health:0.11},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1944",name:"Truffledream of Mosswood",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:325,growth:0.203,carrying:904,seasonPeak:"spring"},
      effect:{food:0.07,mood:-0.04,health:-0.05},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1945",name:"Slime-moldspark of Ember Dunes",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:157,growth:0.3,carrying:827,seasonPeak:"summer"},
      effect:{food:0.45,mood:-0.06,health:-0.02},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1946",name:"Moss-pigletshade of Frostmere",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:264,growth:0.28,carrying:1715,seasonPeak:"autumn"},
      effect:{food:0.34,mood:0.17,health:-0.03},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1947",name:"Planktonlight of Coral Shallows",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:78,growth:0.105,carrying:353,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.05,health:0.16},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1948",name:"Jellytide of Sky Isles",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:181,growth:0.301,carrying:1298,seasonPeak:"spring"},
      effect:{food:0.49,mood:0.32,health:-0.14},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1949",name:"Starfishstone of Obsidian Caves",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:318,growth:0.073,carrying:1727,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.3,health:0.17},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1950",name:"Mossseed of Golden Steppe",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:143,growth:0.126,carrying:1003,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:-0.07,health:0.03},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1951",name:"Fernspore of Mistfen",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:377,growth:0.072,carrying:160,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.22,health:-0.02},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1952",name:"Reedweb of Crystal Grove",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:113,growth:0.095,carrying:855,seasonPeak:"spring"},
      effect:{food:0.23,mood:0.16,health:0.23},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1953",name:"Thistlenest of Tidal Flats",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:200,growth:0.131,carrying:2012,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.17,health:0.22},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1954",name:"Cloverden of Ashen Caldera",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:87,growth:0.034,carrying:1572,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.33,health:-0.02},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1955",name:"Bramblepool of Verdant Canopy",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:394,growth:0.19,carrying:1338,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.04,health:0.1},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1956",name:"Willowgrove of Moonlit Meadow",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:41,growth:0.246,carrying:602,seasonPeak:"spring"},
      effect:{food:0.05,mood:0.32,health:0.19},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1957",name:"Aldermarsh of Salt Pans",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:301,growth:0.193,carrying:658,seasonPeak:"summer"},
      effect:{food:0.32,mood:-0.1,health:0.18},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1958",name:"Birchcliff of Bamboo Hollow",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:147,growth:0.302,carrying:1043,seasonPeak:"autumn"},
      effect:{food:0.05,mood:0.08,health:0.11},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1959",name:"Juniperreef of Glacier Shelf",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:111,growth:0.157,carrying:1848,seasonPeak:"winter"},
      effect:{food:0.1,mood:0.34,health:-0.12},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1960",name:"Heatherdune of Savanna Bloom",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:158,growth:0.17,carrying:1355,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.33,health:0.08},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1961",name:"Sedgekeeper of Deep Reef",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:260,growth:0.088,carrying:1032,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.01,health:-0.12},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1962",name:"Lichenweaver of Pine Highlands",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:167,growth:0.213,carrying:183,seasonPeak:"autumn"},
      effect:{food:0.18,mood:-0.01,health:-0.1},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1963",name:"Algaedancer of River Delta",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:227,growth:0.095,carrying:1580,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.01,health:-0.02},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1964",name:"Kelpsinger of Fungal Hollow",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:319,growth:0.28,carrying:547,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.26,health:-0.02},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1965",name:"Coralburrower of Storm Coast",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:271,growth:0.215,carrying:921,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.29,health:0.23},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1966",name:"Anemonegrazer of Sunken Garden",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:90,growth:0.166,carrying:1299,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.34,health:-0.04},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1967",name:"Barnaclehunter of Amber Desert",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:234,growth:0.124,carrying:430,seasonPeak:"winter"},
      effect:{food:0.04,mood:-0.08,health:-0.09},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1968",name:"Musseldrifter of Twilight Marsh",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:259,growth:0.287,carrying:738,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.23,health:0.18},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1969",name:"Snailbloom of Wind Carved Canyon",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:197,growth:0.243,carrying:1568,seasonPeak:"summer"},
      effect:{food:0.5,mood:0.1,health:0.25},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1970",name:"Beetlecap of Pearl Lagoon",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:168,growth:0.308,carrying:1294,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.12,health:0.13},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1971",name:"Antfrond of Ironwood Forest",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:170,growth:0.176,carrying:1419,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.02,health:-0.05},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1972",name:"Beeroot of Cloud Orchard",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:82,growth:0.064,carrying:543,seasonPeak:"spring"},
      effect:{food:-0.03,mood:0.01,health:0.19},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1973",name:"Mothshell of Echoing Grotto",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:45,growth:0.115,carrying:1769,seasonPeak:"summer"},
      effect:{food:0.2,mood:0.18,health:0.14},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1974",name:"Dragonflywing of Firefly Vale",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:104,growth:0.023,carrying:284,seasonPeak:"autumn"},
      effect:{food:0.2,mood:-0.03,health:-0.04},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1975",name:"Frogfin of Basalt Columns",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:149,growth:0.281,carrying:751,seasonPeak:"winter"},
      effect:{food:0.19,mood:0.1,health:0.06},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1976",name:"Newttail of Lotus Ponds",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:36,growth:0.199,carrying:339,seasonPeak:"spring"},
      effect:{food:0.22,mood:-0.08,health:-0.01},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1977",name:"Minnowhorn of Aurora Tundra",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:342,growth:0.052,carrying:509,seasonPeak:"summer"},
      effect:{food:0.44,mood:-0.03,health:0.23},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1978",name:"Crabcrest of Spice Terraces",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:332,growth:0.185,carrying:546,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.26,health:-0.03},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1979",name:"Shrimpmane of Glass Beach",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:137,growth:0.317,carrying:1359,seasonPeak:"winter"},
      effect:{food:0.31,mood:-0.07,health:-0.01},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1980",name:"Volepaw of Mosswood",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:129,growth:0.21,carrying:1679,seasonPeak:"spring"},
      effect:{food:0.41,mood:0.32,health:0.15},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1981",name:"Shreweye of Ember Dunes",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:96,growth:0.251,carrying:384,seasonPeak:"summer"},
      effect:{food:0.39,mood:-0.02,health:-0.14},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1982",name:"Sparrowsong of Frostmere",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:308,growth:0.159,carrying:1938,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.28,health:0.11},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1983",name:"Finchdream of Coral Shallows",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:331,growth:0.027,carrying:361,seasonPeak:"winter"},
      effect:{food:0.26,mood:0.32,health:-0.06},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1984",name:"Heronspark of Sky Isles",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:234,growth:0.13,carrying:1960,seasonPeak:"spring"},
      effect:{food:0.32,mood:0.27,health:-0.12},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1985",name:"Owlshade of Obsidian Caves",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:410,growth:0.219,carrying:1981,seasonPeak:"summer"},
      effect:{food:0.12,mood:0.24,health:0.14},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1986",name:"Foxlight of Golden Steppe",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:146,growth:0.089,carrying:826,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:0.39,health:0.16},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1987",name:"Badgertide of Mistfen",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:296,growth:0.24,carrying:630,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.33,health:0.12},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1988",name:"Otterstone of Crystal Grove",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:169,growth:0.074,carrying:1231,seasonPeak:"spring"},
      effect:{food:0.26,mood:0.18,health:0.16},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1989",name:"Moleleaf of Tidal Flats",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:388,growth:0.157,carrying:1274,seasonPeak:"summer"},
      effect:{food:-0.09,mood:-0.1,health:-0.12},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1990",name:"Batseed of Ashen Caldera",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:65,growth:0.039,carrying:170,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:0.39,health:0.05},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-1991",name:"Spiderspore of Verdant Canopy",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:312,growth:0.176,carrying:1208,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.01,health:0.21},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-1992",name:"Wormweb of Moonlit Meadow",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:281,growth:0.226,carrying:1811,seasonPeak:"spring"},
      effect:{food:0.39,mood:-0.05,health:-0.02},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1993",name:"Mushroomnest of Salt Pans",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:412,growth:0.066,carrying:797,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.3,health:-0.1},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1994",name:"Truffleden of Bamboo Hollow",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:321,growth:0.064,carrying:784,seasonPeak:"autumn"},
      effect:{food:0.39,mood:0.39,health:0.05},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1995",name:"Slime-moldpool of Glacier Shelf",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:415,growth:0.022,carrying:598,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.28,health:0.14},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-1996",name:"Moss-pigletgrove of Savanna Bloom",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:133,growth:0.233,carrying:1270,seasonPeak:"spring"},
      effect:{food:0.22,mood:-0.04,health:0.2},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-1997",name:"Planktonmarsh of Deep Reef",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:30,growth:0.256,carrying:1591,seasonPeak:"summer"},
      effect:{food:-0.0,mood:0.08,health:0.21},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-1998",name:"Jellycliff of Pine Highlands",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:68,growth:0.302,carrying:905,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.09,health:-0.03},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-1999",name:"Starfishreef of River Delta",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:312,growth:0.16,carrying:516,seasonPeak:"winter"},
      effect:{food:0.27,mood:0.3,health:-0.07},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2000",name:"Mosskeeper of Fungal Hollow",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:62,growth:0.142,carrying:2016,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.01,health:0.23},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2001",name:"Fernweaver of Storm Coast",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:378,growth:0.207,carrying:962,seasonPeak:"summer"},
      effect:{food:0.13,mood:0.14,health:-0.12},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2002",name:"Reeddancer of Sunken Garden",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:80,growth:0.241,carrying:2003,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.23,health:0.18},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2003",name:"Thistlesinger of Amber Desert",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:71,growth:0.054,carrying:476,seasonPeak:"winter"},
      effect:{food:0.19,mood:-0.02,health:0.08},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2004",name:"Cloverburrower of Twilight Marsh",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:302,growth:0.284,carrying:1284,seasonPeak:"spring"},
      effect:{food:-0.01,mood:-0.04,health:0.07},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2005",name:"Bramblegrazer of Wind Carved Canyon",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:31,growth:0.293,carrying:1062,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.32,health:0.05},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2006",name:"Willowhunter of Pearl Lagoon",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:158,growth:0.188,carrying:2064,seasonPeak:"autumn"},
      effect:{food:0.3,mood:0.19,health:-0.08},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2007",name:"Alderdrifter of Ironwood Forest",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:177,growth:0.309,carrying:757,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.26,health:0.07},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2008",name:"Birchbloom of Cloud Orchard",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:232,growth:0.16,carrying:1839,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.0,health:-0.1},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2009",name:"Junipercap of Echoing Grotto",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:313,growth:0.159,carrying:1572,seasonPeak:"summer"},
      effect:{food:-0.01,mood:-0.07,health:0.03},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2010",name:"Heatherfrond of Firefly Vale",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:344,growth:0.235,carrying:1103,seasonPeak:"autumn"},
      effect:{food:0.4,mood:-0.07,health:0.21},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2011",name:"Sedgeroot of Basalt Columns",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:156,growth:0.258,carrying:1140,seasonPeak:"winter"},
      effect:{food:0.14,mood:0.14,health:0.05},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2012",name:"Lichenshell of Lotus Ponds",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:129,growth:0.256,carrying:332,seasonPeak:"spring"},
      effect:{food:0.35,mood:-0.05,health:-0.13},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2013",name:"Algaewing of Aurora Tundra",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:273,growth:0.078,carrying:280,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.01,health:-0.04},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2014",name:"Kelpfin of Spice Terraces",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:276,growth:0.269,carrying:378,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.03,health:0.17},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2015",name:"Coraltail of Glass Beach",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:98,growth:0.12,carrying:1846,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.18,health:0.23},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2016",name:"Anemonehorn of Mosswood",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:259,growth:0.22,carrying:1256,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.22,health:-0.02},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2017",name:"Barnaclecrest of Ember Dunes",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:44,growth:0.297,carrying:266,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.08,health:-0.14},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2018",name:"Musselmane of Frostmere",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:139,growth:0.221,carrying:374,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:0.21,health:0.24},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2019",name:"Snailpaw of Coral Shallows",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:128,growth:0.228,carrying:1006,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.07,health:-0.06},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2020",name:"Beetleeye of Sky Isles",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:401,growth:0.03,carrying:967,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.23,health:0.14},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2021",name:"Antsong of Obsidian Caves",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:344,growth:0.123,carrying:1366,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.29,health:0.08},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2022",name:"Beedream of Golden Steppe",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:91,growth:0.211,carrying:741,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.16,health:0.07},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2023",name:"Mothspark of Mistfen",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:313,growth:0.109,carrying:1659,seasonPeak:"winter"},
      effect:{food:0.44,mood:0.23,health:0.22},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2024",name:"Dragonflyshade of Crystal Grove",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:26,growth:0.087,carrying:1733,seasonPeak:"spring"},
      effect:{food:0.37,mood:0.39,health:0.03},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2025",name:"Froglight of Tidal Flats",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:355,growth:0.171,carrying:1511,seasonPeak:"summer"},
      effect:{food:0.28,mood:0.12,health:-0.0},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2026",name:"Newttide of Ashen Caldera",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:380,growth:0.181,carrying:2091,seasonPeak:"autumn"},
      effect:{food:0.18,mood:0.04,health:0.15},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2027",name:"Minnowstone of Verdant Canopy",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:32,growth:0.245,carrying:119,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.22,health:-0.06},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2028",name:"Crableaf of Moonlit Meadow",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:215,growth:0.318,carrying:268,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.21,health:0.11},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2029",name:"Shrimpseed of Salt Pans",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:33,growth:0.199,carrying:1441,seasonPeak:"summer"},
      effect:{food:0.18,mood:0.02,health:0.0},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2030",name:"Volespore of Bamboo Hollow",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:263,growth:0.152,carrying:1953,seasonPeak:"autumn"},
      effect:{food:0.37,mood:0.19,health:0.01},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2031",name:"Shrewweb of Glacier Shelf",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:190,growth:0.228,carrying:910,seasonPeak:"winter"},
      effect:{food:0.02,mood:-0.03,health:0.17},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2032",name:"Sparrownest of Savanna Bloom",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:335,growth:0.18,carrying:1588,seasonPeak:"spring"},
      effect:{food:0.26,mood:0.17,health:0.22},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2033",name:"Finchden of Deep Reef",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:42,growth:0.071,carrying:426,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.32,health:-0.04},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2034",name:"Heronpool of Pine Highlands",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:82,growth:0.032,carrying:740,seasonPeak:"autumn"},
      effect:{food:0.29,mood:-0.0,health:0.22},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2035",name:"Owlgrove of River Delta",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:258,growth:0.179,carrying:884,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.21,health:0.0},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2036",name:"Foxmarsh of Fungal Hollow",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:235,growth:0.02,carrying:883,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.35,health:0.0},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2037",name:"Badgercliff of Storm Coast",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:331,growth:0.029,carrying:850,seasonPeak:"summer"},
      effect:{food:0.07,mood:0.31,health:-0.13},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2038",name:"Otterreef of Sunken Garden",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:290,growth:0.039,carrying:706,seasonPeak:"autumn"},
      effect:{food:0.43,mood:-0.06,health:-0.05},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2039",name:"Moledune of Amber Desert",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:398,growth:0.199,carrying:933,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.39,health:-0.01},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2040",name:"Batkeeper of Twilight Marsh",role:"fungus",biome:"twilight-marsh",eats:"detritus",
      pop:{base:149,growth:0.183,carrying:1157,seasonPeak:"spring"},
      effect:{food:0.29,mood:-0.04,health:-0.07},
      desc:"A fungus of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2041",name:"Spiderweaver of Wind Carved Canyon",role:"pollinator",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:134,growth:0.089,carrying:983,seasonPeak:"summer"},
      effect:{food:0.2,mood:0.29,health:-0.02},
      desc:"A pollinator of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2042",name:"Wormdancer of Pearl Lagoon",role:"plant",biome:"pearl-lagoon",eats:"sunlight",
      pop:{base:396,growth:0.304,carrying:788,seasonPeak:"autumn"},
      effect:{food:0.11,mood:0.08,health:0.01},
      desc:"A plant of the pearl lagoon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2043",name:"Mushroomsinger of Ironwood Forest",role:"aquatic",biome:"ironwood-forest",eats:"plankton",
      pop:{base:25,growth:0.066,carrying:1674,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.23,health:0.24},
      desc:"A aquatic of the ironwood forest; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2044",name:"Truffleburrower of Cloud Orchard",role:"decomposer",biome:"cloud-orchard",eats:"detritus",
      pop:{base:140,growth:0.281,carrying:1529,seasonPeak:"spring"},
      effect:{food:-0.01,mood:0.14,health:0.16},
      desc:"A decomposer of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2045",name:"Slime-moldgrazer of Echoing Grotto",role:"herbivore",biome:"echoing-grotto",eats:"plant",
      pop:{base:264,growth:0.141,carrying:1518,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.25,health:0.2},
      desc:"A herbivore of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2046",name:"Moss-piglethunter of Firefly Vale",role:"scavenger",biome:"firefly-vale",eats:"detritus",
      pop:{base:139,growth:0.307,carrying:1454,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.39,health:0.03},
      desc:"A scavenger of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2047",name:"Planktondrifter of Basalt Columns",role:"symbiont",biome:"basalt-columns",eats:"host",
      pop:{base:105,growth:0.166,carrying:1901,seasonPeak:"winter"},
      effect:{food:0.06,mood:-0.03,health:-0.11},
      desc:"A symbiont of the basalt columns; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2048",name:"Jellybloom of Lotus Ponds",role:"predator",biome:"lotus-ponds",eats:"herbivore",
      pop:{base:165,growth:0.158,carrying:556,seasonPeak:"spring"},
      effect:{food:0.17,mood:-0.08,health:0.19},
      desc:"A predator of the lotus ponds; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2049",name:"Starfishcap of Aurora Tundra",role:"seed-disperser",biome:"aurora-tundra",eats:"plant",
      pop:{base:150,growth:0.144,carrying:1530,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.26,health:-0.09},
      desc:"A seed-disperser of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2050",name:"Mossroot of Spice Terraces",role:"fungus",biome:"spice-terraces",eats:"detritus",
      pop:{base:186,growth:0.092,carrying:408,seasonPeak:"autumn"},
      effect:{food:-0.03,mood:0.07,health:-0.09},
      desc:"A fungus of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2051",name:"Fernshell of Glass Beach",role:"pollinator",biome:"glass-beach",eats:"plant",
      pop:{base:128,growth:0.252,carrying:1055,seasonPeak:"winter"},
      effect:{food:-0.1,mood:0.27,health:0.06},
      desc:"A pollinator of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2052",name:"Reedwing of Mosswood",role:"herbivore",biome:"mosswood",eats:"plant",
      pop:{base:79,growth:0.049,carrying:553,seasonPeak:"spring"},
      effect:{food:0.48,mood:0.28,health:0.08},
      desc:"A herbivore of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2053",name:"Thistlefin of Ember Dunes",role:"scavenger",biome:"ember-dunes",eats:"detritus",
      pop:{base:55,growth:0.274,carrying:421,seasonPeak:"summer"},
      effect:{food:0.29,mood:-0.03,health:-0.09},
      desc:"A scavenger of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2054",name:"Clovertail of Frostmere",role:"symbiont",biome:"frostmere",eats:"host",
      pop:{base:245,growth:0.051,carrying:1495,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.35,health:-0.08},
      desc:"A symbiont of the frostmere; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2055",name:"Bramblehorn of Coral Shallows",role:"predator",biome:"coral-shallows",eats:"herbivore",
      pop:{base:191,growth:0.096,carrying:101,seasonPeak:"winter"},
      effect:{food:0.02,mood:0.1,health:-0.12},
      desc:"A predator of the coral shallows; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2056",name:"Willowcrest of Sky Isles",role:"seed-disperser",biome:"sky-isles",eats:"plant",
      pop:{base:317,growth:0.205,carrying:1285,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.23,health:0.08},
      desc:"A seed-disperser of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2057",name:"Aldermane of Obsidian Caves",role:"fungus",biome:"obsidian-caves",eats:"detritus",
      pop:{base:172,growth:0.07,carrying:1173,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.18,health:0.08},
      desc:"A fungus of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2058",name:"Birchpaw of Golden Steppe",role:"pollinator",biome:"golden-steppe",eats:"plant",
      pop:{base:307,growth:0.185,carrying:1013,seasonPeak:"autumn"},
      effect:{food:0.06,mood:-0.02,health:-0.05},
      desc:"A pollinator of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2059",name:"Junipereye of Mistfen",role:"plant",biome:"mistfen",eats:"sunlight",
      pop:{base:235,growth:0.199,carrying:1403,seasonPeak:"winter"},
      effect:{food:0.17,mood:-0.07,health:-0.09},
      desc:"A plant of the mistfen; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2060",name:"Heathersong of Crystal Grove",role:"aquatic",biome:"crystal-grove",eats:"plankton",
      pop:{base:98,growth:0.041,carrying:623,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.19,health:0.08},
      desc:"A aquatic of the crystal grove; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2061",name:"Sedgedream of Tidal Flats",role:"decomposer",biome:"tidal-flats",eats:"detritus",
      pop:{base:358,growth:0.218,carrying:860,seasonPeak:"summer"},
      effect:{food:0.49,mood:-0.03,health:0.02},
      desc:"A decomposer of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2062",name:"Lichenspark of Ashen Caldera",role:"herbivore",biome:"ashen-caldera",eats:"plant",
      pop:{base:120,growth:0.234,carrying:296,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.01,health:-0.08},
      desc:"A herbivore of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2063",name:"Algaeshade of Verdant Canopy",role:"scavenger",biome:"verdant-canopy",eats:"detritus",
      pop:{base:65,growth:0.108,carrying:899,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.0,health:-0.04},
      desc:"A scavenger of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2064",name:"Kelplight of Moonlit Meadow",role:"symbiont",biome:"moonlit-meadow",eats:"host",
      pop:{base:212,growth:0.259,carrying:1359,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.37,health:-0.05},
      desc:"A symbiont of the moonlit meadow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2065",name:"Coraltide of Salt Pans",role:"predator",biome:"salt-pans",eats:"herbivore",
      pop:{base:346,growth:0.244,carrying:385,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.28,health:-0.0},
      desc:"A predator of the salt pans; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2066",name:"Anemonestone of Bamboo Hollow",role:"seed-disperser",biome:"bamboo-hollow",eats:"plant",
      pop:{base:418,growth:0.286,carrying:1840,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.35,health:0.13},
      desc:"A seed-disperser of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2067",name:"Barnacleleaf of Glacier Shelf",role:"fungus",biome:"glacier-shelf",eats:"detritus",
      pop:{base:326,growth:0.144,carrying:1890,seasonPeak:"winter"},
      effect:{food:0.25,mood:0.01,health:-0.09},
      desc:"A fungus of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2068",name:"Musselseed of Savanna Bloom",role:"pollinator",biome:"savanna-bloom",eats:"plant",
      pop:{base:299,growth:0.15,carrying:634,seasonPeak:"spring"},
      effect:{food:0.1,mood:-0.01,health:0.16},
      desc:"A pollinator of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2069",name:"Snailspore of Deep Reef",role:"plant",biome:"deep-reef",eats:"sunlight",
      pop:{base:304,growth:0.101,carrying:1890,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.22,health:0.14},
      desc:"A plant of the deep reef; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2070",name:"Beetleweb of Pine Highlands",role:"aquatic",biome:"pine-highlands",eats:"plankton",
      pop:{base:138,growth:0.076,carrying:1287,seasonPeak:"autumn"},
      effect:{food:0.2,mood:0.38,health:-0.03},
      desc:"A aquatic of the pine highlands; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2071",name:"Antnest of River Delta",role:"decomposer",biome:"river-delta",eats:"detritus",
      pop:{base:379,growth:0.088,carrying:1682,seasonPeak:"winter"},
      effect:{food:0.08,mood:0.23,health:0.23},
      desc:"A decomposer of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2072",name:"Beeden of Fungal Hollow",role:"herbivore",biome:"fungal-hollow",eats:"plant",
      pop:{base:277,growth:0.128,carrying:665,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.38,health:0.04},
      desc:"A herbivore of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2073",name:"Mothpool of Storm Coast",role:"scavenger",biome:"storm-coast",eats:"detritus",
      pop:{base:100,growth:0.234,carrying:809,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.17,health:-0.03},
      desc:"A scavenger of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2074",name:"Dragonflygrove of Sunken Garden",role:"symbiont",biome:"sunken-garden",eats:"host",
      pop:{base:305,growth:0.205,carrying:279,seasonPeak:"autumn"},
      effect:{food:0.38,mood:0.07,health:-0.07},
      desc:"A symbiont of the sunken garden; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2075",name:"Frogmarsh of Amber Desert",role:"predator",biome:"amber-desert",eats:"herbivore",
      pop:{base:55,growth:0.31,carrying:133,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.2,health:-0.07},
      desc:"A predator of the amber desert; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2076",name:"Newtcliff of Twilight Marsh",role:"seed-disperser",biome:"twilight-marsh",eats:"plant",
      pop:{base:111,growth:0.215,carrying:357,seasonPeak:"spring"},
      effect:{food:-0.07,mood:0.29,health:0.23},
      desc:"A seed-disperser of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2077",name:"Minnowreef of Wind Carved Canyon",role:"fungus",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:259,growth:0.267,carrying:1826,seasonPeak:"summer"},
      effect:{food:-0.06,mood:-0.01,health:0.17},
      desc:"A fungus of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2078",name:"Crabdune of Pearl Lagoon",role:"pollinator",biome:"pearl-lagoon",eats:"plant",
      pop:{base:126,growth:0.222,carrying:1697,seasonPeak:"autumn"},
      effect:{food:0.29,mood:0.25,health:0.06},
      desc:"A pollinator of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2079",name:"Shrimpkeeper of Ironwood Forest",role:"plant",biome:"ironwood-forest",eats:"sunlight",
      pop:{base:249,growth:0.178,carrying:1108,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.22,health:-0.09},
      desc:"A plant of the ironwood forest; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2080",name:"Voleweaver of Cloud Orchard",role:"aquatic",biome:"cloud-orchard",eats:"plankton",
      pop:{base:355,growth:0.219,carrying:1170,seasonPeak:"spring"},
      effect:{food:0.41,mood:-0.0,health:0.21},
      desc:"A aquatic of the cloud orchard; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2081",name:"Shrewdancer of Echoing Grotto",role:"decomposer",biome:"echoing-grotto",eats:"detritus",
      pop:{base:237,growth:0.287,carrying:346,seasonPeak:"summer"},
      effect:{food:0.46,mood:0.34,health:-0.02},
      desc:"A decomposer of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2082",name:"Sparrowsinger of Firefly Vale",role:"herbivore",biome:"firefly-vale",eats:"plant",
      pop:{base:382,growth:0.316,carrying:408,seasonPeak:"autumn"},
      effect:{food:-0.1,mood:-0.1,health:0.25},
      desc:"A herbivore of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2083",name:"Finchburrower of Basalt Columns",role:"scavenger",biome:"basalt-columns",eats:"detritus",
      pop:{base:290,growth:0.151,carrying:1519,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.12,health:-0.04},
      desc:"A scavenger of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2084",name:"Herongrazer of Lotus Ponds",role:"symbiont",biome:"lotus-ponds",eats:"host",
      pop:{base:120,growth:0.161,carrying:1859,seasonPeak:"spring"},
      effect:{food:-0.0,mood:-0.07,health:0.06},
      desc:"A symbiont of the lotus ponds; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2085",name:"Owlhunter of Aurora Tundra",role:"predator",biome:"aurora-tundra",eats:"herbivore",
      pop:{base:382,growth:0.207,carrying:1987,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.03,health:0.08},
      desc:"A predator of the aurora tundra; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2086",name:"Foxdrifter of Spice Terraces",role:"seed-disperser",biome:"spice-terraces",eats:"plant",
      pop:{base:397,growth:0.136,carrying:1553,seasonPeak:"autumn"},
      effect:{food:0.18,mood:-0.1,health:0.15},
      desc:"A seed-disperser of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2087",name:"Badgerbloom of Glass Beach",role:"fungus",biome:"glass-beach",eats:"detritus",
      pop:{base:87,growth:0.158,carrying:542,seasonPeak:"winter"},
      effect:{food:0.5,mood:0.21,health:0.08},
      desc:"A fungus of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2088",name:"Ottercap of Mosswood",role:"decomposer",biome:"mosswood",eats:"detritus",
      pop:{base:81,growth:0.302,carrying:2022,seasonPeak:"spring"},
      effect:{food:0.31,mood:0.31,health:-0.09},
      desc:"A decomposer of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2089",name:"Molefrond of Ember Dunes",role:"herbivore",biome:"ember-dunes",eats:"plant",
      pop:{base:234,growth:0.163,carrying:397,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.33,health:0.1},
      desc:"A herbivore of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2090",name:"Batroot of Frostmere",role:"scavenger",biome:"frostmere",eats:"detritus",
      pop:{base:102,growth:0.082,carrying:1689,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.36,health:0.07},
      desc:"A scavenger of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2091",name:"Spidershell of Coral Shallows",role:"symbiont",biome:"coral-shallows",eats:"host",
      pop:{base:270,growth:0.068,carrying:700,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.15,health:0.2},
      desc:"A symbiont of the coral shallows; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2092",name:"Wormwing of Sky Isles",role:"predator",biome:"sky-isles",eats:"herbivore",
      pop:{base:201,growth:0.298,carrying:352,seasonPeak:"spring"},
      effect:{food:-0.03,mood:-0.04,health:-0.09},
      desc:"A predator of the sky isles; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2093",name:"Mushroomfin of Obsidian Caves",role:"seed-disperser",biome:"obsidian-caves",eats:"plant",
      pop:{base:252,growth:0.11,carrying:646,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.37,health:0.09},
      desc:"A seed-disperser of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2094",name:"Truffletail of Golden Steppe",role:"fungus",biome:"golden-steppe",eats:"detritus",
      pop:{base:319,growth:0.222,carrying:1938,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.19,health:0.11},
      desc:"A fungus of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2095",name:"Slime-moldhorn of Mistfen",role:"pollinator",biome:"mistfen",eats:"plant",
      pop:{base:139,growth:0.12,carrying:704,seasonPeak:"winter"},
      effect:{food:0.22,mood:0.03,health:0.12},
      desc:"A pollinator of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2096",name:"Moss-pigletcrest of Crystal Grove",role:"plant",biome:"crystal-grove",eats:"sunlight",
      pop:{base:390,growth:0.03,carrying:2007,seasonPeak:"spring"},
      effect:{food:0.48,mood:-0.03,health:-0.12},
      desc:"A plant of the crystal grove; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2097",name:"Planktonmane of Tidal Flats",role:"aquatic",biome:"tidal-flats",eats:"plankton",
      pop:{base:220,growth:0.222,carrying:2077,seasonPeak:"summer"},
      effect:{food:-0.04,mood:0.14,health:-0.04},
      desc:"A aquatic of the tidal flats; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2098",name:"Jellypaw of Ashen Caldera",role:"decomposer",biome:"ashen-caldera",eats:"detritus",
      pop:{base:294,growth:0.127,carrying:540,seasonPeak:"autumn"},
      effect:{food:0.44,mood:0.27,health:0.13},
      desc:"A decomposer of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2099",name:"Starfisheye of Verdant Canopy",role:"herbivore",biome:"verdant-canopy",eats:"plant",
      pop:{base:276,growth:0.271,carrying:1072,seasonPeak:"winter"},
      effect:{food:0.06,mood:0.13,health:-0.05},
      desc:"A herbivore of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2100",name:"Mossdream of Moonlit Meadow",role:"scavenger",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:244,growth:0.156,carrying:1513,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.3,health:-0.11},
      desc:"A scavenger of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2101",name:"Fernspark of Salt Pans",role:"symbiont",biome:"salt-pans",eats:"host",
      pop:{base:210,growth:0.297,carrying:1627,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.32,health:-0.02},
      desc:"A symbiont of the salt pans; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2102",name:"Reedshade of Bamboo Hollow",role:"predator",biome:"bamboo-hollow",eats:"herbivore",
      pop:{base:54,growth:0.066,carrying:468,seasonPeak:"autumn"},
      effect:{food:0.09,mood:-0.1,health:-0.08},
      desc:"A predator of the bamboo hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2103",name:"Thistlelight of Glacier Shelf",role:"seed-disperser",biome:"glacier-shelf",eats:"plant",
      pop:{base:22,growth:0.264,carrying:1430,seasonPeak:"winter"},
      effect:{food:0.23,mood:0.1,health:-0.13},
      desc:"A seed-disperser of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2104",name:"Clovertide of Savanna Bloom",role:"fungus",biome:"savanna-bloom",eats:"detritus",
      pop:{base:211,growth:0.17,carrying:1716,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.05,health:0.04},
      desc:"A fungus of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2105",name:"Bramblestone of Deep Reef",role:"pollinator",biome:"deep-reef",eats:"plant",
      pop:{base:146,growth:0.144,carrying:1969,seasonPeak:"summer"},
      effect:{food:0.06,mood:-0.02,health:0.15},
      desc:"A pollinator of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2106",name:"Willowleaf of Pine Highlands",role:"plant",biome:"pine-highlands",eats:"sunlight",
      pop:{base:30,growth:0.261,carrying:1995,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.37,health:0.18},
      desc:"A plant of the pine highlands; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2107",name:"Alderseed of River Delta",role:"aquatic",biome:"river-delta",eats:"plankton",
      pop:{base:128,growth:0.263,carrying:673,seasonPeak:"winter"},
      effect:{food:0.16,mood:0.24,health:0.05},
      desc:"A aquatic of the river delta; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2108",name:"Birchspore of Fungal Hollow",role:"decomposer",biome:"fungal-hollow",eats:"detritus",
      pop:{base:36,growth:0.166,carrying:1453,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.08,health:-0.08},
      desc:"A decomposer of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2109",name:"Juniperweb of Storm Coast",role:"herbivore",biome:"storm-coast",eats:"plant",
      pop:{base:344,growth:0.263,carrying:1528,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.2,health:0.21},
      desc:"A herbivore of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2110",name:"Heathernest of Sunken Garden",role:"scavenger",biome:"sunken-garden",eats:"detritus",
      pop:{base:64,growth:0.208,carrying:1908,seasonPeak:"autumn"},
      effect:{food:-0.07,mood:-0.07,health:0.19},
      desc:"A scavenger of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2111",name:"Sedgeden of Amber Desert",role:"symbiont",biome:"amber-desert",eats:"host",
      pop:{base:20,growth:0.298,carrying:1317,seasonPeak:"winter"},
      effect:{food:0.21,mood:0.2,health:-0.01},
      desc:"A symbiont of the amber desert; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2112",name:"Lichenpool of Twilight Marsh",role:"predator",biome:"twilight-marsh",eats:"herbivore",
      pop:{base:209,growth:0.314,carrying:1368,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.04,health:-0.09},
      desc:"A predator of the twilight marsh; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2113",name:"Algaegrove of Wind Carved Canyon",role:"seed-disperser",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:83,growth:0.158,carrying:1712,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.01,health:-0.05},
      desc:"A seed-disperser of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2114",name:"Kelpmarsh of Pearl Lagoon",role:"fungus",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:47,growth:0.068,carrying:1399,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.34,health:0.15},
      desc:"A fungus of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2115",name:"Coralcliff of Ironwood Forest",role:"pollinator",biome:"ironwood-forest",eats:"plant",
      pop:{base:290,growth:0.301,carrying:1724,seasonPeak:"winter"},
      effect:{food:0.47,mood:0.28,health:0.12},
      desc:"A pollinator of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2116",name:"Anemonereef of Cloud Orchard",role:"plant",biome:"cloud-orchard",eats:"sunlight",
      pop:{base:279,growth:0.252,carrying:1605,seasonPeak:"spring"},
      effect:{food:0.34,mood:0.09,health:0.15},
      desc:"A plant of the cloud orchard; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2117",name:"Barnacledune of Echoing Grotto",role:"aquatic",biome:"echoing-grotto",eats:"plankton",
      pop:{base:260,growth:0.215,carrying:242,seasonPeak:"summer"},
      effect:{food:-0.03,mood:-0.02,health:0.13},
      desc:"A aquatic of the echoing grotto; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2118",name:"Musselkeeper of Firefly Vale",role:"decomposer",biome:"firefly-vale",eats:"detritus",
      pop:{base:272,growth:0.052,carrying:635,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.18,health:0.08},
      desc:"A decomposer of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2119",name:"Snailweaver of Basalt Columns",role:"herbivore",biome:"basalt-columns",eats:"plant",
      pop:{base:157,growth:0.291,carrying:489,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.15,health:-0.03},
      desc:"A herbivore of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2120",name:"Beetledancer of Lotus Ponds",role:"scavenger",biome:"lotus-ponds",eats:"detritus",
      pop:{base:226,growth:0.108,carrying:596,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.09,health:-0.05},
      desc:"A scavenger of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2121",name:"Antsinger of Aurora Tundra",role:"symbiont",biome:"aurora-tundra",eats:"host",
      pop:{base:237,growth:0.167,carrying:630,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.2,health:0.2},
      desc:"A symbiont of the aurora tundra; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2122",name:"Beeburrower of Spice Terraces",role:"predator",biome:"spice-terraces",eats:"herbivore",
      pop:{base:154,growth:0.257,carrying:848,seasonPeak:"autumn"},
      effect:{food:0.26,mood:0.33,health:0.0},
      desc:"A predator of the spice terraces; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2123",name:"Mothgrazer of Glass Beach",role:"seed-disperser",biome:"glass-beach",eats:"plant",
      pop:{base:282,growth:0.049,carrying:359,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.35,health:0.05},
      desc:"A seed-disperser of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2124",name:"Dragonflyhunter of Mosswood",role:"aquatic",biome:"mosswood",eats:"plankton",
      pop:{base:347,growth:0.154,carrying:789,seasonPeak:"spring"},
      effect:{food:0.13,mood:-0.07,health:0.12},
      desc:"A aquatic of the mosswood; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2125",name:"Frogdrifter of Ember Dunes",role:"decomposer",biome:"ember-dunes",eats:"detritus",
      pop:{base:323,growth:0.213,carrying:1534,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.32,health:-0.02},
      desc:"A decomposer of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2126",name:"Newtbloom of Frostmere",role:"herbivore",biome:"frostmere",eats:"plant",
      pop:{base:89,growth:0.12,carrying:813,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.17,health:0.23},
      desc:"A herbivore of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2127",name:"Minnowcap of Coral Shallows",role:"scavenger",biome:"coral-shallows",eats:"detritus",
      pop:{base:36,growth:0.078,carrying:267,seasonPeak:"winter"},
      effect:{food:-0.05,mood:-0.04,health:0.02},
      desc:"A scavenger of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2128",name:"Crabfrond of Sky Isles",role:"symbiont",biome:"sky-isles",eats:"host",
      pop:{base:378,growth:0.202,carrying:1259,seasonPeak:"spring"},
      effect:{food:0.46,mood:0.08,health:0.13},
      desc:"A symbiont of the sky isles; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2129",name:"Shrimproot of Obsidian Caves",role:"predator",biome:"obsidian-caves",eats:"herbivore",
      pop:{base:335,growth:0.024,carrying:927,seasonPeak:"summer"},
      effect:{food:0.34,mood:0.07,health:0.13},
      desc:"A predator of the obsidian caves; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2130",name:"Voleshell of Golden Steppe",role:"seed-disperser",biome:"golden-steppe",eats:"plant",
      pop:{base:97,growth:0.315,carrying:975,seasonPeak:"autumn"},
      effect:{food:0.36,mood:0.39,health:0.24},
      desc:"A seed-disperser of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2131",name:"Shrewwing of Mistfen",role:"fungus",biome:"mistfen",eats:"detritus",
      pop:{base:300,growth:0.177,carrying:305,seasonPeak:"winter"},
      effect:{food:-0.02,mood:0.01,health:0.12},
      desc:"A fungus of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2132",name:"Sparrowfin of Crystal Grove",role:"pollinator",biome:"crystal-grove",eats:"plant",
      pop:{base:108,growth:0.043,carrying:1248,seasonPeak:"spring"},
      effect:{food:0.17,mood:-0.05,health:0.23},
      desc:"A pollinator of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2133",name:"Finchtail of Tidal Flats",role:"plant",biome:"tidal-flats",eats:"sunlight",
      pop:{base:303,growth:0.037,carrying:1640,seasonPeak:"summer"},
      effect:{food:0.3,mood:0.1,health:-0.02},
      desc:"A plant of the tidal flats; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2134",name:"Heronhorn of Ashen Caldera",role:"aquatic",biome:"ashen-caldera",eats:"plankton",
      pop:{base:300,growth:0.187,carrying:279,seasonPeak:"autumn"},
      effect:{food:0.0,mood:0.02,health:-0.01},
      desc:"A aquatic of the ashen caldera; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2135",name:"Owlcrest of Verdant Canopy",role:"decomposer",biome:"verdant-canopy",eats:"detritus",
      pop:{base:110,growth:0.173,carrying:211,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.21,health:-0.11},
      desc:"A decomposer of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2136",name:"Foxmane of Moonlit Meadow",role:"herbivore",biome:"moonlit-meadow",eats:"plant",
      pop:{base:298,growth:0.294,carrying:586,seasonPeak:"spring"},
      effect:{food:0.39,mood:0.4,health:0.01},
      desc:"A herbivore of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2137",name:"Badgerpaw of Salt Pans",role:"scavenger",biome:"salt-pans",eats:"detritus",
      pop:{base:38,growth:0.149,carrying:1685,seasonPeak:"summer"},
      effect:{food:0.5,mood:0.16,health:0.19},
      desc:"A scavenger of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2138",name:"Ottereye of Bamboo Hollow",role:"symbiont",biome:"bamboo-hollow",eats:"host",
      pop:{base:42,growth:0.234,carrying:1637,seasonPeak:"autumn"},
      effect:{food:0.0,mood:0.06,health:0.01},
      desc:"A symbiont of the bamboo hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2139",name:"Molesong of Glacier Shelf",role:"predator",biome:"glacier-shelf",eats:"herbivore",
      pop:{base:311,growth:0.259,carrying:917,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.0,health:0.02},
      desc:"A predator of the glacier shelf; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2140",name:"Batdream of Savanna Bloom",role:"seed-disperser",biome:"savanna-bloom",eats:"plant",
      pop:{base:202,growth:0.121,carrying:1142,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.38,health:0.04},
      desc:"A seed-disperser of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2141",name:"Spiderspark of Deep Reef",role:"fungus",biome:"deep-reef",eats:"detritus",
      pop:{base:32,growth:0.272,carrying:692,seasonPeak:"summer"},
      effect:{food:0.42,mood:0.3,health:0.11},
      desc:"A fungus of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2142",name:"Wormshade of Pine Highlands",role:"pollinator",biome:"pine-highlands",eats:"plant",
      pop:{base:311,growth:0.105,carrying:1419,seasonPeak:"autumn"},
      effect:{food:0.01,mood:-0.1,health:-0.06},
      desc:"A pollinator of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2143",name:"Mushroomlight of River Delta",role:"plant",biome:"river-delta",eats:"sunlight",
      pop:{base:282,growth:0.211,carrying:1723,seasonPeak:"winter"},
      effect:{food:0.33,mood:0.02,health:0.22},
      desc:"A plant of the river delta; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2144",name:"Truffletide of Fungal Hollow",role:"aquatic",biome:"fungal-hollow",eats:"plankton",
      pop:{base:28,growth:0.129,carrying:417,seasonPeak:"spring"},
      effect:{food:0.17,mood:0.13,health:0.22},
      desc:"A aquatic of the fungal hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2145",name:"Slime-moldstone of Storm Coast",role:"decomposer",biome:"storm-coast",eats:"detritus",
      pop:{base:220,growth:0.128,carrying:733,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.26,health:-0.08},
      desc:"A decomposer of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2146",name:"Moss-pigletleaf of Sunken Garden",role:"herbivore",biome:"sunken-garden",eats:"plant",
      pop:{base:223,growth:0.108,carrying:409,seasonPeak:"autumn"},
      effect:{food:0.28,mood:0.35,health:-0.03},
      desc:"A herbivore of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2147",name:"Planktonseed of Amber Desert",role:"scavenger",biome:"amber-desert",eats:"detritus",
      pop:{base:152,growth:0.134,carrying:1471,seasonPeak:"winter"},
      effect:{food:0.06,mood:-0.09,health:0.04},
      desc:"A scavenger of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2148",name:"Jellyspore of Twilight Marsh",role:"symbiont",biome:"twilight-marsh",eats:"host",
      pop:{base:287,growth:0.256,carrying:598,seasonPeak:"spring"},
      effect:{food:-0.02,mood:0.31,health:-0.02},
      desc:"A symbiont of the twilight marsh; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2149",name:"Starfishweb of Wind Carved Canyon",role:"predator",biome:"wind-carved-canyon",eats:"herbivore",
      pop:{base:83,growth:0.255,carrying:1564,seasonPeak:"summer"},
      effect:{food:0.14,mood:0.17,health:-0.15},
      desc:"A predator of the wind carved canyon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2150",name:"Mossden of Pearl Lagoon",role:"seed-disperser",biome:"pearl-lagoon",eats:"plant",
      pop:{base:393,growth:0.081,carrying:430,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.23,health:-0.02},
      desc:"A seed-disperser of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2151",name:"Fernpool of Ironwood Forest",role:"fungus",biome:"ironwood-forest",eats:"detritus",
      pop:{base:276,growth:0.111,carrying:2046,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.32,health:0.05},
      desc:"A fungus of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2152",name:"Reedgrove of Cloud Orchard",role:"pollinator",biome:"cloud-orchard",eats:"plant",
      pop:{base:120,growth:0.13,carrying:827,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.01,health:-0.14},
      desc:"A pollinator of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2153",name:"Thistlemarsh of Echoing Grotto",role:"plant",biome:"echoing-grotto",eats:"sunlight",
      pop:{base:233,growth:0.211,carrying:450,seasonPeak:"summer"},
      effect:{food:0.16,mood:0.2,health:-0.03},
      desc:"A plant of the echoing grotto; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2154",name:"Clovercliff of Firefly Vale",role:"aquatic",biome:"firefly-vale",eats:"plankton",
      pop:{base:101,growth:0.263,carrying:862,seasonPeak:"autumn"},
      effect:{food:-0.01,mood:0.39,health:0.12},
      desc:"A aquatic of the firefly vale; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2155",name:"Bramblereef of Basalt Columns",role:"decomposer",biome:"basalt-columns",eats:"detritus",
      pop:{base:72,growth:0.05,carrying:408,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.33,health:0.05},
      desc:"A decomposer of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2156",name:"Willowdune of Lotus Ponds",role:"herbivore",biome:"lotus-ponds",eats:"plant",
      pop:{base:387,growth:0.021,carrying:749,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.04,health:-0.14},
      desc:"A herbivore of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2157",name:"Alderkeeper of Aurora Tundra",role:"scavenger",biome:"aurora-tundra",eats:"detritus",
      pop:{base:220,growth:0.287,carrying:1847,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.2,health:-0.06},
      desc:"A scavenger of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2158",name:"Birchweaver of Spice Terraces",role:"symbiont",biome:"spice-terraces",eats:"host",
      pop:{base:371,growth:0.031,carrying:1755,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.17,health:-0.0},
      desc:"A symbiont of the spice terraces; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2159",name:"Juniperdancer of Glass Beach",role:"predator",biome:"glass-beach",eats:"herbivore",
      pop:{base:187,growth:0.032,carrying:1196,seasonPeak:"winter"},
      effect:{food:0.13,mood:0.18,health:0.08},
      desc:"A predator of the glass beach; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2160",name:"Heathersinger of Mosswood",role:"plant",biome:"mosswood",eats:"sunlight",
      pop:{base:222,growth:0.218,carrying:1152,seasonPeak:"spring"},
      effect:{food:0.15,mood:-0.09,health:-0.02},
      desc:"A plant of the mosswood; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2161",name:"Sedgeburrower of Ember Dunes",role:"aquatic",biome:"ember-dunes",eats:"plankton",
      pop:{base:121,growth:0.152,carrying:1552,seasonPeak:"summer"},
      effect:{food:0.15,mood:0.29,health:0.15},
      desc:"A aquatic of the ember dunes; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2162",name:"Lichengrazer of Frostmere",role:"decomposer",biome:"frostmere",eats:"detritus",
      pop:{base:394,growth:0.253,carrying:2052,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.23,health:-0.14},
      desc:"A decomposer of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2163",name:"Algaehunter of Coral Shallows",role:"herbivore",biome:"coral-shallows",eats:"plant",
      pop:{base:209,growth:0.047,carrying:1539,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.1,health:0.19},
      desc:"A herbivore of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2164",name:"Kelpdrifter of Sky Isles",role:"scavenger",biome:"sky-isles",eats:"detritus",
      pop:{base:241,growth:0.133,carrying:180,seasonPeak:"spring"},
      effect:{food:0.49,mood:0.24,health:0.11},
      desc:"A scavenger of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2165",name:"Coralbloom of Obsidian Caves",role:"symbiont",biome:"obsidian-caves",eats:"host",
      pop:{base:42,growth:0.241,carrying:604,seasonPeak:"summer"},
      effect:{food:0.21,mood:0.2,health:0.02},
      desc:"A symbiont of the obsidian caves; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2166",name:"Anemonecap of Golden Steppe",role:"predator",biome:"golden-steppe",eats:"herbivore",
      pop:{base:156,growth:0.078,carrying:316,seasonPeak:"autumn"},
      effect:{food:0.23,mood:0.15,health:0.19},
      desc:"A predator of the golden steppe; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2167",name:"Barnaclefrond of Mistfen",role:"seed-disperser",biome:"mistfen",eats:"plant",
      pop:{base:327,growth:0.168,carrying:787,seasonPeak:"winter"},
      effect:{food:0.18,mood:0.2,health:-0.15},
      desc:"A seed-disperser of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2168",name:"Musselroot of Crystal Grove",role:"fungus",biome:"crystal-grove",eats:"detritus",
      pop:{base:26,growth:0.238,carrying:1730,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.11,health:-0.11},
      desc:"A fungus of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2169",name:"Snailshell of Tidal Flats",role:"pollinator",biome:"tidal-flats",eats:"plant",
      pop:{base:209,growth:0.276,carrying:1618,seasonPeak:"summer"},
      effect:{food:0.03,mood:0.18,health:0.02},
      desc:"A pollinator of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2170",name:"Beetlewing of Ashen Caldera",role:"plant",biome:"ashen-caldera",eats:"sunlight",
      pop:{base:213,growth:0.075,carrying:1832,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.18,health:-0.06},
      desc:"A plant of the ashen caldera; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2171",name:"Antfin of Verdant Canopy",role:"aquatic",biome:"verdant-canopy",eats:"plankton",
      pop:{base:171,growth:0.027,carrying:2074,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.28,health:-0.13},
      desc:"A aquatic of the verdant canopy; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2172",name:"Beetail of Moonlit Meadow",role:"decomposer",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:54,growth:0.135,carrying:1992,seasonPeak:"spring"},
      effect:{food:0.29,mood:0.14,health:-0.0},
      desc:"A decomposer of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2173",name:"Mothhorn of Salt Pans",role:"herbivore",biome:"salt-pans",eats:"plant",
      pop:{base:299,growth:0.204,carrying:1666,seasonPeak:"summer"},
      effect:{food:0.36,mood:0.27,health:0.11},
      desc:"A herbivore of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2174",name:"Dragonflycrest of Bamboo Hollow",role:"scavenger",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:240,growth:0.212,carrying:2047,seasonPeak:"autumn"},
      effect:{food:0.03,mood:-0.09,health:0.15},
      desc:"A scavenger of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2175",name:"Frogmane of Glacier Shelf",role:"symbiont",biome:"glacier-shelf",eats:"host",
      pop:{base:30,growth:0.285,carrying:101,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.34,health:0.2},
      desc:"A symbiont of the glacier shelf; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2176",name:"Newtpaw of Savanna Bloom",role:"predator",biome:"savanna-bloom",eats:"herbivore",
      pop:{base:46,growth:0.135,carrying:415,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.02,health:-0.12},
      desc:"A predator of the savanna bloom; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2177",name:"Minnoweye of Deep Reef",role:"seed-disperser",biome:"deep-reef",eats:"plant",
      pop:{base:347,growth:0.063,carrying:203,seasonPeak:"summer"},
      effect:{food:0.38,mood:0.38,health:0.13},
      desc:"A seed-disperser of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2178",name:"Crabsong of Pine Highlands",role:"fungus",biome:"pine-highlands",eats:"detritus",
      pop:{base:269,growth:0.097,carrying:2069,seasonPeak:"autumn"},
      effect:{food:0.13,mood:-0.03,health:0.24},
      desc:"A fungus of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2179",name:"Shrimpdream of River Delta",role:"pollinator",biome:"river-delta",eats:"plant",
      pop:{base:218,growth:0.028,carrying:915,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.13,health:-0.02},
      desc:"A pollinator of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2180",name:"Volespark of Fungal Hollow",role:"plant",biome:"fungal-hollow",eats:"sunlight",
      pop:{base:108,growth:0.028,carrying:837,seasonPeak:"spring"},
      effect:{food:0.13,mood:0.11,health:-0.06},
      desc:"A plant of the fungal hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2181",name:"Shrewshade of Storm Coast",role:"aquatic",biome:"storm-coast",eats:"plankton",
      pop:{base:75,growth:0.305,carrying:1653,seasonPeak:"summer"},
      effect:{food:0.2,mood:-0.04,health:0.05},
      desc:"A aquatic of the storm coast; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2182",name:"Sparrowlight of Sunken Garden",role:"decomposer",biome:"sunken-garden",eats:"detritus",
      pop:{base:180,growth:0.267,carrying:1673,seasonPeak:"autumn"},
      effect:{food:0.08,mood:0.07,health:0.16},
      desc:"A decomposer of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2183",name:"Finchtide of Amber Desert",role:"herbivore",biome:"amber-desert",eats:"plant",
      pop:{base:195,growth:0.206,carrying:1386,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.3,health:0.17},
      desc:"A herbivore of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2184",name:"Heronstone of Twilight Marsh",role:"scavenger",biome:"twilight-marsh",eats:"detritus",
      pop:{base:213,growth:0.221,carrying:1242,seasonPeak:"spring"},
      effect:{food:0.45,mood:0.39,health:0.15},
      desc:"A scavenger of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2185",name:"Owlleaf of Wind Carved Canyon",role:"symbiont",biome:"wind-carved-canyon",eats:"host",
      pop:{base:405,growth:0.287,carrying:1232,seasonPeak:"summer"},
      effect:{food:-0.07,mood:0.18,health:-0.1},
      desc:"A symbiont of the wind carved canyon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2186",name:"Foxseed of Pearl Lagoon",role:"predator",biome:"pearl-lagoon",eats:"herbivore",
      pop:{base:147,growth:0.226,carrying:845,seasonPeak:"autumn"},
      effect:{food:0.18,mood:-0.05,health:0.07},
      desc:"A predator of the pearl lagoon; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2187",name:"Badgerspore of Ironwood Forest",role:"seed-disperser",biome:"ironwood-forest",eats:"plant",
      pop:{base:196,growth:0.281,carrying:1803,seasonPeak:"winter"},
      effect:{food:0.37,mood:0.08,health:0.02},
      desc:"A seed-disperser of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2188",name:"Otterweb of Cloud Orchard",role:"fungus",biome:"cloud-orchard",eats:"detritus",
      pop:{base:393,growth:0.035,carrying:438,seasonPeak:"spring"},
      effect:{food:0.47,mood:0.31,health:0.05},
      desc:"A fungus of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2189",name:"Molenest of Echoing Grotto",role:"pollinator",biome:"echoing-grotto",eats:"plant",
      pop:{base:65,growth:0.316,carrying:1127,seasonPeak:"summer"},
      effect:{food:0.31,mood:-0.08,health:-0.04},
      desc:"A pollinator of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2190",name:"Batden of Firefly Vale",role:"plant",biome:"firefly-vale",eats:"sunlight",
      pop:{base:74,growth:0.159,carrying:1683,seasonPeak:"autumn"},
      effect:{food:0.01,mood:0.29,health:0.1},
      desc:"A plant of the firefly vale; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2191",name:"Spiderpool of Basalt Columns",role:"aquatic",biome:"basalt-columns",eats:"plankton",
      pop:{base:53,growth:0.28,carrying:1422,seasonPeak:"winter"},
      effect:{food:0.47,mood:-0.06,health:-0.04},
      desc:"A aquatic of the basalt columns; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2192",name:"Wormgrove of Lotus Ponds",role:"decomposer",biome:"lotus-ponds",eats:"detritus",
      pop:{base:211,growth:0.208,carrying:1864,seasonPeak:"spring"},
      effect:{food:0.24,mood:0.2,health:-0.02},
      desc:"A decomposer of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2193",name:"Mushroommarsh of Aurora Tundra",role:"herbivore",biome:"aurora-tundra",eats:"plant",
      pop:{base:78,growth:0.282,carrying:741,seasonPeak:"summer"},
      effect:{food:0.44,mood:-0.03,health:0.03},
      desc:"A herbivore of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2194",name:"Trufflecliff of Spice Terraces",role:"scavenger",biome:"spice-terraces",eats:"detritus",
      pop:{base:128,growth:0.189,carrying:210,seasonPeak:"autumn"},
      effect:{food:0.01,mood:-0.08,health:0.0},
      desc:"A scavenger of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2195",name:"Slime-moldreef of Glass Beach",role:"symbiont",biome:"glass-beach",eats:"host",
      pop:{base:216,growth:0.061,carrying:1434,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.22,health:-0.08},
      desc:"A symbiont of the glass beach; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2196",name:"Moss-pigletdune of Mosswood",role:"pollinator",biome:"mosswood",eats:"plant",
      pop:{base:392,growth:0.127,carrying:1243,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.12,health:0.15},
      desc:"A pollinator of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2197",name:"Planktonkeeper of Ember Dunes",role:"plant",biome:"ember-dunes",eats:"sunlight",
      pop:{base:313,growth:0.24,carrying:1193,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.36,health:0.19},
      desc:"A plant of the ember dunes; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2198",name:"Jellyweaver of Frostmere",role:"aquatic",biome:"frostmere",eats:"plankton",
      pop:{base:163,growth:0.039,carrying:1381,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.26,health:0.06},
      desc:"A aquatic of the frostmere; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2199",name:"Starfishdancer of Coral Shallows",role:"decomposer",biome:"coral-shallows",eats:"detritus",
      pop:{base:99,growth:0.298,carrying:197,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.4,health:-0.09},
      desc:"A decomposer of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2200",name:"Mossburrower of Sky Isles",role:"herbivore",biome:"sky-isles",eats:"plant",
      pop:{base:215,growth:0.164,carrying:950,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.38,health:0.01},
      desc:"A herbivore of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2201",name:"Ferngrazer of Obsidian Caves",role:"scavenger",biome:"obsidian-caves",eats:"detritus",
      pop:{base:338,growth:0.277,carrying:847,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.32,health:-0.13},
      desc:"A scavenger of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2202",name:"Reedhunter of Golden Steppe",role:"symbiont",biome:"golden-steppe",eats:"host",
      pop:{base:75,growth:0.251,carrying:1468,seasonPeak:"autumn"},
      effect:{food:0.13,mood:0.04,health:-0.12},
      desc:"A symbiont of the golden steppe; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2203",name:"Thistledrifter of Mistfen",role:"predator",biome:"mistfen",eats:"herbivore",
      pop:{base:237,growth:0.197,carrying:2039,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.29,health:0.22},
      desc:"A predator of the mistfen; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2204",name:"Cloverbloom of Crystal Grove",role:"seed-disperser",biome:"crystal-grove",eats:"plant",
      pop:{base:155,growth:0.239,carrying:1844,seasonPeak:"spring"},
      effect:{food:0.25,mood:-0.1,health:0.15},
      desc:"A seed-disperser of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2205",name:"Bramblecap of Tidal Flats",role:"fungus",biome:"tidal-flats",eats:"detritus",
      pop:{base:118,growth:0.083,carrying:1993,seasonPeak:"summer"},
      effect:{food:0.07,mood:0.35,health:-0.06},
      desc:"A fungus of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2206",name:"Willowfrond of Ashen Caldera",role:"pollinator",biome:"ashen-caldera",eats:"plant",
      pop:{base:335,growth:0.147,carrying:1339,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.23,health:0.19},
      desc:"A pollinator of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2207",name:"Alderroot of Verdant Canopy",role:"plant",biome:"verdant-canopy",eats:"sunlight",
      pop:{base:402,growth:0.022,carrying:561,seasonPeak:"winter"},
      effect:{food:0.09,mood:0.28,health:-0.04},
      desc:"A plant of the verdant canopy; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2208",name:"Birchshell of Moonlit Meadow",role:"aquatic",biome:"moonlit-meadow",eats:"plankton",
      pop:{base:217,growth:0.065,carrying:1006,seasonPeak:"spring"},
      effect:{food:0.27,mood:0.07,health:0.01},
      desc:"A aquatic of the moonlit meadow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2209",name:"Juniperwing of Salt Pans",role:"decomposer",biome:"salt-pans",eats:"detritus",
      pop:{base:382,growth:0.267,carrying:1483,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.27,health:-0.14},
      desc:"A decomposer of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2210",name:"Heatherfin of Bamboo Hollow",role:"herbivore",biome:"bamboo-hollow",eats:"plant",
      pop:{base:71,growth:0.27,carrying:1837,seasonPeak:"autumn"},
      effect:{food:0.42,mood:-0.01,health:0.12},
      desc:"A herbivore of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2211",name:"Sedgetail of Glacier Shelf",role:"scavenger",biome:"glacier-shelf",eats:"detritus",
      pop:{base:132,growth:0.063,carrying:981,seasonPeak:"winter"},
      effect:{food:-0.07,mood:0.01,health:0.16},
      desc:"A scavenger of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2212",name:"Lichenhorn of Savanna Bloom",role:"symbiont",biome:"savanna-bloom",eats:"host",
      pop:{base:308,growth:0.11,carrying:559,seasonPeak:"spring"},
      effect:{food:-0.01,mood:-0.02,health:-0.1},
      desc:"A symbiont of the savanna bloom; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2213",name:"Algaecrest of Deep Reef",role:"predator",biome:"deep-reef",eats:"herbivore",
      pop:{base:302,growth:0.178,carrying:1613,seasonPeak:"summer"},
      effect:{food:0.05,mood:0.19,health:0.14},
      desc:"A predator of the deep reef; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2214",name:"Kelpmane of Pine Highlands",role:"seed-disperser",biome:"pine-highlands",eats:"plant",
      pop:{base:342,growth:0.256,carrying:528,seasonPeak:"autumn"},
      effect:{food:0.26,mood:-0.03,health:0.04},
      desc:"A seed-disperser of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2215",name:"Coralpaw of River Delta",role:"fungus",biome:"river-delta",eats:"detritus",
      pop:{base:58,growth:0.294,carrying:1339,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.08,health:0.03},
      desc:"A fungus of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2216",name:"Anemoneeye of Fungal Hollow",role:"pollinator",biome:"fungal-hollow",eats:"plant",
      pop:{base:24,growth:0.233,carrying:527,seasonPeak:"spring"},
      effect:{food:0.03,mood:0.03,health:0.16},
      desc:"A pollinator of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2217",name:"Barnaclesong of Storm Coast",role:"plant",biome:"storm-coast",eats:"sunlight",
      pop:{base:75,growth:0.041,carrying:993,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.16,health:0.2},
      desc:"A plant of the storm coast; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2218",name:"Musseldream of Sunken Garden",role:"aquatic",biome:"sunken-garden",eats:"plankton",
      pop:{base:227,growth:0.086,carrying:1912,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.4,health:0.17},
      desc:"A aquatic of the sunken garden; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2219",name:"Snailspark of Amber Desert",role:"decomposer",biome:"amber-desert",eats:"detritus",
      pop:{base:233,growth:0.266,carrying:1658,seasonPeak:"winter"},
      effect:{food:0.34,mood:0.36,health:-0.1},
      desc:"A decomposer of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2220",name:"Beetleshade of Twilight Marsh",role:"herbivore",biome:"twilight-marsh",eats:"plant",
      pop:{base:267,growth:0.232,carrying:1041,seasonPeak:"spring"},
      effect:{food:-0.04,mood:-0.06,health:0.17},
      desc:"A herbivore of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2221",name:"Antlight of Wind Carved Canyon",role:"scavenger",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:310,growth:0.147,carrying:1130,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.2,health:0.03},
      desc:"A scavenger of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2222",name:"Beetide of Pearl Lagoon",role:"symbiont",biome:"pearl-lagoon",eats:"host",
      pop:{base:357,growth:0.143,carrying:611,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.11,health:-0.05},
      desc:"A symbiont of the pearl lagoon; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2223",name:"Mothstone of Ironwood Forest",role:"predator",biome:"ironwood-forest",eats:"herbivore",
      pop:{base:343,growth:0.079,carrying:1506,seasonPeak:"winter"},
      effect:{food:0.46,mood:-0.06,health:0.01},
      desc:"A predator of the ironwood forest; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2224",name:"Dragonflyleaf of Cloud Orchard",role:"seed-disperser",biome:"cloud-orchard",eats:"plant",
      pop:{base:71,growth:0.308,carrying:980,seasonPeak:"spring"},
      effect:{food:0.48,mood:0.37,health:0.11},
      desc:"A seed-disperser of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2225",name:"Frogseed of Echoing Grotto",role:"fungus",biome:"echoing-grotto",eats:"detritus",
      pop:{base:416,growth:0.286,carrying:995,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.18,health:0.06},
      desc:"A fungus of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2226",name:"Newtspore of Firefly Vale",role:"pollinator",biome:"firefly-vale",eats:"plant",
      pop:{base:384,growth:0.162,carrying:1041,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.22,health:-0.02},
      desc:"A pollinator of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2227",name:"Minnowweb of Basalt Columns",role:"plant",biome:"basalt-columns",eats:"sunlight",
      pop:{base:21,growth:0.25,carrying:221,seasonPeak:"winter"},
      effect:{food:0.02,mood:-0.03,health:0.09},
      desc:"A plant of the basalt columns; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2228",name:"Crabnest of Lotus Ponds",role:"aquatic",biome:"lotus-ponds",eats:"plankton",
      pop:{base:235,growth:0.27,carrying:315,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.15,health:-0.09},
      desc:"A aquatic of the lotus ponds; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2229",name:"Shrimpden of Aurora Tundra",role:"decomposer",biome:"aurora-tundra",eats:"detritus",
      pop:{base:214,growth:0.221,carrying:1710,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.28,health:0.09},
      desc:"A decomposer of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2230",name:"Volepool of Spice Terraces",role:"herbivore",biome:"spice-terraces",eats:"plant",
      pop:{base:371,growth:0.231,carrying:2007,seasonPeak:"autumn"},
      effect:{food:0.15,mood:0.1,health:0.05},
      desc:"A herbivore of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2231",name:"Shrewgrove of Glass Beach",role:"scavenger",biome:"glass-beach",eats:"detritus",
      pop:{base:80,growth:0.067,carrying:1581,seasonPeak:"winter"},
      effect:{food:0.35,mood:0.16,health:-0.05},
      desc:"A scavenger of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2232",name:"Sparrowmarsh of Mosswood",role:"fungus",biome:"mosswood",eats:"detritus",
      pop:{base:95,growth:0.214,carrying:826,seasonPeak:"spring"},
      effect:{food:-0.07,mood:-0.07,health:-0.07},
      desc:"A fungus of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2233",name:"Finchcliff of Ember Dunes",role:"pollinator",biome:"ember-dunes",eats:"plant",
      pop:{base:59,growth:0.153,carrying:582,seasonPeak:"summer"},
      effect:{food:0.1,mood:0.37,health:-0.07},
      desc:"A pollinator of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2234",name:"Heronreef of Frostmere",role:"plant",biome:"frostmere",eats:"sunlight",
      pop:{base:203,growth:0.106,carrying:1366,seasonPeak:"autumn"},
      effect:{food:0.17,mood:0.01,health:0.09},
      desc:"A plant of the frostmere; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2235",name:"Owldune of Coral Shallows",role:"aquatic",biome:"coral-shallows",eats:"plankton",
      pop:{base:175,growth:0.077,carrying:1188,seasonPeak:"winter"},
      effect:{food:0.37,mood:-0.06,health:0.05},
      desc:"A aquatic of the coral shallows; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2236",name:"Foxkeeper of Sky Isles",role:"decomposer",biome:"sky-isles",eats:"detritus",
      pop:{base:408,growth:0.147,carrying:770,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.18,health:0.14},
      desc:"A decomposer of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2237",name:"Badgerweaver of Obsidian Caves",role:"herbivore",biome:"obsidian-caves",eats:"plant",
      pop:{base:385,growth:0.319,carrying:2040,seasonPeak:"summer"},
      effect:{food:0.48,mood:0.11,health:-0.1},
      desc:"A herbivore of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2238",name:"Otterdancer of Golden Steppe",role:"scavenger",biome:"golden-steppe",eats:"detritus",
      pop:{base:80,growth:0.232,carrying:1789,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.13,health:-0.14},
      desc:"A scavenger of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2239",name:"Molesinger of Mistfen",role:"symbiont",biome:"mistfen",eats:"host",
      pop:{base:239,growth:0.252,carrying:1410,seasonPeak:"winter"},
      effect:{food:0.48,mood:0.11,health:-0.11},
      desc:"A symbiont of the mistfen; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2240",name:"Batburrower of Crystal Grove",role:"predator",biome:"crystal-grove",eats:"herbivore",
      pop:{base:406,growth:0.221,carrying:157,seasonPeak:"spring"},
      effect:{food:0.15,mood:-0.03,health:-0.11},
      desc:"A predator of the crystal grove; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2241",name:"Spidergrazer of Tidal Flats",role:"seed-disperser",biome:"tidal-flats",eats:"plant",
      pop:{base:61,growth:0.13,carrying:1687,seasonPeak:"summer"},
      effect:{food:0.4,mood:0.12,health:0.16},
      desc:"A seed-disperser of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2242",name:"Wormhunter of Ashen Caldera",role:"fungus",biome:"ashen-caldera",eats:"detritus",
      pop:{base:124,growth:0.317,carrying:1601,seasonPeak:"autumn"},
      effect:{food:0.04,mood:0.11,health:-0.14},
      desc:"A fungus of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2243",name:"Mushroomdrifter of Verdant Canopy",role:"pollinator",biome:"verdant-canopy",eats:"plant",
      pop:{base:239,growth:0.199,carrying:1592,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.0,health:0.25},
      desc:"A pollinator of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2244",name:"Trufflebloom of Moonlit Meadow",role:"plant",biome:"moonlit-meadow",eats:"sunlight",
      pop:{base:187,growth:0.237,carrying:1414,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.31,health:0.07},
      desc:"A plant of the moonlit meadow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2245",name:"Slime-moldcap of Salt Pans",role:"aquatic",biome:"salt-pans",eats:"plankton",
      pop:{base:351,growth:0.292,carrying:1743,seasonPeak:"summer"},
      effect:{food:-0.08,mood:0.39,health:0.0},
      desc:"A aquatic of the salt pans; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2246",name:"Moss-pigletfrond of Bamboo Hollow",role:"decomposer",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:177,growth:0.237,carrying:1967,seasonPeak:"autumn"},
      effect:{food:0.47,mood:0.03,health:0.22},
      desc:"A decomposer of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2247",name:"Planktonroot of Glacier Shelf",role:"herbivore",biome:"glacier-shelf",eats:"plant",
      pop:{base:351,growth:0.144,carrying:1160,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.35,health:-0.06},
      desc:"A herbivore of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2248",name:"Jellyshell of Savanna Bloom",role:"scavenger",biome:"savanna-bloom",eats:"detritus",
      pop:{base:74,growth:0.242,carrying:310,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.28,health:0.05},
      desc:"A scavenger of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2249",name:"Starfishwing of Deep Reef",role:"symbiont",biome:"deep-reef",eats:"host",
      pop:{base:30,growth:0.08,carrying:1178,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.13,health:-0.03},
      desc:"A symbiont of the deep reef; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2250",name:"Mosstail of Pine Highlands",role:"predator",biome:"pine-highlands",eats:"herbivore",
      pop:{base:229,growth:0.105,carrying:828,seasonPeak:"autumn"},
      effect:{food:0.37,mood:0.4,health:-0.03},
      desc:"A predator of the pine highlands; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2251",name:"Fernhorn of River Delta",role:"seed-disperser",biome:"river-delta",eats:"plant",
      pop:{base:59,growth:0.029,carrying:2049,seasonPeak:"winter"},
      effect:{food:0.36,mood:0.2,health:0.04},
      desc:"A seed-disperser of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2252",name:"Reedcrest of Fungal Hollow",role:"fungus",biome:"fungal-hollow",eats:"detritus",
      pop:{base:99,growth:0.249,carrying:335,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.0,health:0.1},
      desc:"A fungus of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2253",name:"Thistlemane of Storm Coast",role:"pollinator",biome:"storm-coast",eats:"plant",
      pop:{base:138,growth:0.235,carrying:1043,seasonPeak:"summer"},
      effect:{food:-0.06,mood:0.25,health:0.23},
      desc:"A pollinator of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2254",name:"Cloverpaw of Sunken Garden",role:"plant",biome:"sunken-garden",eats:"sunlight",
      pop:{base:394,growth:0.088,carrying:188,seasonPeak:"autumn"},
      effect:{food:0.03,mood:0.19,health:-0.01},
      desc:"A plant of the sunken garden; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2255",name:"Brambleeye of Amber Desert",role:"aquatic",biome:"amber-desert",eats:"plankton",
      pop:{base:43,growth:0.213,carrying:1189,seasonPeak:"winter"},
      effect:{food:0.3,mood:0.14,health:0.02},
      desc:"A aquatic of the amber desert; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2256",name:"Willowsong of Twilight Marsh",role:"decomposer",biome:"twilight-marsh",eats:"detritus",
      pop:{base:196,growth:0.039,carrying:1679,seasonPeak:"spring"},
      effect:{food:0.18,mood:0.35,health:0.14},
      desc:"A decomposer of the twilight marsh; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2257",name:"Alderdream of Wind Carved Canyon",role:"herbivore",biome:"wind-carved-canyon",eats:"plant",
      pop:{base:214,growth:0.151,carrying:953,seasonPeak:"summer"},
      effect:{food:0.39,mood:-0.06,health:0.06},
      desc:"A herbivore of the wind carved canyon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2258",name:"Birchspark of Pearl Lagoon",role:"scavenger",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:148,growth:0.268,carrying:1134,seasonPeak:"autumn"},
      effect:{food:0.35,mood:0.16,health:0.06},
      desc:"A scavenger of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2259",name:"Junipershade of Ironwood Forest",role:"symbiont",biome:"ironwood-forest",eats:"host",
      pop:{base:377,growth:0.03,carrying:285,seasonPeak:"winter"},
      effect:{food:0.5,mood:0.28,health:-0.09},
      desc:"A symbiont of the ironwood forest; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2260",name:"Heatherlight of Cloud Orchard",role:"predator",biome:"cloud-orchard",eats:"herbivore",
      pop:{base:354,growth:0.146,carrying:1172,seasonPeak:"spring"},
      effect:{food:0.02,mood:-0.02,health:0.08},
      desc:"A predator of the cloud orchard; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2261",name:"Sedgetide of Echoing Grotto",role:"seed-disperser",biome:"echoing-grotto",eats:"plant",
      pop:{base:298,growth:0.279,carrying:1383,seasonPeak:"summer"},
      effect:{food:0.47,mood:0.33,health:0.08},
      desc:"A seed-disperser of the echoing grotto; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2262",name:"Lichenstone of Firefly Vale",role:"fungus",biome:"firefly-vale",eats:"detritus",
      pop:{base:127,growth:0.025,carrying:964,seasonPeak:"autumn"},
      effect:{food:0.29,mood:0.01,health:0.12},
      desc:"A fungus of the firefly vale; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2263",name:"Algaeleaf of Basalt Columns",role:"pollinator",biome:"basalt-columns",eats:"plant",
      pop:{base:191,growth:0.206,carrying:1729,seasonPeak:"winter"},
      effect:{food:0.07,mood:0.04,health:-0.11},
      desc:"A pollinator of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2264",name:"Kelpseed of Lotus Ponds",role:"plant",biome:"lotus-ponds",eats:"sunlight",
      pop:{base:316,growth:0.245,carrying:1053,seasonPeak:"spring"},
      effect:{food:0.12,mood:0.32,health:-0.03},
      desc:"A plant of the lotus ponds; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2265",name:"Coralspore of Aurora Tundra",role:"aquatic",biome:"aurora-tundra",eats:"plankton",
      pop:{base:411,growth:0.256,carrying:243,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.15,health:-0.11},
      desc:"A aquatic of the aurora tundra; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2266",name:"Anemoneweb of Spice Terraces",role:"decomposer",biome:"spice-terraces",eats:"detritus",
      pop:{base:282,growth:0.25,carrying:506,seasonPeak:"autumn"},
      effect:{food:0.48,mood:0.27,health:0.17},
      desc:"A decomposer of the spice terraces; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2267",name:"Barnaclenest of Glass Beach",role:"herbivore",biome:"glass-beach",eats:"plant",
      pop:{base:256,growth:0.309,carrying:1559,seasonPeak:"winter"},
      effect:{food:0.01,mood:0.17,health:0.03},
      desc:"A herbivore of the glass beach; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2268",name:"Musselden of Mosswood",role:"seed-disperser",biome:"mosswood",eats:"plant",
      pop:{base:378,growth:0.312,carrying:1773,seasonPeak:"spring"},
      effect:{food:0.1,mood:0.27,health:-0.07},
      desc:"A seed-disperser of the mosswood; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2269",name:"Snailpool of Ember Dunes",role:"fungus",biome:"ember-dunes",eats:"detritus",
      pop:{base:214,growth:0.046,carrying:187,seasonPeak:"summer"},
      effect:{food:0.27,mood:0.24,health:0.11},
      desc:"A fungus of the ember dunes; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2270",name:"Beetlegrove of Frostmere",role:"pollinator",biome:"frostmere",eats:"plant",
      pop:{base:299,growth:0.138,carrying:746,seasonPeak:"autumn"},
      effect:{food:0.22,mood:0.19,health:-0.12},
      desc:"A pollinator of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2271",name:"Antmarsh of Coral Shallows",role:"plant",biome:"coral-shallows",eats:"sunlight",
      pop:{base:114,growth:0.033,carrying:2042,seasonPeak:"winter"},
      effect:{food:-0.08,mood:0.19,health:-0.01},
      desc:"A plant of the coral shallows; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2272",name:"Beecliff of Sky Isles",role:"aquatic",biome:"sky-isles",eats:"plankton",
      pop:{base:87,growth:0.116,carrying:273,seasonPeak:"spring"},
      effect:{food:0.41,mood:0.11,health:0.18},
      desc:"A aquatic of the sky isles; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2273",name:"Mothreef of Obsidian Caves",role:"decomposer",biome:"obsidian-caves",eats:"detritus",
      pop:{base:301,growth:0.044,carrying:1327,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.27,health:0.14},
      desc:"A decomposer of the obsidian caves; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2274",name:"Dragonflydune of Golden Steppe",role:"herbivore",biome:"golden-steppe",eats:"plant",
      pop:{base:40,growth:0.088,carrying:1671,seasonPeak:"autumn"},
      effect:{food:-0.04,mood:0.07,health:0.05},
      desc:"A herbivore of the golden steppe; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2275",name:"Frogkeeper of Mistfen",role:"scavenger",biome:"mistfen",eats:"detritus",
      pop:{base:224,growth:0.054,carrying:1267,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.04,health:-0.06},
      desc:"A scavenger of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2276",name:"Newtweaver of Crystal Grove",role:"symbiont",biome:"crystal-grove",eats:"host",
      pop:{base:275,growth:0.123,carrying:897,seasonPeak:"spring"},
      effect:{food:0.42,mood:0.08,health:0.04},
      desc:"A symbiont of the crystal grove; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2277",name:"Minnowdancer of Tidal Flats",role:"predator",biome:"tidal-flats",eats:"herbivore",
      pop:{base:181,growth:0.224,carrying:330,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.29,health:-0.11},
      desc:"A predator of the tidal flats; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2278",name:"Crabsinger of Ashen Caldera",role:"seed-disperser",biome:"ashen-caldera",eats:"plant",
      pop:{base:313,growth:0.202,carrying:1325,seasonPeak:"autumn"},
      effect:{food:0.31,mood:-0.09,health:0.16},
      desc:"A seed-disperser of the ashen caldera; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2279",name:"Shrimpburrower of Verdant Canopy",role:"fungus",biome:"verdant-canopy",eats:"detritus",
      pop:{base:182,growth:0.119,carrying:1824,seasonPeak:"winter"},
      effect:{food:0.38,mood:0.27,health:0.19},
      desc:"A fungus of the verdant canopy; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2280",name:"Volegrazer of Moonlit Meadow",role:"pollinator",biome:"moonlit-meadow",eats:"plant",
      pop:{base:191,growth:0.095,carrying:1124,seasonPeak:"spring"},
      effect:{food:0.01,mood:-0.03,health:-0.11},
      desc:"A pollinator of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2281",name:"Shrewhunter of Salt Pans",role:"plant",biome:"salt-pans",eats:"sunlight",
      pop:{base:106,growth:0.26,carrying:1361,seasonPeak:"summer"},
      effect:{food:0.22,mood:0.26,health:0.17},
      desc:"A plant of the salt pans; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2282",name:"Sparrowdrifter of Bamboo Hollow",role:"aquatic",biome:"bamboo-hollow",eats:"plankton",
      pop:{base:369,growth:0.316,carrying:1682,seasonPeak:"autumn"},
      effect:{food:0.27,mood:0.37,health:0.15},
      desc:"A aquatic of the bamboo hollow; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2283",name:"Finchbloom of Glacier Shelf",role:"decomposer",biome:"glacier-shelf",eats:"detritus",
      pop:{base:263,growth:0.155,carrying:1950,seasonPeak:"winter"},
      effect:{food:-0.04,mood:0.26,health:0.02},
      desc:"A decomposer of the glacier shelf; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2284",name:"Heroncap of Savanna Bloom",role:"herbivore",biome:"savanna-bloom",eats:"plant",
      pop:{base:278,growth:0.167,carrying:462,seasonPeak:"spring"},
      effect:{food:0.38,mood:0.22,health:0.08},
      desc:"A herbivore of the savanna bloom; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2285",name:"Owlfrond of Deep Reef",role:"scavenger",biome:"deep-reef",eats:"detritus",
      pop:{base:205,growth:0.298,carrying:994,seasonPeak:"summer"},
      effect:{food:0.17,mood:0.07,health:0.22},
      desc:"A scavenger of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2286",name:"Foxroot of Pine Highlands",role:"symbiont",biome:"pine-highlands",eats:"host",
      pop:{base:258,growth:0.23,carrying:914,seasonPeak:"autumn"},
      effect:{food:0.46,mood:0.12,health:0.12},
      desc:"A symbiont of the pine highlands; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2287",name:"Badgershell of River Delta",role:"predator",biome:"river-delta",eats:"herbivore",
      pop:{base:363,growth:0.03,carrying:374,seasonPeak:"winter"},
      effect:{food:0.12,mood:0.1,health:-0.03},
      desc:"A predator of the river delta; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2288",name:"Otterwing of Fungal Hollow",role:"seed-disperser",biome:"fungal-hollow",eats:"plant",
      pop:{base:321,growth:0.152,carrying:827,seasonPeak:"spring"},
      effect:{food:0.11,mood:0.19,health:-0.01},
      desc:"A seed-disperser of the fungal hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2289",name:"Molefin of Storm Coast",role:"fungus",biome:"storm-coast",eats:"detritus",
      pop:{base:346,growth:0.137,carrying:662,seasonPeak:"summer"},
      effect:{food:-0.02,mood:0.04,health:0.19},
      desc:"A fungus of the storm coast; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2290",name:"Battail of Sunken Garden",role:"pollinator",biome:"sunken-garden",eats:"plant",
      pop:{base:187,growth:0.258,carrying:482,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.34,health:0.17},
      desc:"A pollinator of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2291",name:"Spiderhorn of Amber Desert",role:"plant",biome:"amber-desert",eats:"sunlight",
      pop:{base:54,growth:0.306,carrying:1506,seasonPeak:"winter"},
      effect:{food:0.19,mood:0.39,health:0.03},
      desc:"A plant of the amber desert; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2292",name:"Wormcrest of Twilight Marsh",role:"aquatic",biome:"twilight-marsh",eats:"plankton",
      pop:{base:114,growth:0.183,carrying:1376,seasonPeak:"spring"},
      effect:{food:0.25,mood:0.28,health:0.2},
      desc:"A aquatic of the twilight marsh; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2293",name:"Mushroommane of Wind Carved Canyon",role:"decomposer",biome:"wind-carved-canyon",eats:"detritus",
      pop:{base:339,growth:0.21,carrying:292,seasonPeak:"summer"},
      effect:{food:0.43,mood:0.29,health:-0.09},
      desc:"A decomposer of the wind carved canyon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2294",name:"Trufflepaw of Pearl Lagoon",role:"herbivore",biome:"pearl-lagoon",eats:"plant",
      pop:{base:275,growth:0.037,carrying:1917,seasonPeak:"autumn"},
      effect:{food:0.1,mood:0.26,health:-0.11},
      desc:"A herbivore of the pearl lagoon; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2295",name:"Slime-moldeye of Ironwood Forest",role:"scavenger",biome:"ironwood-forest",eats:"detritus",
      pop:{base:223,growth:0.028,carrying:2004,seasonPeak:"winter"},
      effect:{food:-0.01,mood:0.12,health:0.09},
      desc:"A scavenger of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2296",name:"Moss-pigletsong of Cloud Orchard",role:"symbiont",biome:"cloud-orchard",eats:"host",
      pop:{base:263,growth:0.17,carrying:1409,seasonPeak:"spring"},
      effect:{food:0.08,mood:0.08,health:0.2},
      desc:"A symbiont of the cloud orchard; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2297",name:"Planktondream of Echoing Grotto",role:"predator",biome:"echoing-grotto",eats:"herbivore",
      pop:{base:305,growth:0.158,carrying:1752,seasonPeak:"summer"},
      effect:{food:0.31,mood:0.13,health:-0.15},
      desc:"A predator of the echoing grotto; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2298",name:"Jellyspark of Firefly Vale",role:"seed-disperser",biome:"firefly-vale",eats:"plant",
      pop:{base:138,growth:0.203,carrying:1463,seasonPeak:"autumn"},
      effect:{food:-0.0,mood:0.36,health:0.0},
      desc:"A seed-disperser of the firefly vale; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2299",name:"Starfishshade of Basalt Columns",role:"fungus",biome:"basalt-columns",eats:"detritus",
      pop:{base:123,growth:0.259,carrying:1024,seasonPeak:"winter"},
      effect:{food:0.31,mood:0.05,health:0.13},
      desc:"A fungus of the basalt columns; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2300",name:"Mosstide of Lotus Ponds",role:"pollinator",biome:"lotus-ponds",eats:"plant",
      pop:{base:100,growth:0.252,carrying:1063,seasonPeak:"spring"},
      effect:{food:0.09,mood:0.02,health:-0.12},
      desc:"A pollinator of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2301",name:"Fernstone of Aurora Tundra",role:"plant",biome:"aurora-tundra",eats:"sunlight",
      pop:{base:27,growth:0.177,carrying:1105,seasonPeak:"summer"},
      effect:{food:-0.03,mood:-0.08,health:0.05},
      desc:"A plant of the aurora tundra; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2302",name:"Reedleaf of Spice Terraces",role:"aquatic",biome:"spice-terraces",eats:"plankton",
      pop:{base:131,growth:0.14,carrying:113,seasonPeak:"autumn"},
      effect:{food:0.09,mood:0.28,health:-0.15},
      desc:"A aquatic of the spice terraces; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2303",name:"Thistleseed of Glass Beach",role:"decomposer",biome:"glass-beach",eats:"detritus",
      pop:{base:318,growth:0.235,carrying:596,seasonPeak:"winter"},
      effect:{food:-0.05,mood:0.2,health:-0.03},
      desc:"A decomposer of the glass beach; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2304",name:"Cloverspore of Mosswood",role:"predator",biome:"mosswood",eats:"herbivore",
      pop:{base:325,growth:0.182,carrying:1194,seasonPeak:"spring"},
      effect:{food:0.02,mood:0.3,health:0.06},
      desc:"A predator of the mosswood; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2305",name:"Brambleweb of Ember Dunes",role:"seed-disperser",biome:"ember-dunes",eats:"plant",
      pop:{base:309,growth:0.226,carrying:1271,seasonPeak:"summer"},
      effect:{food:0.41,mood:0.06,health:0.13},
      desc:"A seed-disperser of the ember dunes; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2306",name:"Willownest of Frostmere",role:"fungus",biome:"frostmere",eats:"detritus",
      pop:{base:42,growth:0.26,carrying:331,seasonPeak:"autumn"},
      effect:{food:0.02,mood:0.01,health:0.02},
      desc:"A fungus of the frostmere; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2307",name:"Alderden of Coral Shallows",role:"pollinator",biome:"coral-shallows",eats:"plant",
      pop:{base:146,growth:0.235,carrying:1228,seasonPeak:"winter"},
      effect:{food:0.46,mood:0.28,health:0.22},
      desc:"A pollinator of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2308",name:"Birchpool of Sky Isles",role:"plant",biome:"sky-isles",eats:"sunlight",
      pop:{base:246,growth:0.03,carrying:1737,seasonPeak:"spring"},
      effect:{food:0.14,mood:0.28,health:0.02},
      desc:"A plant of the sky isles; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2309",name:"Junipergrove of Obsidian Caves",role:"aquatic",biome:"obsidian-caves",eats:"plankton",
      pop:{base:379,growth:0.154,carrying:1972,seasonPeak:"summer"},
      effect:{food:0.06,mood:0.01,health:0.2},
      desc:"A aquatic of the obsidian caves; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2310",name:"Heathermarsh of Golden Steppe",role:"decomposer",biome:"golden-steppe",eats:"detritus",
      pop:{base:310,growth:0.205,carrying:733,seasonPeak:"autumn"},
      effect:{food:0.12,mood:0.32,health:0.05},
      desc:"A decomposer of the golden steppe; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2311",name:"Sedgecliff of Mistfen",role:"herbivore",biome:"mistfen",eats:"plant",
      pop:{base:240,growth:0.096,carrying:2093,seasonPeak:"winter"},
      effect:{food:0.42,mood:0.05,health:-0.1},
      desc:"A herbivore of the mistfen; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2312",name:"Lichenreef of Crystal Grove",role:"scavenger",biome:"crystal-grove",eats:"detritus",
      pop:{base:101,growth:0.023,carrying:1680,seasonPeak:"spring"},
      effect:{food:-0.09,mood:0.28,health:0.01},
      desc:"A scavenger of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2313",name:"Algaedune of Tidal Flats",role:"symbiont",biome:"tidal-flats",eats:"host",
      pop:{base:102,growth:0.085,carrying:976,seasonPeak:"summer"},
      effect:{food:0.11,mood:0.28,health:0.21},
      desc:"A symbiont of the tidal flats; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2314",name:"Kelpkeeper of Ashen Caldera",role:"predator",biome:"ashen-caldera",eats:"herbivore",
      pop:{base:376,growth:0.241,carrying:1323,seasonPeak:"autumn"},
      effect:{food:0.32,mood:0.34,health:0.23},
      desc:"A predator of the ashen caldera; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2315",name:"Coralweaver of Verdant Canopy",role:"seed-disperser",biome:"verdant-canopy",eats:"plant",
      pop:{base:208,growth:0.265,carrying:1232,seasonPeak:"winter"},
      effect:{food:0.34,mood:-0.04,health:0.04},
      desc:"A seed-disperser of the verdant canopy; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2316",name:"Anemonedancer of Moonlit Meadow",role:"fungus",biome:"moonlit-meadow",eats:"detritus",
      pop:{base:55,growth:0.13,carrying:2026,seasonPeak:"spring"},
      effect:{food:-0.06,mood:0.09,health:0.03},
      desc:"A fungus of the moonlit meadow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2317",name:"Barnaclesinger of Salt Pans",role:"pollinator",biome:"salt-pans",eats:"plant",
      pop:{base:22,growth:0.285,carrying:1932,seasonPeak:"summer"},
      effect:{food:0.33,mood:0.02,health:0.2},
      desc:"A pollinator of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2318",name:"Musselburrower of Bamboo Hollow",role:"plant",biome:"bamboo-hollow",eats:"sunlight",
      pop:{base:186,growth:0.059,carrying:318,seasonPeak:"autumn"},
      effect:{food:0.31,mood:-0.07,health:0.05},
      desc:"A plant of the bamboo hollow; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2319",name:"Snailgrazer of Glacier Shelf",role:"aquatic",biome:"glacier-shelf",eats:"plankton",
      pop:{base:344,growth:0.235,carrying:1451,seasonPeak:"winter"},
      effect:{food:0.4,mood:0.19,health:0.01},
      desc:"A aquatic of the glacier shelf; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2320",name:"Beetlehunter of Savanna Bloom",role:"decomposer",biome:"savanna-bloom",eats:"detritus",
      pop:{base:100,growth:0.219,carrying:205,seasonPeak:"spring"},
      effect:{food:0.44,mood:0.11,health:0.09},
      desc:"A decomposer of the savanna bloom; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2321",name:"Antdrifter of Deep Reef",role:"herbivore",biome:"deep-reef",eats:"plant",
      pop:{base:123,growth:0.056,carrying:1170,seasonPeak:"summer"},
      effect:{food:0.25,mood:0.01,health:0.15},
      desc:"A herbivore of the deep reef; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2322",name:"Beebloom of Pine Highlands",role:"scavenger",biome:"pine-highlands",eats:"detritus",
      pop:{base:52,growth:0.034,carrying:1501,seasonPeak:"autumn"},
      effect:{food:0.42,mood:0.1,health:-0.14},
      desc:"A scavenger of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2323",name:"Mothcap of River Delta",role:"symbiont",biome:"river-delta",eats:"host",
      pop:{base:246,growth:0.221,carrying:264,seasonPeak:"winter"},
      effect:{food:0.39,mood:-0.06,health:0.24},
      desc:"A symbiont of the river delta; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2324",name:"Dragonflyfrond of Fungal Hollow",role:"predator",biome:"fungal-hollow",eats:"herbivore",
      pop:{base:294,growth:0.287,carrying:1259,seasonPeak:"spring"},
      effect:{food:0.46,mood:-0.05,health:-0.1},
      desc:"A predator of the fungal hollow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2325",name:"Frogroot of Storm Coast",role:"seed-disperser",biome:"storm-coast",eats:"plant",
      pop:{base:300,growth:0.261,carrying:1366,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.1,health:0.16},
      desc:"A seed-disperser of the storm coast; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2326",name:"Newtshell of Sunken Garden",role:"fungus",biome:"sunken-garden",eats:"detritus",
      pop:{base:283,growth:0.208,carrying:150,seasonPeak:"autumn"},
      effect:{food:-0.02,mood:0.19,health:0.02},
      desc:"A fungus of the sunken garden; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2327",name:"Minnowwing of Amber Desert",role:"pollinator",biome:"amber-desert",eats:"plant",
      pop:{base:40,growth:0.086,carrying:1478,seasonPeak:"winter"},
      effect:{food:0.11,mood:0.02,health:0.05},
      desc:"A pollinator of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2328",name:"Crabfin of Twilight Marsh",role:"plant",biome:"twilight-marsh",eats:"sunlight",
      pop:{base:372,growth:0.285,carrying:877,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.28,health:-0.06},
      desc:"A plant of the twilight marsh; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2329",name:"Shrimptail of Wind Carved Canyon",role:"aquatic",biome:"wind-carved-canyon",eats:"plankton",
      pop:{base:265,growth:0.044,carrying:1413,seasonPeak:"summer"},
      effect:{food:0.09,mood:-0.08,health:0.07},
      desc:"A aquatic of the wind carved canyon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2330",name:"Volehorn of Pearl Lagoon",role:"decomposer",biome:"pearl-lagoon",eats:"detritus",
      pop:{base:107,growth:0.069,carrying:828,seasonPeak:"autumn"},
      effect:{food:0.36,mood:-0.08,health:-0.1},
      desc:"A decomposer of the pearl lagoon; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2331",name:"Shrewcrest of Ironwood Forest",role:"herbivore",biome:"ironwood-forest",eats:"plant",
      pop:{base:286,growth:0.069,carrying:412,seasonPeak:"winter"},
      effect:{food:0.3,mood:0.32,health:-0.02},
      desc:"A herbivore of the ironwood forest; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2332",name:"Sparrowmane of Cloud Orchard",role:"scavenger",biome:"cloud-orchard",eats:"detritus",
      pop:{base:357,growth:0.15,carrying:879,seasonPeak:"spring"},
      effect:{food:0.41,mood:0.35,health:0.1},
      desc:"A scavenger of the cloud orchard; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2333",name:"Finchpaw of Echoing Grotto",role:"symbiont",biome:"echoing-grotto",eats:"host",
      pop:{base:69,growth:0.081,carrying:1520,seasonPeak:"summer"},
      effect:{food:0.28,mood:-0.01,health:0.23},
      desc:"A symbiont of the echoing grotto; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2334",name:"Heroneye of Firefly Vale",role:"predator",biome:"firefly-vale",eats:"herbivore",
      pop:{base:100,growth:0.294,carrying:623,seasonPeak:"autumn"},
      effect:{food:0.19,mood:0.28,health:0.24},
      desc:"A predator of the firefly vale; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2335",name:"Owlsong of Basalt Columns",role:"seed-disperser",biome:"basalt-columns",eats:"plant",
      pop:{base:383,growth:0.21,carrying:711,seasonPeak:"winter"},
      effect:{food:0.07,mood:-0.06,health:0.23},
      desc:"A seed-disperser of the basalt columns; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2336",name:"Foxdream of Lotus Ponds",role:"fungus",biome:"lotus-ponds",eats:"detritus",
      pop:{base:165,growth:0.111,carrying:965,seasonPeak:"spring"},
      effect:{food:0.32,mood:0.03,health:0.08},
      desc:"A fungus of the lotus ponds; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2337",name:"Badgerspark of Aurora Tundra",role:"pollinator",biome:"aurora-tundra",eats:"plant",
      pop:{base:116,growth:0.058,carrying:1232,seasonPeak:"summer"},
      effect:{food:0.19,mood:0.25,health:0.08},
      desc:"A pollinator of the aurora tundra; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2338",name:"Ottershade of Spice Terraces",role:"plant",biome:"spice-terraces",eats:"sunlight",
      pop:{base:419,growth:0.283,carrying:479,seasonPeak:"autumn"},
      effect:{food:0.14,mood:0.28,health:0.14},
      desc:"A plant of the spice terraces; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2339",name:"Molelight of Glass Beach",role:"aquatic",biome:"glass-beach",eats:"plankton",
      pop:{base:190,growth:0.245,carrying:1860,seasonPeak:"winter"},
      effect:{food:0.36,mood:-0.06,health:-0.06},
      desc:"A aquatic of the glass beach; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2340",name:"Battide of Mosswood",role:"symbiont",biome:"mosswood",eats:"host",
      pop:{base:214,growth:0.135,carrying:517,seasonPeak:"spring"},
      effect:{food:0.37,mood:0.25,health:-0.03},
      desc:"A symbiont of the mosswood; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2341",name:"Spiderstone of Ember Dunes",role:"predator",biome:"ember-dunes",eats:"herbivore",
      pop:{base:397,growth:0.207,carrying:1762,seasonPeak:"summer"},
      effect:{food:-0.06,mood:0.11,health:0.1},
      desc:"A predator of the ember dunes; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2342",name:"Wormleaf of Frostmere",role:"seed-disperser",biome:"frostmere",eats:"plant",
      pop:{base:41,growth:0.183,carrying:218,seasonPeak:"autumn"},
      effect:{food:0.06,mood:0.12,health:0.23},
      desc:"A seed-disperser of the frostmere; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2343",name:"Mushroomseed of Coral Shallows",role:"fungus",biome:"coral-shallows",eats:"detritus",
      pop:{base:162,growth:0.112,carrying:822,seasonPeak:"winter"},
      effect:{food:-0.09,mood:0.26,health:-0.11},
      desc:"A fungus of the coral shallows; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2344",name:"Trufflespore of Sky Isles",role:"pollinator",biome:"sky-isles",eats:"plant",
      pop:{base:379,growth:0.263,carrying:890,seasonPeak:"spring"},
      effect:{food:0.15,mood:0.0,health:-0.11},
      desc:"A pollinator of the sky isles; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2345",name:"Slime-moldweb of Obsidian Caves",role:"plant",biome:"obsidian-caves",eats:"sunlight",
      pop:{base:333,growth:0.271,carrying:1133,seasonPeak:"summer"},
      effect:{food:0.15,mood:0.08,health:-0.12},
      desc:"A plant of the obsidian caves; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2346",name:"Moss-pigletnest of Golden Steppe",role:"aquatic",biome:"golden-steppe",eats:"plankton",
      pop:{base:303,growth:0.031,carrying:496,seasonPeak:"autumn"},
      effect:{food:0.29,mood:-0.04,health:0.1},
      desc:"A aquatic of the golden steppe; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2347",name:"Planktonden of Mistfen",role:"decomposer",biome:"mistfen",eats:"detritus",
      pop:{base:77,growth:0.027,carrying:575,seasonPeak:"winter"},
      effect:{food:-0.03,mood:0.27,health:0.11},
      desc:"A decomposer of the mistfen; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2348",name:"Jellypool of Crystal Grove",role:"herbivore",biome:"crystal-grove",eats:"plant",
      pop:{base:389,growth:0.292,carrying:1026,seasonPeak:"spring"},
      effect:{food:0.36,mood:0.02,health:0.14},
      desc:"A herbivore of the crystal grove; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2349",name:"Starfishgrove of Tidal Flats",role:"scavenger",biome:"tidal-flats",eats:"detritus",
      pop:{base:229,growth:0.072,carrying:597,seasonPeak:"summer"},
      effect:{food:0.13,mood:-0.02,health:0.09},
      desc:"A scavenger of the tidal flats; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2350",name:"Mosscliff of Ashen Caldera",role:"symbiont",biome:"ashen-caldera",eats:"host",
      pop:{base:169,growth:0.241,carrying:1773,seasonPeak:"autumn"},
      effect:{food:0.04,mood:-0.07,health:0.23},
      desc:"A symbiont of the ashen caldera; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2351",name:"Fernreef of Verdant Canopy",role:"predator",biome:"verdant-canopy",eats:"herbivore",
      pop:{base:178,growth:0.205,carrying:1248,seasonPeak:"winter"},
      effect:{food:0.19,mood:0.24,health:0.23},
      desc:"A predator of the verdant canopy; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2352",name:"Reeddune of Moonlit Meadow",role:"seed-disperser",biome:"moonlit-meadow",eats:"plant",
      pop:{base:261,growth:0.123,carrying:420,seasonPeak:"spring"},
      effect:{food:0.35,mood:0.24,health:0.01},
      desc:"A seed-disperser of the moonlit meadow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2353",name:"Thistlekeeper of Salt Pans",role:"fungus",biome:"salt-pans",eats:"detritus",
      pop:{base:289,growth:0.253,carrying:1563,seasonPeak:"summer"},
      effect:{food:0.45,mood:0.08,health:0.14},
      desc:"A fungus of the salt pans; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2354",name:"Cloverweaver of Bamboo Hollow",role:"pollinator",biome:"bamboo-hollow",eats:"plant",
      pop:{base:392,growth:0.239,carrying:1243,seasonPeak:"autumn"},
      effect:{food:-0.06,mood:0.34,health:-0.08},
      desc:"A pollinator of the bamboo hollow; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2355",name:"Brambledancer of Glacier Shelf",role:"plant",biome:"glacier-shelf",eats:"sunlight",
      pop:{base:418,growth:0.183,carrying:1107,seasonPeak:"winter"},
      effect:{food:0.44,mood:-0.09,health:0.22},
      desc:"A plant of the glacier shelf; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2356",name:"Willowsinger of Savanna Bloom",role:"aquatic",biome:"savanna-bloom",eats:"plankton",
      pop:{base:236,growth:0.271,carrying:1993,seasonPeak:"spring"},
      effect:{food:-0.05,mood:0.04,health:-0.07},
      desc:"A aquatic of the savanna bloom; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2357",name:"Alderburrower of Deep Reef",role:"decomposer",biome:"deep-reef",eats:"detritus",
      pop:{base:283,growth:0.281,carrying:316,seasonPeak:"summer"},
      effect:{food:0.23,mood:0.08,health:-0.05},
      desc:"A decomposer of the deep reef; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2358",name:"Birchgrazer of Pine Highlands",role:"herbivore",biome:"pine-highlands",eats:"plant",
      pop:{base:158,growth:0.18,carrying:1903,seasonPeak:"autumn"},
      effect:{food:0.16,mood:-0.07,health:0.14},
      desc:"A herbivore of the pine highlands; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2359",name:"Juniperhunter of River Delta",role:"scavenger",biome:"river-delta",eats:"detritus",
      pop:{base:379,growth:0.141,carrying:668,seasonPeak:"winter"},
      effect:{food:0.18,mood:-0.0,health:0.02},
      desc:"A scavenger of the river delta; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2360",name:"Heatherdrifter of Fungal Hollow",role:"symbiont",biome:"fungal-hollow",eats:"host",
      pop:{base:357,growth:0.13,carrying:1113,seasonPeak:"spring"},
      effect:{food:0.01,mood:0.37,health:0.2},
      desc:"A symbiont of the fungal hollow; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2361",name:"Sedgebloom of Storm Coast",role:"predator",biome:"storm-coast",eats:"herbivore",
      pop:{base:349,growth:0.177,carrying:1169,seasonPeak:"summer"},
      effect:{food:0.39,mood:0.23,health:0.03},
      desc:"A predator of the storm coast; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2362",name:"Lichencap of Sunken Garden",role:"seed-disperser",biome:"sunken-garden",eats:"plant",
      pop:{base:192,growth:0.058,carrying:741,seasonPeak:"autumn"},
      effect:{food:0.24,mood:0.12,health:0.06},
      desc:"A seed-disperser of the sunken garden; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2363",name:"Algaefrond of Amber Desert",role:"fungus",biome:"amber-desert",eats:"detritus",
      pop:{base:361,growth:0.089,carrying:274,seasonPeak:"winter"},
      effect:{food:0.15,mood:0.26,health:0.17},
      desc:"A fungus of the amber desert; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2364",name:"Kelproot of Twilight Marsh",role:"pollinator",biome:"twilight-marsh",eats:"plant",
      pop:{base:133,growth:0.255,carrying:791,seasonPeak:"spring"},
      effect:{food:0.33,mood:0.26,health:-0.01},
      desc:"A pollinator of the twilight marsh; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2365",name:"Coralshell of Wind Carved Canyon",role:"plant",biome:"wind-carved-canyon",eats:"sunlight",
      pop:{base:287,growth:0.191,carrying:160,seasonPeak:"summer"},
      effect:{food:-0.05,mood:0.35,health:0.09},
      desc:"A plant of the wind carved canyon; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2366",name:"Anemonewing of Pearl Lagoon",role:"aquatic",biome:"pearl-lagoon",eats:"plankton",
      pop:{base:28,growth:0.281,carrying:1270,seasonPeak:"autumn"},
      effect:{food:0.1,mood:-0.01,health:-0.06},
      desc:"A aquatic of the pearl lagoon; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2367",name:"Barnaclefin of Ironwood Forest",role:"decomposer",biome:"ironwood-forest",eats:"detritus",
      pop:{base:140,growth:0.053,carrying:1596,seasonPeak:"winter"},
      effect:{food:0.04,mood:0.14,health:0.19},
      desc:"A decomposer of the ironwood forest; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2368",name:"Musseltail of Cloud Orchard",role:"herbivore",biome:"cloud-orchard",eats:"plant",
      pop:{base:93,growth:0.233,carrying:105,seasonPeak:"spring"},
      effect:{food:0.31,mood:-0.07,health:0.06},
      desc:"A herbivore of the cloud orchard; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2369",name:"Snailhorn of Echoing Grotto",role:"scavenger",biome:"echoing-grotto",eats:"detritus",
      pop:{base:381,growth:0.095,carrying:684,seasonPeak:"summer"},
      effect:{food:0.0,mood:-0.08,health:-0.01},
      desc:"A scavenger of the echoing grotto; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2370",name:"Beetlecrest of Firefly Vale",role:"symbiont",biome:"firefly-vale",eats:"host",
      pop:{base:104,growth:0.26,carrying:697,seasonPeak:"autumn"},
      effect:{food:0.19,mood:0.16,health:0.14},
      desc:"A symbiont of the firefly vale; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2371",name:"Antmane of Basalt Columns",role:"predator",biome:"basalt-columns",eats:"herbivore",
      pop:{base:342,growth:0.189,carrying:2051,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.08,health:0.18},
      desc:"A predator of the basalt columns; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2372",name:"Beepaw of Lotus Ponds",role:"seed-disperser",biome:"lotus-ponds",eats:"plant",
      pop:{base:365,growth:0.054,carrying:1426,seasonPeak:"spring"},
      effect:{food:0.18,mood:-0.06,health:0.21},
      desc:"A seed-disperser of the lotus ponds; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2373",name:"Motheye of Aurora Tundra",role:"fungus",biome:"aurora-tundra",eats:"detritus",
      pop:{base:142,growth:0.185,carrying:1394,seasonPeak:"summer"},
      effect:{food:0.32,mood:-0.0,health:0.08},
      desc:"A fungus of the aurora tundra; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2374",name:"Dragonflysong of Spice Terraces",role:"pollinator",biome:"spice-terraces",eats:"plant",
      pop:{base:405,growth:0.062,carrying:856,seasonPeak:"autumn"},
      effect:{food:-0.08,mood:-0.01,health:0.18},
      desc:"A pollinator of the spice terraces; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2375",name:"Frogdream of Glass Beach",role:"plant",biome:"glass-beach",eats:"sunlight",
      pop:{base:295,growth:0.269,carrying:2026,seasonPeak:"winter"},
      effect:{food:0.32,mood:0.04,health:0.1},
      desc:"A plant of the glass beach; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2376",name:"Newtspark of Mosswood",role:"scavenger",biome:"mosswood",eats:"detritus",
      pop:{base:64,growth:0.079,carrying:261,seasonPeak:"spring"},
      effect:{food:-0.07,mood:-0.02,health:0.16},
      desc:"A scavenger of the mosswood; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2377",name:"Minnowshade of Ember Dunes",role:"symbiont",biome:"ember-dunes",eats:"host",
      pop:{base:351,growth:0.113,carrying:611,seasonPeak:"summer"},
      effect:{food:0.09,mood:0.3,health:-0.06},
      desc:"A symbiont of the ember dunes; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2378",name:"Crablight of Frostmere",role:"predator",biome:"frostmere",eats:"herbivore",
      pop:{base:377,growth:0.264,carrying:824,seasonPeak:"autumn"},
      effect:{food:-0.09,mood:0.05,health:0.04},
      desc:"A predator of the frostmere; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2379",name:"Shrimptide of Coral Shallows",role:"seed-disperser",biome:"coral-shallows",eats:"plant",
      pop:{base:205,growth:0.035,carrying:1355,seasonPeak:"winter"},
      effect:{food:0.01,mood:-0.07,health:0.13},
      desc:"A seed-disperser of the coral shallows; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2380",name:"Volestone of Sky Isles",role:"fungus",biome:"sky-isles",eats:"detritus",
      pop:{base:289,growth:0.304,carrying:605,seasonPeak:"spring"},
      effect:{food:0.22,mood:0.11,health:-0.11},
      desc:"A fungus of the sky isles; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2381",name:"Shrewleaf of Obsidian Caves",role:"pollinator",biome:"obsidian-caves",eats:"plant",
      pop:{base:51,growth:0.279,carrying:382,seasonPeak:"summer"},
      effect:{food:0.29,mood:0.23,health:0.06},
      desc:"A pollinator of the obsidian caves; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2382",name:"Sparrowseed of Golden Steppe",role:"plant",biome:"golden-steppe",eats:"sunlight",
      pop:{base:92,growth:0.061,carrying:1601,seasonPeak:"autumn"},
      effect:{food:0.41,mood:0.33,health:0.02},
      desc:"A plant of the golden steppe; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2383",name:"Finchspore of Mistfen",role:"aquatic",biome:"mistfen",eats:"plankton",
      pop:{base:388,growth:0.046,carrying:1589,seasonPeak:"winter"},
      effect:{food:0.03,mood:0.27,health:0.11},
      desc:"A aquatic of the mistfen; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2384",name:"Heronweb of Crystal Grove",role:"decomposer",biome:"crystal-grove",eats:"detritus",
      pop:{base:161,growth:0.286,carrying:741,seasonPeak:"spring"},
      effect:{food:0.0,mood:0.22,health:0.25},
      desc:"A decomposer of the crystal grove; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2385",name:"Owlnest of Tidal Flats",role:"herbivore",biome:"tidal-flats",eats:"plant",
      pop:{base:175,growth:0.09,carrying:537,seasonPeak:"summer"},
      effect:{food:0.37,mood:0.33,health:-0.03},
      desc:"A herbivore of the tidal flats; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2386",name:"Foxden of Ashen Caldera",role:"scavenger",biome:"ashen-caldera",eats:"detritus",
      pop:{base:271,growth:0.151,carrying:1471,seasonPeak:"autumn"},
      effect:{food:0.37,mood:-0.07,health:0.15},
      desc:"A scavenger of the ashen caldera; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2387",name:"Badgerpool of Verdant Canopy",role:"symbiont",biome:"verdant-canopy",eats:"host",
      pop:{base:344,growth:0.159,carrying:275,seasonPeak:"winter"},
      effect:{food:0.05,mood:0.26,health:0.17},
      desc:"A symbiont of the verdant canopy; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2388",name:"Ottergrove of Moonlit Meadow",role:"predator",biome:"moonlit-meadow",eats:"herbivore",
      pop:{base:367,growth:0.163,carrying:639,seasonPeak:"spring"},
      effect:{food:0.06,mood:0.24,health:0.03},
      desc:"A predator of the moonlit meadow; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2389",name:"Molemarsh of Salt Pans",role:"seed-disperser",biome:"salt-pans",eats:"plant",
      pop:{base:284,growth:0.149,carrying:1698,seasonPeak:"summer"},
      effect:{food:0.24,mood:0.17,health:-0.01},
      desc:"A seed-disperser of the salt pans; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2390",name:"Batcliff of Bamboo Hollow",role:"fungus",biome:"bamboo-hollow",eats:"detritus",
      pop:{base:309,growth:0.112,carrying:1427,seasonPeak:"autumn"},
      effect:{food:0.0,mood:0.06,health:0.18},
      desc:"A fungus of the bamboo hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2391",name:"Spiderreef of Glacier Shelf",role:"pollinator",biome:"glacier-shelf",eats:"plant",
      pop:{base:62,growth:0.25,carrying:590,seasonPeak:"winter"},
      effect:{food:0.17,mood:0.24,health:0.22},
      desc:"A pollinator of the glacier shelf; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2392",name:"Wormdune of Savanna Bloom",role:"plant",biome:"savanna-bloom",eats:"sunlight",
      pop:{base:104,growth:0.177,carrying:2054,seasonPeak:"spring"},
      effect:{food:0.11,mood:0.13,health:0.0},
      desc:"A plant of the savanna bloom; it feeds on sunlight and keeps the living web in tension and balance."
    },
    {
      id:"eco-2393",name:"Mushroomkeeper of Deep Reef",role:"aquatic",biome:"deep-reef",eats:"plankton",
      pop:{base:274,growth:0.098,carrying:506,seasonPeak:"summer"},
      effect:{food:-0.04,mood:0.11,health:0.07},
      desc:"A aquatic of the deep reef; it feeds on plankton and keeps the living web in tension and balance."
    },
    {
      id:"eco-2394",name:"Truffleweaver of Pine Highlands",role:"decomposer",biome:"pine-highlands",eats:"detritus",
      pop:{base:352,growth:0.176,carrying:2065,seasonPeak:"autumn"},
      effect:{food:0.07,mood:-0.04,health:0.07},
      desc:"A decomposer of the pine highlands; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2395",name:"Slime-molddancer of River Delta",role:"herbivore",biome:"river-delta",eats:"plant",
      pop:{base:100,growth:0.028,carrying:1877,seasonPeak:"winter"},
      effect:{food:0.24,mood:0.25,health:0.16},
      desc:"A herbivore of the river delta; it feeds on plant and keeps the living web in tension and balance."
    },
    {
      id:"eco-2396",name:"Moss-pigletsinger of Fungal Hollow",role:"scavenger",biome:"fungal-hollow",eats:"detritus",
      pop:{base:32,growth:0.158,carrying:951,seasonPeak:"spring"},
      effect:{food:0.19,mood:0.01,health:0.02},
      desc:"A scavenger of the fungal hollow; it feeds on detritus and keeps the living web in tension and balance."
    },
    {
      id:"eco-2397",name:"Planktonburrower of Storm Coast",role:"symbiont",biome:"storm-coast",eats:"host",
      pop:{base:140,growth:0.295,carrying:1769,seasonPeak:"summer"},
      effect:{food:0.01,mood:0.15,health:0.1},
      desc:"A symbiont of the storm coast; it feeds on host and keeps the living web in tension and balance."
    },
    {
      id:"eco-2398",name:"Jellygrazer of Sunken Garden",role:"predator",biome:"sunken-garden",eats:"herbivore",
      pop:{base:24,growth:0.115,carrying:1911,seasonPeak:"autumn"},
      effect:{food:0.49,mood:0.27,health:-0.08},
      desc:"A predator of the sunken garden; it feeds on herbivore and keeps the living web in tension and balance."
    },
    {
      id:"eco-2399",name:"Starfishhunter of Amber Desert",role:"seed-disperser",biome:"amber-desert",eats:"plant",
      pop:{base:59,growth:0.053,carrying:1346,seasonPeak:"winter"},
      effect:{food:0.39,mood:0.12,health:0.13},
      desc:"A seed-disperser of the amber desert; it feeds on plant and keeps the living web in tension and balance."
    },
  ];
  D.biomes = [
    {
      id:"mosswood",name:"Mosswood",temp:5,humidity:91,fertility:0.49,
      hue:0,desc:"The mosswood: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"ember-dunes",name:"Ember Dunes",temp:2,humidity:87,fertility:0.58,
      hue:47,desc:"The ember dunes: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"frostmere",name:"Frostmere",temp:7,humidity:48,fertility:0.89,
      hue:94,desc:"The frostmere: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"coral-shallows",name:"Coral Shallows",temp:21,humidity:90,fertility:0.38,
      hue:141,desc:"The coral shallows: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"sky-isles",name:"Sky Isles",temp:7,humidity:35,fertility:0.46,
      hue:188,desc:"The sky isles: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"obsidian-caves",name:"Obsidian Caves",temp:21,humidity:54,fertility:0.78,
      hue:235,desc:"The obsidian caves: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"golden-steppe",name:"Golden Steppe",temp:20,humidity:60,fertility:0.97,
      hue:282,desc:"The golden steppe: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"mistfen",name:"Mistfen",temp:9,humidity:15,fertility:0.85,
      hue:329,desc:"The mistfen: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"crystal-grove",name:"Crystal Grove",temp:4,humidity:59,fertility:0.82,
      hue:16,desc:"The crystal grove: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"tidal-flats",name:"Tidal Flats",temp:11,humidity:56,fertility:1.01,
      hue:63,desc:"The tidal flats: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"ashen-caldera",name:"Ashen Caldera",temp:7,humidity:34,fertility:0.64,
      hue:110,desc:"The ashen caldera: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"verdant-canopy",name:"Verdant Canopy",temp:7,humidity:85,fertility:0.53,
      hue:157,desc:"The verdant canopy: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"moonlit-meadow",name:"Moonlit Meadow",temp:24,humidity:67,fertility:0.73,
      hue:204,desc:"The moonlit meadow: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"salt-pans",name:"Salt Pans",temp:24,humidity:50,fertility:1.08,
      hue:251,desc:"The salt pans: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"bamboo-hollow",name:"Bamboo Hollow",temp:12,humidity:40,fertility:1.16,
      hue:298,desc:"The bamboo hollow: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"glacier-shelf",name:"Glacier Shelf",temp:6,humidity:93,fertility:0.96,
      hue:345,desc:"The glacier shelf: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"savanna-bloom",name:"Savanna Bloom",temp:13,humidity:75,fertility:0.9,
      hue:32,desc:"The savanna bloom: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"deep-reef",name:"Deep Reef",temp:6,humidity:37,fertility:0.98,
      hue:79,desc:"The deep reef: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"pine-highlands",name:"Pine Highlands",temp:16,humidity:84,fertility:0.93,
      hue:126,desc:"The pine highlands: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"river-delta",name:"River Delta",temp:11,humidity:83,fertility:1.06,
      hue:173,desc:"The river delta: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"fungal-hollow",name:"Fungal Hollow",temp:21,humidity:86,fertility:1.0,
      hue:220,desc:"The fungal hollow: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"storm-coast",name:"Storm Coast",temp:16,humidity:27,fertility:0.34,
      hue:267,desc:"The storm coast: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"sunken-garden",name:"Sunken Garden",temp:3,humidity:23,fertility:0.97,
      hue:314,desc:"The sunken garden: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"amber-desert",name:"Amber Desert",temp:23,humidity:59,fertility:1.19,
      hue:1,desc:"The amber desert: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"twilight-marsh",name:"Twilight Marsh",temp:-1,humidity:44,fertility:1.01,
      hue:48,desc:"The twilight marsh: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"wind-carved-canyon",name:"Wind Carved Canyon",temp:18,humidity:78,fertility:0.47,
      hue:95,desc:"The wind carved canyon: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"pearl-lagoon",name:"Pearl Lagoon",temp:-7,humidity:35,fertility:0.94,
      hue:142,desc:"The pearl lagoon: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"ironwood-forest",name:"Ironwood Forest",temp:24,humidity:84,fertility:0.74,
      hue:189,desc:"The ironwood forest: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"cloud-orchard",name:"Cloud Orchard",temp:5,humidity:48,fertility:1.06,
      hue:236,desc:"The cloud orchard: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"echoing-grotto",name:"Echoing Grotto",temp:19,humidity:30,fertility:1.13,
      hue:283,desc:"The echoing grotto: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"firefly-vale",name:"Firefly Vale",temp:28,humidity:56,fertility:1.15,
      hue:330,desc:"The firefly vale: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"basalt-columns",name:"Basalt Columns",temp:28,humidity:67,fertility:0.78,
      hue:17,desc:"The basalt columns: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"lotus-ponds",name:"Lotus Ponds",temp:-5,humidity:65,fertility:0.97,
      hue:64,desc:"The lotus ponds: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"aurora-tundra",name:"Aurora Tundra",temp:22,humidity:60,fertility:0.71,
      hue:111,desc:"The aurora tundra: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"spice-terraces",name:"Spice Terraces",temp:29,humidity:15,fertility:0.5,
      hue:158,desc:"The spice terraces: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
    {
      id:"glass-beach",name:"Glass Beach",temp:7,humidity:77,fertility:0.95,
      hue:205,desc:"The glass beach: a habitat whose weather, food web, and light shape every creature that calls it home."
    },
  ];
  D.weather = [
    {
      id:"wx-00",name:"Clear Dawn — spring",tempDelta:1,mood:3,energy:-5,rain:0.83,
      desc:"Weather like clear dawn nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-01",name:"Soft Rain — summer",tempDelta:1,mood:-3,energy:0,rain:0.94,
      desc:"Weather like soft rain nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-02",name:"Warm Breeze — autumn",tempDelta:-4,mood:6,energy:3,rain:0.46,
      desc:"Weather like warm breeze nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-03",name:"Thunderhead — winter",tempDelta:4,mood:0,energy:6,rain:0.3,
      desc:"Weather like thunderhead nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-04",name:"Mist — spring",tempDelta:-1,mood:-5,energy:-4,rain:0.11,
      desc:"Weather like mist nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-05",name:"Frost — summer",tempDelta:7,mood:5,energy:-1,rain:0.05,
      desc:"Weather like frost nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-06",name:"Heat Shimmer — autumn",tempDelta:8,mood:8,energy:-5,rain:0.76,
      desc:"Weather like heat shimmer nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-07",name:"Gentle Snow — winter",tempDelta:-1,mood:-3,energy:2,rain:0.31,
      desc:"Weather like gentle snow nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-08",name:"Golden Dusk — spring",tempDelta:-3,mood:0,energy:-5,rain:0.82,
      desc:"Weather like golden dusk nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-09",name:"Storm Gusts — summer",tempDelta:-6,mood:3,energy:4,rain:0.9,
      desc:"Weather like storm gusts nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-10",name:"Drizzle — autumn",tempDelta:-8,mood:1,energy:0,rain:0.49,
      desc:"Weather like drizzle nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-11",name:"Rainbow Hour — winter",tempDelta:5,mood:-3,energy:3,rain:0.95,
      desc:"Weather like rainbow hour nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-12",name:"Still Air — spring",tempDelta:7,mood:8,energy:0,rain:0.26,
      desc:"Weather like still air nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-13",name:"Sea Spray — summer",tempDelta:-1,mood:2,energy:-4,rain:0.39,
      desc:"Weather like sea spray nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-14",name:"Pollen Drift — autumn",tempDelta:-2,mood:3,energy:-5,rain:0.17,
      desc:"Weather like pollen drift nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-15",name:"Ember Wind — winter",tempDelta:4,mood:-3,energy:0,rain:0.45,
      desc:"Weather like ember wind nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-16",name:"Moonlit Calm — spring",tempDelta:4,mood:2,energy:-3,rain:0.57,
      desc:"Weather like moonlit calm nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-17",name:"Hail Patter — summer",tempDelta:5,mood:-1,energy:0,rain:0.92,
      desc:"Weather like hail patter nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-18",name:"Fog Bank — autumn",tempDelta:-2,mood:-3,energy:-6,rain:0.42,
      desc:"Weather like fog bank nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-19",name:"Sun Shower — winter",tempDelta:6,mood:1,energy:-3,rain:0.9,
      desc:"Weather like sun shower nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-20",name:"Clear Dawn — spring",tempDelta:-8,mood:3,energy:-1,rain:0.13,
      desc:"Weather like clear dawn nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-21",name:"Soft Rain — summer",tempDelta:1,mood:-4,energy:5,rain:0.61,
      desc:"Weather like soft rain nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-22",name:"Warm Breeze — autumn",tempDelta:1,mood:-5,energy:-1,rain:0.8,
      desc:"Weather like warm breeze nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-23",name:"Thunderhead — winter",tempDelta:-6,mood:8,energy:-6,rain:0.36,
      desc:"Weather like thunderhead nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-24",name:"Mist — spring",tempDelta:-6,mood:-2,energy:5,rain:0.13,
      desc:"Weather like mist nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-25",name:"Frost — summer",tempDelta:-4,mood:8,energy:3,rain:0.59,
      desc:"Weather like frost nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-26",name:"Heat Shimmer — autumn",tempDelta:4,mood:6,energy:-5,rain:0.52,
      desc:"Weather like heat shimmer nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-27",name:"Gentle Snow — winter",tempDelta:3,mood:4,energy:-3,rain:0.75,
      desc:"Weather like gentle snow nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-28",name:"Golden Dusk — spring",tempDelta:7,mood:0,energy:-1,rain:0.76,
      desc:"Weather like golden dusk nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-29",name:"Storm Gusts — summer",tempDelta:1,mood:0,energy:6,rain:0.26,
      desc:"Weather like storm gusts nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-30",name:"Drizzle — autumn",tempDelta:7,mood:-6,energy:-1,rain:0.43,
      desc:"Weather like drizzle nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-31",name:"Rainbow Hour — winter",tempDelta:-6,mood:0,energy:1,rain:0.8,
      desc:"Weather like rainbow hour nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-32",name:"Still Air — spring",tempDelta:1,mood:2,energy:-3,rain:0.73,
      desc:"Weather like still air nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-33",name:"Sea Spray — summer",tempDelta:4,mood:5,energy:4,rain:0.42,
      desc:"Weather like sea spray nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-34",name:"Pollen Drift — autumn",tempDelta:-5,mood:-4,energy:-6,rain:0.29,
      desc:"Weather like pollen drift nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-35",name:"Ember Wind — winter",tempDelta:-6,mood:5,energy:-3,rain:0.94,
      desc:"Weather like ember wind nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-36",name:"Moonlit Calm — spring",tempDelta:2,mood:-5,energy:6,rain:0.1,
      desc:"Weather like moonlit calm nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-37",name:"Hail Patter — summer",tempDelta:2,mood:-5,energy:-1,rain:0.29,
      desc:"Weather like hail patter nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-38",name:"Fog Bank — autumn",tempDelta:5,mood:7,energy:-3,rain:0.5,
      desc:"Weather like fog bank nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-39",name:"Sun Shower — winter",tempDelta:0,mood:6,energy:4,rain:0.98,
      desc:"Weather like sun shower nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-40",name:"Clear Dawn — spring late",tempDelta:4,mood:-2,energy:-6,rain:0.1,
      desc:"Weather like clear dawn nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-41",name:"Soft Rain — summer late",tempDelta:-6,mood:-1,energy:-6,rain:0.22,
      desc:"Weather like soft rain nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-42",name:"Warm Breeze — autumn late",tempDelta:3,mood:6,energy:6,rain:0.55,
      desc:"Weather like warm breeze nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-43",name:"Thunderhead — winter late",tempDelta:2,mood:3,energy:1,rain:0.57,
      desc:"Weather like thunderhead nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-44",name:"Mist — spring late",tempDelta:2,mood:7,energy:2,rain:0.33,
      desc:"Weather like mist nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-45",name:"Frost — summer late",tempDelta:-5,mood:-6,energy:5,rain:0.29,
      desc:"Weather like frost nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-46",name:"Heat Shimmer — autumn late",tempDelta:5,mood:-6,energy:5,rain:0.65,
      desc:"Weather like heat shimmer nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-47",name:"Gentle Snow — winter late",tempDelta:5,mood:5,energy:0,rain:0.27,
      desc:"Weather like gentle snow nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-48",name:"Golden Dusk — spring late",tempDelta:-5,mood:5,energy:-5,rain:0.66,
      desc:"Weather like golden dusk nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-49",name:"Storm Gusts — summer late",tempDelta:-8,mood:3,energy:2,rain:0.08,
      desc:"Weather like storm gusts nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-50",name:"Drizzle — autumn late",tempDelta:-3,mood:2,energy:2,rain:0.17,
      desc:"Weather like drizzle nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-51",name:"Rainbow Hour — winter late",tempDelta:-5,mood:8,energy:4,rain:0.55,
      desc:"Weather like rainbow hour nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-52",name:"Still Air — spring late",tempDelta:-7,mood:0,energy:2,rain:0.59,
      desc:"Weather like still air nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-53",name:"Sea Spray — summer late",tempDelta:-1,mood:-6,energy:3,rain:0.96,
      desc:"Weather like sea spray nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-54",name:"Pollen Drift — autumn late",tempDelta:8,mood:-6,energy:-6,rain:0.83,
      desc:"Weather like pollen drift nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-55",name:"Ember Wind — winter late",tempDelta:5,mood:-4,energy:-4,rain:0.03,
      desc:"Weather like ember wind nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-56",name:"Moonlit Calm — spring late",tempDelta:0,mood:0,energy:-4,rain:0.15,
      desc:"Weather like moonlit calm nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-57",name:"Hail Patter — summer late",tempDelta:-8,mood:8,energy:-2,rain:0.25,
      desc:"Weather like hail patter nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-58",name:"Fog Bank — autumn late",tempDelta:-4,mood:8,energy:-5,rain:0.52,
      desc:"Weather like fog bank nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-59",name:"Sun Shower — winter late",tempDelta:-7,mood:-2,energy:3,rain:0.79,
      desc:"Weather like sun shower nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-60",name:"Clear Dawn — spring late",tempDelta:-6,mood:3,energy:6,rain:0.82,
      desc:"Weather like clear dawn nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-61",name:"Soft Rain — summer late",tempDelta:-5,mood:-2,energy:5,rain:0.4,
      desc:"Weather like soft rain nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-62",name:"Warm Breeze — autumn late",tempDelta:6,mood:6,energy:-1,rain:0.89,
      desc:"Weather like warm breeze nudges mood, appetite, and the ecosystem around the organism."
    },
    {
      id:"wx-63",name:"Thunderhead — winter late",tempDelta:6,mood:-4,energy:-3,rain:0.34,
      desc:"Weather like thunderhead nudges mood, appetite, and the ecosystem around the organism."
    },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
