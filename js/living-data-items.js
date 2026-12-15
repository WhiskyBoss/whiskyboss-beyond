/* Copyright © WhiskyBoss, All Rights Reserved. WhiskyBoss Beyond — The Living Site.
   Foods (1,000), toys (500), medicines (250). Catalog data genuinely consumed by living-logic.js / living-ui.js. Fictional 示意/虛構. */
(function (g) {
  var WB = g.WB = g.WB || {};
  var D = WB.dataLiving = WB.dataLiving || {};
  D.foods = [
    {
      id:"food-0000",name:"Steamed Moonmelon",diet:"herbivore",taste:"sweet",price:50,
      nutrition:{protein:24,carbs:42,fat:1,fiber:0,vitamins:3,water:83,calories:286},
      effects:{satiety:21,energy:7,mood:2,health:-2},
      allergen:"none",desc:"A steamed dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0001",name:"Grilled Emberpepper",diet:"carnivore",taste:"umami",price:20,
      nutrition:{protein:10,carbs:20,fat:8,fiber:13,vitamins:25,water:86,calories:238},
      effects:{satiety:16,energy:-1,mood:1,health:10},
      allergen:"none",desc:"A grilled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0002",name:"Roasted Tidekelp",diet:"omnivore",taste:"smoky",price:50,
      nutrition:{protein:21,carbs:24,fat:1,fiber:20,vitamins:11,water:64,calories:112},
      effects:{satiety:26,energy:-1,mood:8,health:9},
      allergen:"pollen",desc:"A roasted dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0003",name:"Pickled Honeycomb",diet:"frugivore",taste:"bright",price:11,
      nutrition:{protein:39,carbs:58,fat:24,fiber:4,vitamins:47,water:10,calories:48},
      effects:{satiety:31,energy:8,mood:3,health:3},
      allergen:"shellfish",desc:"A pickled dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0004",name:"Fermented Starfruit",diet:"nectarivore",taste:"salty",price:7,
      nutrition:{protein:1,carbs:2,fat:24,fiber:1,vitamins:14,water:40,calories:518},
      effects:{satiety:32,energy:1,mood:11,health:9},
      allergen:"nuts",desc:"A fermented dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0005",name:"Smoked Mossberry",diet:"insectivore",taste:"spicy",price:50,
      nutrition:{protein:13,carbs:20,fat:9,fiber:13,vitamins:18,water:25,calories:145},
      effects:{satiety:38,energy:9,mood:1,health:6},
      allergen:"dairy",desc:"A smoked dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0006",name:"Glazed Golden Yam",diet:"filter-feeder",taste:"earthy",price:53,
      nutrition:{protein:24,carbs:12,fat:11,fiber:12,vitamins:38,water:34,calories:361},
      effects:{satiety:25,energy:11,mood:-1,health:9},
      allergen:"spice",desc:"A glazed dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0007",name:"Spiced Crystal Pear",diet:"photosynthetic",taste:"sour",price:42,
      nutrition:{protein:37,carbs:45,fat:21,fiber:16,vitamins:30,water:57,calories:241},
      effects:{satiety:16,energy:5,mood:10,health:11},
      allergen:"none",desc:"A spiced dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0008",name:"Chilled Smoked Eel",diet:"herbivore",taste:"bitter",price:53,
      nutrition:{protein:23,carbs:5,fat:22,fiber:18,vitamins:7,water:64,calories:294},
      effects:{satiety:14,energy:17,mood:-2,health:-2},
      allergen:"none",desc:"A chilled dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0009",name:"Baked Lotus Seed",diet:"carnivore",taste:"floral",price:14,
      nutrition:{protein:16,carbs:19,fat:6,fiber:21,vitamins:27,water:5,calories:252},
      effects:{satiety:43,energy:15,mood:12,health:10},
      allergen:"pollen",desc:"A baked dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0010",name:"Braised Bamboo Shoot",diet:"omnivore",taste:"sweet",price:43,
      nutrition:{protein:9,carbs:17,fat:0,fiber:23,vitamins:41,water:31,calories:231},
      effects:{satiety:23,energy:3,mood:9,health:5},
      allergen:"shellfish",desc:"A braised dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0011",name:"Cured Cloud Mushroom",diet:"frugivore",taste:"umami",price:14,
      nutrition:{protein:18,carbs:16,fat:5,fiber:9,vitamins:8,water:84,calories:70},
      effects:{satiety:42,energy:5,mood:11,health:0},
      allergen:"nuts",desc:"A cured dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0012",name:"Whipped Salt Plum",diet:"nectarivore",taste:"smoky",price:30,
      nutrition:{protein:9,carbs:58,fat:22,fiber:0,vitamins:29,water:28,calories:104},
      effects:{satiety:24,energy:17,mood:-1,health:3},
      allergen:"dairy",desc:"A whipped dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0013",name:"Caramelized Firefly Fig",diet:"insectivore",taste:"bright",price:36,
      nutrition:{protein:29,carbs:38,fat:14,fiber:1,vitamins:39,water:64,calories:214},
      effects:{satiety:18,energy:9,mood:7,health:-1},
      allergen:"spice",desc:"A caramelized dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0014",name:"Herb-crusted Frost Grape",diet:"filter-feeder",taste:"salty",price:7,
      nutrition:{protein:4,carbs:9,fat:33,fiber:22,vitamins:24,water:76,calories:507},
      effects:{satiety:23,energy:6,mood:10,health:1},
      allergen:"none",desc:"A herb-crusted dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0015",name:"Broth-simmered Amber Nut",diet:"photosynthetic",taste:"spicy",price:58,
      nutrition:{protein:16,carbs:20,fat:15,fiber:8,vitamins:33,water:24,calories:130},
      effects:{satiety:9,energy:6,mood:7,health:5},
      allergen:"none",desc:"A broth-simmered dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0016",name:"Raw Coral Shrimp",diet:"herbivore",taste:"earthy",price:56,
      nutrition:{protein:36,carbs:18,fat:11,fiber:1,vitamins:35,water:29,calories:539},
      effects:{satiety:9,energy:0,mood:8,health:5},
      allergen:"pollen",desc:"A raw dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0017",name:"Sun-dried Pine Pollen Cake",diet:"carnivore",taste:"sour",price:10,
      nutrition:{protein:8,carbs:56,fat:9,fiber:21,vitamins:35,water:54,calories:230},
      effects:{satiety:21,energy:-2,mood:13,health:9},
      allergen:"shellfish",desc:"A sun-dried dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0018",name:"Stone-baked River Trout",diet:"omnivore",taste:"bitter",price:46,
      nutrition:{protein:34,carbs:30,fat:31,fiber:20,vitamins:40,water:19,calories:392},
      effects:{satiety:37,energy:3,mood:9,health:11},
      allergen:"nuts",desc:"A stone-baked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0019",name:"Wok-tossed Sun-Dried Tomato",diet:"frugivore",taste:"floral",price:29,
      nutrition:{protein:36,carbs:3,fat:19,fiber:10,vitamins:19,water:66,calories:552},
      effects:{satiety:28,energy:2,mood:10,health:-2},
      allergen:"dairy",desc:"A wok-tossed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0020",name:"Steamed Velvet Bean",diet:"nectarivore",taste:"sweet",price:49,
      nutrition:{protein:19,carbs:43,fat:22,fiber:9,vitamins:25,water:59,calories:359},
      effects:{satiety:34,energy:2,mood:1,health:8},
      allergen:"spice",desc:"A steamed dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0021",name:"Grilled Spice Bark",diet:"insectivore",taste:"umami",price:59,
      nutrition:{protein:23,carbs:38,fat:7,fiber:12,vitamins:42,water:50,calories:47},
      effects:{satiety:35,energy:11,mood:-3,health:3},
      allergen:"none",desc:"A grilled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0022",name:"Roasted Pearl Barley",diet:"filter-feeder",taste:"smoky",price:59,
      nutrition:{protein:14,carbs:15,fat:11,fiber:4,vitamins:12,water:10,calories:556},
      effects:{satiety:41,energy:8,mood:-2,health:9},
      allergen:"none",desc:"A roasted dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0023",name:"Pickled Wild Garlic",diet:"photosynthetic",taste:"bright",price:39,
      nutrition:{protein:38,carbs:41,fat:31,fiber:13,vitamins:25,water:39,calories:145},
      effects:{satiety:34,energy:1,mood:10,health:5},
      allergen:"pollen",desc:"A pickled dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0024",name:"Fermented Saffron Rice",diet:"herbivore",taste:"salty",price:51,
      nutrition:{protein:8,carbs:39,fat:29,fiber:1,vitamins:26,water:21,calories:325},
      effects:{satiety:23,energy:-2,mood:9,health:3},
      allergen:"shellfish",desc:"A fermented dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0025",name:"Smoked Coconut Heart",diet:"carnivore",taste:"spicy",price:10,
      nutrition:{protein:1,carbs:17,fat:34,fiber:13,vitamins:48,water:85,calories:129},
      effects:{satiety:41,energy:13,mood:11,health:9},
      allergen:"nuts",desc:"A smoked dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0026",name:"Glazed Tamarind Pod",diet:"omnivore",taste:"earthy",price:25,
      nutrition:{protein:37,carbs:16,fat:7,fiber:24,vitamins:39,water:19,calories:93},
      effects:{satiety:38,energy:10,mood:-1,health:6},
      allergen:"dairy",desc:"A glazed dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0027",name:"Spiced Quince",diet:"frugivore",taste:"sour",price:55,
      nutrition:{protein:39,carbs:35,fat:7,fiber:16,vitamins:34,water:66,calories:387},
      effects:{satiety:26,energy:13,mood:11,health:0},
      allergen:"spice",desc:"A spiced dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0028",name:"Chilled Persimmon",diet:"nectarivore",taste:"bitter",price:40,
      nutrition:{protein:3,carbs:14,fat:24,fiber:22,vitamins:5,water:35,calories:109},
      effects:{satiety:42,energy:2,mood:10,health:1},
      allergen:"none",desc:"A chilled dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0029",name:"Baked Jujube",diet:"insectivore",taste:"floral",price:12,
      nutrition:{protein:9,carbs:31,fat:8,fiber:14,vitamins:20,water:32,calories:116},
      effects:{satiety:17,energy:1,mood:-2,health:4},
      allergen:"none",desc:"A baked dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0030",name:"Braised Goji Cluster",diet:"filter-feeder",taste:"sweet",price:12,
      nutrition:{protein:16,carbs:19,fat:22,fiber:7,vitamins:49,water:30,calories:182},
      effects:{satiety:25,energy:-1,mood:13,health:3},
      allergen:"pollen",desc:"A braised dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0031",name:"Cured Sesame Crisp",diet:"photosynthetic",taste:"umami",price:54,
      nutrition:{protein:17,carbs:36,fat:34,fiber:5,vitamins:37,water:14,calories:413},
      effects:{satiety:9,energy:7,mood:5,health:5},
      allergen:"shellfish",desc:"A cured dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0032",name:"Whipped Miso Broth",diet:"herbivore",taste:"smoky",price:29,
      nutrition:{protein:15,carbs:16,fat:3,fiber:20,vitamins:3,water:73,calories:444},
      effects:{satiety:16,energy:9,mood:2,health:5},
      allergen:"nuts",desc:"A whipped dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0033",name:"Caramelized Sea Grape",diet:"carnivore",taste:"bright",price:5,
      nutrition:{protein:38,carbs:40,fat:10,fiber:6,vitamins:27,water:59,calories:480},
      effects:{satiety:41,energy:4,mood:11,health:10},
      allergen:"dairy",desc:"A caramelized dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0034",name:"Herb-crusted Dragonfruit",diet:"omnivore",taste:"salty",price:41,
      nutrition:{protein:5,carbs:35,fat:33,fiber:23,vitamins:16,water:89,calories:87},
      effects:{satiety:20,energy:9,mood:7,health:11},
      allergen:"spice",desc:"A herb-crusted dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0035",name:"Broth-simmered Lychee",diet:"frugivore",taste:"spicy",price:4,
      nutrition:{protein:1,carbs:21,fat:15,fiber:18,vitamins:10,water:86,calories:197},
      effects:{satiety:43,energy:10,mood:11,health:6},
      allergen:"none",desc:"A broth-simmered dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0036",name:"Raw Rambutan",diet:"nectarivore",taste:"earthy",price:61,
      nutrition:{protein:35,carbs:10,fat:34,fiber:7,vitamins:49,water:49,calories:314},
      effects:{satiety:23,energy:-4,mood:5,health:3},
      allergen:"none",desc:"A raw dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0037",name:"Sun-dried Mangosteen",diet:"insectivore",taste:"sour",price:5,
      nutrition:{protein:31,carbs:44,fat:7,fiber:6,vitamins:17,water:6,calories:300},
      effects:{satiety:29,energy:-4,mood:14,health:10},
      allergen:"pollen",desc:"A sun-dried dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0038",name:"Stone-baked Durian Custard",diet:"filter-feeder",taste:"bitter",price:10,
      nutrition:{protein:26,carbs:33,fat:27,fiber:4,vitamins:29,water:50,calories:420},
      effects:{satiety:28,energy:12,mood:12,health:-2},
      allergen:"shellfish",desc:"A stone-baked dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0039",name:"Wok-tossed Jackfruit",diet:"photosynthetic",taste:"floral",price:59,
      nutrition:{protein:16,carbs:47,fat:25,fiber:5,vitamins:13,water:87,calories:444},
      effects:{satiety:22,energy:4,mood:1,health:9},
      allergen:"nuts",desc:"A wok-tossed dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0040",name:"Steamed Breadfruit",diet:"herbivore",taste:"sweet",price:41,
      nutrition:{protein:12,carbs:48,fat:20,fiber:6,vitamins:8,water:56,calories:484},
      effects:{satiety:26,energy:3,mood:4,health:10},
      allergen:"dairy",desc:"A steamed dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0041",name:"Grilled Taro Root",diet:"carnivore",taste:"umami",price:10,
      nutrition:{protein:28,carbs:33,fat:24,fiber:9,vitamins:27,water:55,calories:482},
      effects:{satiety:39,energy:15,mood:14,health:-2},
      allergen:"spice",desc:"A grilled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0042",name:"Roasted Cassava",diet:"omnivore",taste:"smoky",price:23,
      nutrition:{protein:20,carbs:52,fat:30,fiber:23,vitamins:11,water:67,calories:443},
      effects:{satiety:15,energy:5,mood:8,health:2},
      allergen:"none",desc:"A roasted dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0043",name:"Pickled Plantain",diet:"frugivore",taste:"bright",price:20,
      nutrition:{protein:15,carbs:31,fat:6,fiber:14,vitamins:16,water:9,calories:223},
      effects:{satiety:31,energy:10,mood:8,health:5},
      allergen:"none",desc:"A pickled dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0044",name:"Fermented Okra",diet:"nectarivore",taste:"salty",price:9,
      nutrition:{protein:33,carbs:45,fat:17,fiber:24,vitamins:6,water:25,calories:527},
      effects:{satiety:32,energy:2,mood:11,health:0},
      allergen:"pollen",desc:"A fermented dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0045",name:"Smoked Eggplant",diet:"insectivore",taste:"spicy",price:27,
      nutrition:{protein:24,carbs:24,fat:8,fiber:15,vitamins:34,water:54,calories:140},
      effects:{satiety:38,energy:-1,mood:10,health:2},
      allergen:"shellfish",desc:"A smoked dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0046",name:"Glazed Bittermelon",diet:"filter-feeder",taste:"earthy",price:55,
      nutrition:{protein:27,carbs:49,fat:3,fiber:8,vitamins:15,water:27,calories:289},
      effects:{satiety:22,energy:15,mood:6,health:11},
      allergen:"nuts",desc:"A glazed dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0047",name:"Spiced Winter Melon",diet:"photosynthetic",taste:"sour",price:31,
      nutrition:{protein:31,carbs:32,fat:10,fiber:2,vitamins:42,water:19,calories:483},
      effects:{satiety:42,energy:8,mood:-1,health:6},
      allergen:"dairy",desc:"A spiced dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0048",name:"Chilled Daikon",diet:"herbivore",taste:"bitter",price:30,
      nutrition:{protein:38,carbs:8,fat:5,fiber:18,vitamins:7,water:87,calories:468},
      effects:{satiety:10,energy:12,mood:10,health:6},
      allergen:"spice",desc:"A chilled dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0049",name:"Baked Burdock",diet:"carnivore",taste:"floral",price:10,
      nutrition:{protein:10,carbs:13,fat:24,fiber:12,vitamins:11,water:0,calories:533},
      effects:{satiety:18,energy:4,mood:14,health:-2},
      allergen:"none",desc:"A baked dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0050",name:"Braised Lotus Root",diet:"omnivore",taste:"sweet",price:22,
      nutrition:{protein:29,carbs:15,fat:33,fiber:24,vitamins:42,water:51,calories:232},
      effects:{satiety:18,energy:3,mood:1,health:0},
      allergen:"none",desc:"A braised dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0051",name:"Cured Water Chestnut",diet:"frugivore",taste:"umami",price:21,
      nutrition:{protein:24,carbs:32,fat:34,fiber:22,vitamins:0,water:38,calories:324},
      effects:{satiety:37,energy:4,mood:4,health:1},
      allergen:"pollen",desc:"A cured dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0052",name:"Whipped Edamame",diet:"nectarivore",taste:"smoky",price:34,
      nutrition:{protein:2,carbs:6,fat:20,fiber:1,vitamins:39,water:57,calories:542},
      effects:{satiety:33,energy:-3,mood:12,health:4},
      allergen:"shellfish",desc:"A whipped dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0053",name:"Caramelized Tofu Skin",diet:"insectivore",taste:"bright",price:22,
      nutrition:{protein:1,carbs:7,fat:23,fiber:17,vitamins:10,water:64,calories:145},
      effects:{satiety:33,energy:-2,mood:11,health:0},
      allergen:"nuts",desc:"A caramelized dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0054",name:"Herb-crusted Tempeh",diet:"filter-feeder",taste:"salty",price:30,
      nutrition:{protein:25,carbs:10,fat:21,fiber:15,vitamins:11,water:3,calories:406},
      effects:{satiety:41,energy:6,mood:12,health:6},
      allergen:"dairy",desc:"A herb-crusted dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0055",name:"Broth-simmered Natto",diet:"photosynthetic",taste:"spicy",price:15,
      nutrition:{protein:19,carbs:43,fat:11,fiber:21,vitamins:45,water:22,calories:332},
      effects:{satiety:28,energy:10,mood:-1,health:11},
      allergen:"spice",desc:"A broth-simmered dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0056",name:"Raw Kimchi Leaf",diet:"herbivore",taste:"earthy",price:3,
      nutrition:{protein:39,carbs:43,fat:8,fiber:23,vitamins:24,water:72,calories:376},
      effects:{satiety:27,energy:10,mood:11,health:1},
      allergen:"none",desc:"A raw dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0057",name:"Sun-dried Pickled Radish",diet:"carnivore",taste:"sour",price:61,
      nutrition:{protein:19,carbs:48,fat:16,fiber:7,vitamins:38,water:4,calories:453},
      effects:{satiety:19,energy:-3,mood:11,health:9},
      allergen:"none",desc:"A sun-dried dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0058",name:"Stone-baked Fermented Bean Curd",diet:"omnivore",taste:"bitter",price:40,
      nutrition:{protein:35,carbs:33,fat:11,fiber:1,vitamins:21,water:46,calories:88},
      effects:{satiety:26,energy:7,mood:4,health:2},
      allergen:"pollen",desc:"A stone-baked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0059",name:"Wok-tossed Tea Egg",diet:"frugivore",taste:"floral",price:33,
      nutrition:{protein:9,carbs:46,fat:3,fiber:19,vitamins:40,water:14,calories:385},
      effects:{satiety:37,energy:0,mood:7,health:2},
      allergen:"shellfish",desc:"A wok-tossed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0060",name:"Steamed Century Egg",diet:"nectarivore",taste:"sweet",price:34,
      nutrition:{protein:26,carbs:32,fat:22,fiber:7,vitamins:18,water:88,calories:351},
      effects:{satiety:25,energy:14,mood:0,health:9},
      allergen:"nuts",desc:"A steamed dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0061",name:"Grilled Salted Duck Egg",diet:"insectivore",taste:"umami",price:47,
      nutrition:{protein:32,carbs:4,fat:7,fiber:8,vitamins:48,water:29,calories:137},
      effects:{satiety:20,energy:14,mood:-1,health:5},
      allergen:"dairy",desc:"A grilled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0062",name:"Roasted Quail Egg",diet:"filter-feeder",taste:"smoky",price:5,
      nutrition:{protein:16,carbs:4,fat:12,fiber:12,vitamins:35,water:19,calories:500},
      effects:{satiety:28,energy:2,mood:9,health:9},
      allergen:"spice",desc:"A roasted dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0063",name:"Pickled Salmon Roe",diet:"photosynthetic",taste:"bright",price:24,
      nutrition:{protein:21,carbs:12,fat:13,fiber:5,vitamins:25,water:73,calories:179},
      effects:{satiety:22,energy:17,mood:4,health:6},
      allergen:"none",desc:"A pickled dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0064",name:"Fermented Sea Urchin",diet:"herbivore",taste:"salty",price:26,
      nutrition:{protein:18,carbs:44,fat:25,fiber:19,vitamins:0,water:12,calories:248},
      effects:{satiety:41,energy:14,mood:2,health:2},
      allergen:"none",desc:"A fermented dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0065",name:"Smoked Oyster",diet:"carnivore",taste:"spicy",price:27,
      nutrition:{protein:17,carbs:48,fat:0,fiber:22,vitamins:10,water:23,calories:52},
      effects:{satiety:42,energy:8,mood:9,health:4},
      allergen:"pollen",desc:"A smoked dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0066",name:"Glazed Scallop",diet:"omnivore",taste:"earthy",price:40,
      nutrition:{protein:33,carbs:28,fat:10,fiber:0,vitamins:24,water:49,calories:241},
      effects:{satiety:33,energy:3,mood:3,health:8},
      allergen:"shellfish",desc:"A glazed dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0067",name:"Spiced Abalone",diet:"frugivore",taste:"sour",price:39,
      nutrition:{protein:10,carbs:12,fat:3,fiber:21,vitamins:19,water:7,calories:192},
      effects:{satiety:15,energy:7,mood:3,health:4},
      allergen:"nuts",desc:"A spiced dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0068",name:"Chilled Geoduck",diet:"nectarivore",taste:"bitter",price:42,
      nutrition:{protein:39,carbs:41,fat:20,fiber:24,vitamins:37,water:12,calories:315},
      effects:{satiety:36,energy:16,mood:5,health:-1},
      allergen:"dairy",desc:"A chilled dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0069",name:"Baked Razor Clam",diet:"insectivore",taste:"floral",price:6,
      nutrition:{protein:5,carbs:42,fat:4,fiber:7,vitamins:22,water:86,calories:228},
      effects:{satiety:42,energy:10,mood:-3,health:10},
      allergen:"spice",desc:"A baked dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0070",name:"Braised Mussel",diet:"filter-feeder",taste:"sweet",price:22,
      nutrition:{protein:38,carbs:34,fat:24,fiber:12,vitamins:49,water:77,calories:441},
      effects:{satiety:27,energy:-3,mood:1,health:3},
      allergen:"none",desc:"A braised dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0071",name:"Cured Squid Ink Noodle",diet:"photosynthetic",taste:"umami",price:46,
      nutrition:{protein:19,carbs:26,fat:1,fiber:2,vitamins:35,water:46,calories:118},
      effects:{satiety:35,energy:-4,mood:14,health:6},
      allergen:"none",desc:"A cured dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0072",name:"Whipped Octopus Arm",diet:"herbivore",taste:"smoky",price:8,
      nutrition:{protein:16,carbs:0,fat:20,fiber:2,vitamins:5,water:39,calories:306},
      effects:{satiety:14,energy:-1,mood:6,health:2},
      allergen:"pollen",desc:"A whipped dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0073",name:"Caramelized Crab Roe",diet:"carnivore",taste:"bright",price:19,
      nutrition:{protein:31,carbs:20,fat:13,fiber:15,vitamins:26,water:74,calories:485},
      effects:{satiety:42,energy:12,mood:10,health:0},
      allergen:"shellfish",desc:"A caramelized dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0074",name:"Herb-crusted Lobster Tail",diet:"omnivore",taste:"salty",price:54,
      nutrition:{protein:27,carbs:10,fat:1,fiber:12,vitamins:30,water:59,calories:287},
      effects:{satiety:28,energy:5,mood:10,health:10},
      allergen:"nuts",desc:"A herb-crusted dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0075",name:"Broth-simmered Shrimp Paste",diet:"frugivore",taste:"spicy",price:52,
      nutrition:{protein:24,carbs:7,fat:23,fiber:20,vitamins:2,water:84,calories:235},
      effects:{satiety:28,energy:3,mood:0,health:9},
      allergen:"dairy",desc:"A broth-simmered dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0076",name:"Raw Fish Sauce Caramel",diet:"nectarivore",taste:"earthy",price:17,
      nutrition:{protein:15,carbs:8,fat:8,fiber:6,vitamins:0,water:15,calories:271},
      effects:{satiety:8,energy:-4,mood:14,health:6},
      allergen:"spice",desc:"A raw dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0077",name:"Sun-dried Shrimp Cracker",diet:"insectivore",taste:"sour",price:62,
      nutrition:{protein:22,carbs:18,fat:0,fiber:11,vitamins:12,water:74,calories:417},
      effects:{satiety:28,energy:7,mood:14,health:9},
      allergen:"none",desc:"A sun-dried dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0078",name:"Stone-baked Rice Paper Roll",diet:"filter-feeder",taste:"bitter",price:52,
      nutrition:{protein:27,carbs:50,fat:15,fiber:11,vitamins:32,water:36,calories:486},
      effects:{satiety:43,energy:-3,mood:9,health:11},
      allergen:"none",desc:"A stone-baked dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0079",name:"Wok-tossed Spring Roll",diet:"photosynthetic",taste:"floral",price:40,
      nutrition:{protein:20,carbs:47,fat:24,fiber:21,vitamins:28,water:47,calories:520},
      effects:{satiety:13,energy:11,mood:12,health:8},
      allergen:"pollen",desc:"A wok-tossed dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0080",name:"Steamed Dumpling",diet:"herbivore",taste:"sweet",price:48,
      nutrition:{protein:24,carbs:2,fat:6,fiber:23,vitamins:10,water:2,calories:462},
      effects:{satiety:31,energy:-4,mood:-1,health:5},
      allergen:"shellfish",desc:"A steamed dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0081",name:"Grilled Wonton",diet:"carnivore",taste:"umami",price:26,
      nutrition:{protein:13,carbs:41,fat:33,fiber:22,vitamins:44,water:82,calories:345},
      effects:{satiety:18,energy:12,mood:11,health:11},
      allergen:"nuts",desc:"A grilled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0082",name:"Roasted Bao Bun",diet:"omnivore",taste:"smoky",price:54,
      nutrition:{protein:29,carbs:11,fat:28,fiber:4,vitamins:10,water:84,calories:433},
      effects:{satiety:38,energy:2,mood:-1,health:3},
      allergen:"dairy",desc:"A roasted dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0083",name:"Pickled Scallion Pancake",diet:"frugivore",taste:"bright",price:21,
      nutrition:{protein:39,carbs:27,fat:3,fiber:7,vitamins:15,water:6,calories:106},
      effects:{satiety:13,energy:-1,mood:4,health:0},
      allergen:"spice",desc:"A pickled dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0084",name:"Fermented Turnip Cake",diet:"nectarivore",taste:"salty",price:10,
      nutrition:{protein:24,carbs:40,fat:6,fiber:7,vitamins:29,water:15,calories:99},
      effects:{satiety:21,energy:0,mood:0,health:0},
      allergen:"none",desc:"A fermented dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0085",name:"Smoked Taro Cake",diet:"insectivore",taste:"spicy",price:16,
      nutrition:{protein:19,carbs:14,fat:24,fiber:18,vitamins:7,water:74,calories:505},
      effects:{satiety:22,energy:16,mood:11,health:5},
      allergen:"none",desc:"A smoked dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0086",name:"Glazed Pineapple Cake",diet:"filter-feeder",taste:"earthy",price:16,
      nutrition:{protein:31,carbs:45,fat:13,fiber:15,vitamins:23,water:58,calories:69},
      effects:{satiety:20,energy:-2,mood:9,health:2},
      allergen:"pollen",desc:"A glazed dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0087",name:"Spiced Mooncake",diet:"photosynthetic",taste:"sour",price:57,
      nutrition:{protein:32,carbs:9,fat:1,fiber:18,vitamins:47,water:67,calories:496},
      effects:{satiety:41,energy:4,mood:0,health:3},
      allergen:"shellfish",desc:"A spiced dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0088",name:"Chilled Tangyuan",diet:"herbivore",taste:"bitter",price:7,
      nutrition:{protein:7,carbs:18,fat:28,fiber:15,vitamins:30,water:17,calories:347},
      effects:{satiety:28,energy:0,mood:7,health:2},
      allergen:"nuts",desc:"A chilled dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0089",name:"Baked Shaved Ice",diet:"carnivore",taste:"floral",price:31,
      nutrition:{protein:20,carbs:26,fat:13,fiber:3,vitamins:12,water:24,calories:457},
      effects:{satiety:26,energy:-3,mood:-1,health:5},
      allergen:"dairy",desc:"A baked dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0090",name:"Braised Grass Jelly",diet:"omnivore",taste:"sweet",price:27,
      nutrition:{protein:6,carbs:24,fat:5,fiber:19,vitamins:4,water:60,calories:499},
      effects:{satiety:43,energy:5,mood:4,health:11},
      allergen:"spice",desc:"A braised dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0091",name:"Cured Aiyu Jelly",diet:"frugivore",taste:"umami",price:47,
      nutrition:{protein:3,carbs:43,fat:0,fiber:1,vitamins:42,water:50,calories:434},
      effects:{satiety:37,energy:2,mood:7,health:5},
      allergen:"none",desc:"A cured dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0092",name:"Whipped Bubble Tea Pudding",diet:"nectarivore",taste:"smoky",price:44,
      nutrition:{protein:9,carbs:4,fat:6,fiber:5,vitamins:44,water:26,calories:452},
      effects:{satiety:21,energy:5,mood:13,health:-2},
      allergen:"none",desc:"A whipped dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0093",name:"Herb-crusted Moonmelon",diet:"insectivore",taste:"bright",price:10,
      nutrition:{protein:33,carbs:56,fat:20,fiber:1,vitamins:45,water:54,calories:126},
      effects:{satiety:39,energy:-3,mood:4,health:1},
      allergen:"pollen",desc:"A herb-crusted dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0094",name:"Broth-simmered Emberpepper",diet:"filter-feeder",taste:"salty",price:54,
      nutrition:{protein:24,carbs:39,fat:22,fiber:13,vitamins:8,water:79,calories:516},
      effects:{satiety:27,energy:15,mood:3,health:-2},
      allergen:"shellfish",desc:"A broth-simmered dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0095",name:"Raw Tidekelp",diet:"photosynthetic",taste:"spicy",price:50,
      nutrition:{protein:14,carbs:5,fat:19,fiber:5,vitamins:10,water:12,calories:292},
      effects:{satiety:44,energy:3,mood:4,health:0},
      allergen:"nuts",desc:"A raw dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0096",name:"Sun-dried Honeycomb",diet:"herbivore",taste:"earthy",price:38,
      nutrition:{protein:34,carbs:23,fat:11,fiber:22,vitamins:1,water:38,calories:197},
      effects:{satiety:8,energy:-4,mood:1,health:3},
      allergen:"dairy",desc:"A sun-dried dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0097",name:"Stone-baked Starfruit",diet:"carnivore",taste:"sour",price:61,
      nutrition:{protein:3,carbs:53,fat:28,fiber:18,vitamins:35,water:44,calories:557},
      effects:{satiety:15,energy:0,mood:4,health:-2},
      allergen:"spice",desc:"A stone-baked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0098",name:"Wok-tossed Mossberry",diet:"omnivore",taste:"bitter",price:22,
      nutrition:{protein:24,carbs:1,fat:6,fiber:10,vitamins:6,water:69,calories:440},
      effects:{satiety:45,energy:16,mood:0,health:-2},
      allergen:"none",desc:"A wok-tossed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0099",name:"Steamed Golden Yam",diet:"frugivore",taste:"floral",price:33,
      nutrition:{protein:28,carbs:19,fat:4,fiber:16,vitamins:29,water:72,calories:115},
      effects:{satiety:9,energy:1,mood:-1,health:6},
      allergen:"none",desc:"A steamed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0100",name:"Grilled Crystal Pear",diet:"nectarivore",taste:"sweet",price:61,
      nutrition:{protein:16,carbs:7,fat:17,fiber:6,vitamins:40,water:51,calories:46},
      effects:{satiety:11,energy:-3,mood:-1,health:6},
      allergen:"pollen",desc:"A grilled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0101",name:"Roasted Smoked Eel",diet:"insectivore",taste:"umami",price:57,
      nutrition:{protein:28,carbs:54,fat:16,fiber:13,vitamins:14,water:24,calories:407},
      effects:{satiety:26,energy:12,mood:14,health:6},
      allergen:"shellfish",desc:"A roasted dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0102",name:"Pickled Lotus Seed",diet:"filter-feeder",taste:"smoky",price:42,
      nutrition:{protein:2,carbs:23,fat:14,fiber:17,vitamins:41,water:62,calories:511},
      effects:{satiety:35,energy:0,mood:14,health:2},
      allergen:"nuts",desc:"A pickled dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0103",name:"Fermented Bamboo Shoot",diet:"photosynthetic",taste:"bright",price:7,
      nutrition:{protein:18,carbs:53,fat:9,fiber:0,vitamins:37,water:67,calories:51},
      effects:{satiety:28,energy:12,mood:10,health:2},
      allergen:"dairy",desc:"A fermented dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0104",name:"Smoked Cloud Mushroom",diet:"herbivore",taste:"salty",price:31,
      nutrition:{protein:6,carbs:40,fat:20,fiber:14,vitamins:2,water:72,calories:410},
      effects:{satiety:23,energy:-3,mood:7,health:4},
      allergen:"spice",desc:"A smoked dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0105",name:"Glazed Salt Plum",diet:"carnivore",taste:"spicy",price:34,
      nutrition:{protein:35,carbs:18,fat:17,fiber:18,vitamins:44,water:87,calories:121},
      effects:{satiety:10,energy:0,mood:11,health:5},
      allergen:"none",desc:"A glazed dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0106",name:"Spiced Firefly Fig",diet:"omnivore",taste:"earthy",price:22,
      nutrition:{protein:3,carbs:22,fat:18,fiber:19,vitamins:9,water:48,calories:550},
      effects:{satiety:41,energy:7,mood:13,health:11},
      allergen:"none",desc:"A spiced dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0107",name:"Chilled Frost Grape",diet:"frugivore",taste:"sour",price:11,
      nutrition:{protein:20,carbs:50,fat:8,fiber:8,vitamins:46,water:2,calories:136},
      effects:{satiety:34,energy:8,mood:1,health:2},
      allergen:"pollen",desc:"A chilled dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0108",name:"Baked Amber Nut",diet:"nectarivore",taste:"bitter",price:58,
      nutrition:{protein:12,carbs:20,fat:9,fiber:18,vitamins:25,water:45,calories:55},
      effects:{satiety:15,energy:-1,mood:10,health:3},
      allergen:"shellfish",desc:"A baked dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0109",name:"Braised Coral Shrimp",diet:"insectivore",taste:"floral",price:17,
      nutrition:{protein:32,carbs:4,fat:4,fiber:12,vitamins:32,water:5,calories:374},
      effects:{satiety:41,energy:13,mood:13,health:9},
      allergen:"nuts",desc:"A braised dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0110",name:"Cured Pine Pollen Cake",diet:"filter-feeder",taste:"sweet",price:37,
      nutrition:{protein:30,carbs:44,fat:4,fiber:2,vitamins:33,water:23,calories:283},
      effects:{satiety:14,energy:1,mood:-3,health:5},
      allergen:"dairy",desc:"A cured dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0111",name:"Whipped River Trout",diet:"photosynthetic",taste:"umami",price:49,
      nutrition:{protein:14,carbs:4,fat:33,fiber:6,vitamins:38,water:3,calories:327},
      effects:{satiety:29,energy:-1,mood:5,health:0},
      allergen:"spice",desc:"A whipped dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0112",name:"Caramelized Sun-Dried Tomato",diet:"herbivore",taste:"smoky",price:23,
      nutrition:{protein:12,carbs:23,fat:19,fiber:23,vitamins:46,water:1,calories:110},
      effects:{satiety:11,energy:12,mood:3,health:9},
      allergen:"none",desc:"A caramelized dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0113",name:"Herb-crusted Velvet Bean",diet:"carnivore",taste:"bright",price:12,
      nutrition:{protein:29,carbs:31,fat:17,fiber:10,vitamins:28,water:83,calories:538},
      effects:{satiety:17,energy:15,mood:10,health:-2},
      allergen:"none",desc:"A herb-crusted dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0114",name:"Broth-simmered Spice Bark",diet:"omnivore",taste:"salty",price:15,
      nutrition:{protein:13,carbs:27,fat:20,fiber:15,vitamins:40,water:14,calories:528},
      effects:{satiety:18,energy:14,mood:3,health:5},
      allergen:"pollen",desc:"A broth-simmered dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0115",name:"Raw Pearl Barley",diet:"frugivore",taste:"spicy",price:61,
      nutrition:{protein:22,carbs:22,fat:20,fiber:3,vitamins:9,water:89,calories:83},
      effects:{satiety:11,energy:10,mood:3,health:2},
      allergen:"shellfish",desc:"A raw dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0116",name:"Sun-dried Wild Garlic",diet:"nectarivore",taste:"earthy",price:30,
      nutrition:{protein:31,carbs:52,fat:7,fiber:16,vitamins:38,water:72,calories:219},
      effects:{satiety:23,energy:16,mood:0,health:10},
      allergen:"nuts",desc:"A sun-dried dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0117",name:"Stone-baked Saffron Rice",diet:"insectivore",taste:"sour",price:32,
      nutrition:{protein:20,carbs:52,fat:18,fiber:18,vitamins:37,water:40,calories:363},
      effects:{satiety:38,energy:14,mood:10,health:6},
      allergen:"dairy",desc:"A stone-baked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0118",name:"Wok-tossed Coconut Heart",diet:"filter-feeder",taste:"bitter",price:49,
      nutrition:{protein:7,carbs:47,fat:13,fiber:2,vitamins:10,water:89,calories:266},
      effects:{satiety:43,energy:7,mood:14,health:8},
      allergen:"spice",desc:"A wok-tossed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0119",name:"Steamed Tamarind Pod",diet:"photosynthetic",taste:"floral",price:47,
      nutrition:{protein:37,carbs:33,fat:17,fiber:2,vitamins:40,water:42,calories:416},
      effects:{satiety:45,energy:7,mood:12,health:5},
      allergen:"none",desc:"A steamed dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0120",name:"Grilled Quince",diet:"herbivore",taste:"sweet",price:61,
      nutrition:{protein:39,carbs:7,fat:10,fiber:4,vitamins:36,water:8,calories:291},
      effects:{satiety:35,energy:13,mood:12,health:8},
      allergen:"none",desc:"A grilled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0121",name:"Roasted Persimmon",diet:"carnivore",taste:"umami",price:32,
      nutrition:{protein:2,carbs:6,fat:0,fiber:11,vitamins:29,water:88,calories:441},
      effects:{satiety:17,energy:4,mood:6,health:7},
      allergen:"pollen",desc:"A roasted dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0122",name:"Pickled Jujube",diet:"omnivore",taste:"smoky",price:54,
      nutrition:{protein:13,carbs:47,fat:0,fiber:8,vitamins:5,water:38,calories:147},
      effects:{satiety:42,energy:10,mood:2,health:9},
      allergen:"shellfish",desc:"A pickled dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0123",name:"Fermented Goji Cluster",diet:"frugivore",taste:"bright",price:19,
      nutrition:{protein:16,carbs:55,fat:26,fiber:4,vitamins:47,water:44,calories:380},
      effects:{satiety:32,energy:14,mood:-3,health:4},
      allergen:"nuts",desc:"A fermented dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0124",name:"Smoked Sesame Crisp",diet:"nectarivore",taste:"salty",price:33,
      nutrition:{protein:12,carbs:32,fat:13,fiber:1,vitamins:8,water:19,calories:221},
      effects:{satiety:27,energy:7,mood:3,health:3},
      allergen:"dairy",desc:"A smoked dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0125",name:"Glazed Miso Broth",diet:"insectivore",taste:"spicy",price:49,
      nutrition:{protein:1,carbs:28,fat:23,fiber:6,vitamins:3,water:54,calories:113},
      effects:{satiety:9,energy:5,mood:2,health:-2},
      allergen:"spice",desc:"A glazed dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0126",name:"Spiced Sea Grape",diet:"filter-feeder",taste:"earthy",price:58,
      nutrition:{protein:11,carbs:1,fat:34,fiber:13,vitamins:48,water:36,calories:490},
      effects:{satiety:8,energy:12,mood:14,health:5},
      allergen:"none",desc:"A spiced dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0127",name:"Chilled Dragonfruit",diet:"photosynthetic",taste:"sour",price:37,
      nutrition:{protein:35,carbs:39,fat:29,fiber:17,vitamins:39,water:1,calories:548},
      effects:{satiety:24,energy:6,mood:7,health:7},
      allergen:"none",desc:"A chilled dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0128",name:"Baked Lychee",diet:"herbivore",taste:"bitter",price:29,
      nutrition:{protein:27,carbs:1,fat:31,fiber:8,vitamins:27,water:33,calories:557},
      effects:{satiety:19,energy:5,mood:10,health:8},
      allergen:"pollen",desc:"A baked dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0129",name:"Braised Rambutan",diet:"carnivore",taste:"floral",price:16,
      nutrition:{protein:3,carbs:36,fat:19,fiber:6,vitamins:38,water:13,calories:307},
      effects:{satiety:19,energy:1,mood:-1,health:4},
      allergen:"shellfish",desc:"A braised dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0130",name:"Cured Mangosteen",diet:"omnivore",taste:"sweet",price:24,
      nutrition:{protein:32,carbs:52,fat:19,fiber:8,vitamins:9,water:30,calories:375},
      effects:{satiety:33,energy:15,mood:12,health:6},
      allergen:"nuts",desc:"A cured dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0131",name:"Whipped Durian Custard",diet:"frugivore",taste:"umami",price:33,
      nutrition:{protein:14,carbs:32,fat:11,fiber:20,vitamins:25,water:88,calories:139},
      effects:{satiety:12,energy:16,mood:7,health:1},
      allergen:"dairy",desc:"A whipped dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0132",name:"Caramelized Jackfruit",diet:"nectarivore",taste:"smoky",price:37,
      nutrition:{protein:2,carbs:20,fat:23,fiber:5,vitamins:25,water:82,calories:187},
      effects:{satiety:29,energy:-4,mood:5,health:9},
      allergen:"spice",desc:"A caramelized dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0133",name:"Herb-crusted Breadfruit",diet:"insectivore",taste:"bright",price:29,
      nutrition:{protein:2,carbs:18,fat:31,fiber:5,vitamins:33,water:81,calories:418},
      effects:{satiety:33,energy:4,mood:3,health:-1},
      allergen:"none",desc:"A herb-crusted dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0134",name:"Broth-simmered Taro Root",diet:"filter-feeder",taste:"salty",price:7,
      nutrition:{protein:8,carbs:34,fat:24,fiber:10,vitamins:24,water:1,calories:377},
      effects:{satiety:12,energy:2,mood:9,health:2},
      allergen:"none",desc:"A broth-simmered dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0135",name:"Raw Cassava",diet:"photosynthetic",taste:"spicy",price:41,
      nutrition:{protein:33,carbs:15,fat:23,fiber:20,vitamins:13,water:60,calories:40},
      effects:{satiety:33,energy:4,mood:13,health:4},
      allergen:"pollen",desc:"A raw dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0136",name:"Sun-dried Plantain",diet:"herbivore",taste:"earthy",price:42,
      nutrition:{protein:5,carbs:45,fat:20,fiber:12,vitamins:47,water:36,calories:334},
      effects:{satiety:28,energy:17,mood:3,health:11},
      allergen:"shellfish",desc:"A sun-dried dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0137",name:"Stone-baked Okra",diet:"carnivore",taste:"sour",price:57,
      nutrition:{protein:11,carbs:15,fat:3,fiber:2,vitamins:1,water:43,calories:259},
      effects:{satiety:38,energy:-4,mood:8,health:4},
      allergen:"nuts",desc:"A stone-baked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0138",name:"Wok-tossed Eggplant",diet:"omnivore",taste:"bitter",price:61,
      nutrition:{protein:27,carbs:48,fat:4,fiber:10,vitamins:27,water:61,calories:42},
      effects:{satiety:22,energy:8,mood:-1,health:-2},
      allergen:"dairy",desc:"A wok-tossed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0139",name:"Steamed Bittermelon",diet:"frugivore",taste:"floral",price:51,
      nutrition:{protein:0,carbs:18,fat:26,fiber:18,vitamins:4,water:38,calories:499},
      effects:{satiety:44,energy:7,mood:7,health:-1},
      allergen:"spice",desc:"A steamed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0140",name:"Grilled Winter Melon",diet:"nectarivore",taste:"sweet",price:33,
      nutrition:{protein:9,carbs:47,fat:8,fiber:15,vitamins:31,water:15,calories:423},
      effects:{satiety:43,energy:14,mood:8,health:-2},
      allergen:"none",desc:"A grilled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0141",name:"Roasted Daikon",diet:"insectivore",taste:"umami",price:57,
      nutrition:{protein:17,carbs:46,fat:5,fiber:3,vitamins:25,water:7,calories:132},
      effects:{satiety:34,energy:8,mood:13,health:1},
      allergen:"none",desc:"A roasted dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0142",name:"Pickled Burdock",diet:"filter-feeder",taste:"smoky",price:61,
      nutrition:{protein:9,carbs:56,fat:20,fiber:5,vitamins:29,water:31,calories:220},
      effects:{satiety:41,energy:1,mood:-2,health:8},
      allergen:"pollen",desc:"A pickled dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0143",name:"Fermented Lotus Root",diet:"photosynthetic",taste:"bright",price:39,
      nutrition:{protein:23,carbs:40,fat:5,fiber:14,vitamins:6,water:27,calories:51},
      effects:{satiety:23,energy:17,mood:9,health:5},
      allergen:"shellfish",desc:"A fermented dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0144",name:"Smoked Water Chestnut",diet:"herbivore",taste:"salty",price:22,
      nutrition:{protein:26,carbs:46,fat:4,fiber:3,vitamins:36,water:65,calories:384},
      effects:{satiety:23,energy:16,mood:2,health:3},
      allergen:"nuts",desc:"A smoked dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0145",name:"Glazed Edamame",diet:"carnivore",taste:"spicy",price:33,
      nutrition:{protein:15,carbs:32,fat:13,fiber:16,vitamins:0,water:77,calories:110},
      effects:{satiety:40,energy:-3,mood:9,health:5},
      allergen:"dairy",desc:"A glazed dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0146",name:"Spiced Tofu Skin",diet:"omnivore",taste:"earthy",price:22,
      nutrition:{protein:38,carbs:4,fat:5,fiber:14,vitamins:17,water:45,calories:278},
      effects:{satiety:17,energy:13,mood:9,health:3},
      allergen:"spice",desc:"A spiced dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0147",name:"Chilled Tempeh",diet:"frugivore",taste:"sour",price:47,
      nutrition:{protein:15,carbs:8,fat:13,fiber:24,vitamins:33,water:58,calories:502},
      effects:{satiety:30,energy:-3,mood:6,health:7},
      allergen:"none",desc:"A chilled dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0148",name:"Baked Natto",diet:"nectarivore",taste:"bitter",price:40,
      nutrition:{protein:28,carbs:28,fat:16,fiber:7,vitamins:25,water:21,calories:122},
      effects:{satiety:31,energy:0,mood:10,health:5},
      allergen:"none",desc:"A baked dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0149",name:"Braised Kimchi Leaf",diet:"insectivore",taste:"floral",price:18,
      nutrition:{protein:14,carbs:18,fat:24,fiber:2,vitamins:18,water:15,calories:267},
      effects:{satiety:8,energy:14,mood:4,health:0},
      allergen:"pollen",desc:"A braised dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0150",name:"Cured Pickled Radish",diet:"filter-feeder",taste:"sweet",price:37,
      nutrition:{protein:39,carbs:41,fat:28,fiber:16,vitamins:16,water:53,calories:44},
      effects:{satiety:21,energy:11,mood:8,health:4},
      allergen:"shellfish",desc:"A cured dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0151",name:"Whipped Fermented Bean Curd",diet:"photosynthetic",taste:"umami",price:56,
      nutrition:{protein:9,carbs:43,fat:4,fiber:12,vitamins:29,water:35,calories:209},
      effects:{satiety:41,energy:13,mood:14,health:6},
      allergen:"nuts",desc:"A whipped dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0152",name:"Caramelized Tea Egg",diet:"herbivore",taste:"smoky",price:54,
      nutrition:{protein:31,carbs:34,fat:31,fiber:6,vitamins:25,water:49,calories:103},
      effects:{satiety:12,energy:9,mood:3,health:3},
      allergen:"dairy",desc:"A caramelized dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0153",name:"Herb-crusted Century Egg",diet:"carnivore",taste:"bright",price:12,
      nutrition:{protein:20,carbs:3,fat:27,fiber:20,vitamins:6,water:10,calories:278},
      effects:{satiety:45,energy:9,mood:0,health:6},
      allergen:"spice",desc:"A herb-crusted dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0154",name:"Broth-simmered Salted Duck Egg",diet:"omnivore",taste:"salty",price:40,
      nutrition:{protein:13,carbs:47,fat:29,fiber:22,vitamins:44,water:36,calories:166},
      effects:{satiety:21,energy:-2,mood:9,health:8},
      allergen:"none",desc:"A broth-simmered dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0155",name:"Raw Quail Egg",diet:"frugivore",taste:"spicy",price:32,
      nutrition:{protein:9,carbs:11,fat:22,fiber:12,vitamins:7,water:65,calories:131},
      effects:{satiety:45,energy:0,mood:7,health:2},
      allergen:"none",desc:"A raw dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0156",name:"Sun-dried Salmon Roe",diet:"nectarivore",taste:"earthy",price:9,
      nutrition:{protein:39,carbs:58,fat:28,fiber:3,vitamins:18,water:11,calories:452},
      effects:{satiety:31,energy:8,mood:12,health:6},
      allergen:"pollen",desc:"A sun-dried dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0157",name:"Stone-baked Sea Urchin",diet:"insectivore",taste:"sour",price:17,
      nutrition:{protein:27,carbs:7,fat:18,fiber:13,vitamins:22,water:20,calories:49},
      effects:{satiety:23,energy:9,mood:-3,health:11},
      allergen:"shellfish",desc:"A stone-baked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0158",name:"Wok-tossed Oyster",diet:"filter-feeder",taste:"bitter",price:57,
      nutrition:{protein:34,carbs:35,fat:17,fiber:23,vitamins:19,water:85,calories:84},
      effects:{satiety:32,energy:-1,mood:3,health:-2},
      allergen:"nuts",desc:"A wok-tossed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0159",name:"Steamed Scallop",diet:"photosynthetic",taste:"floral",price:4,
      nutrition:{protein:33,carbs:48,fat:10,fiber:5,vitamins:41,water:26,calories:498},
      effects:{satiety:33,energy:5,mood:3,health:10},
      allergen:"dairy",desc:"A steamed dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0160",name:"Grilled Abalone",diet:"herbivore",taste:"sweet",price:29,
      nutrition:{protein:1,carbs:0,fat:8,fiber:19,vitamins:18,water:65,calories:293},
      effects:{satiety:10,energy:1,mood:-3,health:5},
      allergen:"spice",desc:"A grilled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0161",name:"Roasted Geoduck",diet:"carnivore",taste:"umami",price:15,
      nutrition:{protein:4,carbs:13,fat:28,fiber:11,vitamins:28,water:77,calories:520},
      effects:{satiety:19,energy:15,mood:3,health:5},
      allergen:"none",desc:"A roasted dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0162",name:"Pickled Razor Clam",diet:"omnivore",taste:"smoky",price:61,
      nutrition:{protein:38,carbs:42,fat:21,fiber:8,vitamins:2,water:65,calories:317},
      effects:{satiety:38,energy:-4,mood:2,health:3},
      allergen:"none",desc:"A pickled dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0163",name:"Fermented Mussel",diet:"frugivore",taste:"bright",price:55,
      nutrition:{protein:12,carbs:21,fat:1,fiber:15,vitamins:11,water:62,calories:96},
      effects:{satiety:26,energy:13,mood:9,health:0},
      allergen:"pollen",desc:"A fermented dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0164",name:"Smoked Squid Ink Noodle",diet:"nectarivore",taste:"salty",price:37,
      nutrition:{protein:31,carbs:36,fat:9,fiber:5,vitamins:16,water:70,calories:542},
      effects:{satiety:27,energy:3,mood:7,health:8},
      allergen:"shellfish",desc:"A smoked dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0165",name:"Glazed Octopus Arm",diet:"insectivore",taste:"spicy",price:37,
      nutrition:{protein:19,carbs:18,fat:6,fiber:15,vitamins:0,water:19,calories:408},
      effects:{satiety:21,energy:5,mood:-1,health:7},
      allergen:"nuts",desc:"A glazed dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0166",name:"Spiced Crab Roe",diet:"filter-feeder",taste:"earthy",price:26,
      nutrition:{protein:33,carbs:28,fat:10,fiber:7,vitamins:2,water:37,calories:344},
      effects:{satiety:15,energy:6,mood:11,health:7},
      allergen:"dairy",desc:"A spiced dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0167",name:"Chilled Lobster Tail",diet:"photosynthetic",taste:"sour",price:7,
      nutrition:{protein:17,carbs:35,fat:5,fiber:5,vitamins:4,water:4,calories:200},
      effects:{satiety:43,energy:16,mood:-3,health:4},
      allergen:"spice",desc:"A chilled dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0168",name:"Baked Shrimp Paste",diet:"herbivore",taste:"bitter",price:38,
      nutrition:{protein:1,carbs:51,fat:22,fiber:14,vitamins:21,water:38,calories:424},
      effects:{satiety:27,energy:17,mood:5,health:6},
      allergen:"none",desc:"A baked dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0169",name:"Braised Fish Sauce Caramel",diet:"carnivore",taste:"floral",price:13,
      nutrition:{protein:36,carbs:56,fat:9,fiber:18,vitamins:11,water:88,calories:451},
      effects:{satiety:36,energy:-1,mood:13,health:11},
      allergen:"none",desc:"A braised dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0170",name:"Cured Shrimp Cracker",diet:"omnivore",taste:"sweet",price:37,
      nutrition:{protein:27,carbs:47,fat:22,fiber:21,vitamins:6,water:66,calories:156},
      effects:{satiety:8,energy:8,mood:10,health:1},
      allergen:"pollen",desc:"A cured dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0171",name:"Whipped Rice Paper Roll",diet:"frugivore",taste:"umami",price:53,
      nutrition:{protein:31,carbs:13,fat:11,fiber:23,vitamins:38,water:59,calories:180},
      effects:{satiety:43,energy:17,mood:4,health:2},
      allergen:"shellfish",desc:"A whipped dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0172",name:"Caramelized Spring Roll",diet:"nectarivore",taste:"smoky",price:37,
      nutrition:{protein:2,carbs:55,fat:18,fiber:8,vitamins:38,water:85,calories:543},
      effects:{satiety:39,energy:9,mood:-2,health:9},
      allergen:"nuts",desc:"A caramelized dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0173",name:"Herb-crusted Dumpling",diet:"insectivore",taste:"bright",price:45,
      nutrition:{protein:24,carbs:43,fat:26,fiber:16,vitamins:14,water:31,calories:386},
      effects:{satiety:9,energy:0,mood:2,health:5},
      allergen:"dairy",desc:"A herb-crusted dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0174",name:"Broth-simmered Wonton",diet:"filter-feeder",taste:"salty",price:25,
      nutrition:{protein:21,carbs:7,fat:8,fiber:14,vitamins:11,water:7,calories:126},
      effects:{satiety:37,energy:17,mood:2,health:2},
      allergen:"spice",desc:"A broth-simmered dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0175",name:"Raw Bao Bun",diet:"photosynthetic",taste:"spicy",price:47,
      nutrition:{protein:19,carbs:12,fat:20,fiber:7,vitamins:47,water:17,calories:249},
      effects:{satiety:35,energy:0,mood:14,health:1},
      allergen:"none",desc:"A raw dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0176",name:"Sun-dried Scallion Pancake",diet:"herbivore",taste:"earthy",price:31,
      nutrition:{protein:12,carbs:17,fat:34,fiber:12,vitamins:8,water:9,calories:434},
      effects:{satiety:9,energy:11,mood:6,health:-2},
      allergen:"none",desc:"A sun-dried dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0177",name:"Stone-baked Turnip Cake",diet:"carnivore",taste:"sour",price:34,
      nutrition:{protein:18,carbs:46,fat:32,fiber:23,vitamins:9,water:13,calories:487},
      effects:{satiety:23,energy:14,mood:-2,health:8},
      allergen:"pollen",desc:"A stone-baked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0178",name:"Wok-tossed Taro Cake",diet:"omnivore",taste:"bitter",price:53,
      nutrition:{protein:26,carbs:58,fat:33,fiber:6,vitamins:21,water:44,calories:222},
      effects:{satiety:38,energy:-3,mood:6,health:11},
      allergen:"shellfish",desc:"A wok-tossed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0179",name:"Steamed Pineapple Cake",diet:"frugivore",taste:"floral",price:37,
      nutrition:{protein:7,carbs:25,fat:4,fiber:20,vitamins:44,water:41,calories:288},
      effects:{satiety:22,energy:11,mood:11,health:-1},
      allergen:"nuts",desc:"A steamed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0180",name:"Grilled Mooncake",diet:"nectarivore",taste:"sweet",price:12,
      nutrition:{protein:1,carbs:57,fat:23,fiber:15,vitamins:42,water:5,calories:293},
      effects:{satiety:21,energy:9,mood:4,health:3},
      allergen:"dairy",desc:"A grilled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0181",name:"Roasted Tangyuan",diet:"insectivore",taste:"umami",price:27,
      nutrition:{protein:4,carbs:3,fat:7,fiber:7,vitamins:8,water:47,calories:221},
      effects:{satiety:38,energy:0,mood:6,health:10},
      allergen:"spice",desc:"A roasted dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0182",name:"Pickled Shaved Ice",diet:"filter-feeder",taste:"smoky",price:30,
      nutrition:{protein:9,carbs:18,fat:11,fiber:11,vitamins:39,water:22,calories:557},
      effects:{satiety:32,energy:9,mood:-3,health:6},
      allergen:"none",desc:"A pickled dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0183",name:"Fermented Grass Jelly",diet:"photosynthetic",taste:"bright",price:40,
      nutrition:{protein:13,carbs:18,fat:26,fiber:9,vitamins:44,water:58,calories:152},
      effects:{satiety:37,energy:2,mood:11,health:1},
      allergen:"none",desc:"A fermented dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0184",name:"Smoked Aiyu Jelly",diet:"herbivore",taste:"salty",price:33,
      nutrition:{protein:11,carbs:5,fat:8,fiber:6,vitamins:11,water:27,calories:86},
      effects:{satiety:32,energy:6,mood:7,health:4},
      allergen:"pollen",desc:"A smoked dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0185",name:"Glazed Bubble Tea Pudding",diet:"carnivore",taste:"spicy",price:23,
      nutrition:{protein:23,carbs:28,fat:9,fiber:1,vitamins:5,water:52,calories:273},
      effects:{satiety:40,energy:-4,mood:2,health:7},
      allergen:"shellfish",desc:"A glazed dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0186",name:"Chilled Moonmelon",diet:"omnivore",taste:"earthy",price:35,
      nutrition:{protein:31,carbs:44,fat:18,fiber:10,vitamins:6,water:56,calories:249},
      effects:{satiety:23,energy:-4,mood:5,health:10},
      allergen:"nuts",desc:"A chilled dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0187",name:"Baked Emberpepper",diet:"frugivore",taste:"sour",price:13,
      nutrition:{protein:6,carbs:57,fat:29,fiber:3,vitamins:29,water:15,calories:332},
      effects:{satiety:23,energy:14,mood:7,health:0},
      allergen:"dairy",desc:"A baked dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0188",name:"Braised Tidekelp",diet:"nectarivore",taste:"bitter",price:55,
      nutrition:{protein:17,carbs:30,fat:18,fiber:15,vitamins:32,water:24,calories:315},
      effects:{satiety:38,energy:17,mood:13,health:7},
      allergen:"spice",desc:"A braised dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0189",name:"Cured Honeycomb",diet:"insectivore",taste:"floral",price:9,
      nutrition:{protein:20,carbs:30,fat:26,fiber:3,vitamins:44,water:45,calories:236},
      effects:{satiety:31,energy:16,mood:12,health:10},
      allergen:"none",desc:"A cured dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0190",name:"Whipped Starfruit",diet:"filter-feeder",taste:"sweet",price:30,
      nutrition:{protein:36,carbs:38,fat:5,fiber:10,vitamins:28,water:56,calories:42},
      effects:{satiety:24,energy:-2,mood:7,health:7},
      allergen:"none",desc:"A whipped dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0191",name:"Caramelized Mossberry",diet:"photosynthetic",taste:"umami",price:21,
      nutrition:{protein:22,carbs:13,fat:18,fiber:17,vitamins:41,water:75,calories:380},
      effects:{satiety:45,energy:-4,mood:2,health:0},
      allergen:"pollen",desc:"A caramelized dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0192",name:"Herb-crusted Golden Yam",diet:"herbivore",taste:"smoky",price:28,
      nutrition:{protein:26,carbs:27,fat:15,fiber:14,vitamins:29,water:7,calories:428},
      effects:{satiety:44,energy:9,mood:-1,health:4},
      allergen:"shellfish",desc:"A herb-crusted dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0193",name:"Broth-simmered Crystal Pear",diet:"carnivore",taste:"bright",price:9,
      nutrition:{protein:33,carbs:27,fat:1,fiber:3,vitamins:17,water:21,calories:320},
      effects:{satiety:41,energy:1,mood:7,health:-2},
      allergen:"nuts",desc:"A broth-simmered dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0194",name:"Raw Smoked Eel",diet:"omnivore",taste:"salty",price:37,
      nutrition:{protein:10,carbs:22,fat:6,fiber:23,vitamins:28,water:6,calories:152},
      effects:{satiety:26,energy:-3,mood:7,health:-1},
      allergen:"dairy",desc:"A raw dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0195",name:"Sun-dried Lotus Seed",diet:"frugivore",taste:"spicy",price:56,
      nutrition:{protein:16,carbs:16,fat:27,fiber:7,vitamins:39,water:88,calories:464},
      effects:{satiety:14,energy:11,mood:5,health:6},
      allergen:"spice",desc:"A sun-dried dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0196",name:"Stone-baked Bamboo Shoot",diet:"nectarivore",taste:"earthy",price:60,
      nutrition:{protein:7,carbs:48,fat:22,fiber:18,vitamins:21,water:4,calories:249},
      effects:{satiety:19,energy:-4,mood:9,health:-1},
      allergen:"none",desc:"A stone-baked dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0197",name:"Wok-tossed Cloud Mushroom",diet:"insectivore",taste:"sour",price:52,
      nutrition:{protein:19,carbs:21,fat:5,fiber:8,vitamins:20,water:28,calories:410},
      effects:{satiety:38,energy:0,mood:-2,health:9},
      allergen:"none",desc:"A wok-tossed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0198",name:"Steamed Salt Plum",diet:"filter-feeder",taste:"bitter",price:16,
      nutrition:{protein:22,carbs:59,fat:16,fiber:23,vitamins:15,water:80,calories:511},
      effects:{satiety:19,energy:-4,mood:7,health:0},
      allergen:"pollen",desc:"A steamed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0199",name:"Grilled Firefly Fig",diet:"photosynthetic",taste:"floral",price:49,
      nutrition:{protein:21,carbs:39,fat:19,fiber:12,vitamins:32,water:54,calories:190},
      effects:{satiety:26,energy:-3,mood:12,health:11},
      allergen:"shellfish",desc:"A grilled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0200",name:"Roasted Frost Grape",diet:"herbivore",taste:"sweet",price:9,
      nutrition:{protein:39,carbs:45,fat:20,fiber:10,vitamins:7,water:7,calories:348},
      effects:{satiety:39,energy:5,mood:11,health:2},
      allergen:"nuts",desc:"A roasted dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0201",name:"Pickled Amber Nut",diet:"carnivore",taste:"umami",price:41,
      nutrition:{protein:29,carbs:15,fat:14,fiber:19,vitamins:28,water:66,calories:86},
      effects:{satiety:30,energy:12,mood:2,health:-1},
      allergen:"dairy",desc:"A pickled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0202",name:"Fermented Coral Shrimp",diet:"omnivore",taste:"smoky",price:57,
      nutrition:{protein:7,carbs:39,fat:20,fiber:3,vitamins:0,water:60,calories:232},
      effects:{satiety:28,energy:6,mood:6,health:2},
      allergen:"spice",desc:"A fermented dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0203",name:"Smoked Pine Pollen Cake",diet:"frugivore",taste:"bright",price:21,
      nutrition:{protein:31,carbs:19,fat:3,fiber:21,vitamins:36,water:40,calories:210},
      effects:{satiety:25,energy:-2,mood:5,health:5},
      allergen:"none",desc:"A smoked dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0204",name:"Glazed River Trout",diet:"nectarivore",taste:"salty",price:6,
      nutrition:{protein:25,carbs:12,fat:32,fiber:21,vitamins:33,water:24,calories:538},
      effects:{satiety:26,energy:2,mood:13,health:4},
      allergen:"none",desc:"A glazed dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0205",name:"Spiced Sun-Dried Tomato",diet:"insectivore",taste:"spicy",price:12,
      nutrition:{protein:5,carbs:18,fat:27,fiber:20,vitamins:25,water:28,calories:512},
      effects:{satiety:30,energy:-4,mood:5,health:8},
      allergen:"pollen",desc:"A spiced dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0206",name:"Chilled Velvet Bean",diet:"filter-feeder",taste:"earthy",price:35,
      nutrition:{protein:26,carbs:6,fat:15,fiber:8,vitamins:13,water:40,calories:264},
      effects:{satiety:29,energy:9,mood:13,health:0},
      allergen:"shellfish",desc:"A chilled dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0207",name:"Baked Spice Bark",diet:"photosynthetic",taste:"sour",price:28,
      nutrition:{protein:16,carbs:54,fat:16,fiber:5,vitamins:31,water:57,calories:86},
      effects:{satiety:22,energy:-3,mood:3,health:11},
      allergen:"nuts",desc:"A baked dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0208",name:"Braised Pearl Barley",diet:"herbivore",taste:"bitter",price:23,
      nutrition:{protein:36,carbs:0,fat:29,fiber:19,vitamins:5,water:3,calories:421},
      effects:{satiety:36,energy:10,mood:4,health:3},
      allergen:"dairy",desc:"A braised dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0209",name:"Cured Wild Garlic",diet:"carnivore",taste:"floral",price:49,
      nutrition:{protein:32,carbs:41,fat:28,fiber:2,vitamins:49,water:83,calories:200},
      effects:{satiety:11,energy:-2,mood:12,health:7},
      allergen:"spice",desc:"A cured dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0210",name:"Whipped Saffron Rice",diet:"omnivore",taste:"sweet",price:17,
      nutrition:{protein:31,carbs:54,fat:1,fiber:11,vitamins:41,water:58,calories:379},
      effects:{satiety:44,energy:0,mood:2,health:5},
      allergen:"none",desc:"A whipped dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0211",name:"Caramelized Coconut Heart",diet:"frugivore",taste:"umami",price:30,
      nutrition:{protein:29,carbs:6,fat:32,fiber:13,vitamins:35,water:12,calories:387},
      effects:{satiety:12,energy:-4,mood:10,health:10},
      allergen:"none",desc:"A caramelized dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0212",name:"Herb-crusted Tamarind Pod",diet:"nectarivore",taste:"smoky",price:26,
      nutrition:{protein:27,carbs:33,fat:6,fiber:19,vitamins:30,water:13,calories:391},
      effects:{satiety:27,energy:-3,mood:-1,health:10},
      allergen:"pollen",desc:"A herb-crusted dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0213",name:"Broth-simmered Quince",diet:"insectivore",taste:"bright",price:60,
      nutrition:{protein:10,carbs:25,fat:32,fiber:15,vitamins:34,water:71,calories:225},
      effects:{satiety:28,energy:10,mood:2,health:-1},
      allergen:"shellfish",desc:"A broth-simmered dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0214",name:"Raw Persimmon",diet:"filter-feeder",taste:"salty",price:10,
      nutrition:{protein:20,carbs:36,fat:27,fiber:12,vitamins:36,water:14,calories:406},
      effects:{satiety:45,energy:15,mood:13,health:6},
      allergen:"nuts",desc:"A raw dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0215",name:"Sun-dried Jujube",diet:"photosynthetic",taste:"spicy",price:36,
      nutrition:{protein:38,carbs:52,fat:29,fiber:8,vitamins:35,water:4,calories:226},
      effects:{satiety:43,energy:4,mood:14,health:3},
      allergen:"dairy",desc:"A sun-dried dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0216",name:"Stone-baked Goji Cluster",diet:"herbivore",taste:"earthy",price:22,
      nutrition:{protein:12,carbs:12,fat:19,fiber:0,vitamins:48,water:81,calories:177},
      effects:{satiety:10,energy:1,mood:9,health:2},
      allergen:"spice",desc:"A stone-baked dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0217",name:"Wok-tossed Sesame Crisp",diet:"carnivore",taste:"sour",price:29,
      nutrition:{protein:32,carbs:54,fat:1,fiber:15,vitamins:39,water:67,calories:230},
      effects:{satiety:35,energy:12,mood:9,health:8},
      allergen:"none",desc:"A wok-tossed dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0218",name:"Steamed Miso Broth",diet:"omnivore",taste:"bitter",price:51,
      nutrition:{protein:16,carbs:25,fat:32,fiber:24,vitamins:11,water:8,calories:556},
      effects:{satiety:19,energy:1,mood:10,health:4},
      allergen:"none",desc:"A steamed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0219",name:"Grilled Sea Grape",diet:"frugivore",taste:"floral",price:27,
      nutrition:{protein:3,carbs:56,fat:0,fiber:0,vitamins:46,water:9,calories:201},
      effects:{satiety:16,energy:6,mood:-3,health:1},
      allergen:"pollen",desc:"A grilled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0220",name:"Roasted Dragonfruit",diet:"nectarivore",taste:"sweet",price:35,
      nutrition:{protein:7,carbs:51,fat:8,fiber:0,vitamins:46,water:36,calories:307},
      effects:{satiety:13,energy:0,mood:0,health:10},
      allergen:"shellfish",desc:"A roasted dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0221",name:"Pickled Lychee",diet:"insectivore",taste:"umami",price:43,
      nutrition:{protein:29,carbs:23,fat:20,fiber:4,vitamins:39,water:49,calories:176},
      effects:{satiety:38,energy:-4,mood:1,health:6},
      allergen:"nuts",desc:"A pickled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0222",name:"Fermented Rambutan",diet:"filter-feeder",taste:"smoky",price:11,
      nutrition:{protein:36,carbs:47,fat:7,fiber:9,vitamins:49,water:42,calories:455},
      effects:{satiety:45,energy:14,mood:1,health:7},
      allergen:"dairy",desc:"A fermented dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0223",name:"Smoked Mangosteen",diet:"photosynthetic",taste:"bright",price:38,
      nutrition:{protein:31,carbs:55,fat:0,fiber:0,vitamins:31,water:1,calories:215},
      effects:{satiety:8,energy:16,mood:6,health:3},
      allergen:"spice",desc:"A smoked dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0224",name:"Glazed Durian Custard",diet:"herbivore",taste:"salty",price:50,
      nutrition:{protein:20,carbs:30,fat:22,fiber:8,vitamins:8,water:73,calories:366},
      effects:{satiety:15,energy:12,mood:0,health:1},
      allergen:"none",desc:"A glazed dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0225",name:"Spiced Jackfruit",diet:"carnivore",taste:"spicy",price:39,
      nutrition:{protein:35,carbs:31,fat:22,fiber:21,vitamins:20,water:29,calories:110},
      effects:{satiety:26,energy:8,mood:12,health:9},
      allergen:"none",desc:"A spiced dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0226",name:"Chilled Breadfruit",diet:"omnivore",taste:"earthy",price:52,
      nutrition:{protein:13,carbs:0,fat:3,fiber:24,vitamins:49,water:43,calories:367},
      effects:{satiety:29,energy:13,mood:5,health:4},
      allergen:"pollen",desc:"A chilled dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0227",name:"Baked Taro Root",diet:"frugivore",taste:"sour",price:26,
      nutrition:{protein:26,carbs:17,fat:13,fiber:21,vitamins:18,water:58,calories:157},
      effects:{satiety:14,energy:7,mood:-3,health:5},
      allergen:"shellfish",desc:"A baked dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0228",name:"Braised Cassava",diet:"nectarivore",taste:"bitter",price:31,
      nutrition:{protein:31,carbs:49,fat:24,fiber:21,vitamins:14,water:17,calories:247},
      effects:{satiety:45,energy:8,mood:6,health:8},
      allergen:"nuts",desc:"A braised dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0229",name:"Cured Plantain",diet:"insectivore",taste:"floral",price:57,
      nutrition:{protein:26,carbs:37,fat:12,fiber:9,vitamins:35,water:12,calories:511},
      effects:{satiety:11,energy:0,mood:2,health:11},
      allergen:"dairy",desc:"A cured dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0230",name:"Whipped Okra",diet:"filter-feeder",taste:"sweet",price:41,
      nutrition:{protein:11,carbs:11,fat:18,fiber:17,vitamins:13,water:13,calories:203},
      effects:{satiety:45,energy:16,mood:12,health:8},
      allergen:"spice",desc:"A whipped dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0231",name:"Caramelized Eggplant",diet:"photosynthetic",taste:"umami",price:49,
      nutrition:{protein:27,carbs:17,fat:17,fiber:8,vitamins:37,water:53,calories:43},
      effects:{satiety:45,energy:11,mood:8,health:11},
      allergen:"none",desc:"A caramelized dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0232",name:"Herb-crusted Bittermelon",diet:"herbivore",taste:"smoky",price:18,
      nutrition:{protein:14,carbs:19,fat:34,fiber:8,vitamins:7,water:59,calories:500},
      effects:{satiety:16,energy:9,mood:-1,health:1},
      allergen:"none",desc:"A herb-crusted dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0233",name:"Broth-simmered Winter Melon",diet:"carnivore",taste:"bright",price:5,
      nutrition:{protein:31,carbs:21,fat:22,fiber:12,vitamins:12,water:12,calories:413},
      effects:{satiety:40,energy:9,mood:10,health:-1},
      allergen:"pollen",desc:"A broth-simmered dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0234",name:"Raw Daikon",diet:"omnivore",taste:"salty",price:26,
      nutrition:{protein:3,carbs:3,fat:17,fiber:17,vitamins:31,water:32,calories:183},
      effects:{satiety:9,energy:-4,mood:5,health:1},
      allergen:"shellfish",desc:"A raw dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0235",name:"Sun-dried Burdock",diet:"frugivore",taste:"spicy",price:48,
      nutrition:{protein:10,carbs:19,fat:12,fiber:21,vitamins:14,water:50,calories:330},
      effects:{satiety:16,energy:1,mood:12,health:7},
      allergen:"nuts",desc:"A sun-dried dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0236",name:"Stone-baked Lotus Root",diet:"nectarivore",taste:"earthy",price:19,
      nutrition:{protein:11,carbs:29,fat:25,fiber:12,vitamins:13,water:8,calories:144},
      effects:{satiety:44,energy:4,mood:8,health:4},
      allergen:"dairy",desc:"A stone-baked dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0237",name:"Wok-tossed Water Chestnut",diet:"insectivore",taste:"sour",price:54,
      nutrition:{protein:13,carbs:22,fat:5,fiber:12,vitamins:24,water:5,calories:87},
      effects:{satiety:41,energy:17,mood:-3,health:11},
      allergen:"spice",desc:"A wok-tossed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0238",name:"Steamed Edamame",diet:"filter-feeder",taste:"bitter",price:41,
      nutrition:{protein:30,carbs:37,fat:12,fiber:12,vitamins:29,water:54,calories:479},
      effects:{satiety:14,energy:17,mood:6,health:3},
      allergen:"none",desc:"A steamed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0239",name:"Grilled Tofu Skin",diet:"photosynthetic",taste:"floral",price:57,
      nutrition:{protein:12,carbs:51,fat:21,fiber:13,vitamins:4,water:76,calories:118},
      effects:{satiety:43,energy:14,mood:1,health:10},
      allergen:"none",desc:"A grilled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0240",name:"Roasted Tempeh",diet:"herbivore",taste:"sweet",price:10,
      nutrition:{protein:20,carbs:40,fat:20,fiber:10,vitamins:1,water:76,calories:140},
      effects:{satiety:28,energy:13,mood:-1,health:-2},
      allergen:"pollen",desc:"A roasted dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0241",name:"Pickled Natto",diet:"carnivore",taste:"umami",price:23,
      nutrition:{protein:32,carbs:52,fat:20,fiber:9,vitamins:32,water:67,calories:364},
      effects:{satiety:27,energy:9,mood:14,health:0},
      allergen:"shellfish",desc:"A pickled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0242",name:"Fermented Kimchi Leaf",diet:"omnivore",taste:"smoky",price:16,
      nutrition:{protein:5,carbs:11,fat:33,fiber:9,vitamins:14,water:82,calories:335},
      effects:{satiety:35,energy:12,mood:3,health:10},
      allergen:"nuts",desc:"A fermented dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0243",name:"Smoked Pickled Radish",diet:"frugivore",taste:"bright",price:15,
      nutrition:{protein:33,carbs:56,fat:11,fiber:14,vitamins:12,water:16,calories:399},
      effects:{satiety:28,energy:-4,mood:5,health:11},
      allergen:"dairy",desc:"A smoked dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0244",name:"Glazed Fermented Bean Curd",diet:"nectarivore",taste:"salty",price:57,
      nutrition:{protein:28,carbs:53,fat:20,fiber:13,vitamins:22,water:1,calories:218},
      effects:{satiety:39,energy:12,mood:2,health:5},
      allergen:"spice",desc:"A glazed dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0245",name:"Spiced Tea Egg",diet:"insectivore",taste:"spicy",price:26,
      nutrition:{protein:18,carbs:7,fat:13,fiber:20,vitamins:31,water:39,calories:417},
      effects:{satiety:10,energy:11,mood:7,health:0},
      allergen:"none",desc:"A spiced dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0246",name:"Chilled Century Egg",diet:"filter-feeder",taste:"earthy",price:27,
      nutrition:{protein:10,carbs:47,fat:11,fiber:8,vitamins:26,water:4,calories:258},
      effects:{satiety:24,energy:6,mood:4,health:7},
      allergen:"none",desc:"A chilled dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0247",name:"Baked Salted Duck Egg",diet:"photosynthetic",taste:"sour",price:48,
      nutrition:{protein:38,carbs:41,fat:28,fiber:16,vitamins:26,water:7,calories:330},
      effects:{satiety:24,energy:0,mood:6,health:-2},
      allergen:"pollen",desc:"A baked dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0248",name:"Braised Quail Egg",diet:"herbivore",taste:"bitter",price:45,
      nutrition:{protein:39,carbs:12,fat:7,fiber:4,vitamins:0,water:50,calories:291},
      effects:{satiety:22,energy:13,mood:7,health:4},
      allergen:"shellfish",desc:"A braised dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0249",name:"Cured Salmon Roe",diet:"carnivore",taste:"floral",price:34,
      nutrition:{protein:38,carbs:51,fat:9,fiber:14,vitamins:45,water:35,calories:167},
      effects:{satiety:42,energy:7,mood:11,health:1},
      allergen:"nuts",desc:"A cured dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0250",name:"Whipped Sea Urchin",diet:"omnivore",taste:"sweet",price:11,
      nutrition:{protein:20,carbs:53,fat:7,fiber:0,vitamins:40,water:25,calories:76},
      effects:{satiety:41,energy:2,mood:-2,health:0},
      allergen:"dairy",desc:"A whipped dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0251",name:"Caramelized Oyster",diet:"frugivore",taste:"umami",price:60,
      nutrition:{protein:13,carbs:25,fat:21,fiber:2,vitamins:24,water:55,calories:116},
      effects:{satiety:11,energy:5,mood:3,health:10},
      allergen:"spice",desc:"A caramelized dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0252",name:"Herb-crusted Scallop",diet:"nectarivore",taste:"smoky",price:43,
      nutrition:{protein:0,carbs:58,fat:33,fiber:14,vitamins:5,water:16,calories:424},
      effects:{satiety:45,energy:-2,mood:-3,health:2},
      allergen:"none",desc:"A herb-crusted dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0253",name:"Broth-simmered Abalone",diet:"insectivore",taste:"bright",price:55,
      nutrition:{protein:14,carbs:39,fat:13,fiber:6,vitamins:32,water:63,calories:46},
      effects:{satiety:45,energy:2,mood:11,health:5},
      allergen:"none",desc:"A broth-simmered dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0254",name:"Raw Geoduck",diet:"filter-feeder",taste:"salty",price:38,
      nutrition:{protein:33,carbs:5,fat:19,fiber:6,vitamins:39,water:17,calories:488},
      effects:{satiety:26,energy:16,mood:5,health:1},
      allergen:"pollen",desc:"A raw dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0255",name:"Sun-dried Razor Clam",diet:"photosynthetic",taste:"spicy",price:54,
      nutrition:{protein:2,carbs:2,fat:31,fiber:18,vitamins:14,water:23,calories:319},
      effects:{satiety:10,energy:8,mood:9,health:11},
      allergen:"shellfish",desc:"A sun-dried dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0256",name:"Stone-baked Mussel",diet:"herbivore",taste:"earthy",price:38,
      nutrition:{protein:22,carbs:37,fat:20,fiber:5,vitamins:48,water:75,calories:445},
      effects:{satiety:40,energy:13,mood:-2,health:1},
      allergen:"nuts",desc:"A stone-baked dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0257",name:"Wok-tossed Squid Ink Noodle",diet:"carnivore",taste:"sour",price:50,
      nutrition:{protein:4,carbs:46,fat:8,fiber:8,vitamins:49,water:55,calories:427},
      effects:{satiety:40,energy:1,mood:2,health:-2},
      allergen:"dairy",desc:"A wok-tossed dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0258",name:"Steamed Octopus Arm",diet:"omnivore",taste:"bitter",price:16,
      nutrition:{protein:30,carbs:35,fat:32,fiber:17,vitamins:48,water:55,calories:105},
      effects:{satiety:39,energy:-4,mood:14,health:-2},
      allergen:"spice",desc:"A steamed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0259",name:"Grilled Crab Roe",diet:"frugivore",taste:"floral",price:34,
      nutrition:{protein:14,carbs:24,fat:16,fiber:2,vitamins:2,water:58,calories:179},
      effects:{satiety:20,energy:-3,mood:-1,health:4},
      allergen:"none",desc:"A grilled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0260",name:"Roasted Lobster Tail",diet:"nectarivore",taste:"sweet",price:61,
      nutrition:{protein:14,carbs:37,fat:30,fiber:22,vitamins:18,water:83,calories:332},
      effects:{satiety:36,energy:11,mood:14,health:1},
      allergen:"none",desc:"A roasted dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0261",name:"Pickled Shrimp Paste",diet:"insectivore",taste:"umami",price:26,
      nutrition:{protein:33,carbs:0,fat:28,fiber:11,vitamins:9,water:52,calories:432},
      effects:{satiety:29,energy:1,mood:12,health:1},
      allergen:"pollen",desc:"A pickled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0262",name:"Fermented Fish Sauce Caramel",diet:"filter-feeder",taste:"smoky",price:43,
      nutrition:{protein:22,carbs:29,fat:6,fiber:4,vitamins:41,water:3,calories:215},
      effects:{satiety:33,energy:5,mood:11,health:5},
      allergen:"shellfish",desc:"A fermented dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0263",name:"Smoked Shrimp Cracker",diet:"photosynthetic",taste:"bright",price:43,
      nutrition:{protein:34,carbs:11,fat:29,fiber:7,vitamins:42,water:6,calories:530},
      effects:{satiety:15,energy:-3,mood:7,health:7},
      allergen:"nuts",desc:"A smoked dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0264",name:"Glazed Rice Paper Roll",diet:"herbivore",taste:"salty",price:10,
      nutrition:{protein:18,carbs:9,fat:26,fiber:10,vitamins:48,water:52,calories:452},
      effects:{satiety:35,energy:17,mood:9,health:-1},
      allergen:"dairy",desc:"A glazed dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0265",name:"Spiced Spring Roll",diet:"carnivore",taste:"spicy",price:45,
      nutrition:{protein:27,carbs:41,fat:18,fiber:22,vitamins:49,water:47,calories:119},
      effects:{satiety:22,energy:2,mood:-1,health:-2},
      allergen:"spice",desc:"A spiced dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0266",name:"Chilled Dumpling",diet:"omnivore",taste:"earthy",price:50,
      nutrition:{protein:35,carbs:13,fat:26,fiber:12,vitamins:24,water:15,calories:113},
      effects:{satiety:38,energy:-1,mood:1,health:5},
      allergen:"none",desc:"A chilled dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0267",name:"Baked Wonton",diet:"frugivore",taste:"sour",price:59,
      nutrition:{protein:39,carbs:9,fat:1,fiber:23,vitamins:40,water:69,calories:193},
      effects:{satiety:11,energy:1,mood:13,health:3},
      allergen:"none",desc:"A baked dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0268",name:"Braised Bao Bun",diet:"nectarivore",taste:"bitter",price:31,
      nutrition:{protein:19,carbs:44,fat:25,fiber:6,vitamins:16,water:36,calories:177},
      effects:{satiety:26,energy:-3,mood:-3,health:-1},
      allergen:"pollen",desc:"A braised dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0269",name:"Cured Scallion Pancake",diet:"insectivore",taste:"floral",price:45,
      nutrition:{protein:2,carbs:3,fat:27,fiber:18,vitamins:36,water:15,calories:304},
      effects:{satiety:41,energy:15,mood:3,health:-1},
      allergen:"shellfish",desc:"A cured dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0270",name:"Whipped Turnip Cake",diet:"filter-feeder",taste:"sweet",price:50,
      nutrition:{protein:2,carbs:18,fat:3,fiber:1,vitamins:49,water:4,calories:276},
      effects:{satiety:42,energy:0,mood:5,health:7},
      allergen:"nuts",desc:"A whipped dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0271",name:"Caramelized Taro Cake",diet:"photosynthetic",taste:"umami",price:38,
      nutrition:{protein:9,carbs:19,fat:12,fiber:1,vitamins:14,water:61,calories:487},
      effects:{satiety:34,energy:12,mood:3,health:9},
      allergen:"dairy",desc:"A caramelized dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0272",name:"Herb-crusted Pineapple Cake",diet:"herbivore",taste:"smoky",price:8,
      nutrition:{protein:19,carbs:53,fat:23,fiber:22,vitamins:25,water:7,calories:131},
      effects:{satiety:18,energy:8,mood:-2,health:11},
      allergen:"spice",desc:"A herb-crusted dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0273",name:"Broth-simmered Mooncake",diet:"carnivore",taste:"bright",price:61,
      nutrition:{protein:1,carbs:41,fat:22,fiber:20,vitamins:38,water:58,calories:64},
      effects:{satiety:42,energy:-2,mood:5,health:-1},
      allergen:"none",desc:"A broth-simmered dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0274",name:"Raw Tangyuan",diet:"omnivore",taste:"salty",price:18,
      nutrition:{protein:24,carbs:35,fat:34,fiber:8,vitamins:7,water:2,calories:274},
      effects:{satiety:28,energy:11,mood:13,health:-2},
      allergen:"none",desc:"A raw dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0275",name:"Sun-dried Shaved Ice",diet:"frugivore",taste:"spicy",price:54,
      nutrition:{protein:23,carbs:26,fat:14,fiber:15,vitamins:7,water:57,calories:152},
      effects:{satiety:38,energy:2,mood:5,health:9},
      allergen:"pollen",desc:"A sun-dried dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0276",name:"Stone-baked Grass Jelly",diet:"nectarivore",taste:"earthy",price:56,
      nutrition:{protein:10,carbs:20,fat:17,fiber:24,vitamins:30,water:43,calories:65},
      effects:{satiety:25,energy:-1,mood:1,health:11},
      allergen:"shellfish",desc:"A stone-baked dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0277",name:"Wok-tossed Aiyu Jelly",diet:"insectivore",taste:"sour",price:57,
      nutrition:{protein:23,carbs:38,fat:2,fiber:3,vitamins:45,water:14,calories:134},
      effects:{satiety:14,energy:11,mood:-1,health:-2},
      allergen:"nuts",desc:"A wok-tossed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0278",name:"Steamed Bubble Tea Pudding",diet:"filter-feeder",taste:"bitter",price:35,
      nutrition:{protein:17,carbs:7,fat:20,fiber:9,vitamins:4,water:15,calories:494},
      effects:{satiety:19,energy:4,mood:10,health:8},
      allergen:"dairy",desc:"A steamed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0279",name:"Roasted Moonmelon",diet:"photosynthetic",taste:"floral",price:44,
      nutrition:{protein:18,carbs:23,fat:0,fiber:19,vitamins:42,water:57,calories:507},
      effects:{satiety:14,energy:14,mood:3,health:5},
      allergen:"spice",desc:"A roasted dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0280",name:"Pickled Emberpepper",diet:"herbivore",taste:"sweet",price:54,
      nutrition:{protein:24,carbs:1,fat:0,fiber:14,vitamins:34,water:25,calories:106},
      effects:{satiety:17,energy:2,mood:14,health:11},
      allergen:"none",desc:"A pickled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0281",name:"Fermented Tidekelp",diet:"carnivore",taste:"umami",price:6,
      nutrition:{protein:22,carbs:38,fat:1,fiber:7,vitamins:11,water:25,calories:342},
      effects:{satiety:11,energy:10,mood:-3,health:-2},
      allergen:"none",desc:"A fermented dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0282",name:"Smoked Honeycomb",diet:"omnivore",taste:"smoky",price:61,
      nutrition:{protein:12,carbs:32,fat:10,fiber:21,vitamins:23,water:86,calories:553},
      effects:{satiety:27,energy:-4,mood:6,health:2},
      allergen:"pollen",desc:"A smoked dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0283",name:"Glazed Starfruit",diet:"frugivore",taste:"bright",price:45,
      nutrition:{protein:30,carbs:2,fat:27,fiber:13,vitamins:18,water:12,calories:140},
      effects:{satiety:20,energy:3,mood:0,health:5},
      allergen:"shellfish",desc:"A glazed dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0284",name:"Spiced Mossberry",diet:"nectarivore",taste:"salty",price:50,
      nutrition:{protein:35,carbs:54,fat:23,fiber:14,vitamins:37,water:85,calories:271},
      effects:{satiety:14,energy:8,mood:-3,health:1},
      allergen:"nuts",desc:"A spiced dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0285",name:"Chilled Golden Yam",diet:"insectivore",taste:"spicy",price:17,
      nutrition:{protein:33,carbs:28,fat:33,fiber:24,vitamins:37,water:77,calories:507},
      effects:{satiety:19,energy:5,mood:14,health:8},
      allergen:"dairy",desc:"A chilled dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0286",name:"Baked Crystal Pear",diet:"filter-feeder",taste:"earthy",price:5,
      nutrition:{protein:28,carbs:9,fat:6,fiber:0,vitamins:37,water:22,calories:117},
      effects:{satiety:32,energy:3,mood:14,health:-1},
      allergen:"spice",desc:"A baked dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0287",name:"Braised Smoked Eel",diet:"photosynthetic",taste:"sour",price:57,
      nutrition:{protein:33,carbs:10,fat:1,fiber:8,vitamins:49,water:13,calories:449},
      effects:{satiety:41,energy:6,mood:2,health:6},
      allergen:"none",desc:"A braised dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0288",name:"Cured Lotus Seed",diet:"herbivore",taste:"bitter",price:6,
      nutrition:{protein:30,carbs:4,fat:15,fiber:5,vitamins:3,water:73,calories:164},
      effects:{satiety:29,energy:16,mood:12,health:-1},
      allergen:"none",desc:"A cured dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0289",name:"Whipped Bamboo Shoot",diet:"carnivore",taste:"floral",price:4,
      nutrition:{protein:33,carbs:1,fat:22,fiber:2,vitamins:34,water:44,calories:431},
      effects:{satiety:44,energy:10,mood:6,health:6},
      allergen:"pollen",desc:"A whipped dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0290",name:"Caramelized Cloud Mushroom",diet:"omnivore",taste:"sweet",price:35,
      nutrition:{protein:20,carbs:21,fat:14,fiber:7,vitamins:12,water:10,calories:54},
      effects:{satiety:42,energy:-1,mood:8,health:5},
      allergen:"shellfish",desc:"A caramelized dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0291",name:"Herb-crusted Salt Plum",diet:"frugivore",taste:"umami",price:15,
      nutrition:{protein:4,carbs:18,fat:19,fiber:8,vitamins:28,water:11,calories:378},
      effects:{satiety:30,energy:2,mood:7,health:2},
      allergen:"nuts",desc:"A herb-crusted dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0292",name:"Broth-simmered Firefly Fig",diet:"nectarivore",taste:"smoky",price:37,
      nutrition:{protein:10,carbs:7,fat:17,fiber:21,vitamins:37,water:83,calories:57},
      effects:{satiety:36,energy:-1,mood:11,health:1},
      allergen:"dairy",desc:"A broth-simmered dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0293",name:"Raw Frost Grape",diet:"insectivore",taste:"bright",price:28,
      nutrition:{protein:27,carbs:16,fat:30,fiber:19,vitamins:3,water:5,calories:89},
      effects:{satiety:32,energy:16,mood:2,health:4},
      allergen:"spice",desc:"A raw dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0294",name:"Sun-dried Amber Nut",diet:"filter-feeder",taste:"salty",price:36,
      nutrition:{protein:2,carbs:57,fat:29,fiber:22,vitamins:44,water:48,calories:464},
      effects:{satiety:22,energy:8,mood:7,health:-1},
      allergen:"none",desc:"A sun-dried dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0295",name:"Stone-baked Coral Shrimp",diet:"photosynthetic",taste:"spicy",price:45,
      nutrition:{protein:7,carbs:5,fat:0,fiber:7,vitamins:38,water:66,calories:438},
      effects:{satiety:11,energy:12,mood:8,health:6},
      allergen:"none",desc:"A stone-baked dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0296",name:"Wok-tossed Pine Pollen Cake",diet:"herbivore",taste:"earthy",price:57,
      nutrition:{protein:19,carbs:26,fat:31,fiber:2,vitamins:8,water:31,calories:273},
      effects:{satiety:42,energy:2,mood:-3,health:6},
      allergen:"pollen",desc:"A wok-tossed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0297",name:"Steamed River Trout",diet:"carnivore",taste:"sour",price:30,
      nutrition:{protein:18,carbs:53,fat:8,fiber:15,vitamins:13,water:35,calories:430},
      effects:{satiety:17,energy:-3,mood:14,health:1},
      allergen:"shellfish",desc:"A steamed dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0298",name:"Grilled Sun-Dried Tomato",diet:"omnivore",taste:"bitter",price:20,
      nutrition:{protein:30,carbs:31,fat:18,fiber:12,vitamins:0,water:53,calories:371},
      effects:{satiety:28,energy:11,mood:-1,health:9},
      allergen:"nuts",desc:"A grilled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0299",name:"Roasted Velvet Bean",diet:"frugivore",taste:"floral",price:54,
      nutrition:{protein:19,carbs:37,fat:34,fiber:4,vitamins:47,water:85,calories:176},
      effects:{satiety:39,energy:14,mood:3,health:11},
      allergen:"dairy",desc:"A roasted dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0300",name:"Pickled Spice Bark",diet:"nectarivore",taste:"sweet",price:33,
      nutrition:{protein:30,carbs:20,fat:3,fiber:24,vitamins:15,water:75,calories:154},
      effects:{satiety:25,energy:7,mood:12,health:8},
      allergen:"spice",desc:"A pickled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0301",name:"Fermented Pearl Barley",diet:"insectivore",taste:"umami",price:45,
      nutrition:{protein:0,carbs:41,fat:26,fiber:16,vitamins:39,water:38,calories:307},
      effects:{satiety:40,energy:-2,mood:9,health:1},
      allergen:"none",desc:"A fermented dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0302",name:"Smoked Wild Garlic",diet:"filter-feeder",taste:"smoky",price:49,
      nutrition:{protein:27,carbs:22,fat:28,fiber:14,vitamins:43,water:27,calories:328},
      effects:{satiety:9,energy:14,mood:14,health:0},
      allergen:"none",desc:"A smoked dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0303",name:"Glazed Saffron Rice",diet:"photosynthetic",taste:"bright",price:47,
      nutrition:{protein:20,carbs:18,fat:20,fiber:8,vitamins:15,water:16,calories:263},
      effects:{satiety:35,energy:13,mood:3,health:9},
      allergen:"pollen",desc:"A glazed dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0304",name:"Spiced Coconut Heart",diet:"herbivore",taste:"salty",price:26,
      nutrition:{protein:0,carbs:16,fat:14,fiber:1,vitamins:3,water:70,calories:522},
      effects:{satiety:28,energy:9,mood:8,health:2},
      allergen:"shellfish",desc:"A spiced dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0305",name:"Chilled Tamarind Pod",diet:"carnivore",taste:"spicy",price:31,
      nutrition:{protein:37,carbs:41,fat:5,fiber:13,vitamins:11,water:64,calories:504},
      effects:{satiety:14,energy:17,mood:-2,health:4},
      allergen:"nuts",desc:"A chilled dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0306",name:"Baked Quince",diet:"omnivore",taste:"earthy",price:9,
      nutrition:{protein:20,carbs:26,fat:32,fiber:6,vitamins:0,water:21,calories:158},
      effects:{satiety:35,energy:14,mood:10,health:-1},
      allergen:"dairy",desc:"A baked dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0307",name:"Braised Persimmon",diet:"frugivore",taste:"sour",price:21,
      nutrition:{protein:12,carbs:54,fat:8,fiber:12,vitamins:34,water:27,calories:107},
      effects:{satiety:17,energy:-3,mood:14,health:0},
      allergen:"spice",desc:"A braised dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0308",name:"Cured Jujube",diet:"nectarivore",taste:"bitter",price:61,
      nutrition:{protein:16,carbs:19,fat:20,fiber:0,vitamins:1,water:21,calories:462},
      effects:{satiety:43,energy:15,mood:-3,health:10},
      allergen:"none",desc:"A cured dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0309",name:"Whipped Goji Cluster",diet:"insectivore",taste:"floral",price:21,
      nutrition:{protein:15,carbs:55,fat:14,fiber:8,vitamins:31,water:7,calories:518},
      effects:{satiety:27,energy:4,mood:-2,health:9},
      allergen:"none",desc:"A whipped dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0310",name:"Caramelized Sesame Crisp",diet:"filter-feeder",taste:"sweet",price:23,
      nutrition:{protein:27,carbs:0,fat:19,fiber:6,vitamins:35,water:43,calories:314},
      effects:{satiety:19,energy:3,mood:-1,health:2},
      allergen:"pollen",desc:"A caramelized dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0311",name:"Herb-crusted Miso Broth",diet:"photosynthetic",taste:"umami",price:42,
      nutrition:{protein:19,carbs:13,fat:0,fiber:11,vitamins:15,water:86,calories:197},
      effects:{satiety:18,energy:7,mood:11,health:6},
      allergen:"shellfish",desc:"A herb-crusted dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0312",name:"Broth-simmered Sea Grape",diet:"herbivore",taste:"smoky",price:21,
      nutrition:{protein:29,carbs:51,fat:34,fiber:11,vitamins:9,water:39,calories:427},
      effects:{satiety:9,energy:3,mood:4,health:10},
      allergen:"nuts",desc:"A broth-simmered dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0313",name:"Raw Dragonfruit",diet:"carnivore",taste:"bright",price:36,
      nutrition:{protein:10,carbs:3,fat:28,fiber:10,vitamins:24,water:45,calories:94},
      effects:{satiety:33,energy:2,mood:14,health:9},
      allergen:"dairy",desc:"A raw dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0314",name:"Sun-dried Lychee",diet:"omnivore",taste:"salty",price:53,
      nutrition:{protein:5,carbs:21,fat:9,fiber:1,vitamins:49,water:24,calories:79},
      effects:{satiety:17,energy:-2,mood:3,health:4},
      allergen:"spice",desc:"A sun-dried dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0315",name:"Stone-baked Rambutan",diet:"frugivore",taste:"spicy",price:45,
      nutrition:{protein:7,carbs:20,fat:25,fiber:9,vitamins:26,water:45,calories:67},
      effects:{satiety:30,energy:1,mood:10,health:10},
      allergen:"none",desc:"A stone-baked dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0316",name:"Wok-tossed Mangosteen",diet:"nectarivore",taste:"earthy",price:55,
      nutrition:{protein:37,carbs:20,fat:34,fiber:12,vitamins:39,water:72,calories:44},
      effects:{satiety:8,energy:12,mood:12,health:10},
      allergen:"none",desc:"A wok-tossed dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0317",name:"Steamed Durian Custard",diet:"insectivore",taste:"sour",price:30,
      nutrition:{protein:24,carbs:26,fat:28,fiber:16,vitamins:21,water:5,calories:499},
      effects:{satiety:20,energy:7,mood:0,health:5},
      allergen:"pollen",desc:"A steamed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0318",name:"Grilled Jackfruit",diet:"filter-feeder",taste:"bitter",price:27,
      nutrition:{protein:14,carbs:15,fat:19,fiber:19,vitamins:7,water:87,calories:67},
      effects:{satiety:33,energy:6,mood:4,health:7},
      allergen:"shellfish",desc:"A grilled dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0319",name:"Roasted Breadfruit",diet:"photosynthetic",taste:"floral",price:44,
      nutrition:{protein:13,carbs:31,fat:1,fiber:10,vitamins:33,water:46,calories:101},
      effects:{satiety:33,energy:-3,mood:-3,health:6},
      allergen:"nuts",desc:"A roasted dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0320",name:"Pickled Taro Root",diet:"herbivore",taste:"sweet",price:15,
      nutrition:{protein:8,carbs:58,fat:34,fiber:12,vitamins:14,water:51,calories:199},
      effects:{satiety:16,energy:0,mood:10,health:5},
      allergen:"dairy",desc:"A pickled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0321",name:"Fermented Cassava",diet:"carnivore",taste:"umami",price:35,
      nutrition:{protein:9,carbs:32,fat:8,fiber:12,vitamins:20,water:49,calories:159},
      effects:{satiety:26,energy:17,mood:5,health:0},
      allergen:"spice",desc:"A fermented dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0322",name:"Smoked Plantain",diet:"omnivore",taste:"smoky",price:35,
      nutrition:{protein:4,carbs:44,fat:32,fiber:5,vitamins:22,water:76,calories:346},
      effects:{satiety:33,energy:4,mood:14,health:3},
      allergen:"none",desc:"A smoked dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0323",name:"Glazed Okra",diet:"frugivore",taste:"bright",price:21,
      nutrition:{protein:20,carbs:14,fat:13,fiber:17,vitamins:32,water:0,calories:211},
      effects:{satiety:9,energy:2,mood:0,health:5},
      allergen:"none",desc:"A glazed dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0324",name:"Spiced Eggplant",diet:"nectarivore",taste:"salty",price:21,
      nutrition:{protein:18,carbs:35,fat:19,fiber:22,vitamins:47,water:24,calories:261},
      effects:{satiety:26,energy:10,mood:11,health:1},
      allergen:"pollen",desc:"A spiced dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0325",name:"Chilled Bittermelon",diet:"insectivore",taste:"spicy",price:4,
      nutrition:{protein:8,carbs:10,fat:17,fiber:6,vitamins:15,water:15,calories:159},
      effects:{satiety:37,energy:6,mood:8,health:7},
      allergen:"shellfish",desc:"A chilled dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0326",name:"Baked Winter Melon",diet:"filter-feeder",taste:"earthy",price:3,
      nutrition:{protein:27,carbs:45,fat:20,fiber:7,vitamins:25,water:23,calories:192},
      effects:{satiety:43,energy:-4,mood:9,health:1},
      allergen:"nuts",desc:"A baked dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0327",name:"Braised Daikon",diet:"photosynthetic",taste:"sour",price:47,
      nutrition:{protein:13,carbs:35,fat:23,fiber:3,vitamins:11,water:46,calories:56},
      effects:{satiety:15,energy:3,mood:9,health:4},
      allergen:"dairy",desc:"A braised dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0328",name:"Cured Burdock",diet:"herbivore",taste:"bitter",price:34,
      nutrition:{protein:3,carbs:25,fat:31,fiber:19,vitamins:28,water:67,calories:435},
      effects:{satiety:29,energy:1,mood:12,health:7},
      allergen:"spice",desc:"A cured dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0329",name:"Whipped Lotus Root",diet:"carnivore",taste:"floral",price:57,
      nutrition:{protein:8,carbs:1,fat:4,fiber:20,vitamins:5,water:20,calories:169},
      effects:{satiety:23,energy:10,mood:11,health:8},
      allergen:"none",desc:"A whipped dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0330",name:"Caramelized Water Chestnut",diet:"omnivore",taste:"sweet",price:8,
      nutrition:{protein:6,carbs:41,fat:31,fiber:17,vitamins:25,water:24,calories:291},
      effects:{satiety:17,energy:11,mood:10,health:3},
      allergen:"none",desc:"A caramelized dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0331",name:"Herb-crusted Edamame",diet:"frugivore",taste:"umami",price:54,
      nutrition:{protein:22,carbs:33,fat:8,fiber:20,vitamins:31,water:26,calories:420},
      effects:{satiety:14,energy:7,mood:-3,health:11},
      allergen:"pollen",desc:"A herb-crusted dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0332",name:"Broth-simmered Tofu Skin",diet:"nectarivore",taste:"smoky",price:42,
      nutrition:{protein:16,carbs:36,fat:33,fiber:22,vitamins:45,water:48,calories:344},
      effects:{satiety:14,energy:8,mood:5,health:-2},
      allergen:"shellfish",desc:"A broth-simmered dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0333",name:"Raw Tempeh",diet:"insectivore",taste:"bright",price:43,
      nutrition:{protein:31,carbs:15,fat:17,fiber:7,vitamins:20,water:21,calories:405},
      effects:{satiety:12,energy:7,mood:13,health:11},
      allergen:"nuts",desc:"A raw dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0334",name:"Sun-dried Natto",diet:"filter-feeder",taste:"salty",price:50,
      nutrition:{protein:28,carbs:41,fat:22,fiber:8,vitamins:23,water:77,calories:512},
      effects:{satiety:42,energy:16,mood:12,health:4},
      allergen:"dairy",desc:"A sun-dried dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0335",name:"Stone-baked Kimchi Leaf",diet:"photosynthetic",taste:"spicy",price:59,
      nutrition:{protein:14,carbs:4,fat:8,fiber:7,vitamins:34,water:36,calories:374},
      effects:{satiety:22,energy:0,mood:5,health:7},
      allergen:"spice",desc:"A stone-baked dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0336",name:"Wok-tossed Pickled Radish",diet:"herbivore",taste:"earthy",price:17,
      nutrition:{protein:34,carbs:56,fat:10,fiber:13,vitamins:9,water:59,calories:330},
      effects:{satiety:17,energy:16,mood:9,health:8},
      allergen:"none",desc:"A wok-tossed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0337",name:"Steamed Fermented Bean Curd",diet:"carnivore",taste:"sour",price:17,
      nutrition:{protein:34,carbs:17,fat:13,fiber:4,vitamins:45,water:25,calories:162},
      effects:{satiety:14,energy:15,mood:12,health:-2},
      allergen:"none",desc:"A steamed dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0338",name:"Grilled Tea Egg",diet:"omnivore",taste:"bitter",price:30,
      nutrition:{protein:20,carbs:4,fat:10,fiber:21,vitamins:5,water:23,calories:337},
      effects:{satiety:18,energy:3,mood:1,health:-1},
      allergen:"pollen",desc:"A grilled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0339",name:"Roasted Century Egg",diet:"frugivore",taste:"floral",price:3,
      nutrition:{protein:11,carbs:45,fat:10,fiber:22,vitamins:28,water:87,calories:448},
      effects:{satiety:8,energy:5,mood:7,health:6},
      allergen:"shellfish",desc:"A roasted dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0340",name:"Pickled Salted Duck Egg",diet:"nectarivore",taste:"sweet",price:52,
      nutrition:{protein:10,carbs:59,fat:26,fiber:19,vitamins:33,water:67,calories:215},
      effects:{satiety:45,energy:17,mood:8,health:8},
      allergen:"nuts",desc:"A pickled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0341",name:"Fermented Quail Egg",diet:"insectivore",taste:"umami",price:5,
      nutrition:{protein:37,carbs:48,fat:25,fiber:4,vitamins:23,water:26,calories:459},
      effects:{satiety:15,energy:-2,mood:12,health:0},
      allergen:"dairy",desc:"A fermented dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0342",name:"Smoked Salmon Roe",diet:"filter-feeder",taste:"smoky",price:24,
      nutrition:{protein:33,carbs:40,fat:11,fiber:24,vitamins:27,water:27,calories:189},
      effects:{satiety:28,energy:2,mood:13,health:10},
      allergen:"spice",desc:"A smoked dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0343",name:"Glazed Sea Urchin",diet:"photosynthetic",taste:"bright",price:22,
      nutrition:{protein:8,carbs:12,fat:30,fiber:4,vitamins:9,water:2,calories:67},
      effects:{satiety:26,energy:-3,mood:-1,health:8},
      allergen:"none",desc:"A glazed dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0344",name:"Spiced Oyster",diet:"herbivore",taste:"salty",price:4,
      nutrition:{protein:24,carbs:16,fat:12,fiber:21,vitamins:14,water:43,calories:188},
      effects:{satiety:28,energy:-3,mood:4,health:-2},
      allergen:"none",desc:"A spiced dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0345",name:"Chilled Scallop",diet:"carnivore",taste:"spicy",price:15,
      nutrition:{protein:32,carbs:50,fat:12,fiber:17,vitamins:12,water:43,calories:406},
      effects:{satiety:13,energy:10,mood:9,health:2},
      allergen:"pollen",desc:"A chilled dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0346",name:"Baked Abalone",diet:"omnivore",taste:"earthy",price:34,
      nutrition:{protein:16,carbs:9,fat:2,fiber:4,vitamins:21,water:63,calories:137},
      effects:{satiety:19,energy:-2,mood:13,health:-2},
      allergen:"shellfish",desc:"A baked dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0347",name:"Braised Geoduck",diet:"frugivore",taste:"sour",price:15,
      nutrition:{protein:16,carbs:28,fat:31,fiber:23,vitamins:31,water:30,calories:401},
      effects:{satiety:10,energy:8,mood:3,health:7},
      allergen:"nuts",desc:"A braised dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0348",name:"Cured Razor Clam",diet:"nectarivore",taste:"bitter",price:49,
      nutrition:{protein:16,carbs:22,fat:31,fiber:8,vitamins:5,water:66,calories:348},
      effects:{satiety:34,energy:13,mood:7,health:2},
      allergen:"dairy",desc:"A cured dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0349",name:"Whipped Mussel",diet:"insectivore",taste:"floral",price:40,
      nutrition:{protein:35,carbs:8,fat:5,fiber:11,vitamins:28,water:40,calories:75},
      effects:{satiety:44,energy:8,mood:13,health:-2},
      allergen:"spice",desc:"A whipped dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0350",name:"Caramelized Squid Ink Noodle",diet:"filter-feeder",taste:"sweet",price:41,
      nutrition:{protein:14,carbs:34,fat:30,fiber:18,vitamins:46,water:62,calories:159},
      effects:{satiety:21,energy:10,mood:2,health:0},
      allergen:"none",desc:"A caramelized dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0351",name:"Herb-crusted Octopus Arm",diet:"photosynthetic",taste:"umami",price:21,
      nutrition:{protein:22,carbs:24,fat:14,fiber:3,vitamins:25,water:58,calories:286},
      effects:{satiety:30,energy:13,mood:9,health:0},
      allergen:"none",desc:"A herb-crusted dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0352",name:"Broth-simmered Crab Roe",diet:"herbivore",taste:"smoky",price:34,
      nutrition:{protein:14,carbs:33,fat:26,fiber:23,vitamins:12,water:81,calories:328},
      effects:{satiety:42,energy:2,mood:1,health:1},
      allergen:"pollen",desc:"A broth-simmered dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0353",name:"Raw Lobster Tail",diet:"carnivore",taste:"bright",price:55,
      nutrition:{protein:18,carbs:18,fat:17,fiber:18,vitamins:18,water:6,calories:537},
      effects:{satiety:27,energy:4,mood:2,health:0},
      allergen:"shellfish",desc:"A raw dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0354",name:"Sun-dried Shrimp Paste",diet:"omnivore",taste:"salty",price:46,
      nutrition:{protein:15,carbs:1,fat:21,fiber:24,vitamins:44,water:50,calories:228},
      effects:{satiety:41,energy:12,mood:9,health:1},
      allergen:"nuts",desc:"A sun-dried dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0355",name:"Stone-baked Fish Sauce Caramel",diet:"frugivore",taste:"spicy",price:35,
      nutrition:{protein:32,carbs:38,fat:6,fiber:6,vitamins:7,water:17,calories:451},
      effects:{satiety:16,energy:4,mood:9,health:-1},
      allergen:"dairy",desc:"A stone-baked dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0356",name:"Wok-tossed Shrimp Cracker",diet:"nectarivore",taste:"earthy",price:17,
      nutrition:{protein:29,carbs:14,fat:4,fiber:12,vitamins:2,water:20,calories:376},
      effects:{satiety:21,energy:-4,mood:8,health:10},
      allergen:"spice",desc:"A wok-tossed dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0357",name:"Steamed Rice Paper Roll",diet:"insectivore",taste:"sour",price:15,
      nutrition:{protein:33,carbs:40,fat:31,fiber:7,vitamins:48,water:77,calories:482},
      effects:{satiety:13,energy:-2,mood:0,health:8},
      allergen:"none",desc:"A steamed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0358",name:"Grilled Spring Roll",diet:"filter-feeder",taste:"bitter",price:13,
      nutrition:{protein:18,carbs:55,fat:25,fiber:23,vitamins:44,water:27,calories:374},
      effects:{satiety:14,energy:10,mood:10,health:10},
      allergen:"none",desc:"A grilled dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0359",name:"Roasted Dumpling",diet:"photosynthetic",taste:"floral",price:46,
      nutrition:{protein:31,carbs:46,fat:31,fiber:5,vitamins:2,water:33,calories:422},
      effects:{satiety:29,energy:4,mood:1,health:2},
      allergen:"pollen",desc:"A roasted dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0360",name:"Pickled Wonton",diet:"herbivore",taste:"sweet",price:22,
      nutrition:{protein:35,carbs:20,fat:6,fiber:3,vitamins:42,water:59,calories:325},
      effects:{satiety:45,energy:12,mood:1,health:10},
      allergen:"shellfish",desc:"A pickled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0361",name:"Fermented Bao Bun",diet:"carnivore",taste:"umami",price:37,
      nutrition:{protein:7,carbs:40,fat:21,fiber:3,vitamins:0,water:6,calories:134},
      effects:{satiety:35,energy:15,mood:10,health:-1},
      allergen:"nuts",desc:"A fermented dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0362",name:"Smoked Scallion Pancake",diet:"omnivore",taste:"smoky",price:38,
      nutrition:{protein:3,carbs:53,fat:20,fiber:12,vitamins:31,water:26,calories:344},
      effects:{satiety:36,energy:-4,mood:10,health:1},
      allergen:"dairy",desc:"A smoked dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0363",name:"Glazed Turnip Cake",diet:"frugivore",taste:"bright",price:36,
      nutrition:{protein:33,carbs:20,fat:15,fiber:3,vitamins:13,water:77,calories:457},
      effects:{satiety:23,energy:-2,mood:2,health:4},
      allergen:"spice",desc:"A glazed dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0364",name:"Spiced Taro Cake",diet:"nectarivore",taste:"salty",price:33,
      nutrition:{protein:4,carbs:51,fat:30,fiber:19,vitamins:13,water:34,calories:388},
      effects:{satiety:13,energy:16,mood:9,health:5},
      allergen:"none",desc:"A spiced dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0365",name:"Chilled Pineapple Cake",diet:"insectivore",taste:"spicy",price:6,
      nutrition:{protein:18,carbs:3,fat:14,fiber:23,vitamins:40,water:82,calories:214},
      effects:{satiety:12,energy:16,mood:13,health:7},
      allergen:"none",desc:"A chilled dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0366",name:"Baked Mooncake",diet:"filter-feeder",taste:"earthy",price:27,
      nutrition:{protein:5,carbs:36,fat:15,fiber:0,vitamins:27,water:15,calories:514},
      effects:{satiety:15,energy:15,mood:14,health:-1},
      allergen:"pollen",desc:"A baked dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0367",name:"Braised Tangyuan",diet:"photosynthetic",taste:"sour",price:24,
      nutrition:{protein:26,carbs:42,fat:14,fiber:20,vitamins:23,water:1,calories:526},
      effects:{satiety:32,energy:10,mood:11,health:11},
      allergen:"shellfish",desc:"A braised dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0368",name:"Cured Shaved Ice",diet:"herbivore",taste:"bitter",price:19,
      nutrition:{protein:37,carbs:43,fat:21,fiber:7,vitamins:27,water:53,calories:138},
      effects:{satiety:39,energy:13,mood:-2,health:2},
      allergen:"nuts",desc:"A cured dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0369",name:"Whipped Grass Jelly",diet:"carnivore",taste:"floral",price:31,
      nutrition:{protein:10,carbs:2,fat:5,fiber:10,vitamins:39,water:62,calories:257},
      effects:{satiety:33,energy:3,mood:8,health:-1},
      allergen:"dairy",desc:"A whipped dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0370",name:"Caramelized Aiyu Jelly",diet:"omnivore",taste:"sweet",price:21,
      nutrition:{protein:19,carbs:39,fat:0,fiber:16,vitamins:2,water:2,calories:224},
      effects:{satiety:18,energy:13,mood:13,health:4},
      allergen:"spice",desc:"A caramelized dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0371",name:"Herb-crusted Bubble Tea Pudding",diet:"frugivore",taste:"umami",price:45,
      nutrition:{protein:5,carbs:59,fat:2,fiber:13,vitamins:45,water:56,calories:539},
      effects:{satiety:41,energy:8,mood:4,health:1},
      allergen:"none",desc:"A herb-crusted dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0372",name:"Raw Moonmelon",diet:"nectarivore",taste:"smoky",price:50,
      nutrition:{protein:38,carbs:15,fat:2,fiber:2,vitamins:43,water:61,calories:107},
      effects:{satiety:25,energy:7,mood:-2,health:-2},
      allergen:"none",desc:"A raw dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0373",name:"Sun-dried Emberpepper",diet:"insectivore",taste:"bright",price:50,
      nutrition:{protein:39,carbs:42,fat:3,fiber:2,vitamins:2,water:23,calories:354},
      effects:{satiety:36,energy:-3,mood:11,health:11},
      allergen:"pollen",desc:"A sun-dried dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0374",name:"Stone-baked Tidekelp",diet:"filter-feeder",taste:"salty",price:13,
      nutrition:{protein:21,carbs:56,fat:12,fiber:11,vitamins:7,water:12,calories:188},
      effects:{satiety:40,energy:17,mood:0,health:-2},
      allergen:"shellfish",desc:"A stone-baked dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0375",name:"Wok-tossed Honeycomb",diet:"photosynthetic",taste:"spicy",price:37,
      nutrition:{protein:23,carbs:13,fat:28,fiber:19,vitamins:8,water:47,calories:506},
      effects:{satiety:19,energy:3,mood:4,health:9},
      allergen:"nuts",desc:"A wok-tossed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0376",name:"Steamed Starfruit",diet:"herbivore",taste:"earthy",price:6,
      nutrition:{protein:10,carbs:16,fat:33,fiber:10,vitamins:24,water:1,calories:95},
      effects:{satiety:14,energy:10,mood:10,health:3},
      allergen:"dairy",desc:"A steamed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0377",name:"Grilled Mossberry",diet:"carnivore",taste:"sour",price:46,
      nutrition:{protein:19,carbs:44,fat:21,fiber:9,vitamins:34,water:47,calories:554},
      effects:{satiety:10,energy:11,mood:-1,health:3},
      allergen:"spice",desc:"A grilled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0378",name:"Roasted Golden Yam",diet:"omnivore",taste:"bitter",price:13,
      nutrition:{protein:35,carbs:54,fat:6,fiber:8,vitamins:23,water:88,calories:331},
      effects:{satiety:11,energy:9,mood:2,health:8},
      allergen:"none",desc:"A roasted dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0379",name:"Pickled Crystal Pear",diet:"frugivore",taste:"floral",price:22,
      nutrition:{protein:16,carbs:9,fat:26,fiber:7,vitamins:35,water:52,calories:376},
      effects:{satiety:20,energy:13,mood:4,health:3},
      allergen:"none",desc:"A pickled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0380",name:"Fermented Smoked Eel",diet:"nectarivore",taste:"sweet",price:50,
      nutrition:{protein:37,carbs:3,fat:33,fiber:24,vitamins:9,water:43,calories:548},
      effects:{satiety:34,energy:1,mood:8,health:-1},
      allergen:"pollen",desc:"A fermented dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0381",name:"Smoked Lotus Seed",diet:"insectivore",taste:"umami",price:11,
      nutrition:{protein:15,carbs:33,fat:0,fiber:15,vitamins:33,water:30,calories:432},
      effects:{satiety:18,energy:3,mood:1,health:11},
      allergen:"shellfish",desc:"A smoked dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0382",name:"Glazed Bamboo Shoot",diet:"filter-feeder",taste:"smoky",price:18,
      nutrition:{protein:8,carbs:21,fat:26,fiber:22,vitamins:47,water:85,calories:231},
      effects:{satiety:43,energy:3,mood:-3,health:4},
      allergen:"nuts",desc:"A glazed dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0383",name:"Spiced Cloud Mushroom",diet:"photosynthetic",taste:"bright",price:43,
      nutrition:{protein:19,carbs:26,fat:32,fiber:19,vitamins:19,water:67,calories:456},
      effects:{satiety:29,energy:-2,mood:7,health:-1},
      allergen:"dairy",desc:"A spiced dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0384",name:"Chilled Salt Plum",diet:"herbivore",taste:"salty",price:36,
      nutrition:{protein:1,carbs:18,fat:5,fiber:24,vitamins:19,water:29,calories:208},
      effects:{satiety:12,energy:-3,mood:9,health:5},
      allergen:"spice",desc:"A chilled dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0385",name:"Baked Firefly Fig",diet:"carnivore",taste:"spicy",price:38,
      nutrition:{protein:38,carbs:6,fat:26,fiber:14,vitamins:26,water:80,calories:359},
      effects:{satiety:22,energy:7,mood:13,health:3},
      allergen:"none",desc:"A baked dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0386",name:"Braised Frost Grape",diet:"omnivore",taste:"earthy",price:27,
      nutrition:{protein:13,carbs:3,fat:21,fiber:3,vitamins:5,water:68,calories:511},
      effects:{satiety:8,energy:8,mood:0,health:11},
      allergen:"none",desc:"A braised dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0387",name:"Cured Amber Nut",diet:"frugivore",taste:"sour",price:55,
      nutrition:{protein:34,carbs:5,fat:21,fiber:2,vitamins:34,water:64,calories:486},
      effects:{satiety:29,energy:1,mood:7,health:5},
      allergen:"pollen",desc:"A cured dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0388",name:"Whipped Coral Shrimp",diet:"nectarivore",taste:"bitter",price:49,
      nutrition:{protein:23,carbs:29,fat:14,fiber:15,vitamins:8,water:66,calories:278},
      effects:{satiety:19,energy:2,mood:-1,health:-2},
      allergen:"shellfish",desc:"A whipped dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0389",name:"Caramelized Pine Pollen Cake",diet:"insectivore",taste:"floral",price:42,
      nutrition:{protein:27,carbs:42,fat:8,fiber:18,vitamins:44,water:55,calories:88},
      effects:{satiety:17,energy:10,mood:-3,health:4},
      allergen:"nuts",desc:"A caramelized dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0390",name:"Herb-crusted River Trout",diet:"filter-feeder",taste:"sweet",price:36,
      nutrition:{protein:36,carbs:11,fat:25,fiber:14,vitamins:21,water:20,calories:238},
      effects:{satiety:13,energy:13,mood:4,health:11},
      allergen:"dairy",desc:"A herb-crusted dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0391",name:"Broth-simmered Sun-Dried Tomato",diet:"photosynthetic",taste:"umami",price:61,
      nutrition:{protein:7,carbs:13,fat:21,fiber:11,vitamins:19,water:45,calories:45},
      effects:{satiety:40,energy:7,mood:11,health:5},
      allergen:"spice",desc:"A broth-simmered dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0392",name:"Raw Velvet Bean",diet:"herbivore",taste:"smoky",price:25,
      nutrition:{protein:28,carbs:15,fat:9,fiber:11,vitamins:24,water:68,calories:124},
      effects:{satiety:21,energy:6,mood:3,health:11},
      allergen:"none",desc:"A raw dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0393",name:"Sun-dried Spice Bark",diet:"carnivore",taste:"bright",price:25,
      nutrition:{protein:3,carbs:45,fat:18,fiber:0,vitamins:20,water:68,calories:359},
      effects:{satiety:35,energy:-1,mood:-2,health:7},
      allergen:"none",desc:"A sun-dried dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0394",name:"Stone-baked Pearl Barley",diet:"omnivore",taste:"salty",price:26,
      nutrition:{protein:38,carbs:56,fat:0,fiber:5,vitamins:45,water:81,calories:465},
      effects:{satiety:37,energy:7,mood:0,health:8},
      allergen:"pollen",desc:"A stone-baked dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0395",name:"Wok-tossed Wild Garlic",diet:"frugivore",taste:"spicy",price:49,
      nutrition:{protein:10,carbs:34,fat:29,fiber:18,vitamins:21,water:28,calories:559},
      effects:{satiety:25,energy:5,mood:0,health:5},
      allergen:"shellfish",desc:"A wok-tossed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0396",name:"Steamed Saffron Rice",diet:"nectarivore",taste:"earthy",price:12,
      nutrition:{protein:28,carbs:46,fat:9,fiber:15,vitamins:26,water:87,calories:256},
      effects:{satiety:8,energy:11,mood:13,health:0},
      allergen:"nuts",desc:"A steamed dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0397",name:"Grilled Coconut Heart",diet:"insectivore",taste:"sour",price:59,
      nutrition:{protein:3,carbs:31,fat:8,fiber:13,vitamins:13,water:39,calories:83},
      effects:{satiety:29,energy:5,mood:11,health:6},
      allergen:"dairy",desc:"A grilled dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0398",name:"Roasted Tamarind Pod",diet:"filter-feeder",taste:"bitter",price:8,
      nutrition:{protein:4,carbs:13,fat:19,fiber:6,vitamins:34,water:29,calories:72},
      effects:{satiety:25,energy:2,mood:6,health:9},
      allergen:"spice",desc:"A roasted dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0399",name:"Pickled Quince",diet:"photosynthetic",taste:"floral",price:10,
      nutrition:{protein:31,carbs:48,fat:31,fiber:3,vitamins:36,water:84,calories:482},
      effects:{satiety:33,energy:5,mood:12,health:8},
      allergen:"none",desc:"A pickled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0400",name:"Fermented Persimmon",diet:"herbivore",taste:"sweet",price:25,
      nutrition:{protein:5,carbs:40,fat:4,fiber:23,vitamins:4,water:71,calories:281},
      effects:{satiety:9,energy:0,mood:7,health:2},
      allergen:"none",desc:"A fermented dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0401",name:"Smoked Jujube",diet:"carnivore",taste:"umami",price:32,
      nutrition:{protein:23,carbs:31,fat:31,fiber:6,vitamins:42,water:50,calories:151},
      effects:{satiety:8,energy:2,mood:7,health:7},
      allergen:"pollen",desc:"A smoked dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0402",name:"Glazed Goji Cluster",diet:"omnivore",taste:"smoky",price:42,
      nutrition:{protein:30,carbs:58,fat:18,fiber:19,vitamins:48,water:19,calories:523},
      effects:{satiety:23,energy:1,mood:-2,health:4},
      allergen:"shellfish",desc:"A glazed dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0403",name:"Spiced Sesame Crisp",diet:"frugivore",taste:"bright",price:32,
      nutrition:{protein:6,carbs:3,fat:10,fiber:0,vitamins:42,water:71,calories:333},
      effects:{satiety:45,energy:7,mood:13,health:10},
      allergen:"nuts",desc:"A spiced dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0404",name:"Chilled Miso Broth",diet:"nectarivore",taste:"salty",price:19,
      nutrition:{protein:35,carbs:12,fat:13,fiber:6,vitamins:21,water:86,calories:295},
      effects:{satiety:10,energy:-4,mood:0,health:8},
      allergen:"dairy",desc:"A chilled dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0405",name:"Baked Sea Grape",diet:"insectivore",taste:"spicy",price:59,
      nutrition:{protein:30,carbs:45,fat:16,fiber:22,vitamins:1,water:81,calories:164},
      effects:{satiety:16,energy:17,mood:4,health:4},
      allergen:"spice",desc:"A baked dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0406",name:"Braised Dragonfruit",diet:"filter-feeder",taste:"earthy",price:36,
      nutrition:{protein:19,carbs:24,fat:11,fiber:17,vitamins:38,water:75,calories:78},
      effects:{satiety:42,energy:1,mood:-3,health:9},
      allergen:"none",desc:"A braised dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0407",name:"Cured Lychee",diet:"photosynthetic",taste:"sour",price:7,
      nutrition:{protein:11,carbs:14,fat:27,fiber:13,vitamins:26,water:62,calories:331},
      effects:{satiety:45,energy:4,mood:13,health:4},
      allergen:"none",desc:"A cured dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0408",name:"Whipped Rambutan",diet:"herbivore",taste:"bitter",price:20,
      nutrition:{protein:11,carbs:32,fat:21,fiber:8,vitamins:19,water:73,calories:79},
      effects:{satiety:17,energy:12,mood:5,health:-2},
      allergen:"pollen",desc:"A whipped dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0409",name:"Caramelized Mangosteen",diet:"carnivore",taste:"floral",price:17,
      nutrition:{protein:35,carbs:37,fat:14,fiber:19,vitamins:14,water:14,calories:146},
      effects:{satiety:10,energy:4,mood:6,health:-1},
      allergen:"shellfish",desc:"A caramelized dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0410",name:"Herb-crusted Durian Custard",diet:"omnivore",taste:"sweet",price:54,
      nutrition:{protein:7,carbs:26,fat:5,fiber:18,vitamins:35,water:14,calories:426},
      effects:{satiety:30,energy:-1,mood:-3,health:10},
      allergen:"nuts",desc:"A herb-crusted dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0411",name:"Broth-simmered Jackfruit",diet:"frugivore",taste:"umami",price:44,
      nutrition:{protein:9,carbs:2,fat:10,fiber:24,vitamins:30,water:64,calories:354},
      effects:{satiety:35,energy:1,mood:10,health:0},
      allergen:"dairy",desc:"A broth-simmered dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0412",name:"Raw Breadfruit",diet:"nectarivore",taste:"smoky",price:59,
      nutrition:{protein:28,carbs:30,fat:11,fiber:14,vitamins:35,water:72,calories:423},
      effects:{satiety:34,energy:6,mood:5,health:10},
      allergen:"spice",desc:"A raw dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0413",name:"Sun-dried Taro Root",diet:"insectivore",taste:"bright",price:48,
      nutrition:{protein:19,carbs:14,fat:12,fiber:24,vitamins:5,water:80,calories:323},
      effects:{satiety:44,energy:6,mood:2,health:9},
      allergen:"none",desc:"A sun-dried dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0414",name:"Stone-baked Cassava",diet:"filter-feeder",taste:"salty",price:7,
      nutrition:{protein:13,carbs:32,fat:20,fiber:0,vitamins:40,water:52,calories:287},
      effects:{satiety:43,energy:6,mood:12,health:4},
      allergen:"none",desc:"A stone-baked dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0415",name:"Wok-tossed Plantain",diet:"photosynthetic",taste:"spicy",price:54,
      nutrition:{protein:33,carbs:59,fat:9,fiber:3,vitamins:39,water:38,calories:51},
      effects:{satiety:17,energy:15,mood:10,health:7},
      allergen:"pollen",desc:"A wok-tossed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0416",name:"Steamed Okra",diet:"herbivore",taste:"earthy",price:35,
      nutrition:{protein:2,carbs:52,fat:5,fiber:6,vitamins:2,water:85,calories:99},
      effects:{satiety:42,energy:4,mood:14,health:7},
      allergen:"shellfish",desc:"A steamed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0417",name:"Grilled Eggplant",diet:"carnivore",taste:"sour",price:12,
      nutrition:{protein:4,carbs:40,fat:4,fiber:13,vitamins:28,water:47,calories:145},
      effects:{satiety:9,energy:6,mood:12,health:5},
      allergen:"nuts",desc:"A grilled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0418",name:"Roasted Bittermelon",diet:"omnivore",taste:"bitter",price:20,
      nutrition:{protein:2,carbs:30,fat:14,fiber:10,vitamins:5,water:40,calories:119},
      effects:{satiety:33,energy:13,mood:12,health:11},
      allergen:"dairy",desc:"A roasted dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0419",name:"Pickled Winter Melon",diet:"frugivore",taste:"floral",price:28,
      nutrition:{protein:2,carbs:59,fat:33,fiber:13,vitamins:1,water:63,calories:154},
      effects:{satiety:12,energy:17,mood:0,health:11},
      allergen:"spice",desc:"A pickled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0420",name:"Fermented Daikon",diet:"nectarivore",taste:"sweet",price:30,
      nutrition:{protein:16,carbs:50,fat:7,fiber:21,vitamins:48,water:49,calories:496},
      effects:{satiety:12,energy:-1,mood:12,health:5},
      allergen:"none",desc:"A fermented dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0421",name:"Smoked Burdock",diet:"insectivore",taste:"umami",price:29,
      nutrition:{protein:17,carbs:10,fat:5,fiber:0,vitamins:37,water:65,calories:480},
      effects:{satiety:37,energy:12,mood:0,health:11},
      allergen:"none",desc:"A smoked dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0422",name:"Glazed Lotus Root",diet:"filter-feeder",taste:"smoky",price:48,
      nutrition:{protein:17,carbs:33,fat:22,fiber:0,vitamins:1,water:80,calories:202},
      effects:{satiety:17,energy:15,mood:4,health:11},
      allergen:"pollen",desc:"A glazed dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0423",name:"Spiced Water Chestnut",diet:"photosynthetic",taste:"bright",price:20,
      nutrition:{protein:18,carbs:8,fat:17,fiber:9,vitamins:41,water:64,calories:322},
      effects:{satiety:25,energy:7,mood:0,health:2},
      allergen:"shellfish",desc:"A spiced dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0424",name:"Chilled Edamame",diet:"herbivore",taste:"salty",price:40,
      nutrition:{protein:12,carbs:32,fat:8,fiber:15,vitamins:20,water:56,calories:417},
      effects:{satiety:8,energy:3,mood:11,health:5},
      allergen:"nuts",desc:"A chilled dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0425",name:"Baked Tofu Skin",diet:"carnivore",taste:"spicy",price:11,
      nutrition:{protein:2,carbs:35,fat:5,fiber:2,vitamins:6,water:79,calories:107},
      effects:{satiety:34,energy:9,mood:-1,health:2},
      allergen:"dairy",desc:"A baked dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0426",name:"Braised Tempeh",diet:"omnivore",taste:"earthy",price:57,
      nutrition:{protein:16,carbs:12,fat:34,fiber:24,vitamins:4,water:52,calories:244},
      effects:{satiety:32,energy:5,mood:-3,health:11},
      allergen:"spice",desc:"A braised dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0427",name:"Cured Natto",diet:"frugivore",taste:"sour",price:53,
      nutrition:{protein:0,carbs:38,fat:13,fiber:17,vitamins:30,water:40,calories:245},
      effects:{satiety:24,energy:11,mood:4,health:9},
      allergen:"none",desc:"A cured dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0428",name:"Whipped Kimchi Leaf",diet:"nectarivore",taste:"bitter",price:18,
      nutrition:{protein:17,carbs:44,fat:28,fiber:24,vitamins:43,water:57,calories:541},
      effects:{satiety:27,energy:6,mood:-2,health:4},
      allergen:"none",desc:"A whipped dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0429",name:"Caramelized Pickled Radish",diet:"insectivore",taste:"floral",price:53,
      nutrition:{protein:23,carbs:46,fat:18,fiber:24,vitamins:0,water:42,calories:474},
      effects:{satiety:23,energy:15,mood:13,health:-2},
      allergen:"pollen",desc:"A caramelized dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0430",name:"Herb-crusted Fermented Bean Curd",diet:"filter-feeder",taste:"sweet",price:8,
      nutrition:{protein:23,carbs:6,fat:32,fiber:14,vitamins:30,water:9,calories:190},
      effects:{satiety:25,energy:12,mood:11,health:7},
      allergen:"shellfish",desc:"A herb-crusted dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0431",name:"Broth-simmered Tea Egg",diet:"photosynthetic",taste:"umami",price:34,
      nutrition:{protein:30,carbs:58,fat:20,fiber:4,vitamins:15,water:43,calories:394},
      effects:{satiety:16,energy:7,mood:10,health:9},
      allergen:"nuts",desc:"A broth-simmered dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0432",name:"Raw Century Egg",diet:"herbivore",taste:"smoky",price:7,
      nutrition:{protein:15,carbs:15,fat:21,fiber:4,vitamins:32,water:34,calories:477},
      effects:{satiety:34,energy:5,mood:13,health:9},
      allergen:"dairy",desc:"A raw dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0433",name:"Sun-dried Salted Duck Egg",diet:"carnivore",taste:"bright",price:24,
      nutrition:{protein:27,carbs:23,fat:3,fiber:9,vitamins:21,water:66,calories:96},
      effects:{satiety:9,energy:4,mood:7,health:7},
      allergen:"spice",desc:"A sun-dried dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0434",name:"Stone-baked Quail Egg",diet:"omnivore",taste:"salty",price:26,
      nutrition:{protein:32,carbs:28,fat:14,fiber:18,vitamins:11,water:11,calories:195},
      effects:{satiety:30,energy:1,mood:12,health:6},
      allergen:"none",desc:"A stone-baked dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0435",name:"Wok-tossed Salmon Roe",diet:"frugivore",taste:"spicy",price:55,
      nutrition:{protein:38,carbs:21,fat:28,fiber:1,vitamins:38,water:89,calories:249},
      effects:{satiety:21,energy:11,mood:14,health:4},
      allergen:"none",desc:"A wok-tossed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0436",name:"Steamed Sea Urchin",diet:"nectarivore",taste:"earthy",price:54,
      nutrition:{protein:27,carbs:40,fat:28,fiber:14,vitamins:19,water:23,calories:75},
      effects:{satiety:18,energy:12,mood:11,health:11},
      allergen:"pollen",desc:"A steamed dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0437",name:"Grilled Oyster",diet:"insectivore",taste:"sour",price:3,
      nutrition:{protein:18,carbs:36,fat:4,fiber:8,vitamins:28,water:10,calories:354},
      effects:{satiety:32,energy:0,mood:14,health:8},
      allergen:"shellfish",desc:"A grilled dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0438",name:"Roasted Scallop",diet:"filter-feeder",taste:"bitter",price:47,
      nutrition:{protein:28,carbs:42,fat:11,fiber:2,vitamins:44,water:36,calories:553},
      effects:{satiety:40,energy:-3,mood:6,health:1},
      allergen:"nuts",desc:"A roasted dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0439",name:"Pickled Abalone",diet:"photosynthetic",taste:"floral",price:10,
      nutrition:{protein:28,carbs:11,fat:6,fiber:13,vitamins:2,water:15,calories:196},
      effects:{satiety:30,energy:-1,mood:9,health:-1},
      allergen:"dairy",desc:"A pickled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0440",name:"Fermented Geoduck",diet:"herbivore",taste:"sweet",price:36,
      nutrition:{protein:18,carbs:39,fat:31,fiber:22,vitamins:36,water:37,calories:351},
      effects:{satiety:19,energy:10,mood:14,health:3},
      allergen:"spice",desc:"A fermented dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0441",name:"Smoked Razor Clam",diet:"carnivore",taste:"umami",price:44,
      nutrition:{protein:33,carbs:40,fat:32,fiber:2,vitamins:33,water:12,calories:100},
      effects:{satiety:29,energy:5,mood:10,health:5},
      allergen:"none",desc:"A smoked dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0442",name:"Glazed Mussel",diet:"omnivore",taste:"smoky",price:11,
      nutrition:{protein:19,carbs:35,fat:14,fiber:11,vitamins:33,water:6,calories:479},
      effects:{satiety:34,energy:-2,mood:8,health:7},
      allergen:"none",desc:"A glazed dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0443",name:"Spiced Squid Ink Noodle",diet:"frugivore",taste:"bright",price:21,
      nutrition:{protein:10,carbs:45,fat:19,fiber:18,vitamins:1,water:1,calories:70},
      effects:{satiety:43,energy:0,mood:7,health:5},
      allergen:"pollen",desc:"A spiced dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0444",name:"Chilled Octopus Arm",diet:"nectarivore",taste:"salty",price:4,
      nutrition:{protein:1,carbs:54,fat:19,fiber:11,vitamins:37,water:72,calories:239},
      effects:{satiety:22,energy:10,mood:4,health:8},
      allergen:"shellfish",desc:"A chilled dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0445",name:"Baked Crab Roe",diet:"insectivore",taste:"spicy",price:20,
      nutrition:{protein:23,carbs:0,fat:15,fiber:24,vitamins:22,water:29,calories:288},
      effects:{satiety:8,energy:17,mood:-2,health:-1},
      allergen:"nuts",desc:"A baked dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0446",name:"Braised Lobster Tail",diet:"filter-feeder",taste:"earthy",price:3,
      nutrition:{protein:17,carbs:38,fat:20,fiber:2,vitamins:35,water:63,calories:481},
      effects:{satiety:23,energy:14,mood:-2,health:-2},
      allergen:"dairy",desc:"A braised dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0447",name:"Cured Shrimp Paste",diet:"photosynthetic",taste:"sour",price:45,
      nutrition:{protein:27,carbs:9,fat:9,fiber:5,vitamins:32,water:75,calories:316},
      effects:{satiety:44,energy:10,mood:9,health:8},
      allergen:"spice",desc:"A cured dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0448",name:"Whipped Fish Sauce Caramel",diet:"herbivore",taste:"bitter",price:45,
      nutrition:{protein:18,carbs:12,fat:6,fiber:11,vitamins:35,water:16,calories:136},
      effects:{satiety:41,energy:16,mood:2,health:1},
      allergen:"none",desc:"A whipped dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0449",name:"Caramelized Shrimp Cracker",diet:"carnivore",taste:"floral",price:59,
      nutrition:{protein:16,carbs:51,fat:14,fiber:22,vitamins:32,water:73,calories:52},
      effects:{satiety:8,energy:8,mood:-1,health:0},
      allergen:"none",desc:"A caramelized dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0450",name:"Herb-crusted Rice Paper Roll",diet:"omnivore",taste:"sweet",price:8,
      nutrition:{protein:38,carbs:28,fat:17,fiber:22,vitamins:1,water:57,calories:287},
      effects:{satiety:36,energy:10,mood:-1,health:0},
      allergen:"pollen",desc:"A herb-crusted dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0451",name:"Broth-simmered Spring Roll",diet:"frugivore",taste:"umami",price:15,
      nutrition:{protein:7,carbs:26,fat:8,fiber:0,vitamins:46,water:47,calories:101},
      effects:{satiety:23,energy:2,mood:-3,health:4},
      allergen:"shellfish",desc:"A broth-simmered dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0452",name:"Raw Dumpling",diet:"nectarivore",taste:"smoky",price:44,
      nutrition:{protein:36,carbs:37,fat:17,fiber:0,vitamins:11,water:63,calories:536},
      effects:{satiety:21,energy:-4,mood:7,health:7},
      allergen:"nuts",desc:"A raw dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0453",name:"Sun-dried Wonton",diet:"insectivore",taste:"bright",price:21,
      nutrition:{protein:25,carbs:19,fat:13,fiber:2,vitamins:7,water:72,calories:127},
      effects:{satiety:8,energy:14,mood:11,health:7},
      allergen:"dairy",desc:"A sun-dried dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0454",name:"Stone-baked Bao Bun",diet:"filter-feeder",taste:"salty",price:38,
      nutrition:{protein:22,carbs:13,fat:31,fiber:0,vitamins:13,water:32,calories:171},
      effects:{satiety:18,energy:-1,mood:6,health:1},
      allergen:"spice",desc:"A stone-baked dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0455",name:"Wok-tossed Scallion Pancake",diet:"photosynthetic",taste:"spicy",price:50,
      nutrition:{protein:10,carbs:39,fat:30,fiber:21,vitamins:20,water:40,calories:67},
      effects:{satiety:42,energy:4,mood:5,health:-2},
      allergen:"none",desc:"A wok-tossed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0456",name:"Steamed Turnip Cake",diet:"herbivore",taste:"earthy",price:15,
      nutrition:{protein:25,carbs:42,fat:12,fiber:15,vitamins:23,water:67,calories:110},
      effects:{satiety:43,energy:-4,mood:5,health:6},
      allergen:"none",desc:"A steamed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0457",name:"Grilled Taro Cake",diet:"carnivore",taste:"sour",price:20,
      nutrition:{protein:25,carbs:47,fat:29,fiber:6,vitamins:16,water:42,calories:326},
      effects:{satiety:21,energy:1,mood:11,health:11},
      allergen:"pollen",desc:"A grilled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0458",name:"Roasted Pineapple Cake",diet:"omnivore",taste:"bitter",price:44,
      nutrition:{protein:9,carbs:7,fat:20,fiber:8,vitamins:45,water:70,calories:248},
      effects:{satiety:21,energy:8,mood:11,health:4},
      allergen:"shellfish",desc:"A roasted dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0459",name:"Pickled Mooncake",diet:"frugivore",taste:"floral",price:47,
      nutrition:{protein:7,carbs:53,fat:31,fiber:15,vitamins:46,water:74,calories:70},
      effects:{satiety:21,energy:1,mood:4,health:-2},
      allergen:"nuts",desc:"A pickled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0460",name:"Fermented Tangyuan",diet:"nectarivore",taste:"sweet",price:22,
      nutrition:{protein:14,carbs:11,fat:2,fiber:10,vitamins:25,water:71,calories:97},
      effects:{satiety:33,energy:5,mood:-3,health:9},
      allergen:"dairy",desc:"A fermented dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0461",name:"Smoked Shaved Ice",diet:"insectivore",taste:"umami",price:55,
      nutrition:{protein:37,carbs:37,fat:25,fiber:3,vitamins:18,water:41,calories:508},
      effects:{satiety:15,energy:-4,mood:8,health:-1},
      allergen:"spice",desc:"A smoked dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0462",name:"Glazed Grass Jelly",diet:"filter-feeder",taste:"smoky",price:36,
      nutrition:{protein:38,carbs:55,fat:1,fiber:6,vitamins:30,water:27,calories:495},
      effects:{satiety:39,energy:-4,mood:5,health:8},
      allergen:"none",desc:"A glazed dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0463",name:"Spiced Aiyu Jelly",diet:"photosynthetic",taste:"bright",price:62,
      nutrition:{protein:36,carbs:49,fat:2,fiber:2,vitamins:47,water:82,calories:213},
      effects:{satiety:37,energy:5,mood:3,health:1},
      allergen:"none",desc:"A spiced dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0464",name:"Chilled Bubble Tea Pudding",diet:"herbivore",taste:"salty",price:14,
      nutrition:{protein:23,carbs:11,fat:33,fiber:16,vitamins:12,water:10,calories:477},
      effects:{satiety:37,energy:9,mood:14,health:2},
      allergen:"pollen",desc:"A chilled dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0465",name:"Braised Moonmelon",diet:"carnivore",taste:"spicy",price:15,
      nutrition:{protein:26,carbs:38,fat:0,fiber:19,vitamins:41,water:30,calories:368},
      effects:{satiety:9,energy:7,mood:2,health:-2},
      allergen:"shellfish",desc:"A braised dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0466",name:"Cured Emberpepper",diet:"omnivore",taste:"earthy",price:43,
      nutrition:{protein:39,carbs:33,fat:7,fiber:2,vitamins:44,water:49,calories:90},
      effects:{satiety:16,energy:4,mood:-2,health:1},
      allergen:"nuts",desc:"A cured dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0467",name:"Whipped Tidekelp",diet:"frugivore",taste:"sour",price:40,
      nutrition:{protein:29,carbs:51,fat:32,fiber:9,vitamins:1,water:0,calories:80},
      effects:{satiety:33,energy:10,mood:1,health:7},
      allergen:"dairy",desc:"A whipped dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0468",name:"Caramelized Honeycomb",diet:"nectarivore",taste:"bitter",price:38,
      nutrition:{protein:33,carbs:45,fat:9,fiber:19,vitamins:47,water:24,calories:431},
      effects:{satiety:21,energy:7,mood:12,health:0},
      allergen:"spice",desc:"A caramelized dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0469",name:"Herb-crusted Starfruit",diet:"insectivore",taste:"floral",price:56,
      nutrition:{protein:3,carbs:42,fat:28,fiber:8,vitamins:2,water:72,calories:110},
      effects:{satiety:45,energy:-3,mood:8,health:9},
      allergen:"none",desc:"A herb-crusted dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0470",name:"Broth-simmered Mossberry",diet:"filter-feeder",taste:"sweet",price:58,
      nutrition:{protein:14,carbs:0,fat:4,fiber:2,vitamins:46,water:56,calories:104},
      effects:{satiety:20,energy:3,mood:10,health:11},
      allergen:"none",desc:"A broth-simmered dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0471",name:"Raw Golden Yam",diet:"photosynthetic",taste:"umami",price:23,
      nutrition:{protein:25,carbs:12,fat:22,fiber:13,vitamins:12,water:68,calories:341},
      effects:{satiety:27,energy:4,mood:5,health:11},
      allergen:"pollen",desc:"A raw dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0472",name:"Sun-dried Crystal Pear",diet:"herbivore",taste:"smoky",price:19,
      nutrition:{protein:14,carbs:32,fat:14,fiber:16,vitamins:0,water:38,calories:366},
      effects:{satiety:13,energy:0,mood:-2,health:6},
      allergen:"shellfish",desc:"A sun-dried dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0473",name:"Stone-baked Smoked Eel",diet:"carnivore",taste:"bright",price:35,
      nutrition:{protein:35,carbs:12,fat:27,fiber:3,vitamins:31,water:76,calories:131},
      effects:{satiety:25,energy:15,mood:6,health:8},
      allergen:"nuts",desc:"A stone-baked dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0474",name:"Wok-tossed Lotus Seed",diet:"omnivore",taste:"salty",price:14,
      nutrition:{protein:1,carbs:49,fat:18,fiber:17,vitamins:0,water:88,calories:425},
      effects:{satiety:19,energy:5,mood:13,health:7},
      allergen:"dairy",desc:"A wok-tossed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0475",name:"Steamed Bamboo Shoot",diet:"frugivore",taste:"spicy",price:7,
      nutrition:{protein:25,carbs:55,fat:6,fiber:21,vitamins:20,water:55,calories:541},
      effects:{satiety:29,energy:13,mood:-2,health:6},
      allergen:"spice",desc:"A steamed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0476",name:"Grilled Cloud Mushroom",diet:"nectarivore",taste:"earthy",price:53,
      nutrition:{protein:20,carbs:56,fat:4,fiber:24,vitamins:11,water:81,calories:301},
      effects:{satiety:17,energy:7,mood:2,health:4},
      allergen:"none",desc:"A grilled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0477",name:"Roasted Salt Plum",diet:"insectivore",taste:"sour",price:5,
      nutrition:{protein:35,carbs:20,fat:28,fiber:1,vitamins:13,water:70,calories:276},
      effects:{satiety:14,energy:10,mood:12,health:3},
      allergen:"none",desc:"A roasted dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0478",name:"Pickled Firefly Fig",diet:"filter-feeder",taste:"bitter",price:54,
      nutrition:{protein:28,carbs:33,fat:4,fiber:8,vitamins:45,water:47,calories:510},
      effects:{satiety:33,energy:10,mood:1,health:8},
      allergen:"pollen",desc:"A pickled dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0479",name:"Fermented Frost Grape",diet:"photosynthetic",taste:"floral",price:40,
      nutrition:{protein:17,carbs:12,fat:25,fiber:14,vitamins:22,water:84,calories:219},
      effects:{satiety:28,energy:5,mood:3,health:1},
      allergen:"shellfish",desc:"A fermented dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0480",name:"Smoked Amber Nut",diet:"herbivore",taste:"sweet",price:37,
      nutrition:{protein:21,carbs:46,fat:20,fiber:21,vitamins:8,water:62,calories:366},
      effects:{satiety:36,energy:4,mood:5,health:-2},
      allergen:"nuts",desc:"A smoked dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0481",name:"Glazed Coral Shrimp",diet:"carnivore",taste:"umami",price:46,
      nutrition:{protein:7,carbs:40,fat:32,fiber:3,vitamins:46,water:68,calories:364},
      effects:{satiety:13,energy:4,mood:2,health:10},
      allergen:"dairy",desc:"A glazed dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0482",name:"Spiced Pine Pollen Cake",diet:"omnivore",taste:"smoky",price:47,
      nutrition:{protein:12,carbs:28,fat:20,fiber:14,vitamins:1,water:51,calories:545},
      effects:{satiety:40,energy:4,mood:5,health:5},
      allergen:"spice",desc:"A spiced dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0483",name:"Chilled River Trout",diet:"frugivore",taste:"bright",price:23,
      nutrition:{protein:36,carbs:34,fat:32,fiber:16,vitamins:41,water:28,calories:201},
      effects:{satiety:35,energy:3,mood:13,health:-1},
      allergen:"none",desc:"A chilled dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0484",name:"Baked Sun-Dried Tomato",diet:"nectarivore",taste:"salty",price:41,
      nutrition:{protein:6,carbs:25,fat:24,fiber:10,vitamins:24,water:78,calories:392},
      effects:{satiety:28,energy:-2,mood:11,health:-2},
      allergen:"none",desc:"A baked dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0485",name:"Braised Velvet Bean",diet:"insectivore",taste:"spicy",price:12,
      nutrition:{protein:33,carbs:26,fat:28,fiber:0,vitamins:37,water:32,calories:446},
      effects:{satiety:33,energy:4,mood:1,health:2},
      allergen:"pollen",desc:"A braised dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0486",name:"Cured Spice Bark",diet:"filter-feeder",taste:"earthy",price:30,
      nutrition:{protein:38,carbs:56,fat:17,fiber:16,vitamins:29,water:58,calories:474},
      effects:{satiety:18,energy:14,mood:5,health:5},
      allergen:"shellfish",desc:"A cured dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0487",name:"Whipped Pearl Barley",diet:"photosynthetic",taste:"sour",price:50,
      nutrition:{protein:5,carbs:23,fat:32,fiber:18,vitamins:5,water:25,calories:125},
      effects:{satiety:31,energy:7,mood:4,health:-2},
      allergen:"nuts",desc:"A whipped dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0488",name:"Caramelized Wild Garlic",diet:"herbivore",taste:"bitter",price:62,
      nutrition:{protein:37,carbs:48,fat:2,fiber:0,vitamins:35,water:66,calories:353},
      effects:{satiety:17,energy:11,mood:5,health:10},
      allergen:"dairy",desc:"A caramelized dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0489",name:"Herb-crusted Saffron Rice",diet:"carnivore",taste:"floral",price:45,
      nutrition:{protein:38,carbs:5,fat:18,fiber:2,vitamins:16,water:56,calories:404},
      effects:{satiety:8,energy:13,mood:10,health:-2},
      allergen:"spice",desc:"A herb-crusted dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0490",name:"Broth-simmered Coconut Heart",diet:"omnivore",taste:"sweet",price:51,
      nutrition:{protein:20,carbs:8,fat:19,fiber:12,vitamins:37,water:63,calories:370},
      effects:{satiety:29,energy:0,mood:4,health:3},
      allergen:"none",desc:"A broth-simmered dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0491",name:"Raw Tamarind Pod",diet:"frugivore",taste:"umami",price:24,
      nutrition:{protein:7,carbs:18,fat:25,fiber:23,vitamins:31,water:84,calories:314},
      effects:{satiety:16,energy:-3,mood:14,health:4},
      allergen:"none",desc:"A raw dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0492",name:"Sun-dried Quince",diet:"nectarivore",taste:"smoky",price:28,
      nutrition:{protein:26,carbs:49,fat:4,fiber:3,vitamins:24,water:6,calories:368},
      effects:{satiety:43,energy:0,mood:-3,health:1},
      allergen:"pollen",desc:"A sun-dried dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0493",name:"Stone-baked Persimmon",diet:"insectivore",taste:"bright",price:44,
      nutrition:{protein:39,carbs:57,fat:27,fiber:24,vitamins:44,water:26,calories:355},
      effects:{satiety:10,energy:5,mood:-2,health:8},
      allergen:"shellfish",desc:"A stone-baked dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0494",name:"Wok-tossed Jujube",diet:"filter-feeder",taste:"salty",price:53,
      nutrition:{protein:10,carbs:40,fat:10,fiber:13,vitamins:25,water:59,calories:255},
      effects:{satiety:34,energy:7,mood:2,health:11},
      allergen:"nuts",desc:"A wok-tossed dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0495",name:"Steamed Goji Cluster",diet:"photosynthetic",taste:"spicy",price:59,
      nutrition:{protein:18,carbs:25,fat:29,fiber:13,vitamins:24,water:46,calories:319},
      effects:{satiety:22,energy:0,mood:6,health:-1},
      allergen:"dairy",desc:"A steamed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0496",name:"Grilled Sesame Crisp",diet:"herbivore",taste:"earthy",price:43,
      nutrition:{protein:36,carbs:11,fat:8,fiber:22,vitamins:21,water:10,calories:190},
      effects:{satiety:33,energy:9,mood:1,health:-2},
      allergen:"spice",desc:"A grilled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0497",name:"Roasted Miso Broth",diet:"carnivore",taste:"sour",price:5,
      nutrition:{protein:23,carbs:10,fat:4,fiber:10,vitamins:23,water:44,calories:335},
      effects:{satiety:24,energy:8,mood:-3,health:1},
      allergen:"none",desc:"A roasted dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0498",name:"Pickled Sea Grape",diet:"omnivore",taste:"bitter",price:48,
      nutrition:{protein:36,carbs:1,fat:19,fiber:19,vitamins:32,water:20,calories:355},
      effects:{satiety:40,energy:1,mood:1,health:5},
      allergen:"none",desc:"A pickled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0499",name:"Fermented Dragonfruit",diet:"frugivore",taste:"floral",price:40,
      nutrition:{protein:0,carbs:49,fat:16,fiber:7,vitamins:24,water:62,calories:533},
      effects:{satiety:16,energy:5,mood:4,health:5},
      allergen:"pollen",desc:"A fermented dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0500",name:"Smoked Lychee (sweet style)",diet:"nectarivore",taste:"sweet",price:49,
      nutrition:{protein:8,carbs:39,fat:10,fiber:23,vitamins:36,water:33,calories:118},
      effects:{satiety:25,energy:-4,mood:13,health:6},
      allergen:"shellfish",desc:"A smoked dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0501",name:"Glazed Rambutan (sour style)",diet:"insectivore",taste:"umami",price:33,
      nutrition:{protein:16,carbs:38,fat:24,fiber:23,vitamins:21,water:1,calories:414},
      effects:{satiety:39,energy:15,mood:13,health:3},
      allergen:"nuts",desc:"A glazed dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0502",name:"Spiced Mangosteen (salty style)",diet:"filter-feeder",taste:"smoky",price:51,
      nutrition:{protein:28,carbs:40,fat:7,fiber:7,vitamins:14,water:6,calories:155},
      effects:{satiety:30,energy:-1,mood:3,health:11},
      allergen:"dairy",desc:"A spiced dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0503",name:"Chilled Durian Custard (umami style)",diet:"photosynthetic",taste:"bright",price:27,
      nutrition:{protein:6,carbs:22,fat:27,fiber:3,vitamins:14,water:74,calories:289},
      effects:{satiety:44,energy:17,mood:1,health:5},
      allergen:"spice",desc:"A chilled dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0504",name:"Baked Jackfruit (bitter style)",diet:"herbivore",taste:"salty",price:3,
      nutrition:{protein:34,carbs:25,fat:24,fiber:3,vitamins:22,water:58,calories:107},
      effects:{satiety:36,energy:4,mood:3,health:2},
      allergen:"none",desc:"A baked dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0505",name:"Braised Breadfruit (spicy style)",diet:"carnivore",taste:"spicy",price:51,
      nutrition:{protein:25,carbs:51,fat:33,fiber:0,vitamins:22,water:28,calories:362},
      effects:{satiety:32,energy:-1,mood:8,health:6},
      allergen:"none",desc:"A braised dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0506",name:"Cured Taro Root (smoky style)",diet:"omnivore",taste:"earthy",price:20,
      nutrition:{protein:6,carbs:34,fat:25,fiber:14,vitamins:38,water:24,calories:540},
      effects:{satiety:21,energy:1,mood:7,health:6},
      allergen:"pollen",desc:"A cured dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0507",name:"Whipped Cassava (floral style)",diet:"frugivore",taste:"sour",price:45,
      nutrition:{protein:34,carbs:33,fat:24,fiber:22,vitamins:24,water:74,calories:232},
      effects:{satiety:23,energy:16,mood:-1,health:2},
      allergen:"shellfish",desc:"A whipped dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0508",name:"Caramelized Plantain (earthy style)",diet:"nectarivore",taste:"bitter",price:20,
      nutrition:{protein:33,carbs:15,fat:4,fiber:2,vitamins:18,water:24,calories:284},
      effects:{satiety:31,energy:6,mood:14,health:9},
      allergen:"nuts",desc:"A caramelized dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0509",name:"Herb-crusted Okra (bright style)",diet:"insectivore",taste:"floral",price:9,
      nutrition:{protein:1,carbs:33,fat:34,fiber:11,vitamins:43,water:23,calories:495},
      effects:{satiety:37,energy:4,mood:12,health:8},
      allergen:"dairy",desc:"A herb-crusted dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0510",name:"Broth-simmered Eggplant (sweet style)",diet:"filter-feeder",taste:"sweet",price:22,
      nutrition:{protein:13,carbs:31,fat:12,fiber:18,vitamins:18,water:2,calories:470},
      effects:{satiety:22,energy:8,mood:14,health:9},
      allergen:"spice",desc:"A broth-simmered dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0511",name:"Raw Bittermelon (sour style)",diet:"photosynthetic",taste:"umami",price:40,
      nutrition:{protein:39,carbs:55,fat:33,fiber:2,vitamins:45,water:36,calories:383},
      effects:{satiety:30,energy:13,mood:9,health:1},
      allergen:"none",desc:"A raw dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0512",name:"Sun-dried Winter Melon (salty style)",diet:"herbivore",taste:"smoky",price:44,
      nutrition:{protein:39,carbs:19,fat:21,fiber:15,vitamins:40,water:2,calories:530},
      effects:{satiety:27,energy:4,mood:12,health:11},
      allergen:"none",desc:"A sun-dried dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0513",name:"Stone-baked Daikon (umami style)",diet:"carnivore",taste:"bright",price:37,
      nutrition:{protein:9,carbs:25,fat:4,fiber:3,vitamins:0,water:7,calories:488},
      effects:{satiety:19,energy:-3,mood:-3,health:11},
      allergen:"pollen",desc:"A stone-baked dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0514",name:"Wok-tossed Burdock (bitter style)",diet:"omnivore",taste:"salty",price:13,
      nutrition:{protein:18,carbs:55,fat:28,fiber:18,vitamins:16,water:43,calories:380},
      effects:{satiety:42,energy:7,mood:11,health:5},
      allergen:"shellfish",desc:"A wok-tossed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0515",name:"Steamed Lotus Root (spicy style)",diet:"frugivore",taste:"spicy",price:55,
      nutrition:{protein:25,carbs:39,fat:26,fiber:3,vitamins:13,water:38,calories:426},
      effects:{satiety:26,energy:6,mood:12,health:-1},
      allergen:"nuts",desc:"A steamed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0516",name:"Grilled Water Chestnut (smoky style)",diet:"nectarivore",taste:"earthy",price:29,
      nutrition:{protein:17,carbs:49,fat:15,fiber:20,vitamins:47,water:87,calories:297},
      effects:{satiety:30,energy:6,mood:8,health:10},
      allergen:"dairy",desc:"A grilled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0517",name:"Roasted Edamame (floral style)",diet:"insectivore",taste:"sour",price:16,
      nutrition:{protein:9,carbs:22,fat:18,fiber:22,vitamins:2,water:80,calories:44},
      effects:{satiety:9,energy:-4,mood:10,health:6},
      allergen:"spice",desc:"A roasted dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0518",name:"Pickled Tofu Skin (earthy style)",diet:"filter-feeder",taste:"bitter",price:11,
      nutrition:{protein:18,carbs:23,fat:10,fiber:5,vitamins:36,water:5,calories:43},
      effects:{satiety:24,energy:2,mood:-3,health:6},
      allergen:"none",desc:"A pickled dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0519",name:"Fermented Tempeh (bright style)",diet:"photosynthetic",taste:"floral",price:10,
      nutrition:{protein:37,carbs:54,fat:24,fiber:14,vitamins:16,water:10,calories:495},
      effects:{satiety:15,energy:-4,mood:10,health:10},
      allergen:"none",desc:"A fermented dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0520",name:"Smoked Natto (sweet style)",diet:"herbivore",taste:"sweet",price:5,
      nutrition:{protein:36,carbs:7,fat:16,fiber:15,vitamins:16,water:14,calories:328},
      effects:{satiety:28,energy:-3,mood:-2,health:1},
      allergen:"pollen",desc:"A smoked dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0521",name:"Glazed Kimchi Leaf (sour style)",diet:"carnivore",taste:"umami",price:51,
      nutrition:{protein:22,carbs:43,fat:11,fiber:23,vitamins:15,water:42,calories:123},
      effects:{satiety:34,energy:5,mood:4,health:1},
      allergen:"shellfish",desc:"A glazed dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0522",name:"Spiced Pickled Radish (salty style)",diet:"omnivore",taste:"smoky",price:4,
      nutrition:{protein:6,carbs:28,fat:20,fiber:0,vitamins:6,water:64,calories:449},
      effects:{satiety:44,energy:-3,mood:13,health:11},
      allergen:"nuts",desc:"A spiced dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0523",name:"Chilled Fermented Bean Curd (umami style)",diet:"frugivore",taste:"bright",price:58,
      nutrition:{protein:16,carbs:41,fat:24,fiber:17,vitamins:29,water:23,calories:187},
      effects:{satiety:45,energy:-4,mood:-3,health:8},
      allergen:"dairy",desc:"A chilled dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0524",name:"Baked Tea Egg (bitter style)",diet:"nectarivore",taste:"salty",price:55,
      nutrition:{protein:9,carbs:48,fat:33,fiber:14,vitamins:24,water:69,calories:284},
      effects:{satiety:23,energy:-2,mood:9,health:5},
      allergen:"spice",desc:"A baked dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0525",name:"Braised Century Egg (spicy style)",diet:"insectivore",taste:"spicy",price:7,
      nutrition:{protein:32,carbs:3,fat:34,fiber:9,vitamins:24,water:78,calories:308},
      effects:{satiety:40,energy:-3,mood:5,health:6},
      allergen:"none",desc:"A braised dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0526",name:"Cured Salted Duck Egg (smoky style)",diet:"filter-feeder",taste:"earthy",price:18,
      nutrition:{protein:10,carbs:58,fat:8,fiber:0,vitamins:9,water:72,calories:132},
      effects:{satiety:21,energy:15,mood:-1,health:4},
      allergen:"none",desc:"A cured dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0527",name:"Whipped Quail Egg (floral style)",diet:"photosynthetic",taste:"sour",price:8,
      nutrition:{protein:31,carbs:17,fat:25,fiber:12,vitamins:44,water:66,calories:463},
      effects:{satiety:41,energy:9,mood:10,health:4},
      allergen:"pollen",desc:"A whipped dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0528",name:"Caramelized Salmon Roe (earthy style)",diet:"herbivore",taste:"bitter",price:9,
      nutrition:{protein:18,carbs:30,fat:26,fiber:10,vitamins:34,water:61,calories:372},
      effects:{satiety:18,energy:0,mood:2,health:5},
      allergen:"shellfish",desc:"A caramelized dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0529",name:"Herb-crusted Sea Urchin (bright style)",diet:"carnivore",taste:"floral",price:19,
      nutrition:{protein:19,carbs:36,fat:23,fiber:4,vitamins:42,water:1,calories:155},
      effects:{satiety:8,energy:17,mood:-2,health:8},
      allergen:"nuts",desc:"A herb-crusted dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0530",name:"Broth-simmered Oyster (sweet style)",diet:"omnivore",taste:"sweet",price:54,
      nutrition:{protein:10,carbs:39,fat:34,fiber:0,vitamins:47,water:61,calories:324},
      effects:{satiety:26,energy:11,mood:12,health:7},
      allergen:"dairy",desc:"A broth-simmered dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0531",name:"Raw Scallop (sour style)",diet:"frugivore",taste:"umami",price:59,
      nutrition:{protein:16,carbs:59,fat:2,fiber:20,vitamins:5,water:79,calories:153},
      effects:{satiety:8,energy:12,mood:3,health:6},
      allergen:"spice",desc:"A raw dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0532",name:"Sun-dried Abalone (salty style)",diet:"nectarivore",taste:"smoky",price:5,
      nutrition:{protein:15,carbs:20,fat:31,fiber:18,vitamins:35,water:73,calories:535},
      effects:{satiety:15,energy:10,mood:6,health:3},
      allergen:"none",desc:"A sun-dried dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0533",name:"Stone-baked Geoduck (umami style)",diet:"insectivore",taste:"bright",price:16,
      nutrition:{protein:17,carbs:23,fat:24,fiber:15,vitamins:49,water:34,calories:131},
      effects:{satiety:31,energy:12,mood:2,health:8},
      allergen:"none",desc:"A stone-baked dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0534",name:"Wok-tossed Razor Clam (bitter style)",diet:"filter-feeder",taste:"salty",price:19,
      nutrition:{protein:9,carbs:57,fat:2,fiber:10,vitamins:27,water:64,calories:255},
      effects:{satiety:37,energy:15,mood:9,health:8},
      allergen:"pollen",desc:"A wok-tossed dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0535",name:"Steamed Mussel (spicy style)",diet:"photosynthetic",taste:"spicy",price:20,
      nutrition:{protein:5,carbs:20,fat:22,fiber:7,vitamins:17,water:70,calories:289},
      effects:{satiety:44,energy:-3,mood:13,health:0},
      allergen:"shellfish",desc:"A steamed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0536",name:"Grilled Squid Ink Noodle (smoky style)",diet:"herbivore",taste:"earthy",price:24,
      nutrition:{protein:23,carbs:0,fat:22,fiber:0,vitamins:34,water:2,calories:269},
      effects:{satiety:20,energy:9,mood:10,health:7},
      allergen:"nuts",desc:"A grilled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0537",name:"Roasted Octopus Arm (floral style)",diet:"carnivore",taste:"sour",price:58,
      nutrition:{protein:34,carbs:56,fat:5,fiber:0,vitamins:15,water:6,calories:305},
      effects:{satiety:22,energy:15,mood:5,health:11},
      allergen:"dairy",desc:"A roasted dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0538",name:"Pickled Crab Roe (earthy style)",diet:"omnivore",taste:"bitter",price:9,
      nutrition:{protein:25,carbs:1,fat:7,fiber:11,vitamins:47,water:49,calories:479},
      effects:{satiety:35,energy:12,mood:-1,health:1},
      allergen:"spice",desc:"A pickled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0539",name:"Fermented Lobster Tail (bright style)",diet:"frugivore",taste:"floral",price:49,
      nutrition:{protein:31,carbs:0,fat:9,fiber:21,vitamins:24,water:57,calories:525},
      effects:{satiety:22,energy:16,mood:9,health:0},
      allergen:"none",desc:"A fermented dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0540",name:"Smoked Shrimp Paste (sweet style)",diet:"nectarivore",taste:"sweet",price:49,
      nutrition:{protein:2,carbs:50,fat:34,fiber:11,vitamins:21,water:49,calories:549},
      effects:{satiety:32,energy:11,mood:5,health:10},
      allergen:"none",desc:"A smoked dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0541",name:"Glazed Fish Sauce Caramel (sour style)",diet:"insectivore",taste:"umami",price:52,
      nutrition:{protein:15,carbs:43,fat:17,fiber:12,vitamins:5,water:11,calories:74},
      effects:{satiety:25,energy:-3,mood:6,health:-1},
      allergen:"pollen",desc:"A glazed dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0542",name:"Spiced Shrimp Cracker (salty style)",diet:"filter-feeder",taste:"smoky",price:27,
      nutrition:{protein:6,carbs:34,fat:6,fiber:17,vitamins:26,water:24,calories:87},
      effects:{satiety:32,energy:6,mood:14,health:7},
      allergen:"shellfish",desc:"A spiced dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0543",name:"Chilled Rice Paper Roll (umami style)",diet:"photosynthetic",taste:"bright",price:27,
      nutrition:{protein:16,carbs:50,fat:24,fiber:17,vitamins:19,water:84,calories:457},
      effects:{satiety:39,energy:5,mood:5,health:3},
      allergen:"nuts",desc:"A chilled dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0544",name:"Baked Spring Roll (bitter style)",diet:"herbivore",taste:"salty",price:36,
      nutrition:{protein:21,carbs:1,fat:5,fiber:23,vitamins:23,water:72,calories:543},
      effects:{satiety:13,energy:11,mood:8,health:0},
      allergen:"dairy",desc:"A baked dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0545",name:"Braised Dumpling (spicy style)",diet:"carnivore",taste:"spicy",price:39,
      nutrition:{protein:36,carbs:14,fat:18,fiber:8,vitamins:26,water:6,calories:143},
      effects:{satiety:38,energy:14,mood:14,health:2},
      allergen:"spice",desc:"A braised dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0546",name:"Cured Wonton (smoky style)",diet:"omnivore",taste:"earthy",price:53,
      nutrition:{protein:38,carbs:32,fat:34,fiber:24,vitamins:29,water:83,calories:81},
      effects:{satiety:28,energy:10,mood:11,health:-2},
      allergen:"none",desc:"A cured dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0547",name:"Whipped Bao Bun (floral style)",diet:"frugivore",taste:"sour",price:19,
      nutrition:{protein:9,carbs:58,fat:18,fiber:0,vitamins:29,water:40,calories:156},
      effects:{satiety:13,energy:-1,mood:9,health:3},
      allergen:"none",desc:"A whipped dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0548",name:"Caramelized Scallion Pancake (earthy style)",diet:"nectarivore",taste:"bitter",price:44,
      nutrition:{protein:14,carbs:54,fat:4,fiber:15,vitamins:39,water:17,calories:40},
      effects:{satiety:22,energy:-2,mood:-2,health:-1},
      allergen:"pollen",desc:"A caramelized dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0549",name:"Herb-crusted Turnip Cake (bright style)",diet:"insectivore",taste:"floral",price:59,
      nutrition:{protein:26,carbs:9,fat:21,fiber:12,vitamins:43,water:5,calories:196},
      effects:{satiety:44,energy:12,mood:2,health:-1},
      allergen:"shellfish",desc:"A herb-crusted dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0550",name:"Broth-simmered Taro Cake (sweet style)",diet:"filter-feeder",taste:"sweet",price:4,
      nutrition:{protein:5,carbs:12,fat:12,fiber:1,vitamins:0,water:0,calories:312},
      effects:{satiety:19,energy:10,mood:10,health:10},
      allergen:"nuts",desc:"A broth-simmered dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0551",name:"Raw Pineapple Cake (sour style)",diet:"photosynthetic",taste:"umami",price:29,
      nutrition:{protein:31,carbs:33,fat:26,fiber:18,vitamins:30,water:21,calories:129},
      effects:{satiety:40,energy:-4,mood:8,health:5},
      allergen:"dairy",desc:"A raw dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0552",name:"Sun-dried Mooncake (salty style)",diet:"herbivore",taste:"smoky",price:24,
      nutrition:{protein:31,carbs:25,fat:24,fiber:20,vitamins:13,water:6,calories:140},
      effects:{satiety:32,energy:8,mood:-2,health:-2},
      allergen:"spice",desc:"A sun-dried dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0553",name:"Stone-baked Tangyuan (umami style)",diet:"carnivore",taste:"bright",price:49,
      nutrition:{protein:39,carbs:50,fat:0,fiber:21,vitamins:28,water:16,calories:547},
      effects:{satiety:26,energy:5,mood:13,health:8},
      allergen:"none",desc:"A stone-baked dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0554",name:"Wok-tossed Shaved Ice (bitter style)",diet:"omnivore",taste:"salty",price:47,
      nutrition:{protein:17,carbs:14,fat:16,fiber:17,vitamins:6,water:59,calories:403},
      effects:{satiety:39,energy:11,mood:14,health:1},
      allergen:"none",desc:"A wok-tossed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0555",name:"Steamed Grass Jelly (spicy style)",diet:"frugivore",taste:"spicy",price:46,
      nutrition:{protein:22,carbs:43,fat:14,fiber:4,vitamins:15,water:58,calories:464},
      effects:{satiety:24,energy:16,mood:7,health:6},
      allergen:"pollen",desc:"A steamed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0556",name:"Grilled Aiyu Jelly (smoky style)",diet:"nectarivore",taste:"earthy",price:54,
      nutrition:{protein:13,carbs:11,fat:10,fiber:22,vitamins:13,water:66,calories:113},
      effects:{satiety:30,energy:10,mood:-2,health:0},
      allergen:"shellfish",desc:"A grilled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0557",name:"Roasted Bubble Tea Pudding (floral style)",diet:"insectivore",taste:"sour",price:40,
      nutrition:{protein:37,carbs:4,fat:25,fiber:18,vitamins:20,water:17,calories:469},
      effects:{satiety:43,energy:-1,mood:-3,health:7},
      allergen:"nuts",desc:"A roasted dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0558",name:"Fermented Moonmelon (earthy style)",diet:"filter-feeder",taste:"bitter",price:12,
      nutrition:{protein:23,carbs:18,fat:28,fiber:22,vitamins:39,water:26,calories:275},
      effects:{satiety:18,energy:9,mood:13,health:6},
      allergen:"dairy",desc:"A fermented dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0559",name:"Smoked Emberpepper (bright style)",diet:"photosynthetic",taste:"floral",price:35,
      nutrition:{protein:34,carbs:27,fat:7,fiber:20,vitamins:31,water:50,calories:183},
      effects:{satiety:24,energy:-3,mood:10,health:-1},
      allergen:"spice",desc:"A smoked dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0560",name:"Glazed Tidekelp (sweet style)",diet:"herbivore",taste:"sweet",price:30,
      nutrition:{protein:20,carbs:49,fat:16,fiber:22,vitamins:45,water:78,calories:406},
      effects:{satiety:14,energy:9,mood:13,health:4},
      allergen:"none",desc:"A glazed dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0561",name:"Spiced Honeycomb (sour style)",diet:"carnivore",taste:"umami",price:62,
      nutrition:{protein:8,carbs:40,fat:19,fiber:0,vitamins:0,water:6,calories:90},
      effects:{satiety:38,energy:0,mood:10,health:0},
      allergen:"none",desc:"A spiced dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0562",name:"Chilled Starfruit (salty style)",diet:"omnivore",taste:"smoky",price:35,
      nutrition:{protein:36,carbs:37,fat:8,fiber:13,vitamins:17,water:31,calories:504},
      effects:{satiety:16,energy:0,mood:1,health:4},
      allergen:"pollen",desc:"A chilled dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0563",name:"Baked Mossberry (umami style)",diet:"frugivore",taste:"bright",price:59,
      nutrition:{protein:13,carbs:7,fat:15,fiber:17,vitamins:47,water:32,calories:432},
      effects:{satiety:44,energy:15,mood:7,health:7},
      allergen:"shellfish",desc:"A baked dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0564",name:"Braised Golden Yam (bitter style)",diet:"nectarivore",taste:"salty",price:21,
      nutrition:{protein:28,carbs:12,fat:13,fiber:7,vitamins:47,water:35,calories:535},
      effects:{satiety:11,energy:2,mood:0,health:6},
      allergen:"nuts",desc:"A braised dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0565",name:"Cured Crystal Pear (spicy style)",diet:"insectivore",taste:"spicy",price:38,
      nutrition:{protein:12,carbs:27,fat:1,fiber:16,vitamins:10,water:24,calories:219},
      effects:{satiety:10,energy:2,mood:3,health:9},
      allergen:"dairy",desc:"A cured dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0566",name:"Whipped Smoked Eel (smoky style)",diet:"filter-feeder",taste:"earthy",price:13,
      nutrition:{protein:39,carbs:27,fat:7,fiber:14,vitamins:30,water:69,calories:320},
      effects:{satiety:9,energy:16,mood:9,health:9},
      allergen:"spice",desc:"A whipped dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0567",name:"Caramelized Lotus Seed (floral style)",diet:"photosynthetic",taste:"sour",price:35,
      nutrition:{protein:25,carbs:48,fat:17,fiber:11,vitamins:49,water:6,calories:295},
      effects:{satiety:14,energy:3,mood:3,health:8},
      allergen:"none",desc:"A caramelized dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0568",name:"Herb-crusted Bamboo Shoot (earthy style)",diet:"herbivore",taste:"bitter",price:50,
      nutrition:{protein:38,carbs:43,fat:15,fiber:15,vitamins:21,water:50,calories:508},
      effects:{satiety:14,energy:9,mood:7,health:-1},
      allergen:"none",desc:"A herb-crusted dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0569",name:"Broth-simmered Cloud Mushroom (bright style)",diet:"carnivore",taste:"floral",price:27,
      nutrition:{protein:29,carbs:14,fat:3,fiber:15,vitamins:45,water:54,calories:100},
      effects:{satiety:36,energy:6,mood:-3,health:6},
      allergen:"pollen",desc:"A broth-simmered dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0570",name:"Raw Salt Plum (sweet style)",diet:"omnivore",taste:"sweet",price:3,
      nutrition:{protein:0,carbs:6,fat:28,fiber:1,vitamins:39,water:2,calories:299},
      effects:{satiety:16,energy:-2,mood:13,health:5},
      allergen:"shellfish",desc:"A raw dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0571",name:"Sun-dried Firefly Fig (sour style)",diet:"frugivore",taste:"umami",price:52,
      nutrition:{protein:14,carbs:50,fat:34,fiber:18,vitamins:45,water:6,calories:476},
      effects:{satiety:12,energy:10,mood:4,health:9},
      allergen:"nuts",desc:"A sun-dried dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0572",name:"Stone-baked Frost Grape (salty style)",diet:"nectarivore",taste:"smoky",price:60,
      nutrition:{protein:25,carbs:29,fat:6,fiber:0,vitamins:48,water:19,calories:152},
      effects:{satiety:15,energy:9,mood:-3,health:1},
      allergen:"dairy",desc:"A stone-baked dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0573",name:"Wok-tossed Amber Nut (umami style)",diet:"insectivore",taste:"bright",price:12,
      nutrition:{protein:6,carbs:59,fat:6,fiber:5,vitamins:31,water:85,calories:310},
      effects:{satiety:31,energy:14,mood:-3,health:9},
      allergen:"spice",desc:"A wok-tossed dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0574",name:"Steamed Coral Shrimp (bitter style)",diet:"filter-feeder",taste:"salty",price:32,
      nutrition:{protein:21,carbs:55,fat:8,fiber:3,vitamins:37,water:14,calories:57},
      effects:{satiety:37,energy:9,mood:9,health:0},
      allergen:"none",desc:"A steamed dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0575",name:"Grilled Pine Pollen Cake (spicy style)",diet:"photosynthetic",taste:"spicy",price:27,
      nutrition:{protein:3,carbs:11,fat:19,fiber:24,vitamins:45,water:41,calories:451},
      effects:{satiety:25,energy:-1,mood:-1,health:2},
      allergen:"none",desc:"A grilled dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0576",name:"Roasted River Trout (smoky style)",diet:"herbivore",taste:"earthy",price:53,
      nutrition:{protein:16,carbs:44,fat:11,fiber:20,vitamins:39,water:88,calories:321},
      effects:{satiety:12,energy:-2,mood:7,health:9},
      allergen:"pollen",desc:"A roasted dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0577",name:"Pickled Sun-Dried Tomato (floral style)",diet:"carnivore",taste:"sour",price:6,
      nutrition:{protein:31,carbs:48,fat:8,fiber:22,vitamins:27,water:82,calories:316},
      effects:{satiety:11,energy:16,mood:8,health:4},
      allergen:"shellfish",desc:"A pickled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0578",name:"Fermented Velvet Bean (earthy style)",diet:"omnivore",taste:"bitter",price:58,
      nutrition:{protein:1,carbs:15,fat:30,fiber:21,vitamins:0,water:67,calories:161},
      effects:{satiety:14,energy:-1,mood:9,health:10},
      allergen:"nuts",desc:"A fermented dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0579",name:"Smoked Spice Bark (bright style)",diet:"frugivore",taste:"floral",price:18,
      nutrition:{protein:20,carbs:29,fat:2,fiber:10,vitamins:8,water:80,calories:275},
      effects:{satiety:39,energy:8,mood:8,health:6},
      allergen:"dairy",desc:"A smoked dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0580",name:"Glazed Pearl Barley (sweet style)",diet:"nectarivore",taste:"sweet",price:8,
      nutrition:{protein:1,carbs:19,fat:12,fiber:6,vitamins:17,water:63,calories:70},
      effects:{satiety:36,energy:0,mood:12,health:3},
      allergen:"spice",desc:"A glazed dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0581",name:"Spiced Wild Garlic (sour style)",diet:"insectivore",taste:"umami",price:62,
      nutrition:{protein:24,carbs:3,fat:9,fiber:15,vitamins:15,water:49,calories:172},
      effects:{satiety:34,energy:7,mood:-3,health:5},
      allergen:"none",desc:"A spiced dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0582",name:"Chilled Saffron Rice (salty style)",diet:"filter-feeder",taste:"smoky",price:48,
      nutrition:{protein:39,carbs:56,fat:5,fiber:17,vitamins:49,water:81,calories:330},
      effects:{satiety:39,energy:8,mood:-3,health:4},
      allergen:"none",desc:"A chilled dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0583",name:"Baked Coconut Heart (umami style)",diet:"photosynthetic",taste:"bright",price:4,
      nutrition:{protein:36,carbs:16,fat:6,fiber:20,vitamins:6,water:51,calories:315},
      effects:{satiety:12,energy:1,mood:13,health:5},
      allergen:"pollen",desc:"A baked dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0584",name:"Braised Tamarind Pod (bitter style)",diet:"herbivore",taste:"salty",price:28,
      nutrition:{protein:37,carbs:16,fat:15,fiber:20,vitamins:37,water:39,calories:524},
      effects:{satiety:43,energy:-4,mood:6,health:8},
      allergen:"shellfish",desc:"A braised dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0585",name:"Cured Quince (spicy style)",diet:"carnivore",taste:"spicy",price:27,
      nutrition:{protein:5,carbs:19,fat:13,fiber:14,vitamins:25,water:4,calories:268},
      effects:{satiety:35,energy:13,mood:-2,health:11},
      allergen:"nuts",desc:"A cured dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0586",name:"Whipped Persimmon (smoky style)",diet:"omnivore",taste:"earthy",price:19,
      nutrition:{protein:16,carbs:1,fat:18,fiber:6,vitamins:48,water:82,calories:363},
      effects:{satiety:45,energy:4,mood:7,health:9},
      allergen:"dairy",desc:"A whipped dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0587",name:"Caramelized Jujube (floral style)",diet:"frugivore",taste:"sour",price:57,
      nutrition:{protein:3,carbs:42,fat:14,fiber:20,vitamins:32,water:72,calories:201},
      effects:{satiety:14,energy:3,mood:1,health:8},
      allergen:"spice",desc:"A caramelized dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0588",name:"Herb-crusted Goji Cluster (earthy style)",diet:"nectarivore",taste:"bitter",price:21,
      nutrition:{protein:12,carbs:32,fat:17,fiber:10,vitamins:8,water:56,calories:413},
      effects:{satiety:29,energy:9,mood:-2,health:8},
      allergen:"none",desc:"A herb-crusted dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0589",name:"Broth-simmered Sesame Crisp (bright style)",diet:"insectivore",taste:"floral",price:31,
      nutrition:{protein:4,carbs:52,fat:4,fiber:7,vitamins:39,water:22,calories:240},
      effects:{satiety:37,energy:12,mood:10,health:4},
      allergen:"none",desc:"A broth-simmered dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0590",name:"Raw Miso Broth (sweet style)",diet:"filter-feeder",taste:"sweet",price:49,
      nutrition:{protein:39,carbs:18,fat:28,fiber:7,vitamins:32,water:72,calories:547},
      effects:{satiety:41,energy:-2,mood:14,health:-1},
      allergen:"pollen",desc:"A raw dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0591",name:"Sun-dried Sea Grape (sour style)",diet:"photosynthetic",taste:"umami",price:28,
      nutrition:{protein:38,carbs:45,fat:26,fiber:9,vitamins:22,water:58,calories:431},
      effects:{satiety:26,energy:16,mood:3,health:2},
      allergen:"shellfish",desc:"A sun-dried dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0592",name:"Stone-baked Dragonfruit (salty style)",diet:"herbivore",taste:"smoky",price:9,
      nutrition:{protein:38,carbs:10,fat:3,fiber:1,vitamins:20,water:18,calories:365},
      effects:{satiety:15,energy:3,mood:-1,health:-1},
      allergen:"nuts",desc:"A stone-baked dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0593",name:"Wok-tossed Lychee (umami style)",diet:"carnivore",taste:"bright",price:26,
      nutrition:{protein:35,carbs:40,fat:9,fiber:23,vitamins:45,water:68,calories:313},
      effects:{satiety:40,energy:2,mood:11,health:5},
      allergen:"dairy",desc:"A wok-tossed dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0594",name:"Steamed Rambutan (bitter style)",diet:"omnivore",taste:"salty",price:30,
      nutrition:{protein:12,carbs:31,fat:27,fiber:8,vitamins:33,water:82,calories:201},
      effects:{satiety:31,energy:14,mood:2,health:-2},
      allergen:"spice",desc:"A steamed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0595",name:"Grilled Mangosteen (spicy style)",diet:"frugivore",taste:"spicy",price:33,
      nutrition:{protein:21,carbs:32,fat:20,fiber:20,vitamins:25,water:19,calories:213},
      effects:{satiety:44,energy:0,mood:-2,health:7},
      allergen:"none",desc:"A grilled dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0596",name:"Roasted Durian Custard (smoky style)",diet:"nectarivore",taste:"earthy",price:40,
      nutrition:{protein:17,carbs:46,fat:31,fiber:10,vitamins:0,water:76,calories:131},
      effects:{satiety:30,energy:17,mood:9,health:6},
      allergen:"none",desc:"A roasted dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0597",name:"Pickled Jackfruit (floral style)",diet:"insectivore",taste:"sour",price:8,
      nutrition:{protein:23,carbs:9,fat:12,fiber:17,vitamins:21,water:2,calories:343},
      effects:{satiety:25,energy:14,mood:3,health:-1},
      allergen:"pollen",desc:"A pickled dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0598",name:"Fermented Breadfruit (earthy style)",diet:"filter-feeder",taste:"bitter",price:20,
      nutrition:{protein:28,carbs:20,fat:11,fiber:22,vitamins:27,water:80,calories:184},
      effects:{satiety:18,energy:17,mood:12,health:10},
      allergen:"shellfish",desc:"A fermented dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0599",name:"Smoked Taro Root (bright style)",diet:"photosynthetic",taste:"floral",price:35,
      nutrition:{protein:27,carbs:26,fat:2,fiber:20,vitamins:40,water:44,calories:533},
      effects:{satiety:12,energy:6,mood:3,health:0},
      allergen:"nuts",desc:"A smoked dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0600",name:"Glazed Cassava (sweet style)",diet:"herbivore",taste:"sweet",price:4,
      nutrition:{protein:37,carbs:19,fat:31,fiber:11,vitamins:33,water:82,calories:377},
      effects:{satiety:18,energy:11,mood:14,health:2},
      allergen:"dairy",desc:"A glazed dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0601",name:"Spiced Plantain (sour style)",diet:"carnivore",taste:"umami",price:41,
      nutrition:{protein:23,carbs:26,fat:18,fiber:24,vitamins:26,water:18,calories:177},
      effects:{satiety:43,energy:17,mood:13,health:10},
      allergen:"spice",desc:"A spiced dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0602",name:"Chilled Okra (salty style)",diet:"omnivore",taste:"smoky",price:34,
      nutrition:{protein:8,carbs:27,fat:12,fiber:14,vitamins:48,water:45,calories:229},
      effects:{satiety:41,energy:1,mood:0,health:-2},
      allergen:"none",desc:"A chilled dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0603",name:"Baked Eggplant (umami style)",diet:"frugivore",taste:"bright",price:29,
      nutrition:{protein:7,carbs:32,fat:34,fiber:0,vitamins:2,water:80,calories:449},
      effects:{satiety:23,energy:0,mood:1,health:6},
      allergen:"none",desc:"A baked dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0604",name:"Braised Bittermelon (bitter style)",diet:"nectarivore",taste:"salty",price:9,
      nutrition:{protein:2,carbs:34,fat:6,fiber:10,vitamins:23,water:24,calories:220},
      effects:{satiety:28,energy:17,mood:8,health:-1},
      allergen:"pollen",desc:"A braised dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0605",name:"Cured Winter Melon (spicy style)",diet:"insectivore",taste:"spicy",price:13,
      nutrition:{protein:34,carbs:25,fat:23,fiber:16,vitamins:16,water:84,calories:121},
      effects:{satiety:28,energy:7,mood:13,health:6},
      allergen:"shellfish",desc:"A cured dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0606",name:"Whipped Daikon (smoky style)",diet:"filter-feeder",taste:"earthy",price:44,
      nutrition:{protein:38,carbs:2,fat:26,fiber:19,vitamins:17,water:51,calories:134},
      effects:{satiety:10,energy:17,mood:-1,health:9},
      allergen:"nuts",desc:"A whipped dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0607",name:"Caramelized Burdock (floral style)",diet:"photosynthetic",taste:"sour",price:34,
      nutrition:{protein:23,carbs:8,fat:30,fiber:20,vitamins:27,water:56,calories:291},
      effects:{satiety:44,energy:6,mood:-1,health:10},
      allergen:"dairy",desc:"A caramelized dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0608",name:"Herb-crusted Lotus Root (earthy style)",diet:"herbivore",taste:"bitter",price:33,
      nutrition:{protein:35,carbs:42,fat:7,fiber:0,vitamins:11,water:29,calories:78},
      effects:{satiety:32,energy:9,mood:-1,health:2},
      allergen:"spice",desc:"A herb-crusted dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0609",name:"Broth-simmered Water Chestnut (bright style)",diet:"carnivore",taste:"floral",price:56,
      nutrition:{protein:7,carbs:8,fat:21,fiber:3,vitamins:10,water:20,calories:382},
      effects:{satiety:33,energy:0,mood:1,health:6},
      allergen:"none",desc:"A broth-simmered dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0610",name:"Raw Edamame (sweet style)",diet:"omnivore",taste:"sweet",price:54,
      nutrition:{protein:3,carbs:41,fat:33,fiber:16,vitamins:9,water:13,calories:83},
      effects:{satiety:23,energy:3,mood:14,health:8},
      allergen:"none",desc:"A raw dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0611",name:"Sun-dried Tofu Skin (sour style)",diet:"frugivore",taste:"umami",price:57,
      nutrition:{protein:38,carbs:56,fat:14,fiber:14,vitamins:8,water:20,calories:191},
      effects:{satiety:16,energy:11,mood:-3,health:0},
      allergen:"pollen",desc:"A sun-dried dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0612",name:"Stone-baked Tempeh (salty style)",diet:"nectarivore",taste:"smoky",price:62,
      nutrition:{protein:11,carbs:26,fat:7,fiber:0,vitamins:46,water:73,calories:318},
      effects:{satiety:21,energy:14,mood:3,health:10},
      allergen:"shellfish",desc:"A stone-baked dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0613",name:"Wok-tossed Natto (umami style)",diet:"insectivore",taste:"bright",price:49,
      nutrition:{protein:0,carbs:14,fat:29,fiber:11,vitamins:26,water:37,calories:429},
      effects:{satiety:25,energy:16,mood:-1,health:5},
      allergen:"nuts",desc:"A wok-tossed dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0614",name:"Steamed Kimchi Leaf (bitter style)",diet:"filter-feeder",taste:"salty",price:36,
      nutrition:{protein:38,carbs:31,fat:8,fiber:3,vitamins:22,water:85,calories:61},
      effects:{satiety:24,energy:0,mood:7,health:-2},
      allergen:"dairy",desc:"A steamed dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0615",name:"Grilled Pickled Radish (spicy style)",diet:"photosynthetic",taste:"spicy",price:53,
      nutrition:{protein:31,carbs:22,fat:20,fiber:23,vitamins:8,water:52,calories:220},
      effects:{satiety:35,energy:1,mood:13,health:0},
      allergen:"spice",desc:"A grilled dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0616",name:"Roasted Fermented Bean Curd (smoky style)",diet:"herbivore",taste:"earthy",price:15,
      nutrition:{protein:16,carbs:53,fat:4,fiber:6,vitamins:34,water:3,calories:143},
      effects:{satiety:19,energy:5,mood:6,health:6},
      allergen:"none",desc:"A roasted dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0617",name:"Pickled Tea Egg (floral style)",diet:"carnivore",taste:"sour",price:13,
      nutrition:{protein:30,carbs:41,fat:10,fiber:17,vitamins:38,water:15,calories:142},
      effects:{satiety:36,energy:11,mood:-2,health:9},
      allergen:"none",desc:"A pickled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0618",name:"Fermented Century Egg (earthy style)",diet:"omnivore",taste:"bitter",price:10,
      nutrition:{protein:17,carbs:21,fat:33,fiber:18,vitamins:25,water:38,calories:511},
      effects:{satiety:30,energy:17,mood:-3,health:8},
      allergen:"pollen",desc:"A fermented dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0619",name:"Smoked Salted Duck Egg (bright style)",diet:"frugivore",taste:"floral",price:15,
      nutrition:{protein:37,carbs:51,fat:4,fiber:2,vitamins:45,water:85,calories:406},
      effects:{satiety:21,energy:3,mood:11,health:5},
      allergen:"shellfish",desc:"A smoked dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0620",name:"Glazed Quail Egg (sweet style)",diet:"nectarivore",taste:"sweet",price:20,
      nutrition:{protein:1,carbs:10,fat:24,fiber:10,vitamins:1,water:60,calories:342},
      effects:{satiety:35,energy:17,mood:2,health:10},
      allergen:"nuts",desc:"A glazed dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0621",name:"Spiced Salmon Roe (sour style)",diet:"insectivore",taste:"umami",price:20,
      nutrition:{protein:30,carbs:37,fat:5,fiber:21,vitamins:48,water:83,calories:433},
      effects:{satiety:38,energy:1,mood:-1,health:6},
      allergen:"dairy",desc:"A spiced dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0622",name:"Chilled Sea Urchin (salty style)",diet:"filter-feeder",taste:"smoky",price:27,
      nutrition:{protein:1,carbs:43,fat:26,fiber:21,vitamins:6,water:35,calories:260},
      effects:{satiety:12,energy:10,mood:1,health:9},
      allergen:"spice",desc:"A chilled dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0623",name:"Baked Oyster (umami style)",diet:"photosynthetic",taste:"bright",price:57,
      nutrition:{protein:1,carbs:52,fat:34,fiber:17,vitamins:31,water:29,calories:189},
      effects:{satiety:12,energy:12,mood:1,health:9},
      allergen:"none",desc:"A baked dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0624",name:"Braised Scallop (bitter style)",diet:"herbivore",taste:"salty",price:19,
      nutrition:{protein:35,carbs:22,fat:12,fiber:6,vitamins:17,water:27,calories:490},
      effects:{satiety:12,energy:6,mood:7,health:11},
      allergen:"none",desc:"A braised dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0625",name:"Cured Abalone (spicy style)",diet:"carnivore",taste:"spicy",price:38,
      nutrition:{protein:34,carbs:41,fat:24,fiber:3,vitamins:46,water:1,calories:454},
      effects:{satiety:37,energy:8,mood:0,health:3},
      allergen:"pollen",desc:"A cured dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0626",name:"Whipped Geoduck (smoky style)",diet:"omnivore",taste:"earthy",price:50,
      nutrition:{protein:7,carbs:51,fat:32,fiber:21,vitamins:14,water:42,calories:121},
      effects:{satiety:40,energy:10,mood:8,health:8},
      allergen:"shellfish",desc:"A whipped dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0627",name:"Caramelized Razor Clam (floral style)",diet:"frugivore",taste:"sour",price:16,
      nutrition:{protein:17,carbs:43,fat:33,fiber:0,vitamins:9,water:38,calories:300},
      effects:{satiety:45,energy:15,mood:2,health:7},
      allergen:"nuts",desc:"A caramelized dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0628",name:"Herb-crusted Mussel (earthy style)",diet:"nectarivore",taste:"bitter",price:36,
      nutrition:{protein:12,carbs:4,fat:28,fiber:18,vitamins:12,water:81,calories:253},
      effects:{satiety:16,energy:2,mood:-3,health:2},
      allergen:"dairy",desc:"A herb-crusted dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0629",name:"Broth-simmered Squid Ink Noodle (bright style)",diet:"insectivore",taste:"floral",price:50,
      nutrition:{protein:8,carbs:36,fat:3,fiber:23,vitamins:17,water:75,calories:178},
      effects:{satiety:44,energy:2,mood:-2,health:-2},
      allergen:"spice",desc:"A broth-simmered dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0630",name:"Raw Octopus Arm (sweet style)",diet:"filter-feeder",taste:"sweet",price:4,
      nutrition:{protein:5,carbs:14,fat:13,fiber:0,vitamins:2,water:54,calories:105},
      effects:{satiety:24,energy:6,mood:10,health:5},
      allergen:"none",desc:"A raw dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0631",name:"Sun-dried Crab Roe (sour style)",diet:"photosynthetic",taste:"umami",price:29,
      nutrition:{protein:0,carbs:38,fat:34,fiber:18,vitamins:24,water:5,calories:198},
      effects:{satiety:18,energy:-4,mood:2,health:8},
      allergen:"none",desc:"A sun-dried dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0632",name:"Stone-baked Lobster Tail (salty style)",diet:"herbivore",taste:"smoky",price:3,
      nutrition:{protein:26,carbs:34,fat:11,fiber:4,vitamins:24,water:40,calories:505},
      effects:{satiety:11,energy:-2,mood:2,health:2},
      allergen:"pollen",desc:"A stone-baked dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0633",name:"Wok-tossed Shrimp Paste (umami style)",diet:"carnivore",taste:"bright",price:35,
      nutrition:{protein:30,carbs:14,fat:27,fiber:5,vitamins:46,water:59,calories:330},
      effects:{satiety:36,energy:-1,mood:9,health:2},
      allergen:"shellfish",desc:"A wok-tossed dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0634",name:"Steamed Fish Sauce Caramel (bitter style)",diet:"omnivore",taste:"salty",price:10,
      nutrition:{protein:3,carbs:14,fat:12,fiber:10,vitamins:44,water:46,calories:254},
      effects:{satiety:17,energy:-4,mood:1,health:-2},
      allergen:"nuts",desc:"A steamed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0635",name:"Grilled Shrimp Cracker (spicy style)",diet:"frugivore",taste:"spicy",price:18,
      nutrition:{protein:15,carbs:16,fat:0,fiber:13,vitamins:28,water:52,calories:299},
      effects:{satiety:41,energy:2,mood:0,health:11},
      allergen:"dairy",desc:"A grilled dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0636",name:"Roasted Rice Paper Roll (smoky style)",diet:"nectarivore",taste:"earthy",price:42,
      nutrition:{protein:36,carbs:59,fat:1,fiber:21,vitamins:49,water:33,calories:254},
      effects:{satiety:42,energy:-4,mood:8,health:1},
      allergen:"spice",desc:"A roasted dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0637",name:"Pickled Spring Roll (floral style)",diet:"insectivore",taste:"sour",price:5,
      nutrition:{protein:38,carbs:44,fat:31,fiber:16,vitamins:16,water:64,calories:231},
      effects:{satiety:8,energy:9,mood:10,health:9},
      allergen:"none",desc:"A pickled dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0638",name:"Fermented Dumpling (earthy style)",diet:"filter-feeder",taste:"bitter",price:24,
      nutrition:{protein:27,carbs:16,fat:21,fiber:1,vitamins:46,water:14,calories:353},
      effects:{satiety:11,energy:13,mood:4,health:4},
      allergen:"none",desc:"A fermented dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0639",name:"Smoked Wonton (bright style)",diet:"photosynthetic",taste:"floral",price:18,
      nutrition:{protein:4,carbs:48,fat:25,fiber:14,vitamins:43,water:8,calories:200},
      effects:{satiety:41,energy:-2,mood:1,health:-1},
      allergen:"pollen",desc:"A smoked dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0640",name:"Glazed Bao Bun (sweet style)",diet:"herbivore",taste:"sweet",price:56,
      nutrition:{protein:1,carbs:24,fat:31,fiber:7,vitamins:7,water:86,calories:100},
      effects:{satiety:17,energy:10,mood:14,health:8},
      allergen:"shellfish",desc:"A glazed dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0641",name:"Spiced Scallion Pancake (sour style)",diet:"carnivore",taste:"umami",price:25,
      nutrition:{protein:36,carbs:3,fat:8,fiber:3,vitamins:39,water:14,calories:471},
      effects:{satiety:38,energy:1,mood:1,health:-2},
      allergen:"nuts",desc:"A spiced dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0642",name:"Chilled Turnip Cake (salty style)",diet:"omnivore",taste:"smoky",price:9,
      nutrition:{protein:11,carbs:52,fat:15,fiber:20,vitamins:41,water:31,calories:129},
      effects:{satiety:31,energy:7,mood:1,health:10},
      allergen:"dairy",desc:"A chilled dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0643",name:"Baked Taro Cake (umami style)",diet:"frugivore",taste:"bright",price:3,
      nutrition:{protein:25,carbs:41,fat:10,fiber:0,vitamins:46,water:47,calories:289},
      effects:{satiety:20,energy:-1,mood:4,health:5},
      allergen:"spice",desc:"A baked dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0644",name:"Braised Pineapple Cake (bitter style)",diet:"nectarivore",taste:"salty",price:47,
      nutrition:{protein:35,carbs:39,fat:27,fiber:5,vitamins:25,water:37,calories:399},
      effects:{satiety:23,energy:-2,mood:2,health:-1},
      allergen:"none",desc:"A braised dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0645",name:"Cured Mooncake (spicy style)",diet:"insectivore",taste:"spicy",price:38,
      nutrition:{protein:17,carbs:28,fat:0,fiber:8,vitamins:26,water:0,calories:91},
      effects:{satiety:10,energy:-3,mood:8,health:9},
      allergen:"none",desc:"A cured dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0646",name:"Whipped Tangyuan (smoky style)",diet:"filter-feeder",taste:"earthy",price:21,
      nutrition:{protein:19,carbs:34,fat:20,fiber:10,vitamins:20,water:25,calories:427},
      effects:{satiety:26,energy:10,mood:-3,health:11},
      allergen:"pollen",desc:"A whipped dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0647",name:"Caramelized Shaved Ice (floral style)",diet:"photosynthetic",taste:"sour",price:55,
      nutrition:{protein:28,carbs:7,fat:7,fiber:11,vitamins:43,water:9,calories:210},
      effects:{satiety:28,energy:-1,mood:14,health:-2},
      allergen:"shellfish",desc:"A caramelized dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0648",name:"Herb-crusted Grass Jelly (earthy style)",diet:"herbivore",taste:"bitter",price:50,
      nutrition:{protein:28,carbs:27,fat:13,fiber:11,vitamins:42,water:21,calories:546},
      effects:{satiety:23,energy:-3,mood:8,health:5},
      allergen:"nuts",desc:"A herb-crusted dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0649",name:"Broth-simmered Aiyu Jelly (bright style)",diet:"carnivore",taste:"floral",price:47,
      nutrition:{protein:34,carbs:1,fat:15,fiber:19,vitamins:10,water:21,calories:351},
      effects:{satiety:45,energy:2,mood:0,health:7},
      allergen:"dairy",desc:"A broth-simmered dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0650",name:"Raw Bubble Tea Pudding (sweet style)",diet:"omnivore",taste:"sweet",price:37,
      nutrition:{protein:27,carbs:37,fat:9,fiber:23,vitamins:45,water:35,calories:222},
      effects:{satiety:27,energy:5,mood:3,health:2},
      allergen:"spice",desc:"A raw dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0651",name:"Stone-baked Moonmelon (sour style)",diet:"frugivore",taste:"umami",price:49,
      nutrition:{protein:21,carbs:46,fat:13,fiber:13,vitamins:30,water:59,calories:115},
      effects:{satiety:44,energy:-2,mood:3,health:-2},
      allergen:"none",desc:"A stone-baked dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0652",name:"Wok-tossed Emberpepper (salty style)",diet:"nectarivore",taste:"smoky",price:22,
      nutrition:{protein:38,carbs:20,fat:6,fiber:4,vitamins:20,water:66,calories:414},
      effects:{satiety:42,energy:1,mood:7,health:6},
      allergen:"none",desc:"A wok-tossed dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0653",name:"Steamed Tidekelp (umami style)",diet:"insectivore",taste:"bright",price:25,
      nutrition:{protein:14,carbs:59,fat:28,fiber:7,vitamins:17,water:76,calories:239},
      effects:{satiety:30,energy:5,mood:12,health:9},
      allergen:"pollen",desc:"A steamed dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0654",name:"Grilled Honeycomb (bitter style)",diet:"filter-feeder",taste:"salty",price:17,
      nutrition:{protein:18,carbs:2,fat:24,fiber:20,vitamins:29,water:13,calories:183},
      effects:{satiety:15,energy:2,mood:4,health:-1},
      allergen:"shellfish",desc:"A grilled dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0655",name:"Roasted Starfruit (spicy style)",diet:"photosynthetic",taste:"spicy",price:40,
      nutrition:{protein:29,carbs:51,fat:29,fiber:18,vitamins:29,water:40,calories:135},
      effects:{satiety:41,energy:15,mood:0,health:7},
      allergen:"nuts",desc:"A roasted dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0656",name:"Pickled Mossberry (smoky style)",diet:"herbivore",taste:"earthy",price:49,
      nutrition:{protein:22,carbs:14,fat:3,fiber:5,vitamins:46,water:43,calories:86},
      effects:{satiety:15,energy:11,mood:8,health:5},
      allergen:"dairy",desc:"A pickled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0657",name:"Fermented Golden Yam (floral style)",diet:"carnivore",taste:"sour",price:44,
      nutrition:{protein:2,carbs:29,fat:19,fiber:19,vitamins:27,water:66,calories:383},
      effects:{satiety:10,energy:-4,mood:-2,health:0},
      allergen:"spice",desc:"A fermented dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0658",name:"Smoked Crystal Pear (earthy style)",diet:"omnivore",taste:"bitter",price:56,
      nutrition:{protein:23,carbs:6,fat:10,fiber:6,vitamins:3,water:36,calories:296},
      effects:{satiety:30,energy:2,mood:2,health:0},
      allergen:"none",desc:"A smoked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0659",name:"Glazed Smoked Eel (bright style)",diet:"frugivore",taste:"floral",price:17,
      nutrition:{protein:21,carbs:26,fat:24,fiber:10,vitamins:13,water:37,calories:275},
      effects:{satiety:14,energy:15,mood:12,health:7},
      allergen:"none",desc:"A glazed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0660",name:"Spiced Lotus Seed (sweet style)",diet:"nectarivore",taste:"sweet",price:6,
      nutrition:{protein:30,carbs:53,fat:23,fiber:5,vitamins:30,water:44,calories:153},
      effects:{satiety:40,energy:-3,mood:12,health:7},
      allergen:"pollen",desc:"A spiced dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0661",name:"Chilled Bamboo Shoot (sour style)",diet:"insectivore",taste:"umami",price:59,
      nutrition:{protein:19,carbs:58,fat:5,fiber:12,vitamins:32,water:65,calories:156},
      effects:{satiety:41,energy:2,mood:0,health:10},
      allergen:"shellfish",desc:"A chilled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0662",name:"Baked Cloud Mushroom (salty style)",diet:"filter-feeder",taste:"smoky",price:42,
      nutrition:{protein:20,carbs:39,fat:27,fiber:20,vitamins:23,water:14,calories:148},
      effects:{satiety:27,energy:-1,mood:4,health:2},
      allergen:"nuts",desc:"A baked dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0663",name:"Braised Salt Plum (umami style)",diet:"photosynthetic",taste:"bright",price:42,
      nutrition:{protein:37,carbs:17,fat:0,fiber:13,vitamins:22,water:83,calories:455},
      effects:{satiety:30,energy:9,mood:3,health:2},
      allergen:"dairy",desc:"A braised dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0664",name:"Cured Firefly Fig (bitter style)",diet:"herbivore",taste:"salty",price:28,
      nutrition:{protein:6,carbs:39,fat:7,fiber:13,vitamins:37,water:2,calories:194},
      effects:{satiety:24,energy:-3,mood:7,health:5},
      allergen:"spice",desc:"A cured dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0665",name:"Whipped Frost Grape (spicy style)",diet:"carnivore",taste:"spicy",price:50,
      nutrition:{protein:30,carbs:56,fat:32,fiber:9,vitamins:31,water:76,calories:426},
      effects:{satiety:45,energy:8,mood:2,health:4},
      allergen:"none",desc:"A whipped dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0666",name:"Caramelized Amber Nut (smoky style)",diet:"omnivore",taste:"earthy",price:14,
      nutrition:{protein:23,carbs:35,fat:23,fiber:16,vitamins:47,water:46,calories:155},
      effects:{satiety:45,energy:13,mood:13,health:-1},
      allergen:"none",desc:"A caramelized dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0667",name:"Herb-crusted Coral Shrimp (floral style)",diet:"frugivore",taste:"sour",price:53,
      nutrition:{protein:24,carbs:52,fat:15,fiber:13,vitamins:32,water:52,calories:68},
      effects:{satiety:8,energy:7,mood:3,health:-1},
      allergen:"pollen",desc:"A herb-crusted dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0668",name:"Broth-simmered Pine Pollen Cake (earthy style)",diet:"nectarivore",taste:"bitter",price:18,
      nutrition:{protein:8,carbs:42,fat:18,fiber:4,vitamins:44,water:18,calories:459},
      effects:{satiety:16,energy:10,mood:-3,health:11},
      allergen:"shellfish",desc:"A broth-simmered dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0669",name:"Raw River Trout (bright style)",diet:"insectivore",taste:"floral",price:53,
      nutrition:{protein:34,carbs:25,fat:4,fiber:11,vitamins:1,water:52,calories:45},
      effects:{satiety:39,energy:4,mood:3,health:6},
      allergen:"nuts",desc:"A raw dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0670",name:"Sun-dried Sun-Dried Tomato (sweet style)",diet:"filter-feeder",taste:"sweet",price:26,
      nutrition:{protein:36,carbs:57,fat:17,fiber:1,vitamins:8,water:67,calories:237},
      effects:{satiety:19,energy:11,mood:8,health:6},
      allergen:"dairy",desc:"A sun-dried dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0671",name:"Stone-baked Velvet Bean (sour style)",diet:"photosynthetic",taste:"umami",price:40,
      nutrition:{protein:32,carbs:28,fat:9,fiber:22,vitamins:48,water:58,calories:141},
      effects:{satiety:8,energy:5,mood:1,health:10},
      allergen:"spice",desc:"A stone-baked dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0672",name:"Wok-tossed Spice Bark (salty style)",diet:"herbivore",taste:"smoky",price:42,
      nutrition:{protein:34,carbs:59,fat:11,fiber:6,vitamins:36,water:21,calories:350},
      effects:{satiety:43,energy:4,mood:1,health:5},
      allergen:"none",desc:"A wok-tossed dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0673",name:"Steamed Pearl Barley (umami style)",diet:"carnivore",taste:"bright",price:49,
      nutrition:{protein:24,carbs:43,fat:15,fiber:3,vitamins:41,water:76,calories:457},
      effects:{satiety:40,energy:1,mood:8,health:4},
      allergen:"none",desc:"A steamed dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0674",name:"Grilled Wild Garlic (bitter style)",diet:"omnivore",taste:"salty",price:38,
      nutrition:{protein:18,carbs:29,fat:12,fiber:22,vitamins:10,water:75,calories:178},
      effects:{satiety:12,energy:7,mood:-3,health:1},
      allergen:"pollen",desc:"A grilled dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0675",name:"Roasted Saffron Rice (spicy style)",diet:"frugivore",taste:"spicy",price:57,
      nutrition:{protein:15,carbs:32,fat:16,fiber:9,vitamins:49,water:8,calories:118},
      effects:{satiety:28,energy:5,mood:-2,health:3},
      allergen:"shellfish",desc:"A roasted dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0676",name:"Pickled Coconut Heart (smoky style)",diet:"nectarivore",taste:"earthy",price:28,
      nutrition:{protein:39,carbs:51,fat:10,fiber:18,vitamins:13,water:46,calories:317},
      effects:{satiety:26,energy:16,mood:-2,health:4},
      allergen:"nuts",desc:"A pickled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0677",name:"Fermented Tamarind Pod (floral style)",diet:"insectivore",taste:"sour",price:21,
      nutrition:{protein:24,carbs:10,fat:34,fiber:0,vitamins:28,water:21,calories:409},
      effects:{satiety:14,energy:6,mood:8,health:1},
      allergen:"dairy",desc:"A fermented dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0678",name:"Smoked Quince (earthy style)",diet:"filter-feeder",taste:"bitter",price:16,
      nutrition:{protein:7,carbs:15,fat:21,fiber:18,vitamins:32,water:2,calories:413},
      effects:{satiety:18,energy:7,mood:10,health:6},
      allergen:"spice",desc:"A smoked dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0679",name:"Glazed Persimmon (bright style)",diet:"photosynthetic",taste:"floral",price:42,
      nutrition:{protein:13,carbs:24,fat:7,fiber:23,vitamins:3,water:62,calories:151},
      effects:{satiety:19,energy:9,mood:2,health:-2},
      allergen:"none",desc:"A glazed dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0680",name:"Spiced Jujube (sweet style)",diet:"herbivore",taste:"sweet",price:37,
      nutrition:{protein:16,carbs:32,fat:34,fiber:19,vitamins:11,water:41,calories:320},
      effects:{satiety:31,energy:3,mood:5,health:2},
      allergen:"none",desc:"A spiced dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0681",name:"Chilled Goji Cluster (sour style)",diet:"carnivore",taste:"umami",price:31,
      nutrition:{protein:22,carbs:57,fat:14,fiber:15,vitamins:12,water:16,calories:49},
      effects:{satiety:19,energy:6,mood:0,health:9},
      allergen:"pollen",desc:"A chilled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0682",name:"Baked Sesame Crisp (salty style)",diet:"omnivore",taste:"smoky",price:39,
      nutrition:{protein:29,carbs:26,fat:4,fiber:20,vitamins:42,water:63,calories:483},
      effects:{satiety:13,energy:-3,mood:3,health:4},
      allergen:"shellfish",desc:"A baked dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0683",name:"Braised Miso Broth (umami style)",diet:"frugivore",taste:"bright",price:42,
      nutrition:{protein:37,carbs:7,fat:9,fiber:16,vitamins:5,water:6,calories:307},
      effects:{satiety:29,energy:0,mood:2,health:1},
      allergen:"nuts",desc:"A braised dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0684",name:"Cured Sea Grape (bitter style)",diet:"nectarivore",taste:"salty",price:60,
      nutrition:{protein:9,carbs:31,fat:13,fiber:17,vitamins:39,water:47,calories:239},
      effects:{satiety:8,energy:9,mood:7,health:2},
      allergen:"dairy",desc:"A cured dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0685",name:"Whipped Dragonfruit (spicy style)",diet:"insectivore",taste:"spicy",price:13,
      nutrition:{protein:10,carbs:10,fat:2,fiber:13,vitamins:43,water:62,calories:452},
      effects:{satiety:26,energy:-4,mood:7,health:-1},
      allergen:"spice",desc:"A whipped dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0686",name:"Caramelized Lychee (smoky style)",diet:"filter-feeder",taste:"earthy",price:31,
      nutrition:{protein:30,carbs:34,fat:15,fiber:17,vitamins:32,water:80,calories:478},
      effects:{satiety:16,energy:10,mood:8,health:10},
      allergen:"none",desc:"A caramelized dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0687",name:"Herb-crusted Rambutan (floral style)",diet:"photosynthetic",taste:"sour",price:60,
      nutrition:{protein:39,carbs:55,fat:24,fiber:18,vitamins:27,water:32,calories:47},
      effects:{satiety:10,energy:17,mood:14,health:2},
      allergen:"none",desc:"A herb-crusted dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0688",name:"Broth-simmered Mangosteen (earthy style)",diet:"herbivore",taste:"bitter",price:48,
      nutrition:{protein:14,carbs:6,fat:33,fiber:24,vitamins:45,water:44,calories:518},
      effects:{satiety:23,energy:3,mood:7,health:3},
      allergen:"pollen",desc:"A broth-simmered dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0689",name:"Raw Durian Custard (bright style)",diet:"carnivore",taste:"floral",price:36,
      nutrition:{protein:37,carbs:15,fat:29,fiber:22,vitamins:45,water:41,calories:65},
      effects:{satiety:19,energy:11,mood:11,health:4},
      allergen:"shellfish",desc:"A raw dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0690",name:"Sun-dried Jackfruit (sweet style)",diet:"omnivore",taste:"sweet",price:53,
      nutrition:{protein:5,carbs:23,fat:31,fiber:24,vitamins:40,water:20,calories:499},
      effects:{satiety:44,energy:-3,mood:-1,health:10},
      allergen:"nuts",desc:"A sun-dried dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0691",name:"Stone-baked Breadfruit (sour style)",diet:"frugivore",taste:"umami",price:28,
      nutrition:{protein:6,carbs:5,fat:15,fiber:4,vitamins:42,water:54,calories:174},
      effects:{satiety:17,energy:13,mood:13,health:5},
      allergen:"dairy",desc:"A stone-baked dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0692",name:"Wok-tossed Taro Root (salty style)",diet:"nectarivore",taste:"smoky",price:36,
      nutrition:{protein:33,carbs:20,fat:19,fiber:24,vitamins:31,water:62,calories:173},
      effects:{satiety:25,energy:14,mood:13,health:7},
      allergen:"spice",desc:"A wok-tossed dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0693",name:"Steamed Cassava (umami style)",diet:"insectivore",taste:"bright",price:7,
      nutrition:{protein:15,carbs:1,fat:25,fiber:16,vitamins:1,water:10,calories:94},
      effects:{satiety:32,energy:17,mood:9,health:-1},
      allergen:"none",desc:"A steamed dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0694",name:"Grilled Plantain (bitter style)",diet:"filter-feeder",taste:"salty",price:14,
      nutrition:{protein:11,carbs:52,fat:14,fiber:7,vitamins:16,water:43,calories:184},
      effects:{satiety:25,energy:16,mood:1,health:6},
      allergen:"none",desc:"A grilled dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0695",name:"Roasted Okra (spicy style)",diet:"photosynthetic",taste:"spicy",price:58,
      nutrition:{protein:21,carbs:15,fat:8,fiber:17,vitamins:49,water:19,calories:237},
      effects:{satiety:40,energy:-4,mood:9,health:0},
      allergen:"pollen",desc:"A roasted dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0696",name:"Pickled Eggplant (smoky style)",diet:"herbivore",taste:"earthy",price:32,
      nutrition:{protein:22,carbs:58,fat:16,fiber:8,vitamins:27,water:0,calories:94},
      effects:{satiety:19,energy:-1,mood:9,health:0},
      allergen:"shellfish",desc:"A pickled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0697",name:"Fermented Bittermelon (floral style)",diet:"carnivore",taste:"sour",price:40,
      nutrition:{protein:36,carbs:42,fat:30,fiber:4,vitamins:31,water:70,calories:421},
      effects:{satiety:34,energy:-4,mood:0,health:11},
      allergen:"nuts",desc:"A fermented dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0698",name:"Smoked Winter Melon (earthy style)",diet:"omnivore",taste:"bitter",price:23,
      nutrition:{protein:30,carbs:0,fat:6,fiber:12,vitamins:29,water:14,calories:221},
      effects:{satiety:9,energy:0,mood:3,health:3},
      allergen:"dairy",desc:"A smoked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0699",name:"Glazed Daikon (bright style)",diet:"frugivore",taste:"floral",price:58,
      nutrition:{protein:11,carbs:58,fat:24,fiber:20,vitamins:29,water:86,calories:244},
      effects:{satiety:44,energy:4,mood:11,health:10},
      allergen:"spice",desc:"A glazed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0700",name:"Spiced Burdock (sweet style)",diet:"nectarivore",taste:"sweet",price:42,
      nutrition:{protein:17,carbs:3,fat:10,fiber:2,vitamins:17,water:2,calories:411},
      effects:{satiety:33,energy:16,mood:2,health:2},
      allergen:"none",desc:"A spiced dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0701",name:"Chilled Lotus Root (sour style)",diet:"insectivore",taste:"umami",price:47,
      nutrition:{protein:19,carbs:55,fat:20,fiber:19,vitamins:37,water:36,calories:362},
      effects:{satiety:19,energy:-3,mood:-1,health:4},
      allergen:"none",desc:"A chilled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0702",name:"Baked Water Chestnut (salty style)",diet:"filter-feeder",taste:"smoky",price:47,
      nutrition:{protein:1,carbs:21,fat:3,fiber:20,vitamins:49,water:51,calories:249},
      effects:{satiety:17,energy:8,mood:10,health:7},
      allergen:"pollen",desc:"A baked dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0703",name:"Braised Edamame (umami style)",diet:"photosynthetic",taste:"bright",price:17,
      nutrition:{protein:36,carbs:43,fat:14,fiber:20,vitamins:0,water:60,calories:467},
      effects:{satiety:13,energy:8,mood:13,health:6},
      allergen:"shellfish",desc:"A braised dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0704",name:"Cured Tofu Skin (bitter style)",diet:"herbivore",taste:"salty",price:6,
      nutrition:{protein:2,carbs:15,fat:34,fiber:12,vitamins:23,water:18,calories:99},
      effects:{satiety:10,energy:0,mood:6,health:3},
      allergen:"nuts",desc:"A cured dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0705",name:"Whipped Tempeh (spicy style)",diet:"carnivore",taste:"spicy",price:29,
      nutrition:{protein:16,carbs:37,fat:3,fiber:3,vitamins:42,water:40,calories:196},
      effects:{satiety:37,energy:9,mood:1,health:11},
      allergen:"dairy",desc:"A whipped dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0706",name:"Caramelized Natto (smoky style)",diet:"omnivore",taste:"earthy",price:5,
      nutrition:{protein:36,carbs:23,fat:20,fiber:19,vitamins:2,water:22,calories:468},
      effects:{satiety:17,energy:4,mood:-1,health:10},
      allergen:"spice",desc:"A caramelized dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0707",name:"Herb-crusted Kimchi Leaf (floral style)",diet:"frugivore",taste:"sour",price:62,
      nutrition:{protein:32,carbs:50,fat:14,fiber:9,vitamins:36,water:35,calories:139},
      effects:{satiety:8,energy:15,mood:5,health:-2},
      allergen:"none",desc:"A herb-crusted dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0708",name:"Broth-simmered Pickled Radish (earthy style)",diet:"nectarivore",taste:"bitter",price:61,
      nutrition:{protein:1,carbs:45,fat:1,fiber:24,vitamins:9,water:28,calories:258},
      effects:{satiety:9,energy:2,mood:13,health:1},
      allergen:"none",desc:"A broth-simmered dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0709",name:"Raw Fermented Bean Curd (bright style)",diet:"insectivore",taste:"floral",price:46,
      nutrition:{protein:37,carbs:55,fat:22,fiber:17,vitamins:43,water:48,calories:367},
      effects:{satiety:41,energy:-4,mood:2,health:6},
      allergen:"pollen",desc:"A raw dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0710",name:"Sun-dried Tea Egg (sweet style)",diet:"filter-feeder",taste:"sweet",price:29,
      nutrition:{protein:23,carbs:52,fat:2,fiber:9,vitamins:44,water:48,calories:249},
      effects:{satiety:40,energy:-4,mood:8,health:8},
      allergen:"shellfish",desc:"A sun-dried dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0711",name:"Stone-baked Century Egg (sour style)",diet:"photosynthetic",taste:"umami",price:12,
      nutrition:{protein:8,carbs:58,fat:25,fiber:0,vitamins:16,water:33,calories:332},
      effects:{satiety:12,energy:-2,mood:1,health:7},
      allergen:"nuts",desc:"A stone-baked dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0712",name:"Wok-tossed Salted Duck Egg (salty style)",diet:"herbivore",taste:"smoky",price:50,
      nutrition:{protein:36,carbs:52,fat:21,fiber:7,vitamins:19,water:58,calories:404},
      effects:{satiety:26,energy:-2,mood:2,health:3},
      allergen:"dairy",desc:"A wok-tossed dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0713",name:"Steamed Quail Egg (umami style)",diet:"carnivore",taste:"bright",price:7,
      nutrition:{protein:26,carbs:31,fat:3,fiber:22,vitamins:12,water:27,calories:149},
      effects:{satiety:20,energy:4,mood:3,health:-2},
      allergen:"spice",desc:"A steamed dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0714",name:"Grilled Salmon Roe (bitter style)",diet:"omnivore",taste:"salty",price:3,
      nutrition:{protein:0,carbs:53,fat:14,fiber:18,vitamins:27,water:46,calories:352},
      effects:{satiety:40,energy:5,mood:14,health:-2},
      allergen:"none",desc:"A grilled dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0715",name:"Roasted Sea Urchin (spicy style)",diet:"frugivore",taste:"spicy",price:54,
      nutrition:{protein:32,carbs:53,fat:22,fiber:24,vitamins:16,water:2,calories:170},
      effects:{satiety:45,energy:-3,mood:5,health:1},
      allergen:"none",desc:"A roasted dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0716",name:"Pickled Oyster (smoky style)",diet:"nectarivore",taste:"earthy",price:59,
      nutrition:{protein:1,carbs:16,fat:3,fiber:5,vitamins:36,water:30,calories:213},
      effects:{satiety:30,energy:9,mood:10,health:-1},
      allergen:"pollen",desc:"A pickled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0717",name:"Fermented Scallop (floral style)",diet:"insectivore",taste:"sour",price:8,
      nutrition:{protein:5,carbs:33,fat:2,fiber:21,vitamins:4,water:46,calories:261},
      effects:{satiety:15,energy:5,mood:6,health:0},
      allergen:"shellfish",desc:"A fermented dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0718",name:"Smoked Abalone (earthy style)",diet:"filter-feeder",taste:"bitter",price:13,
      nutrition:{protein:16,carbs:11,fat:4,fiber:21,vitamins:22,water:47,calories:118},
      effects:{satiety:40,energy:6,mood:-3,health:9},
      allergen:"nuts",desc:"A smoked dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0719",name:"Glazed Geoduck (bright style)",diet:"photosynthetic",taste:"floral",price:6,
      nutrition:{protein:9,carbs:39,fat:17,fiber:10,vitamins:23,water:69,calories:213},
      effects:{satiety:18,energy:4,mood:10,health:11},
      allergen:"dairy",desc:"A glazed dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0720",name:"Spiced Razor Clam (sweet style)",diet:"herbivore",taste:"sweet",price:43,
      nutrition:{protein:39,carbs:22,fat:5,fiber:22,vitamins:22,water:79,calories:161},
      effects:{satiety:43,energy:8,mood:0,health:7},
      allergen:"spice",desc:"A spiced dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0721",name:"Chilled Mussel (sour style)",diet:"carnivore",taste:"umami",price:36,
      nutrition:{protein:24,carbs:59,fat:16,fiber:23,vitamins:45,water:52,calories:378},
      effects:{satiety:8,energy:10,mood:12,health:9},
      allergen:"none",desc:"A chilled dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0722",name:"Baked Squid Ink Noodle (salty style)",diet:"omnivore",taste:"smoky",price:27,
      nutrition:{protein:31,carbs:52,fat:19,fiber:22,vitamins:16,water:35,calories:515},
      effects:{satiety:23,energy:3,mood:4,health:11},
      allergen:"none",desc:"A baked dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0723",name:"Braised Octopus Arm (umami style)",diet:"frugivore",taste:"bright",price:53,
      nutrition:{protein:12,carbs:5,fat:16,fiber:16,vitamins:44,water:50,calories:382},
      effects:{satiety:13,energy:14,mood:12,health:11},
      allergen:"pollen",desc:"A braised dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0724",name:"Cured Crab Roe (bitter style)",diet:"nectarivore",taste:"salty",price:55,
      nutrition:{protein:23,carbs:36,fat:14,fiber:7,vitamins:9,water:12,calories:77},
      effects:{satiety:8,energy:14,mood:13,health:6},
      allergen:"shellfish",desc:"A cured dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0725",name:"Whipped Lobster Tail (spicy style)",diet:"insectivore",taste:"spicy",price:34,
      nutrition:{protein:37,carbs:8,fat:3,fiber:15,vitamins:13,water:81,calories:46},
      effects:{satiety:39,energy:7,mood:0,health:11},
      allergen:"nuts",desc:"A whipped dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0726",name:"Caramelized Shrimp Paste (smoky style)",diet:"filter-feeder",taste:"earthy",price:54,
      nutrition:{protein:17,carbs:19,fat:28,fiber:6,vitamins:15,water:13,calories:402},
      effects:{satiety:43,energy:10,mood:7,health:3},
      allergen:"dairy",desc:"A caramelized dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0727",name:"Herb-crusted Fish Sauce Caramel (floral style)",diet:"photosynthetic",taste:"sour",price:17,
      nutrition:{protein:21,carbs:27,fat:13,fiber:22,vitamins:41,water:22,calories:341},
      effects:{satiety:39,energy:2,mood:-2,health:7},
      allergen:"spice",desc:"A herb-crusted dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0728",name:"Broth-simmered Shrimp Cracker (earthy style)",diet:"herbivore",taste:"bitter",price:60,
      nutrition:{protein:2,carbs:45,fat:9,fiber:19,vitamins:45,water:22,calories:329},
      effects:{satiety:19,energy:0,mood:8,health:7},
      allergen:"none",desc:"A broth-simmered dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0729",name:"Raw Rice Paper Roll (bright style)",diet:"carnivore",taste:"floral",price:6,
      nutrition:{protein:6,carbs:51,fat:22,fiber:9,vitamins:5,water:71,calories:450},
      effects:{satiety:37,energy:15,mood:4,health:11},
      allergen:"none",desc:"A raw dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0730",name:"Sun-dried Spring Roll (sweet style)",diet:"omnivore",taste:"sweet",price:53,
      nutrition:{protein:37,carbs:23,fat:6,fiber:16,vitamins:26,water:68,calories:549},
      effects:{satiety:29,energy:14,mood:2,health:9},
      allergen:"pollen",desc:"A sun-dried dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0731",name:"Stone-baked Dumpling (sour style)",diet:"frugivore",taste:"umami",price:37,
      nutrition:{protein:14,carbs:51,fat:14,fiber:15,vitamins:16,water:32,calories:414},
      effects:{satiety:32,energy:0,mood:3,health:-2},
      allergen:"shellfish",desc:"A stone-baked dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0732",name:"Wok-tossed Wonton (salty style)",diet:"nectarivore",taste:"smoky",price:22,
      nutrition:{protein:18,carbs:14,fat:32,fiber:15,vitamins:31,water:16,calories:291},
      effects:{satiety:25,energy:3,mood:8,health:-1},
      allergen:"nuts",desc:"A wok-tossed dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0733",name:"Steamed Bao Bun (umami style)",diet:"insectivore",taste:"bright",price:43,
      nutrition:{protein:16,carbs:18,fat:33,fiber:9,vitamins:32,water:8,calories:134},
      effects:{satiety:32,energy:0,mood:13,health:5},
      allergen:"dairy",desc:"A steamed dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0734",name:"Grilled Scallion Pancake (bitter style)",diet:"filter-feeder",taste:"salty",price:9,
      nutrition:{protein:22,carbs:17,fat:28,fiber:23,vitamins:4,water:51,calories:255},
      effects:{satiety:36,energy:3,mood:11,health:6},
      allergen:"spice",desc:"A grilled dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0735",name:"Roasted Turnip Cake (spicy style)",diet:"photosynthetic",taste:"spicy",price:27,
      nutrition:{protein:22,carbs:15,fat:5,fiber:5,vitamins:28,water:23,calories:414},
      effects:{satiety:24,energy:11,mood:12,health:5},
      allergen:"none",desc:"A roasted dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0736",name:"Pickled Taro Cake (smoky style)",diet:"herbivore",taste:"earthy",price:41,
      nutrition:{protein:33,carbs:13,fat:23,fiber:15,vitamins:31,water:47,calories:525},
      effects:{satiety:27,energy:-2,mood:0,health:5},
      allergen:"none",desc:"A pickled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0737",name:"Fermented Pineapple Cake (floral style)",diet:"carnivore",taste:"sour",price:3,
      nutrition:{protein:6,carbs:24,fat:7,fiber:4,vitamins:12,water:36,calories:156},
      effects:{satiety:20,energy:1,mood:5,health:8},
      allergen:"pollen",desc:"A fermented dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0738",name:"Smoked Mooncake (earthy style)",diet:"omnivore",taste:"bitter",price:51,
      nutrition:{protein:10,carbs:6,fat:12,fiber:2,vitamins:33,water:36,calories:72},
      effects:{satiety:14,energy:-4,mood:5,health:9},
      allergen:"shellfish",desc:"A smoked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0739",name:"Glazed Tangyuan (bright style)",diet:"frugivore",taste:"floral",price:20,
      nutrition:{protein:15,carbs:36,fat:27,fiber:5,vitamins:11,water:5,calories:199},
      effects:{satiety:32,energy:7,mood:-3,health:7},
      allergen:"nuts",desc:"A glazed dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0740",name:"Spiced Shaved Ice (sweet style)",diet:"nectarivore",taste:"sweet",price:24,
      nutrition:{protein:29,carbs:47,fat:7,fiber:9,vitamins:11,water:7,calories:209},
      effects:{satiety:17,energy:3,mood:9,health:6},
      allergen:"dairy",desc:"A spiced dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0741",name:"Chilled Grass Jelly (sour style)",diet:"insectivore",taste:"umami",price:32,
      nutrition:{protein:18,carbs:28,fat:32,fiber:7,vitamins:29,water:3,calories:425},
      effects:{satiety:29,energy:3,mood:11,health:11},
      allergen:"spice",desc:"A chilled dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0742",name:"Baked Aiyu Jelly (salty style)",diet:"filter-feeder",taste:"smoky",price:53,
      nutrition:{protein:17,carbs:21,fat:9,fiber:8,vitamins:0,water:41,calories:548},
      effects:{satiety:19,energy:8,mood:2,health:-2},
      allergen:"none",desc:"A baked dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0743",name:"Braised Bubble Tea Pudding (umami style)",diet:"photosynthetic",taste:"bright",price:58,
      nutrition:{protein:30,carbs:31,fat:33,fiber:22,vitamins:41,water:15,calories:405},
      effects:{satiety:44,energy:16,mood:8,health:3},
      allergen:"none",desc:"A braised dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0744",name:"Whipped Moonmelon (bitter style)",diet:"herbivore",taste:"salty",price:29,
      nutrition:{protein:30,carbs:59,fat:13,fiber:7,vitamins:24,water:3,calories:457},
      effects:{satiety:25,energy:8,mood:0,health:3},
      allergen:"pollen",desc:"A whipped dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0745",name:"Caramelized Emberpepper (spicy style)",diet:"carnivore",taste:"spicy",price:51,
      nutrition:{protein:30,carbs:30,fat:5,fiber:8,vitamins:12,water:46,calories:232},
      effects:{satiety:33,energy:5,mood:3,health:7},
      allergen:"shellfish",desc:"A caramelized dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0746",name:"Herb-crusted Tidekelp (smoky style)",diet:"omnivore",taste:"earthy",price:47,
      nutrition:{protein:37,carbs:41,fat:13,fiber:5,vitamins:6,water:87,calories:173},
      effects:{satiety:17,energy:-3,mood:11,health:-2},
      allergen:"nuts",desc:"A herb-crusted dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0747",name:"Broth-simmered Honeycomb (floral style)",diet:"frugivore",taste:"sour",price:9,
      nutrition:{protein:34,carbs:18,fat:32,fiber:18,vitamins:9,water:81,calories:76},
      effects:{satiety:43,energy:4,mood:2,health:8},
      allergen:"dairy",desc:"A broth-simmered dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0748",name:"Raw Starfruit (earthy style)",diet:"nectarivore",taste:"bitter",price:48,
      nutrition:{protein:8,carbs:36,fat:3,fiber:9,vitamins:19,water:37,calories:101},
      effects:{satiety:19,energy:1,mood:12,health:7},
      allergen:"spice",desc:"A raw dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0749",name:"Sun-dried Mossberry (bright style)",diet:"insectivore",taste:"floral",price:17,
      nutrition:{protein:39,carbs:34,fat:22,fiber:13,vitamins:6,water:46,calories:223},
      effects:{satiety:37,energy:4,mood:-2,health:1},
      allergen:"none",desc:"A sun-dried dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0750",name:"Stone-baked Golden Yam (sweet style)",diet:"filter-feeder",taste:"sweet",price:41,
      nutrition:{protein:35,carbs:58,fat:25,fiber:19,vitamins:38,water:70,calories:204},
      effects:{satiety:19,energy:-3,mood:-2,health:9},
      allergen:"none",desc:"A stone-baked dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0751",name:"Wok-tossed Crystal Pear (sour style)",diet:"photosynthetic",taste:"umami",price:43,
      nutrition:{protein:15,carbs:29,fat:20,fiber:21,vitamins:22,water:31,calories:46},
      effects:{satiety:41,energy:10,mood:14,health:2},
      allergen:"pollen",desc:"A wok-tossed dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0752",name:"Steamed Smoked Eel (salty style)",diet:"herbivore",taste:"smoky",price:46,
      nutrition:{protein:23,carbs:43,fat:13,fiber:20,vitamins:32,water:63,calories:411},
      effects:{satiety:39,energy:-1,mood:-3,health:11},
      allergen:"shellfish",desc:"A steamed dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0753",name:"Grilled Lotus Seed (umami style)",diet:"carnivore",taste:"bright",price:6,
      nutrition:{protein:39,carbs:28,fat:5,fiber:8,vitamins:8,water:87,calories:303},
      effects:{satiety:14,energy:8,mood:10,health:11},
      allergen:"nuts",desc:"A grilled dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0754",name:"Roasted Bamboo Shoot (bitter style)",diet:"omnivore",taste:"salty",price:12,
      nutrition:{protein:12,carbs:41,fat:8,fiber:23,vitamins:30,water:46,calories:419},
      effects:{satiety:44,energy:-4,mood:13,health:5},
      allergen:"dairy",desc:"A roasted dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0755",name:"Pickled Cloud Mushroom (spicy style)",diet:"frugivore",taste:"spicy",price:47,
      nutrition:{protein:7,carbs:31,fat:24,fiber:24,vitamins:24,water:59,calories:427},
      effects:{satiety:36,energy:-3,mood:7,health:5},
      allergen:"spice",desc:"A pickled dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0756",name:"Fermented Salt Plum (smoky style)",diet:"nectarivore",taste:"earthy",price:40,
      nutrition:{protein:13,carbs:11,fat:16,fiber:11,vitamins:29,water:86,calories:80},
      effects:{satiety:38,energy:16,mood:9,health:-2},
      allergen:"none",desc:"A fermented dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0757",name:"Smoked Firefly Fig (floral style)",diet:"insectivore",taste:"sour",price:41,
      nutrition:{protein:18,carbs:34,fat:9,fiber:5,vitamins:21,water:64,calories:276},
      effects:{satiety:35,energy:12,mood:7,health:10},
      allergen:"none",desc:"A smoked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0758",name:"Glazed Frost Grape (earthy style)",diet:"filter-feeder",taste:"bitter",price:24,
      nutrition:{protein:19,carbs:44,fat:4,fiber:15,vitamins:22,water:2,calories:178},
      effects:{satiety:9,energy:-4,mood:11,health:7},
      allergen:"pollen",desc:"A glazed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0759",name:"Spiced Amber Nut (bright style)",diet:"photosynthetic",taste:"floral",price:46,
      nutrition:{protein:30,carbs:2,fat:25,fiber:4,vitamins:41,water:49,calories:200},
      effects:{satiety:33,energy:3,mood:10,health:-1},
      allergen:"shellfish",desc:"A spiced dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0760",name:"Chilled Coral Shrimp (sweet style)",diet:"herbivore",taste:"sweet",price:56,
      nutrition:{protein:34,carbs:19,fat:10,fiber:8,vitamins:19,water:68,calories:470},
      effects:{satiety:37,energy:12,mood:9,health:4},
      allergen:"nuts",desc:"A chilled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0761",name:"Baked Pine Pollen Cake (sour style)",diet:"carnivore",taste:"umami",price:43,
      nutrition:{protein:25,carbs:56,fat:23,fiber:10,vitamins:38,water:76,calories:88},
      effects:{satiety:8,energy:9,mood:3,health:10},
      allergen:"dairy",desc:"A baked dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0762",name:"Braised River Trout (salty style)",diet:"omnivore",taste:"smoky",price:48,
      nutrition:{protein:9,carbs:26,fat:30,fiber:11,vitamins:39,water:16,calories:420},
      effects:{satiety:35,energy:15,mood:13,health:4},
      allergen:"spice",desc:"A braised dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0763",name:"Cured Sun-Dried Tomato (umami style)",diet:"frugivore",taste:"bright",price:5,
      nutrition:{protein:29,carbs:54,fat:12,fiber:19,vitamins:2,water:51,calories:65},
      effects:{satiety:25,energy:0,mood:1,health:2},
      allergen:"none",desc:"A cured dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0764",name:"Whipped Velvet Bean (bitter style)",diet:"nectarivore",taste:"salty",price:24,
      nutrition:{protein:30,carbs:17,fat:20,fiber:16,vitamins:5,water:31,calories:531},
      effects:{satiety:14,energy:6,mood:11,health:8},
      allergen:"none",desc:"A whipped dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0765",name:"Caramelized Spice Bark (spicy style)",diet:"insectivore",taste:"spicy",price:51,
      nutrition:{protein:0,carbs:25,fat:4,fiber:23,vitamins:8,water:67,calories:65},
      effects:{satiety:39,energy:15,mood:13,health:5},
      allergen:"pollen",desc:"A caramelized dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0766",name:"Herb-crusted Pearl Barley (smoky style)",diet:"filter-feeder",taste:"earthy",price:31,
      nutrition:{protein:25,carbs:18,fat:26,fiber:9,vitamins:25,water:40,calories:143},
      effects:{satiety:45,energy:5,mood:0,health:6},
      allergen:"shellfish",desc:"A herb-crusted dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0767",name:"Broth-simmered Wild Garlic (floral style)",diet:"photosynthetic",taste:"sour",price:61,
      nutrition:{protein:25,carbs:7,fat:33,fiber:15,vitamins:23,water:40,calories:151},
      effects:{satiety:30,energy:12,mood:6,health:5},
      allergen:"nuts",desc:"A broth-simmered dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0768",name:"Raw Saffron Rice (earthy style)",diet:"herbivore",taste:"bitter",price:7,
      nutrition:{protein:9,carbs:43,fat:23,fiber:11,vitamins:3,water:58,calories:358},
      effects:{satiety:30,energy:-1,mood:-3,health:9},
      allergen:"dairy",desc:"A raw dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0769",name:"Sun-dried Coconut Heart (bright style)",diet:"carnivore",taste:"floral",price:57,
      nutrition:{protein:29,carbs:31,fat:0,fiber:4,vitamins:30,water:22,calories:297},
      effects:{satiety:43,energy:13,mood:8,health:8},
      allergen:"spice",desc:"A sun-dried dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0770",name:"Stone-baked Tamarind Pod (sweet style)",diet:"omnivore",taste:"sweet",price:50,
      nutrition:{protein:22,carbs:47,fat:8,fiber:18,vitamins:36,water:69,calories:263},
      effects:{satiety:38,energy:13,mood:2,health:-1},
      allergen:"none",desc:"A stone-baked dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0771",name:"Wok-tossed Quince (sour style)",diet:"frugivore",taste:"umami",price:4,
      nutrition:{protein:31,carbs:4,fat:14,fiber:10,vitamins:1,water:67,calories:287},
      effects:{satiety:10,energy:17,mood:14,health:0},
      allergen:"none",desc:"A wok-tossed dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0772",name:"Steamed Persimmon (salty style)",diet:"nectarivore",taste:"smoky",price:23,
      nutrition:{protein:18,carbs:42,fat:0,fiber:5,vitamins:31,water:26,calories:484},
      effects:{satiety:29,energy:3,mood:6,health:9},
      allergen:"pollen",desc:"A steamed dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0773",name:"Grilled Jujube (umami style)",diet:"insectivore",taste:"bright",price:43,
      nutrition:{protein:33,carbs:48,fat:20,fiber:13,vitamins:42,water:53,calories:96},
      effects:{satiety:40,energy:-2,mood:-1,health:10},
      allergen:"shellfish",desc:"A grilled dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0774",name:"Roasted Goji Cluster (bitter style)",diet:"filter-feeder",taste:"salty",price:36,
      nutrition:{protein:14,carbs:48,fat:24,fiber:1,vitamins:32,water:21,calories:146},
      effects:{satiety:30,energy:16,mood:-3,health:-1},
      allergen:"nuts",desc:"A roasted dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0775",name:"Pickled Sesame Crisp (spicy style)",diet:"photosynthetic",taste:"spicy",price:16,
      nutrition:{protein:12,carbs:16,fat:31,fiber:9,vitamins:10,water:2,calories:365},
      effects:{satiety:39,energy:17,mood:13,health:8},
      allergen:"dairy",desc:"A pickled dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0776",name:"Fermented Miso Broth (smoky style)",diet:"herbivore",taste:"earthy",price:43,
      nutrition:{protein:9,carbs:48,fat:27,fiber:9,vitamins:24,water:42,calories:44},
      effects:{satiety:16,energy:-2,mood:2,health:2},
      allergen:"spice",desc:"A fermented dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0777",name:"Smoked Sea Grape (floral style)",diet:"carnivore",taste:"sour",price:41,
      nutrition:{protein:0,carbs:0,fat:31,fiber:17,vitamins:14,water:35,calories:345},
      effects:{satiety:12,energy:12,mood:3,health:3},
      allergen:"none",desc:"A smoked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0778",name:"Glazed Dragonfruit (earthy style)",diet:"omnivore",taste:"bitter",price:55,
      nutrition:{protein:31,carbs:16,fat:17,fiber:22,vitamins:30,water:48,calories:372},
      effects:{satiety:19,energy:13,mood:1,health:-1},
      allergen:"none",desc:"A glazed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0779",name:"Spiced Lychee (bright style)",diet:"frugivore",taste:"floral",price:6,
      nutrition:{protein:7,carbs:1,fat:17,fiber:24,vitamins:16,water:76,calories:234},
      effects:{satiety:25,energy:7,mood:14,health:7},
      allergen:"pollen",desc:"A spiced dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0780",name:"Chilled Rambutan (sweet style)",diet:"nectarivore",taste:"sweet",price:23,
      nutrition:{protein:19,carbs:1,fat:5,fiber:20,vitamins:48,water:45,calories:440},
      effects:{satiety:41,energy:-3,mood:14,health:5},
      allergen:"shellfish",desc:"A chilled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0781",name:"Baked Mangosteen (sour style)",diet:"insectivore",taste:"umami",price:51,
      nutrition:{protein:34,carbs:24,fat:15,fiber:22,vitamins:35,water:23,calories:188},
      effects:{satiety:30,energy:-2,mood:5,health:8},
      allergen:"nuts",desc:"A baked dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0782",name:"Braised Durian Custard (salty style)",diet:"filter-feeder",taste:"smoky",price:5,
      nutrition:{protein:24,carbs:1,fat:31,fiber:12,vitamins:14,water:72,calories:477},
      effects:{satiety:26,energy:6,mood:4,health:2},
      allergen:"dairy",desc:"A braised dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0783",name:"Cured Jackfruit (umami style)",diet:"photosynthetic",taste:"bright",price:28,
      nutrition:{protein:25,carbs:49,fat:10,fiber:24,vitamins:42,water:22,calories:89},
      effects:{satiety:13,energy:17,mood:2,health:-1},
      allergen:"spice",desc:"A cured dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0784",name:"Whipped Breadfruit (bitter style)",diet:"herbivore",taste:"salty",price:42,
      nutrition:{protein:0,carbs:53,fat:10,fiber:14,vitamins:9,water:9,calories:66},
      effects:{satiety:27,energy:11,mood:-1,health:6},
      allergen:"none",desc:"A whipped dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0785",name:"Caramelized Taro Root (spicy style)",diet:"carnivore",taste:"spicy",price:20,
      nutrition:{protein:2,carbs:17,fat:26,fiber:19,vitamins:43,water:13,calories:374},
      effects:{satiety:14,energy:5,mood:-2,health:3},
      allergen:"none",desc:"A caramelized dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0786",name:"Herb-crusted Cassava (smoky style)",diet:"omnivore",taste:"earthy",price:44,
      nutrition:{protein:17,carbs:24,fat:6,fiber:24,vitamins:0,water:11,calories:188},
      effects:{satiety:12,energy:6,mood:11,health:-2},
      allergen:"pollen",desc:"A herb-crusted dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0787",name:"Broth-simmered Plantain (floral style)",diet:"frugivore",taste:"sour",price:43,
      nutrition:{protein:0,carbs:27,fat:20,fiber:2,vitamins:2,water:19,calories:342},
      effects:{satiety:22,energy:5,mood:8,health:10},
      allergen:"shellfish",desc:"A broth-simmered dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0788",name:"Raw Okra (earthy style)",diet:"nectarivore",taste:"bitter",price:46,
      nutrition:{protein:1,carbs:11,fat:6,fiber:24,vitamins:12,water:57,calories:225},
      effects:{satiety:43,energy:3,mood:5,health:-2},
      allergen:"nuts",desc:"A raw dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0789",name:"Sun-dried Eggplant (bright style)",diet:"insectivore",taste:"floral",price:43,
      nutrition:{protein:22,carbs:25,fat:17,fiber:5,vitamins:12,water:82,calories:132},
      effects:{satiety:37,energy:17,mood:2,health:2},
      allergen:"dairy",desc:"A sun-dried dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0790",name:"Stone-baked Bittermelon (sweet style)",diet:"filter-feeder",taste:"sweet",price:3,
      nutrition:{protein:9,carbs:31,fat:19,fiber:3,vitamins:1,water:38,calories:308},
      effects:{satiety:39,energy:13,mood:3,health:11},
      allergen:"spice",desc:"A stone-baked dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0791",name:"Wok-tossed Winter Melon (sour style)",diet:"photosynthetic",taste:"umami",price:49,
      nutrition:{protein:20,carbs:14,fat:23,fiber:19,vitamins:36,water:58,calories:530},
      effects:{satiety:26,energy:6,mood:0,health:11},
      allergen:"none",desc:"A wok-tossed dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0792",name:"Steamed Daikon (salty style)",diet:"herbivore",taste:"smoky",price:34,
      nutrition:{protein:33,carbs:54,fat:30,fiber:14,vitamins:33,water:71,calories:242},
      effects:{satiety:42,energy:-3,mood:14,health:5},
      allergen:"none",desc:"A steamed dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0793",name:"Grilled Burdock (umami style)",diet:"carnivore",taste:"bright",price:28,
      nutrition:{protein:0,carbs:26,fat:18,fiber:16,vitamins:24,water:57,calories:281},
      effects:{satiety:33,energy:9,mood:12,health:11},
      allergen:"pollen",desc:"A grilled dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0794",name:"Roasted Lotus Root (bitter style)",diet:"omnivore",taste:"salty",price:59,
      nutrition:{protein:17,carbs:5,fat:18,fiber:2,vitamins:35,water:44,calories:77},
      effects:{satiety:9,energy:-3,mood:12,health:0},
      allergen:"shellfish",desc:"A roasted dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0795",name:"Pickled Water Chestnut (spicy style)",diet:"frugivore",taste:"spicy",price:46,
      nutrition:{protein:11,carbs:20,fat:18,fiber:5,vitamins:13,water:49,calories:54},
      effects:{satiety:43,energy:17,mood:8,health:1},
      allergen:"nuts",desc:"A pickled dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0796",name:"Fermented Edamame (smoky style)",diet:"nectarivore",taste:"earthy",price:39,
      nutrition:{protein:19,carbs:34,fat:13,fiber:4,vitamins:23,water:22,calories:435},
      effects:{satiety:22,energy:11,mood:-2,health:10},
      allergen:"dairy",desc:"A fermented dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0797",name:"Smoked Tofu Skin (floral style)",diet:"insectivore",taste:"sour",price:27,
      nutrition:{protein:32,carbs:32,fat:32,fiber:13,vitamins:49,water:63,calories:499},
      effects:{satiety:10,energy:1,mood:11,health:10},
      allergen:"spice",desc:"A smoked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0798",name:"Glazed Tempeh (earthy style)",diet:"filter-feeder",taste:"bitter",price:61,
      nutrition:{protein:22,carbs:8,fat:27,fiber:2,vitamins:2,water:21,calories:355},
      effects:{satiety:27,energy:9,mood:-3,health:10},
      allergen:"none",desc:"A glazed dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0799",name:"Spiced Natto (bright style)",diet:"photosynthetic",taste:"floral",price:8,
      nutrition:{protein:32,carbs:11,fat:6,fiber:22,vitamins:14,water:22,calories:123},
      effects:{satiety:8,energy:4,mood:6,health:0},
      allergen:"none",desc:"A spiced dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0800",name:"Chilled Kimchi Leaf (sweet style)",diet:"herbivore",taste:"sweet",price:4,
      nutrition:{protein:16,carbs:25,fat:28,fiber:13,vitamins:36,water:19,calories:84},
      effects:{satiety:32,energy:8,mood:11,health:-2},
      allergen:"pollen",desc:"A chilled dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0801",name:"Baked Pickled Radish (sour style)",diet:"carnivore",taste:"umami",price:62,
      nutrition:{protein:20,carbs:46,fat:34,fiber:19,vitamins:25,water:10,calories:57},
      effects:{satiety:34,energy:12,mood:10,health:9},
      allergen:"shellfish",desc:"A baked dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0802",name:"Braised Fermented Bean Curd (salty style)",diet:"omnivore",taste:"smoky",price:48,
      nutrition:{protein:0,carbs:56,fat:18,fiber:1,vitamins:21,water:38,calories:435},
      effects:{satiety:28,energy:2,mood:0,health:1},
      allergen:"nuts",desc:"A braised dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0803",name:"Cured Tea Egg (umami style)",diet:"frugivore",taste:"bright",price:10,
      nutrition:{protein:18,carbs:13,fat:16,fiber:21,vitamins:39,water:9,calories:330},
      effects:{satiety:38,energy:0,mood:4,health:4},
      allergen:"dairy",desc:"A cured dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0804",name:"Whipped Century Egg (bitter style)",diet:"nectarivore",taste:"salty",price:45,
      nutrition:{protein:19,carbs:36,fat:30,fiber:16,vitamins:12,water:51,calories:422},
      effects:{satiety:10,energy:-3,mood:11,health:0},
      allergen:"spice",desc:"A whipped dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0805",name:"Caramelized Salted Duck Egg (spicy style)",diet:"insectivore",taste:"spicy",price:41,
      nutrition:{protein:1,carbs:8,fat:32,fiber:2,vitamins:12,water:88,calories:48},
      effects:{satiety:18,energy:-1,mood:10,health:10},
      allergen:"none",desc:"A caramelized dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0806",name:"Herb-crusted Quail Egg (smoky style)",diet:"filter-feeder",taste:"earthy",price:60,
      nutrition:{protein:10,carbs:47,fat:10,fiber:6,vitamins:29,water:50,calories:437},
      effects:{satiety:45,energy:10,mood:13,health:5},
      allergen:"none",desc:"A herb-crusted dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0807",name:"Broth-simmered Salmon Roe (floral style)",diet:"photosynthetic",taste:"sour",price:18,
      nutrition:{protein:12,carbs:1,fat:16,fiber:22,vitamins:24,water:5,calories:489},
      effects:{satiety:19,energy:16,mood:2,health:8},
      allergen:"pollen",desc:"A broth-simmered dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0808",name:"Raw Sea Urchin (earthy style)",diet:"herbivore",taste:"bitter",price:24,
      nutrition:{protein:22,carbs:56,fat:13,fiber:8,vitamins:38,water:28,calories:249},
      effects:{satiety:10,energy:10,mood:13,health:-2},
      allergen:"shellfish",desc:"A raw dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0809",name:"Sun-dried Oyster (bright style)",diet:"carnivore",taste:"floral",price:49,
      nutrition:{protein:22,carbs:17,fat:22,fiber:11,vitamins:28,water:50,calories:62},
      effects:{satiety:44,energy:9,mood:12,health:3},
      allergen:"nuts",desc:"A sun-dried dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0810",name:"Stone-baked Scallop (sweet style)",diet:"omnivore",taste:"sweet",price:51,
      nutrition:{protein:26,carbs:39,fat:24,fiber:14,vitamins:12,water:28,calories:270},
      effects:{satiety:45,energy:5,mood:13,health:3},
      allergen:"dairy",desc:"A stone-baked dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0811",name:"Wok-tossed Abalone (sour style)",diet:"frugivore",taste:"umami",price:10,
      nutrition:{protein:16,carbs:3,fat:9,fiber:14,vitamins:17,water:37,calories:445},
      effects:{satiety:22,energy:4,mood:-2,health:3},
      allergen:"spice",desc:"A wok-tossed dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0812",name:"Steamed Geoduck (salty style)",diet:"nectarivore",taste:"smoky",price:24,
      nutrition:{protein:2,carbs:39,fat:6,fiber:11,vitamins:13,water:57,calories:485},
      effects:{satiety:30,energy:9,mood:7,health:9},
      allergen:"none",desc:"A steamed dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0813",name:"Grilled Razor Clam (umami style)",diet:"insectivore",taste:"bright",price:25,
      nutrition:{protein:33,carbs:5,fat:14,fiber:9,vitamins:27,water:46,calories:285},
      effects:{satiety:23,energy:11,mood:10,health:1},
      allergen:"none",desc:"A grilled dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0814",name:"Roasted Mussel (bitter style)",diet:"filter-feeder",taste:"salty",price:50,
      nutrition:{protein:22,carbs:51,fat:26,fiber:11,vitamins:4,water:75,calories:538},
      effects:{satiety:40,energy:14,mood:-3,health:2},
      allergen:"pollen",desc:"A roasted dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0815",name:"Pickled Squid Ink Noodle (spicy style)",diet:"photosynthetic",taste:"spicy",price:6,
      nutrition:{protein:21,carbs:17,fat:23,fiber:1,vitamins:18,water:48,calories:311},
      effects:{satiety:9,energy:3,mood:8,health:11},
      allergen:"shellfish",desc:"A pickled dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0816",name:"Fermented Octopus Arm (smoky style)",diet:"herbivore",taste:"earthy",price:62,
      nutrition:{protein:22,carbs:23,fat:6,fiber:19,vitamins:44,water:6,calories:516},
      effects:{satiety:13,energy:7,mood:1,health:0},
      allergen:"nuts",desc:"A fermented dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0817",name:"Smoked Crab Roe (floral style)",diet:"carnivore",taste:"sour",price:3,
      nutrition:{protein:13,carbs:26,fat:6,fiber:3,vitamins:4,water:50,calories:226},
      effects:{satiety:35,energy:13,mood:0,health:7},
      allergen:"dairy",desc:"A smoked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0818",name:"Glazed Lobster Tail (earthy style)",diet:"omnivore",taste:"bitter",price:30,
      nutrition:{protein:24,carbs:17,fat:7,fiber:4,vitamins:48,water:10,calories:499},
      effects:{satiety:43,energy:-1,mood:-2,health:-2},
      allergen:"spice",desc:"A glazed dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0819",name:"Spiced Shrimp Paste (bright style)",diet:"frugivore",taste:"floral",price:13,
      nutrition:{protein:32,carbs:2,fat:19,fiber:12,vitamins:46,water:43,calories:164},
      effects:{satiety:35,energy:12,mood:5,health:2},
      allergen:"none",desc:"A spiced dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0820",name:"Chilled Fish Sauce Caramel (sweet style)",diet:"nectarivore",taste:"sweet",price:30,
      nutrition:{protein:17,carbs:47,fat:4,fiber:13,vitamins:34,water:48,calories:214},
      effects:{satiety:24,energy:-3,mood:11,health:-2},
      allergen:"none",desc:"A chilled dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0821",name:"Baked Shrimp Cracker (sour style)",diet:"insectivore",taste:"umami",price:27,
      nutrition:{protein:38,carbs:9,fat:20,fiber:17,vitamins:29,water:4,calories:301},
      effects:{satiety:38,energy:4,mood:-1,health:-2},
      allergen:"pollen",desc:"A baked dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0822",name:"Braised Rice Paper Roll (salty style)",diet:"filter-feeder",taste:"smoky",price:46,
      nutrition:{protein:1,carbs:26,fat:28,fiber:17,vitamins:23,water:75,calories:394},
      effects:{satiety:38,energy:16,mood:2,health:-2},
      allergen:"shellfish",desc:"A braised dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0823",name:"Cured Spring Roll (umami style)",diet:"photosynthetic",taste:"bright",price:54,
      nutrition:{protein:21,carbs:18,fat:3,fiber:20,vitamins:4,water:18,calories:446},
      effects:{satiety:23,energy:11,mood:3,health:2},
      allergen:"nuts",desc:"A cured dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0824",name:"Whipped Dumpling (bitter style)",diet:"herbivore",taste:"salty",price:56,
      nutrition:{protein:6,carbs:30,fat:4,fiber:17,vitamins:40,water:2,calories:174},
      effects:{satiety:20,energy:15,mood:10,health:10},
      allergen:"dairy",desc:"A whipped dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0825",name:"Caramelized Wonton (spicy style)",diet:"carnivore",taste:"spicy",price:30,
      nutrition:{protein:16,carbs:1,fat:14,fiber:16,vitamins:43,water:10,calories:244},
      effects:{satiety:17,energy:8,mood:5,health:8},
      allergen:"spice",desc:"A caramelized dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0826",name:"Herb-crusted Bao Bun (smoky style)",diet:"omnivore",taste:"earthy",price:53,
      nutrition:{protein:12,carbs:5,fat:6,fiber:13,vitamins:19,water:44,calories:322},
      effects:{satiety:17,energy:-3,mood:-1,health:1},
      allergen:"none",desc:"A herb-crusted dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0827",name:"Broth-simmered Scallion Pancake (floral style)",diet:"frugivore",taste:"sour",price:15,
      nutrition:{protein:13,carbs:45,fat:9,fiber:14,vitamins:14,water:80,calories:232},
      effects:{satiety:44,energy:14,mood:8,health:0},
      allergen:"none",desc:"A broth-simmered dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0828",name:"Raw Turnip Cake (earthy style)",diet:"nectarivore",taste:"bitter",price:29,
      nutrition:{protein:15,carbs:50,fat:5,fiber:6,vitamins:35,water:17,calories:349},
      effects:{satiety:25,energy:13,mood:10,health:4},
      allergen:"pollen",desc:"A raw dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0829",name:"Sun-dried Taro Cake (bright style)",diet:"insectivore",taste:"floral",price:55,
      nutrition:{protein:24,carbs:55,fat:15,fiber:19,vitamins:5,water:52,calories:483},
      effects:{satiety:32,energy:12,mood:10,health:0},
      allergen:"shellfish",desc:"A sun-dried dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0830",name:"Stone-baked Pineapple Cake (sweet style)",diet:"filter-feeder",taste:"sweet",price:32,
      nutrition:{protein:18,carbs:10,fat:15,fiber:5,vitamins:4,water:50,calories:325},
      effects:{satiety:33,energy:-3,mood:0,health:0},
      allergen:"nuts",desc:"A stone-baked dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0831",name:"Wok-tossed Mooncake (sour style)",diet:"photosynthetic",taste:"umami",price:15,
      nutrition:{protein:12,carbs:53,fat:3,fiber:19,vitamins:12,water:70,calories:235},
      effects:{satiety:44,energy:12,mood:10,health:1},
      allergen:"dairy",desc:"A wok-tossed dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0832",name:"Steamed Tangyuan (salty style)",diet:"herbivore",taste:"smoky",price:3,
      nutrition:{protein:34,carbs:43,fat:9,fiber:7,vitamins:29,water:25,calories:176},
      effects:{satiety:27,energy:15,mood:2,health:0},
      allergen:"spice",desc:"A steamed dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0833",name:"Grilled Shaved Ice (umami style)",diet:"carnivore",taste:"bright",price:7,
      nutrition:{protein:29,carbs:6,fat:34,fiber:3,vitamins:39,water:20,calories:543},
      effects:{satiety:30,energy:4,mood:11,health:5},
      allergen:"none",desc:"A grilled dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0834",name:"Roasted Grass Jelly (bitter style)",diet:"omnivore",taste:"salty",price:45,
      nutrition:{protein:31,carbs:21,fat:32,fiber:1,vitamins:14,water:0,calories:114},
      effects:{satiety:35,energy:-1,mood:3,health:6},
      allergen:"none",desc:"A roasted dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0835",name:"Pickled Aiyu Jelly (spicy style)",diet:"frugivore",taste:"spicy",price:41,
      nutrition:{protein:35,carbs:32,fat:22,fiber:18,vitamins:3,water:76,calories:154},
      effects:{satiety:21,energy:6,mood:6,health:4},
      allergen:"pollen",desc:"A pickled dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0836",name:"Fermented Bubble Tea Pudding (smoky style)",diet:"nectarivore",taste:"earthy",price:52,
      nutrition:{protein:37,carbs:15,fat:3,fiber:13,vitamins:13,water:26,calories:79},
      effects:{satiety:15,energy:-1,mood:1,health:1},
      allergen:"shellfish",desc:"A fermented dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0837",name:"Glazed Moonmelon (floral style)",diet:"insectivore",taste:"sour",price:45,
      nutrition:{protein:16,carbs:9,fat:13,fiber:14,vitamins:32,water:13,calories:369},
      effects:{satiety:27,energy:11,mood:13,health:1},
      allergen:"nuts",desc:"A glazed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0838",name:"Spiced Emberpepper (earthy style)",diet:"filter-feeder",taste:"bitter",price:11,
      nutrition:{protein:12,carbs:37,fat:11,fiber:2,vitamins:25,water:37,calories:321},
      effects:{satiety:41,energy:16,mood:14,health:4},
      allergen:"dairy",desc:"A spiced dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0839",name:"Chilled Tidekelp (bright style)",diet:"photosynthetic",taste:"floral",price:45,
      nutrition:{protein:17,carbs:21,fat:23,fiber:24,vitamins:38,water:5,calories:277},
      effects:{satiety:31,energy:-4,mood:8,health:11},
      allergen:"spice",desc:"A chilled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0840",name:"Baked Honeycomb (sweet style)",diet:"herbivore",taste:"sweet",price:49,
      nutrition:{protein:35,carbs:45,fat:9,fiber:3,vitamins:29,water:72,calories:347},
      effects:{satiety:13,energy:11,mood:13,health:8},
      allergen:"none",desc:"A baked dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0841",name:"Braised Starfruit (sour style)",diet:"carnivore",taste:"umami",price:49,
      nutrition:{protein:21,carbs:20,fat:19,fiber:18,vitamins:3,water:83,calories:242},
      effects:{satiety:26,energy:-1,mood:11,health:4},
      allergen:"none",desc:"A braised dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0842",name:"Cured Mossberry (salty style)",diet:"omnivore",taste:"smoky",price:26,
      nutrition:{protein:21,carbs:11,fat:25,fiber:16,vitamins:29,water:6,calories:91},
      effects:{satiety:24,energy:-2,mood:-1,health:7},
      allergen:"pollen",desc:"A cured dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0843",name:"Whipped Golden Yam (umami style)",diet:"frugivore",taste:"bright",price:29,
      nutrition:{protein:24,carbs:26,fat:24,fiber:4,vitamins:19,water:22,calories:78},
      effects:{satiety:9,energy:10,mood:2,health:8},
      allergen:"shellfish",desc:"A whipped dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0844",name:"Caramelized Crystal Pear (bitter style)",diet:"nectarivore",taste:"salty",price:52,
      nutrition:{protein:28,carbs:29,fat:7,fiber:12,vitamins:44,water:35,calories:474},
      effects:{satiety:23,energy:-2,mood:6,health:11},
      allergen:"nuts",desc:"A caramelized dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0845",name:"Herb-crusted Smoked Eel (spicy style)",diet:"insectivore",taste:"spicy",price:22,
      nutrition:{protein:17,carbs:12,fat:34,fiber:0,vitamins:28,water:21,calories:463},
      effects:{satiety:15,energy:-3,mood:1,health:0},
      allergen:"dairy",desc:"A herb-crusted dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0846",name:"Broth-simmered Lotus Seed (smoky style)",diet:"filter-feeder",taste:"earthy",price:6,
      nutrition:{protein:8,carbs:28,fat:14,fiber:7,vitamins:6,water:51,calories:130},
      effects:{satiety:21,energy:3,mood:3,health:7},
      allergen:"spice",desc:"A broth-simmered dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0847",name:"Raw Bamboo Shoot (floral style)",diet:"photosynthetic",taste:"sour",price:26,
      nutrition:{protein:29,carbs:6,fat:4,fiber:3,vitamins:30,water:12,calories:401},
      effects:{satiety:11,energy:1,mood:7,health:7},
      allergen:"none",desc:"A raw dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0848",name:"Sun-dried Cloud Mushroom (earthy style)",diet:"herbivore",taste:"bitter",price:12,
      nutrition:{protein:3,carbs:0,fat:16,fiber:22,vitamins:15,water:44,calories:318},
      effects:{satiety:11,energy:7,mood:11,health:6},
      allergen:"none",desc:"A sun-dried dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0849",name:"Stone-baked Salt Plum (bright style)",diet:"carnivore",taste:"floral",price:41,
      nutrition:{protein:38,carbs:17,fat:5,fiber:9,vitamins:34,water:83,calories:169},
      effects:{satiety:16,energy:16,mood:7,health:0},
      allergen:"pollen",desc:"A stone-baked dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0850",name:"Wok-tossed Firefly Fig (sweet style)",diet:"omnivore",taste:"sweet",price:58,
      nutrition:{protein:1,carbs:30,fat:29,fiber:6,vitamins:37,water:52,calories:533},
      effects:{satiety:37,energy:1,mood:9,health:5},
      allergen:"shellfish",desc:"A wok-tossed dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0851",name:"Steamed Frost Grape (sour style)",diet:"frugivore",taste:"umami",price:60,
      nutrition:{protein:10,carbs:45,fat:10,fiber:4,vitamins:19,water:89,calories:486},
      effects:{satiety:13,energy:11,mood:13,health:9},
      allergen:"nuts",desc:"A steamed dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0852",name:"Grilled Amber Nut (salty style)",diet:"nectarivore",taste:"smoky",price:11,
      nutrition:{protein:15,carbs:19,fat:0,fiber:22,vitamins:45,water:81,calories:117},
      effects:{satiety:25,energy:-2,mood:-2,health:2},
      allergen:"dairy",desc:"A grilled dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0853",name:"Roasted Coral Shrimp (umami style)",diet:"insectivore",taste:"bright",price:43,
      nutrition:{protein:30,carbs:29,fat:29,fiber:12,vitamins:43,water:86,calories:202},
      effects:{satiety:33,energy:15,mood:-2,health:3},
      allergen:"spice",desc:"A roasted dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0854",name:"Pickled Pine Pollen Cake (bitter style)",diet:"filter-feeder",taste:"salty",price:61,
      nutrition:{protein:20,carbs:47,fat:14,fiber:4,vitamins:12,water:86,calories:143},
      effects:{satiety:43,energy:-3,mood:7,health:-1},
      allergen:"none",desc:"A pickled dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0855",name:"Fermented River Trout (spicy style)",diet:"photosynthetic",taste:"spicy",price:24,
      nutrition:{protein:17,carbs:37,fat:20,fiber:9,vitamins:15,water:16,calories:84},
      effects:{satiety:24,energy:3,mood:13,health:7},
      allergen:"none",desc:"A fermented dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0856",name:"Smoked Sun-Dried Tomato (smoky style)",diet:"herbivore",taste:"earthy",price:43,
      nutrition:{protein:24,carbs:44,fat:18,fiber:12,vitamins:12,water:38,calories:549},
      effects:{satiety:25,energy:-3,mood:7,health:8},
      allergen:"pollen",desc:"A smoked dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0857",name:"Glazed Velvet Bean (floral style)",diet:"carnivore",taste:"sour",price:10,
      nutrition:{protein:34,carbs:45,fat:24,fiber:22,vitamins:4,water:0,calories:434},
      effects:{satiety:39,energy:-1,mood:-3,health:3},
      allergen:"shellfish",desc:"A glazed dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0858",name:"Spiced Spice Bark (earthy style)",diet:"omnivore",taste:"bitter",price:22,
      nutrition:{protein:33,carbs:13,fat:31,fiber:9,vitamins:23,water:55,calories:44},
      effects:{satiety:17,energy:1,mood:-3,health:5},
      allergen:"nuts",desc:"A spiced dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0859",name:"Chilled Pearl Barley (bright style)",diet:"frugivore",taste:"floral",price:62,
      nutrition:{protein:2,carbs:15,fat:26,fiber:19,vitamins:31,water:9,calories:243},
      effects:{satiety:45,energy:2,mood:4,health:-1},
      allergen:"dairy",desc:"A chilled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0860",name:"Baked Wild Garlic (sweet style)",diet:"nectarivore",taste:"sweet",price:40,
      nutrition:{protein:19,carbs:29,fat:30,fiber:1,vitamins:31,water:13,calories:289},
      effects:{satiety:38,energy:6,mood:13,health:9},
      allergen:"spice",desc:"A baked dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0861",name:"Braised Saffron Rice (sour style)",diet:"insectivore",taste:"umami",price:17,
      nutrition:{protein:34,carbs:52,fat:2,fiber:19,vitamins:28,water:73,calories:333},
      effects:{satiety:38,energy:12,mood:-1,health:-2},
      allergen:"none",desc:"A braised dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0862",name:"Cured Coconut Heart (salty style)",diet:"filter-feeder",taste:"smoky",price:19,
      nutrition:{protein:6,carbs:45,fat:21,fiber:22,vitamins:12,water:46,calories:337},
      effects:{satiety:27,energy:17,mood:7,health:8},
      allergen:"none",desc:"A cured dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0863",name:"Whipped Tamarind Pod (umami style)",diet:"photosynthetic",taste:"bright",price:47,
      nutrition:{protein:1,carbs:4,fat:30,fiber:14,vitamins:27,water:17,calories:329},
      effects:{satiety:45,energy:0,mood:12,health:11},
      allergen:"pollen",desc:"A whipped dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0864",name:"Caramelized Quince (bitter style)",diet:"herbivore",taste:"salty",price:47,
      nutrition:{protein:12,carbs:35,fat:27,fiber:22,vitamins:28,water:13,calories:462},
      effects:{satiety:11,energy:11,mood:2,health:2},
      allergen:"shellfish",desc:"A caramelized dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0865",name:"Herb-crusted Persimmon (spicy style)",diet:"carnivore",taste:"spicy",price:8,
      nutrition:{protein:34,carbs:19,fat:5,fiber:16,vitamins:44,water:39,calories:76},
      effects:{satiety:14,energy:-4,mood:-3,health:7},
      allergen:"nuts",desc:"A herb-crusted dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0866",name:"Broth-simmered Jujube (smoky style)",diet:"omnivore",taste:"earthy",price:59,
      nutrition:{protein:25,carbs:6,fat:2,fiber:19,vitamins:29,water:49,calories:270},
      effects:{satiety:22,energy:0,mood:0,health:4},
      allergen:"dairy",desc:"A broth-simmered dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0867",name:"Raw Goji Cluster (floral style)",diet:"frugivore",taste:"sour",price:21,
      nutrition:{protein:29,carbs:29,fat:23,fiber:2,vitamins:21,water:15,calories:485},
      effects:{satiety:45,energy:15,mood:14,health:3},
      allergen:"spice",desc:"A raw dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0868",name:"Sun-dried Sesame Crisp (earthy style)",diet:"nectarivore",taste:"bitter",price:24,
      nutrition:{protein:34,carbs:0,fat:9,fiber:0,vitamins:23,water:19,calories:481},
      effects:{satiety:34,energy:-4,mood:14,health:-2},
      allergen:"none",desc:"A sun-dried dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0869",name:"Stone-baked Miso Broth (bright style)",diet:"insectivore",taste:"floral",price:37,
      nutrition:{protein:12,carbs:36,fat:1,fiber:5,vitamins:2,water:47,calories:303},
      effects:{satiety:40,energy:5,mood:14,health:0},
      allergen:"none",desc:"A stone-baked dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0870",name:"Wok-tossed Sea Grape (sweet style)",diet:"filter-feeder",taste:"sweet",price:36,
      nutrition:{protein:17,carbs:14,fat:27,fiber:13,vitamins:27,water:25,calories:301},
      effects:{satiety:22,energy:-4,mood:2,health:-2},
      allergen:"pollen",desc:"A wok-tossed dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0871",name:"Steamed Dragonfruit (sour style)",diet:"photosynthetic",taste:"umami",price:61,
      nutrition:{protein:39,carbs:32,fat:8,fiber:18,vitamins:36,water:79,calories:109},
      effects:{satiety:34,energy:10,mood:-2,health:-1},
      allergen:"shellfish",desc:"A steamed dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0872",name:"Grilled Lychee (salty style)",diet:"herbivore",taste:"smoky",price:58,
      nutrition:{protein:38,carbs:33,fat:23,fiber:2,vitamins:46,water:75,calories:484},
      effects:{satiety:33,energy:-3,mood:4,health:4},
      allergen:"nuts",desc:"A grilled dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0873",name:"Roasted Rambutan (umami style)",diet:"carnivore",taste:"bright",price:20,
      nutrition:{protein:18,carbs:16,fat:33,fiber:4,vitamins:40,water:54,calories:504},
      effects:{satiety:28,energy:16,mood:0,health:8},
      allergen:"dairy",desc:"A roasted dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0874",name:"Pickled Mangosteen (bitter style)",diet:"omnivore",taste:"salty",price:4,
      nutrition:{protein:28,carbs:38,fat:6,fiber:13,vitamins:16,water:58,calories:344},
      effects:{satiety:36,energy:6,mood:6,health:-1},
      allergen:"spice",desc:"A pickled dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0875",name:"Fermented Durian Custard (spicy style)",diet:"frugivore",taste:"spicy",price:8,
      nutrition:{protein:13,carbs:53,fat:26,fiber:10,vitamins:37,water:10,calories:157},
      effects:{satiety:45,energy:-2,mood:-1,health:-2},
      allergen:"none",desc:"A fermented dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0876",name:"Smoked Jackfruit (smoky style)",diet:"nectarivore",taste:"earthy",price:18,
      nutrition:{protein:14,carbs:22,fat:33,fiber:7,vitamins:21,water:59,calories:231},
      effects:{satiety:14,energy:3,mood:13,health:-1},
      allergen:"none",desc:"A smoked dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0877",name:"Glazed Breadfruit (floral style)",diet:"insectivore",taste:"sour",price:59,
      nutrition:{protein:38,carbs:15,fat:0,fiber:23,vitamins:2,water:62,calories:208},
      effects:{satiety:37,energy:2,mood:-1,health:11},
      allergen:"pollen",desc:"A glazed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0878",name:"Spiced Taro Root (earthy style)",diet:"filter-feeder",taste:"bitter",price:41,
      nutrition:{protein:32,carbs:18,fat:2,fiber:10,vitamins:4,water:10,calories:497},
      effects:{satiety:26,energy:8,mood:3,health:5},
      allergen:"shellfish",desc:"A spiced dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0879",name:"Chilled Cassava (bright style)",diet:"photosynthetic",taste:"floral",price:62,
      nutrition:{protein:14,carbs:15,fat:1,fiber:3,vitamins:43,water:58,calories:488},
      effects:{satiety:16,energy:10,mood:2,health:2},
      allergen:"nuts",desc:"A chilled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0880",name:"Baked Plantain (sweet style)",diet:"herbivore",taste:"sweet",price:56,
      nutrition:{protein:26,carbs:12,fat:20,fiber:2,vitamins:14,water:17,calories:526},
      effects:{satiety:24,energy:1,mood:8,health:2},
      allergen:"dairy",desc:"A baked dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0881",name:"Braised Okra (sour style)",diet:"carnivore",taste:"umami",price:25,
      nutrition:{protein:39,carbs:36,fat:19,fiber:16,vitamins:29,water:86,calories:497},
      effects:{satiety:14,energy:6,mood:3,health:0},
      allergen:"spice",desc:"A braised dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0882",name:"Cured Eggplant (salty style)",diet:"omnivore",taste:"smoky",price:17,
      nutrition:{protein:23,carbs:54,fat:9,fiber:16,vitamins:34,water:5,calories:100},
      effects:{satiety:12,energy:15,mood:8,health:11},
      allergen:"none",desc:"A cured dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0883",name:"Whipped Bittermelon (umami style)",diet:"frugivore",taste:"bright",price:52,
      nutrition:{protein:11,carbs:36,fat:26,fiber:2,vitamins:0,water:27,calories:453},
      effects:{satiety:37,energy:2,mood:10,health:8},
      allergen:"none",desc:"A whipped dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0884",name:"Caramelized Winter Melon (bitter style)",diet:"nectarivore",taste:"salty",price:52,
      nutrition:{protein:15,carbs:45,fat:17,fiber:14,vitamins:2,water:31,calories:251},
      effects:{satiety:12,energy:13,mood:2,health:7},
      allergen:"pollen",desc:"A caramelized dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0885",name:"Herb-crusted Daikon (spicy style)",diet:"insectivore",taste:"spicy",price:32,
      nutrition:{protein:19,carbs:35,fat:14,fiber:15,vitamins:0,water:49,calories:87},
      effects:{satiety:11,energy:2,mood:11,health:0},
      allergen:"shellfish",desc:"A herb-crusted dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0886",name:"Broth-simmered Burdock (smoky style)",diet:"filter-feeder",taste:"earthy",price:8,
      nutrition:{protein:26,carbs:32,fat:10,fiber:10,vitamins:10,water:66,calories:235},
      effects:{satiety:44,energy:0,mood:4,health:-2},
      allergen:"nuts",desc:"A broth-simmered dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0887",name:"Raw Lotus Root (floral style)",diet:"photosynthetic",taste:"sour",price:61,
      nutrition:{protein:10,carbs:5,fat:10,fiber:9,vitamins:20,water:44,calories:277},
      effects:{satiety:16,energy:15,mood:0,health:4},
      allergen:"dairy",desc:"A raw dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0888",name:"Sun-dried Water Chestnut (earthy style)",diet:"herbivore",taste:"bitter",price:45,
      nutrition:{protein:11,carbs:8,fat:12,fiber:19,vitamins:8,water:10,calories:314},
      effects:{satiety:22,energy:16,mood:6,health:-2},
      allergen:"spice",desc:"A sun-dried dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0889",name:"Stone-baked Edamame (bright style)",diet:"carnivore",taste:"floral",price:32,
      nutrition:{protein:36,carbs:23,fat:19,fiber:21,vitamins:2,water:37,calories:341},
      effects:{satiety:31,energy:7,mood:-3,health:4},
      allergen:"none",desc:"A stone-baked dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0890",name:"Wok-tossed Tofu Skin (sweet style)",diet:"omnivore",taste:"sweet",price:26,
      nutrition:{protein:19,carbs:12,fat:11,fiber:10,vitamins:9,water:60,calories:467},
      effects:{satiety:41,energy:17,mood:7,health:2},
      allergen:"none",desc:"A wok-tossed dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0891",name:"Steamed Tempeh (sour style)",diet:"frugivore",taste:"umami",price:48,
      nutrition:{protein:27,carbs:51,fat:19,fiber:21,vitamins:21,water:74,calories:186},
      effects:{satiety:10,energy:4,mood:-1,health:3},
      allergen:"pollen",desc:"A steamed dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0892",name:"Grilled Natto (salty style)",diet:"nectarivore",taste:"smoky",price:61,
      nutrition:{protein:3,carbs:32,fat:6,fiber:12,vitamins:6,water:43,calories:108},
      effects:{satiety:21,energy:16,mood:7,health:2},
      allergen:"shellfish",desc:"A grilled dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0893",name:"Roasted Kimchi Leaf (umami style)",diet:"insectivore",taste:"bright",price:35,
      nutrition:{protein:4,carbs:16,fat:5,fiber:13,vitamins:9,water:8,calories:474},
      effects:{satiety:18,energy:11,mood:6,health:11},
      allergen:"nuts",desc:"A roasted dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0894",name:"Pickled Pickled Radish (bitter style)",diet:"filter-feeder",taste:"salty",price:51,
      nutrition:{protein:18,carbs:3,fat:7,fiber:4,vitamins:11,water:37,calories:331},
      effects:{satiety:10,energy:-3,mood:3,health:4},
      allergen:"dairy",desc:"A pickled dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0895",name:"Fermented Fermented Bean Curd (spicy style)",diet:"photosynthetic",taste:"spicy",price:30,
      nutrition:{protein:33,carbs:39,fat:31,fiber:15,vitamins:5,water:18,calories:516},
      effects:{satiety:27,energy:6,mood:8,health:5},
      allergen:"spice",desc:"A fermented dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0896",name:"Smoked Tea Egg (smoky style)",diet:"herbivore",taste:"earthy",price:37,
      nutrition:{protein:1,carbs:19,fat:33,fiber:17,vitamins:1,water:24,calories:449},
      effects:{satiety:32,energy:-1,mood:8,health:1},
      allergen:"none",desc:"A smoked dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0897",name:"Glazed Century Egg (floral style)",diet:"carnivore",taste:"sour",price:49,
      nutrition:{protein:30,carbs:35,fat:23,fiber:6,vitamins:24,water:66,calories:236},
      effects:{satiety:27,energy:15,mood:4,health:8},
      allergen:"none",desc:"A glazed dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0898",name:"Spiced Salted Duck Egg (earthy style)",diet:"omnivore",taste:"bitter",price:27,
      nutrition:{protein:28,carbs:28,fat:2,fiber:23,vitamins:16,water:27,calories:475},
      effects:{satiety:19,energy:-2,mood:8,health:8},
      allergen:"pollen",desc:"A spiced dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0899",name:"Chilled Quail Egg (bright style)",diet:"frugivore",taste:"floral",price:21,
      nutrition:{protein:25,carbs:0,fat:6,fiber:19,vitamins:44,water:23,calories:78},
      effects:{satiety:24,energy:13,mood:7,health:2},
      allergen:"shellfish",desc:"A chilled dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0900",name:"Baked Salmon Roe (sweet style)",diet:"nectarivore",taste:"sweet",price:45,
      nutrition:{protein:34,carbs:31,fat:9,fiber:17,vitamins:13,water:20,calories:101},
      effects:{satiety:27,energy:6,mood:0,health:8},
      allergen:"nuts",desc:"A baked dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0901",name:"Braised Sea Urchin (sour style)",diet:"insectivore",taste:"umami",price:15,
      nutrition:{protein:15,carbs:9,fat:7,fiber:7,vitamins:11,water:45,calories:281},
      effects:{satiety:24,energy:12,mood:14,health:0},
      allergen:"dairy",desc:"A braised dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0902",name:"Cured Oyster (salty style)",diet:"filter-feeder",taste:"smoky",price:16,
      nutrition:{protein:1,carbs:40,fat:9,fiber:6,vitamins:10,water:40,calories:88},
      effects:{satiety:26,energy:-3,mood:-2,health:5},
      allergen:"spice",desc:"A cured dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0903",name:"Whipped Scallop (umami style)",diet:"photosynthetic",taste:"bright",price:27,
      nutrition:{protein:4,carbs:1,fat:5,fiber:7,vitamins:17,water:67,calories:446},
      effects:{satiety:15,energy:17,mood:9,health:7},
      allergen:"none",desc:"A whipped dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0904",name:"Caramelized Abalone (bitter style)",diet:"herbivore",taste:"salty",price:28,
      nutrition:{protein:3,carbs:34,fat:22,fiber:24,vitamins:40,water:27,calories:342},
      effects:{satiety:41,energy:12,mood:0,health:0},
      allergen:"none",desc:"A caramelized dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0905",name:"Herb-crusted Geoduck (spicy style)",diet:"carnivore",taste:"spicy",price:62,
      nutrition:{protein:32,carbs:33,fat:22,fiber:19,vitamins:13,water:31,calories:66},
      effects:{satiety:29,energy:0,mood:12,health:4},
      allergen:"pollen",desc:"A herb-crusted dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0906",name:"Broth-simmered Razor Clam (smoky style)",diet:"omnivore",taste:"earthy",price:11,
      nutrition:{protein:1,carbs:2,fat:12,fiber:14,vitamins:40,water:60,calories:169},
      effects:{satiety:15,energy:9,mood:14,health:1},
      allergen:"shellfish",desc:"A broth-simmered dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0907",name:"Raw Mussel (floral style)",diet:"frugivore",taste:"sour",price:62,
      nutrition:{protein:34,carbs:12,fat:10,fiber:2,vitamins:39,water:71,calories:471},
      effects:{satiety:10,energy:7,mood:10,health:2},
      allergen:"nuts",desc:"A raw dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0908",name:"Sun-dried Squid Ink Noodle (earthy style)",diet:"nectarivore",taste:"bitter",price:51,
      nutrition:{protein:7,carbs:29,fat:8,fiber:17,vitamins:12,water:24,calories:263},
      effects:{satiety:20,energy:0,mood:0,health:7},
      allergen:"dairy",desc:"A sun-dried dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0909",name:"Stone-baked Octopus Arm (bright style)",diet:"insectivore",taste:"floral",price:12,
      nutrition:{protein:11,carbs:13,fat:31,fiber:22,vitamins:33,water:87,calories:541},
      effects:{satiety:22,energy:7,mood:12,health:6},
      allergen:"spice",desc:"A stone-baked dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0910",name:"Wok-tossed Crab Roe (sweet style)",diet:"filter-feeder",taste:"sweet",price:25,
      nutrition:{protein:17,carbs:40,fat:17,fiber:19,vitamins:40,water:25,calories:463},
      effects:{satiety:40,energy:6,mood:-3,health:3},
      allergen:"none",desc:"A wok-tossed dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0911",name:"Steamed Lobster Tail (sour style)",diet:"photosynthetic",taste:"umami",price:37,
      nutrition:{protein:27,carbs:14,fat:14,fiber:20,vitamins:0,water:64,calories:130},
      effects:{satiety:31,energy:2,mood:-2,health:3},
      allergen:"none",desc:"A steamed dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0912",name:"Grilled Shrimp Paste (salty style)",diet:"herbivore",taste:"smoky",price:24,
      nutrition:{protein:35,carbs:22,fat:1,fiber:22,vitamins:32,water:58,calories:132},
      effects:{satiety:8,energy:8,mood:4,health:6},
      allergen:"pollen",desc:"A grilled dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0913",name:"Roasted Fish Sauce Caramel (umami style)",diet:"carnivore",taste:"bright",price:42,
      nutrition:{protein:39,carbs:16,fat:19,fiber:4,vitamins:38,water:36,calories:52},
      effects:{satiety:25,energy:1,mood:3,health:4},
      allergen:"shellfish",desc:"A roasted dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0914",name:"Pickled Shrimp Cracker (bitter style)",diet:"omnivore",taste:"salty",price:30,
      nutrition:{protein:8,carbs:33,fat:23,fiber:10,vitamins:1,water:72,calories:366},
      effects:{satiety:28,energy:10,mood:12,health:0},
      allergen:"nuts",desc:"A pickled dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0915",name:"Fermented Rice Paper Roll (spicy style)",diet:"frugivore",taste:"spicy",price:50,
      nutrition:{protein:6,carbs:54,fat:1,fiber:20,vitamins:5,water:65,calories:294},
      effects:{satiety:27,energy:-2,mood:-3,health:-2},
      allergen:"dairy",desc:"A fermented dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0916",name:"Smoked Spring Roll (smoky style)",diet:"nectarivore",taste:"earthy",price:12,
      nutrition:{protein:13,carbs:37,fat:11,fiber:5,vitamins:28,water:78,calories:369},
      effects:{satiety:17,energy:9,mood:7,health:0},
      allergen:"spice",desc:"A smoked dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0917",name:"Glazed Dumpling (floral style)",diet:"insectivore",taste:"sour",price:33,
      nutrition:{protein:6,carbs:17,fat:3,fiber:16,vitamins:46,water:2,calories:398},
      effects:{satiety:13,energy:8,mood:2,health:7},
      allergen:"none",desc:"A glazed dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0918",name:"Spiced Wonton (earthy style)",diet:"filter-feeder",taste:"bitter",price:5,
      nutrition:{protein:37,carbs:34,fat:16,fiber:19,vitamins:23,water:81,calories:88},
      effects:{satiety:39,energy:10,mood:1,health:2},
      allergen:"none",desc:"A spiced dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0919",name:"Chilled Bao Bun (bright style)",diet:"photosynthetic",taste:"floral",price:41,
      nutrition:{protein:11,carbs:50,fat:17,fiber:3,vitamins:41,water:66,calories:229},
      effects:{satiety:41,energy:-2,mood:1,health:4},
      allergen:"pollen",desc:"A chilled dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0920",name:"Baked Scallion Pancake (sweet style)",diet:"herbivore",taste:"sweet",price:53,
      nutrition:{protein:6,carbs:3,fat:29,fiber:18,vitamins:31,water:14,calories:502},
      effects:{satiety:9,energy:17,mood:1,health:0},
      allergen:"shellfish",desc:"A baked dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0921",name:"Braised Turnip Cake (sour style)",diet:"carnivore",taste:"umami",price:16,
      nutrition:{protein:19,carbs:12,fat:29,fiber:18,vitamins:36,water:14,calories:544},
      effects:{satiety:23,energy:0,mood:6,health:6},
      allergen:"nuts",desc:"A braised dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0922",name:"Cured Taro Cake (salty style)",diet:"omnivore",taste:"smoky",price:4,
      nutrition:{protein:38,carbs:59,fat:10,fiber:10,vitamins:30,water:71,calories:349},
      effects:{satiety:41,energy:-4,mood:0,health:2},
      allergen:"dairy",desc:"A cured dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0923",name:"Whipped Pineapple Cake (umami style)",diet:"frugivore",taste:"bright",price:32,
      nutrition:{protein:16,carbs:34,fat:15,fiber:8,vitamins:23,water:88,calories:118},
      effects:{satiety:42,energy:1,mood:9,health:6},
      allergen:"spice",desc:"A whipped dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0924",name:"Caramelized Mooncake (bitter style)",diet:"nectarivore",taste:"salty",price:25,
      nutrition:{protein:18,carbs:22,fat:33,fiber:9,vitamins:45,water:76,calories:108},
      effects:{satiety:37,energy:1,mood:6,health:-2},
      allergen:"none",desc:"A caramelized dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0925",name:"Herb-crusted Tangyuan (spicy style)",diet:"insectivore",taste:"spicy",price:25,
      nutrition:{protein:34,carbs:41,fat:0,fiber:24,vitamins:4,water:39,calories:337},
      effects:{satiety:32,energy:-2,mood:8,health:0},
      allergen:"none",desc:"A herb-crusted dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0926",name:"Broth-simmered Shaved Ice (smoky style)",diet:"filter-feeder",taste:"earthy",price:43,
      nutrition:{protein:12,carbs:27,fat:5,fiber:9,vitamins:8,water:21,calories:88},
      effects:{satiety:10,energy:14,mood:2,health:8},
      allergen:"pollen",desc:"A broth-simmered dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0927",name:"Raw Grass Jelly (floral style)",diet:"photosynthetic",taste:"sour",price:45,
      nutrition:{protein:2,carbs:13,fat:11,fiber:18,vitamins:36,water:44,calories:326},
      effects:{satiety:43,energy:14,mood:11,health:3},
      allergen:"shellfish",desc:"A raw dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0928",name:"Sun-dried Aiyu Jelly (earthy style)",diet:"herbivore",taste:"bitter",price:41,
      nutrition:{protein:6,carbs:19,fat:10,fiber:23,vitamins:4,water:74,calories:146},
      effects:{satiety:9,energy:12,mood:-2,health:6},
      allergen:"nuts",desc:"A sun-dried dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0929",name:"Stone-baked Bubble Tea Pudding (bright style)",diet:"carnivore",taste:"floral",price:56,
      nutrition:{protein:31,carbs:27,fat:9,fiber:9,vitamins:21,water:13,calories:215},
      effects:{satiety:11,energy:-1,mood:2,health:5},
      allergen:"dairy",desc:"A stone-baked dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0930",name:"Steamed Moonmelon (sweet style)",diet:"omnivore",taste:"sweet",price:9,
      nutrition:{protein:36,carbs:38,fat:25,fiber:17,vitamins:34,water:24,calories:483},
      effects:{satiety:43,energy:-4,mood:-2,health:1},
      allergen:"spice",desc:"A steamed dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0931",name:"Grilled Emberpepper (sour style)",diet:"frugivore",taste:"umami",price:44,
      nutrition:{protein:17,carbs:11,fat:10,fiber:0,vitamins:2,water:79,calories:178},
      effects:{satiety:14,energy:15,mood:5,health:10},
      allergen:"none",desc:"A grilled dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0932",name:"Roasted Tidekelp (salty style)",diet:"nectarivore",taste:"smoky",price:29,
      nutrition:{protein:39,carbs:57,fat:17,fiber:18,vitamins:6,water:20,calories:451},
      effects:{satiety:37,energy:6,mood:4,health:11},
      allergen:"none",desc:"A roasted dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0933",name:"Pickled Honeycomb (umami style)",diet:"insectivore",taste:"bright",price:55,
      nutrition:{protein:2,carbs:45,fat:15,fiber:16,vitamins:44,water:48,calories:375},
      effects:{satiety:26,energy:4,mood:9,health:3},
      allergen:"pollen",desc:"A pickled dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0934",name:"Fermented Starfruit (bitter style)",diet:"filter-feeder",taste:"salty",price:21,
      nutrition:{protein:5,carbs:17,fat:0,fiber:3,vitamins:11,water:26,calories:121},
      effects:{satiety:17,energy:13,mood:13,health:3},
      allergen:"shellfish",desc:"A fermented dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0935",name:"Smoked Mossberry (spicy style)",diet:"photosynthetic",taste:"spicy",price:11,
      nutrition:{protein:14,carbs:1,fat:16,fiber:19,vitamins:4,water:61,calories:286},
      effects:{satiety:12,energy:12,mood:12,health:3},
      allergen:"nuts",desc:"A smoked dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0936",name:"Glazed Golden Yam (smoky style)",diet:"herbivore",taste:"earthy",price:7,
      nutrition:{protein:33,carbs:59,fat:14,fiber:5,vitamins:13,water:5,calories:115},
      effects:{satiety:39,energy:-1,mood:12,health:11},
      allergen:"dairy",desc:"A glazed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0937",name:"Spiced Crystal Pear (floral style)",diet:"carnivore",taste:"sour",price:5,
      nutrition:{protein:2,carbs:31,fat:18,fiber:12,vitamins:37,water:69,calories:173},
      effects:{satiety:14,energy:7,mood:7,health:5},
      allergen:"spice",desc:"A spiced dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0938",name:"Chilled Smoked Eel (earthy style)",diet:"omnivore",taste:"bitter",price:58,
      nutrition:{protein:9,carbs:24,fat:5,fiber:23,vitamins:12,water:83,calories:341},
      effects:{satiety:12,energy:0,mood:1,health:2},
      allergen:"none",desc:"A chilled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0939",name:"Baked Lotus Seed (bright style)",diet:"frugivore",taste:"floral",price:9,
      nutrition:{protein:26,carbs:6,fat:14,fiber:14,vitamins:17,water:33,calories:354},
      effects:{satiety:31,energy:-3,mood:7,health:10},
      allergen:"none",desc:"A baked dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0940",name:"Braised Bamboo Shoot (sweet style)",diet:"nectarivore",taste:"sweet",price:56,
      nutrition:{protein:20,carbs:19,fat:32,fiber:0,vitamins:4,water:66,calories:61},
      effects:{satiety:19,energy:7,mood:8,health:9},
      allergen:"pollen",desc:"A braised dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0941",name:"Cured Cloud Mushroom (sour style)",diet:"insectivore",taste:"umami",price:28,
      nutrition:{protein:0,carbs:11,fat:26,fiber:12,vitamins:22,water:32,calories:533},
      effects:{satiety:35,energy:2,mood:14,health:9},
      allergen:"shellfish",desc:"A cured dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0942",name:"Whipped Salt Plum (salty style)",diet:"filter-feeder",taste:"smoky",price:10,
      nutrition:{protein:9,carbs:9,fat:30,fiber:21,vitamins:45,water:59,calories:447},
      effects:{satiety:22,energy:7,mood:5,health:0},
      allergen:"nuts",desc:"A whipped dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0943",name:"Caramelized Firefly Fig (umami style)",diet:"photosynthetic",taste:"bright",price:31,
      nutrition:{protein:14,carbs:5,fat:28,fiber:16,vitamins:47,water:15,calories:91},
      effects:{satiety:30,energy:7,mood:-2,health:11},
      allergen:"dairy",desc:"A caramelized dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0944",name:"Herb-crusted Frost Grape (bitter style)",diet:"herbivore",taste:"salty",price:21,
      nutrition:{protein:26,carbs:57,fat:1,fiber:9,vitamins:10,water:65,calories:495},
      effects:{satiety:9,energy:17,mood:-3,health:5},
      allergen:"spice",desc:"A herb-crusted dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0945",name:"Broth-simmered Amber Nut (spicy style)",diet:"carnivore",taste:"spicy",price:22,
      nutrition:{protein:39,carbs:33,fat:22,fiber:13,vitamins:8,water:29,calories:126},
      effects:{satiety:42,energy:2,mood:14,health:10},
      allergen:"none",desc:"A broth-simmered dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0946",name:"Raw Coral Shrimp (smoky style)",diet:"omnivore",taste:"earthy",price:62,
      nutrition:{protein:26,carbs:32,fat:0,fiber:2,vitamins:8,water:71,calories:301},
      effects:{satiety:18,energy:-4,mood:6,health:-1},
      allergen:"none",desc:"A raw dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0947",name:"Sun-dried Pine Pollen Cake (floral style)",diet:"frugivore",taste:"sour",price:44,
      nutrition:{protein:39,carbs:50,fat:33,fiber:23,vitamins:48,water:61,calories:53},
      effects:{satiety:24,energy:5,mood:-1,health:-2},
      allergen:"pollen",desc:"A sun-dried dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0948",name:"Stone-baked River Trout (earthy style)",diet:"nectarivore",taste:"bitter",price:17,
      nutrition:{protein:17,carbs:8,fat:14,fiber:19,vitamins:0,water:13,calories:249},
      effects:{satiety:37,energy:14,mood:3,health:3},
      allergen:"shellfish",desc:"A stone-baked dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0949",name:"Wok-tossed Sun-Dried Tomato (bright style)",diet:"insectivore",taste:"floral",price:26,
      nutrition:{protein:0,carbs:35,fat:5,fiber:0,vitamins:24,water:64,calories:158},
      effects:{satiety:43,energy:15,mood:11,health:3},
      allergen:"nuts",desc:"A wok-tossed dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0950",name:"Steamed Velvet Bean (sweet style)",diet:"filter-feeder",taste:"sweet",price:16,
      nutrition:{protein:6,carbs:49,fat:11,fiber:8,vitamins:13,water:21,calories:127},
      effects:{satiety:43,energy:-4,mood:6,health:0},
      allergen:"dairy",desc:"A steamed dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0951",name:"Grilled Spice Bark (sour style)",diet:"photosynthetic",taste:"umami",price:56,
      nutrition:{protein:20,carbs:39,fat:25,fiber:8,vitamins:48,water:43,calories:193},
      effects:{satiety:8,energy:13,mood:3,health:-1},
      allergen:"spice",desc:"A grilled dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0952",name:"Roasted Pearl Barley (salty style)",diet:"herbivore",taste:"smoky",price:36,
      nutrition:{protein:27,carbs:21,fat:19,fiber:16,vitamins:25,water:35,calories:363},
      effects:{satiety:13,energy:-4,mood:10,health:-1},
      allergen:"none",desc:"A roasted dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0953",name:"Pickled Wild Garlic (umami style)",diet:"carnivore",taste:"bright",price:39,
      nutrition:{protein:1,carbs:1,fat:19,fiber:9,vitamins:31,water:22,calories:553},
      effects:{satiety:11,energy:-2,mood:-2,health:4},
      allergen:"none",desc:"A pickled dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0954",name:"Fermented Saffron Rice (bitter style)",diet:"omnivore",taste:"salty",price:41,
      nutrition:{protein:27,carbs:30,fat:17,fiber:4,vitamins:48,water:87,calories:202},
      effects:{satiety:10,energy:10,mood:13,health:0},
      allergen:"pollen",desc:"A fermented dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0955",name:"Smoked Coconut Heart (spicy style)",diet:"frugivore",taste:"spicy",price:26,
      nutrition:{protein:21,carbs:35,fat:4,fiber:1,vitamins:16,water:88,calories:146},
      effects:{satiety:9,energy:-3,mood:6,health:5},
      allergen:"shellfish",desc:"A smoked dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0956",name:"Glazed Tamarind Pod (smoky style)",diet:"nectarivore",taste:"earthy",price:51,
      nutrition:{protein:36,carbs:43,fat:7,fiber:18,vitamins:32,water:75,calories:47},
      effects:{satiety:39,energy:12,mood:3,health:0},
      allergen:"nuts",desc:"A glazed dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0957",name:"Spiced Quince (floral style)",diet:"insectivore",taste:"sour",price:31,
      nutrition:{protein:39,carbs:8,fat:26,fiber:22,vitamins:30,water:70,calories:540},
      effects:{satiety:24,energy:-2,mood:7,health:1},
      allergen:"dairy",desc:"A spiced dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0958",name:"Chilled Persimmon (earthy style)",diet:"filter-feeder",taste:"bitter",price:3,
      nutrition:{protein:34,carbs:35,fat:7,fiber:24,vitamins:12,water:63,calories:243},
      effects:{satiety:26,energy:1,mood:9,health:7},
      allergen:"spice",desc:"A chilled dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0959",name:"Baked Jujube (bright style)",diet:"photosynthetic",taste:"floral",price:17,
      nutrition:{protein:35,carbs:0,fat:24,fiber:12,vitamins:5,water:43,calories:52},
      effects:{satiety:44,energy:2,mood:12,health:0},
      allergen:"none",desc:"A baked dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0960",name:"Braised Goji Cluster (sweet style)",diet:"herbivore",taste:"sweet",price:35,
      nutrition:{protein:31,carbs:20,fat:23,fiber:4,vitamins:14,water:37,calories:544},
      effects:{satiety:29,energy:7,mood:6,health:3},
      allergen:"none",desc:"A braised dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0961",name:"Cured Sesame Crisp (sour style)",diet:"carnivore",taste:"umami",price:27,
      nutrition:{protein:18,carbs:56,fat:6,fiber:5,vitamins:7,water:85,calories:322},
      effects:{satiety:11,energy:14,mood:5,health:11},
      allergen:"pollen",desc:"A cured dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0962",name:"Whipped Miso Broth (salty style)",diet:"omnivore",taste:"smoky",price:61,
      nutrition:{protein:9,carbs:25,fat:33,fiber:11,vitamins:39,water:16,calories:298},
      effects:{satiety:42,energy:10,mood:12,health:9},
      allergen:"shellfish",desc:"A whipped dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0963",name:"Caramelized Sea Grape (umami style)",diet:"frugivore",taste:"bright",price:32,
      nutrition:{protein:26,carbs:32,fat:3,fiber:12,vitamins:47,water:15,calories:260},
      effects:{satiety:22,energy:12,mood:14,health:4},
      allergen:"nuts",desc:"A caramelized dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0964",name:"Herb-crusted Dragonfruit (bitter style)",diet:"nectarivore",taste:"salty",price:37,
      nutrition:{protein:18,carbs:32,fat:31,fiber:15,vitamins:44,water:3,calories:364},
      effects:{satiety:28,energy:5,mood:-2,health:7},
      allergen:"dairy",desc:"A herb-crusted dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0965",name:"Broth-simmered Lychee (spicy style)",diet:"insectivore",taste:"spicy",price:49,
      nutrition:{protein:30,carbs:48,fat:22,fiber:0,vitamins:48,water:68,calories:445},
      effects:{satiety:38,energy:9,mood:14,health:11},
      allergen:"spice",desc:"A broth-simmered dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0966",name:"Raw Rambutan (smoky style)",diet:"filter-feeder",taste:"earthy",price:23,
      nutrition:{protein:37,carbs:31,fat:22,fiber:3,vitamins:15,water:31,calories:287},
      effects:{satiety:17,energy:15,mood:8,health:0},
      allergen:"none",desc:"A raw dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0967",name:"Sun-dried Mangosteen (floral style)",diet:"photosynthetic",taste:"sour",price:59,
      nutrition:{protein:5,carbs:35,fat:20,fiber:3,vitamins:49,water:42,calories:352},
      effects:{satiety:29,energy:-4,mood:13,health:1},
      allergen:"none",desc:"A sun-dried dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0968",name:"Stone-baked Durian Custard (earthy style)",diet:"herbivore",taste:"bitter",price:52,
      nutrition:{protein:30,carbs:58,fat:32,fiber:14,vitamins:8,water:4,calories:153},
      effects:{satiety:39,energy:-4,mood:12,health:7},
      allergen:"pollen",desc:"A stone-baked dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0969",name:"Wok-tossed Jackfruit (bright style)",diet:"carnivore",taste:"floral",price:16,
      nutrition:{protein:37,carbs:55,fat:28,fiber:17,vitamins:14,water:87,calories:254},
      effects:{satiety:23,energy:3,mood:-1,health:9},
      allergen:"shellfish",desc:"A wok-tossed dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0970",name:"Steamed Breadfruit (sweet style)",diet:"omnivore",taste:"sweet",price:13,
      nutrition:{protein:38,carbs:45,fat:28,fiber:21,vitamins:32,water:44,calories:439},
      effects:{satiety:42,energy:-4,mood:12,health:6},
      allergen:"nuts",desc:"A steamed dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0971",name:"Grilled Taro Root (sour style)",diet:"frugivore",taste:"umami",price:7,
      nutrition:{protein:32,carbs:4,fat:13,fiber:10,vitamins:7,water:2,calories:75},
      effects:{satiety:26,energy:0,mood:11,health:7},
      allergen:"dairy",desc:"A grilled dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0972",name:"Roasted Cassava (salty style)",diet:"nectarivore",taste:"smoky",price:32,
      nutrition:{protein:4,carbs:49,fat:0,fiber:21,vitamins:33,water:0,calories:390},
      effects:{satiety:20,energy:9,mood:3,health:-2},
      allergen:"spice",desc:"A roasted dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0973",name:"Pickled Plantain (umami style)",diet:"insectivore",taste:"bright",price:15,
      nutrition:{protein:6,carbs:44,fat:20,fiber:9,vitamins:36,water:82,calories:369},
      effects:{satiety:27,energy:6,mood:6,health:-2},
      allergen:"none",desc:"A pickled dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0974",name:"Fermented Okra (bitter style)",diet:"filter-feeder",taste:"salty",price:25,
      nutrition:{protein:15,carbs:2,fat:33,fiber:19,vitamins:10,water:34,calories:466},
      effects:{satiety:18,energy:6,mood:13,health:5},
      allergen:"none",desc:"A fermented dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0975",name:"Smoked Eggplant (spicy style)",diet:"photosynthetic",taste:"spicy",price:42,
      nutrition:{protein:16,carbs:22,fat:17,fiber:5,vitamins:31,water:69,calories:95},
      effects:{satiety:22,energy:10,mood:-1,health:3},
      allergen:"pollen",desc:"A smoked dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0976",name:"Glazed Bittermelon (smoky style)",diet:"herbivore",taste:"earthy",price:25,
      nutrition:{protein:28,carbs:36,fat:8,fiber:20,vitamins:0,water:1,calories:275},
      effects:{satiety:29,energy:11,mood:4,health:7},
      allergen:"shellfish",desc:"A glazed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0977",name:"Spiced Winter Melon (floral style)",diet:"carnivore",taste:"sour",price:23,
      nutrition:{protein:38,carbs:31,fat:24,fiber:2,vitamins:8,water:81,calories:226},
      effects:{satiety:39,energy:7,mood:1,health:8},
      allergen:"nuts",desc:"A spiced dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0978",name:"Chilled Daikon (earthy style)",diet:"omnivore",taste:"bitter",price:19,
      nutrition:{protein:31,carbs:9,fat:25,fiber:24,vitamins:42,water:70,calories:256},
      effects:{satiety:12,energy:3,mood:-3,health:1},
      allergen:"dairy",desc:"A chilled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0979",name:"Baked Burdock (bright style)",diet:"frugivore",taste:"floral",price:11,
      nutrition:{protein:31,carbs:28,fat:31,fiber:23,vitamins:21,water:22,calories:275},
      effects:{satiety:27,energy:11,mood:6,health:10},
      allergen:"spice",desc:"A baked dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0980",name:"Braised Lotus Root (sweet style)",diet:"nectarivore",taste:"sweet",price:59,
      nutrition:{protein:32,carbs:24,fat:3,fiber:9,vitamins:11,water:23,calories:186},
      effects:{satiety:24,energy:12,mood:8,health:5},
      allergen:"none",desc:"A braised dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0981",name:"Cured Water Chestnut (sour style)",diet:"insectivore",taste:"umami",price:9,
      nutrition:{protein:35,carbs:34,fat:1,fiber:7,vitamins:40,water:58,calories:544},
      effects:{satiety:31,energy:-3,mood:4,health:4},
      allergen:"none",desc:"A cured dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0982",name:"Whipped Edamame (salty style)",diet:"filter-feeder",taste:"smoky",price:11,
      nutrition:{protein:24,carbs:17,fat:17,fiber:13,vitamins:31,water:32,calories:531},
      effects:{satiety:38,energy:-4,mood:6,health:10},
      allergen:"pollen",desc:"A whipped dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0983",name:"Caramelized Tofu Skin (umami style)",diet:"photosynthetic",taste:"bright",price:36,
      nutrition:{protein:5,carbs:43,fat:29,fiber:6,vitamins:22,water:5,calories:243},
      effects:{satiety:18,energy:16,mood:0,health:5},
      allergen:"shellfish",desc:"A caramelized dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0984",name:"Herb-crusted Tempeh (bitter style)",diet:"herbivore",taste:"salty",price:50,
      nutrition:{protein:23,carbs:30,fat:6,fiber:19,vitamins:24,water:66,calories:349},
      effects:{satiety:21,energy:10,mood:4,health:8},
      allergen:"nuts",desc:"A herb-crusted dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0985",name:"Broth-simmered Natto (spicy style)",diet:"carnivore",taste:"spicy",price:8,
      nutrition:{protein:24,carbs:23,fat:10,fiber:3,vitamins:25,water:71,calories:311},
      effects:{satiety:34,energy:0,mood:13,health:1},
      allergen:"dairy",desc:"A broth-simmered dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0986",name:"Raw Kimchi Leaf (smoky style)",diet:"omnivore",taste:"earthy",price:42,
      nutrition:{protein:28,carbs:58,fat:17,fiber:10,vitamins:26,water:55,calories:352},
      effects:{satiety:35,energy:4,mood:5,health:11},
      allergen:"spice",desc:"A raw dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0987",name:"Sun-dried Pickled Radish (floral style)",diet:"frugivore",taste:"sour",price:25,
      nutrition:{protein:26,carbs:31,fat:11,fiber:18,vitamins:7,water:47,calories:262},
      effects:{satiety:38,energy:2,mood:5,health:6},
      allergen:"none",desc:"A sun-dried dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0988",name:"Stone-baked Fermented Bean Curd (earthy style)",diet:"nectarivore",taste:"bitter",price:61,
      nutrition:{protein:5,carbs:0,fat:27,fiber:14,vitamins:47,water:44,calories:307},
      effects:{satiety:26,energy:13,mood:14,health:3},
      allergen:"none",desc:"A stone-baked dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0989",name:"Wok-tossed Tea Egg (bright style)",diet:"insectivore",taste:"floral",price:59,
      nutrition:{protein:8,carbs:6,fat:20,fiber:11,vitamins:44,water:26,calories:197},
      effects:{satiety:36,energy:9,mood:8,health:-1},
      allergen:"pollen",desc:"A wok-tossed dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-0990",name:"Steamed Century Egg (sweet style)",diet:"filter-feeder",taste:"sweet",price:18,
      nutrition:{protein:14,carbs:1,fat:6,fiber:15,vitamins:11,water:50,calories:142},
      effects:{satiety:28,energy:15,mood:8,health:6},
      allergen:"shellfish",desc:"A steamed dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-0991",name:"Grilled Salted Duck Egg (sour style)",diet:"photosynthetic",taste:"umami",price:60,
      nutrition:{protein:39,carbs:25,fat:24,fiber:5,vitamins:0,water:29,calories:312},
      effects:{satiety:16,energy:11,mood:10,health:1},
      allergen:"nuts",desc:"A grilled dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-0992",name:"Roasted Quail Egg (salty style)",diet:"herbivore",taste:"smoky",price:40,
      nutrition:{protein:4,carbs:40,fat:27,fiber:2,vitamins:15,water:56,calories:265},
      effects:{satiety:38,energy:11,mood:3,health:10},
      allergen:"dairy",desc:"A roasted dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-0993",name:"Pickled Salmon Roe (umami style)",diet:"carnivore",taste:"bright",price:52,
      nutrition:{protein:21,carbs:38,fat:24,fiber:18,vitamins:14,water:34,calories:272},
      effects:{satiety:23,energy:3,mood:10,health:8},
      allergen:"spice",desc:"A pickled dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-0994",name:"Fermented Sea Urchin (bitter style)",diet:"omnivore",taste:"salty",price:6,
      nutrition:{protein:39,carbs:33,fat:24,fiber:20,vitamins:48,water:57,calories:224},
      effects:{satiety:34,energy:4,mood:7,health:6},
      allergen:"none",desc:"A fermented dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-0995",name:"Smoked Oyster (spicy style)",diet:"frugivore",taste:"spicy",price:38,
      nutrition:{protein:13,carbs:53,fat:21,fiber:6,vitamins:27,water:8,calories:61},
      effects:{satiety:16,energy:10,mood:7,health:7},
      allergen:"none",desc:"A smoked dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-0996",name:"Glazed Scallop (smoky style)",diet:"nectarivore",taste:"earthy",price:17,
      nutrition:{protein:37,carbs:6,fat:26,fiber:11,vitamins:41,water:82,calories:104},
      effects:{satiety:37,energy:2,mood:-2,health:5},
      allergen:"pollen",desc:"A glazed dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-0997",name:"Spiced Abalone (floral style)",diet:"insectivore",taste:"sour",price:37,
      nutrition:{protein:0,carbs:48,fat:24,fiber:9,vitamins:26,water:79,calories:166},
      effects:{satiety:24,energy:-3,mood:14,health:4},
      allergen:"shellfish",desc:"A spiced dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-0998",name:"Chilled Geoduck (earthy style)",diet:"filter-feeder",taste:"bitter",price:50,
      nutrition:{protein:5,carbs:7,fat:7,fiber:22,vitamins:36,water:73,calories:440},
      effects:{satiety:28,energy:12,mood:9,health:8},
      allergen:"nuts",desc:"A chilled dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-0999",name:"Baked Razor Clam (bright style)",diet:"photosynthetic",taste:"floral",price:57,
      nutrition:{protein:29,carbs:9,fat:11,fiber:2,vitamins:9,water:59,calories:322},
      effects:{satiety:19,energy:7,mood:9,health:7},
      allergen:"dairy",desc:"A baked dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1000",name:"Braised Mussel (sweet style)",diet:"herbivore",taste:"sweet",price:29,
      nutrition:{protein:1,carbs:0,fat:8,fiber:7,vitamins:32,water:43,calories:345},
      effects:{satiety:40,energy:15,mood:7,health:0},
      allergen:"spice",desc:"A braised dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1001",name:"Cured Squid Ink Noodle (sour style)",diet:"carnivore",taste:"umami",price:61,
      nutrition:{protein:4,carbs:15,fat:1,fiber:3,vitamins:1,water:83,calories:258},
      effects:{satiety:8,energy:9,mood:-2,health:5},
      allergen:"none",desc:"A cured dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1002",name:"Whipped Octopus Arm (salty style)",diet:"omnivore",taste:"smoky",price:23,
      nutrition:{protein:37,carbs:4,fat:18,fiber:10,vitamins:40,water:39,calories:172},
      effects:{satiety:29,energy:6,mood:1,health:6},
      allergen:"none",desc:"A whipped dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1003",name:"Caramelized Crab Roe (umami style)",diet:"frugivore",taste:"bright",price:7,
      nutrition:{protein:4,carbs:3,fat:20,fiber:13,vitamins:3,water:72,calories:504},
      effects:{satiety:45,energy:-3,mood:14,health:7},
      allergen:"pollen",desc:"A caramelized dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1004",name:"Herb-crusted Lobster Tail (bitter style)",diet:"nectarivore",taste:"salty",price:17,
      nutrition:{protein:32,carbs:18,fat:34,fiber:21,vitamins:32,water:50,calories:463},
      effects:{satiety:42,energy:15,mood:9,health:10},
      allergen:"shellfish",desc:"A herb-crusted dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1005",name:"Broth-simmered Shrimp Paste (spicy style)",diet:"insectivore",taste:"spicy",price:37,
      nutrition:{protein:18,carbs:10,fat:9,fiber:19,vitamins:10,water:1,calories:253},
      effects:{satiety:33,energy:8,mood:7,health:10},
      allergen:"nuts",desc:"A broth-simmered dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1006",name:"Raw Fish Sauce Caramel (smoky style)",diet:"filter-feeder",taste:"earthy",price:24,
      nutrition:{protein:34,carbs:53,fat:12,fiber:17,vitamins:31,water:4,calories:303},
      effects:{satiety:34,energy:7,mood:14,health:0},
      allergen:"dairy",desc:"A raw dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1007",name:"Sun-dried Shrimp Cracker (floral style)",diet:"photosynthetic",taste:"sour",price:31,
      nutrition:{protein:37,carbs:56,fat:19,fiber:12,vitamins:44,water:9,calories:373},
      effects:{satiety:43,energy:15,mood:6,health:11},
      allergen:"spice",desc:"A sun-dried dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1008",name:"Stone-baked Rice Paper Roll (earthy style)",diet:"herbivore",taste:"bitter",price:48,
      nutrition:{protein:30,carbs:53,fat:17,fiber:18,vitamins:25,water:30,calories:334},
      effects:{satiety:42,energy:-4,mood:8,health:-1},
      allergen:"none",desc:"A stone-baked dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1009",name:"Wok-tossed Spring Roll (bright style)",diet:"carnivore",taste:"floral",price:16,
      nutrition:{protein:10,carbs:45,fat:16,fiber:8,vitamins:4,water:39,calories:221},
      effects:{satiety:25,energy:12,mood:10,health:5},
      allergen:"none",desc:"A wok-tossed dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1010",name:"Steamed Dumpling (sweet style)",diet:"omnivore",taste:"sweet",price:58,
      nutrition:{protein:2,carbs:49,fat:12,fiber:1,vitamins:11,water:62,calories:510},
      effects:{satiety:37,energy:14,mood:14,health:8},
      allergen:"pollen",desc:"A steamed dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1011",name:"Grilled Wonton (sour style)",diet:"frugivore",taste:"umami",price:40,
      nutrition:{protein:13,carbs:1,fat:31,fiber:6,vitamins:11,water:33,calories:158},
      effects:{satiety:25,energy:2,mood:-2,health:9},
      allergen:"shellfish",desc:"A grilled dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1012",name:"Roasted Bao Bun (salty style)",diet:"nectarivore",taste:"smoky",price:60,
      nutrition:{protein:1,carbs:41,fat:4,fiber:22,vitamins:16,water:68,calories:531},
      effects:{satiety:23,energy:14,mood:14,health:8},
      allergen:"nuts",desc:"A roasted dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1013",name:"Pickled Scallion Pancake (umami style)",diet:"insectivore",taste:"bright",price:61,
      nutrition:{protein:29,carbs:38,fat:22,fiber:22,vitamins:28,water:6,calories:119},
      effects:{satiety:38,energy:12,mood:3,health:2},
      allergen:"dairy",desc:"A pickled dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1014",name:"Fermented Turnip Cake (bitter style)",diet:"filter-feeder",taste:"salty",price:55,
      nutrition:{protein:18,carbs:47,fat:29,fiber:5,vitamins:26,water:11,calories:260},
      effects:{satiety:24,energy:7,mood:11,health:-1},
      allergen:"spice",desc:"A fermented dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1015",name:"Smoked Taro Cake (spicy style)",diet:"photosynthetic",taste:"spicy",price:5,
      nutrition:{protein:21,carbs:5,fat:28,fiber:9,vitamins:9,water:62,calories:201},
      effects:{satiety:26,energy:13,mood:7,health:-2},
      allergen:"none",desc:"A smoked dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1016",name:"Glazed Pineapple Cake (smoky style)",diet:"herbivore",taste:"earthy",price:24,
      nutrition:{protein:20,carbs:37,fat:3,fiber:0,vitamins:18,water:75,calories:180},
      effects:{satiety:34,energy:11,mood:1,health:0},
      allergen:"none",desc:"A glazed dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1017",name:"Spiced Mooncake (floral style)",diet:"carnivore",taste:"sour",price:57,
      nutrition:{protein:15,carbs:53,fat:17,fiber:16,vitamins:3,water:21,calories:207},
      effects:{satiety:21,energy:17,mood:10,health:-2},
      allergen:"pollen",desc:"A spiced dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1018",name:"Chilled Tangyuan (earthy style)",diet:"omnivore",taste:"bitter",price:28,
      nutrition:{protein:26,carbs:27,fat:13,fiber:8,vitamins:7,water:27,calories:493},
      effects:{satiety:10,energy:4,mood:11,health:2},
      allergen:"shellfish",desc:"A chilled dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1019",name:"Baked Shaved Ice (bright style)",diet:"frugivore",taste:"floral",price:49,
      nutrition:{protein:28,carbs:0,fat:8,fiber:23,vitamins:38,water:63,calories:334},
      effects:{satiety:40,energy:2,mood:5,health:0},
      allergen:"nuts",desc:"A baked dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1020",name:"Braised Grass Jelly (sweet style)",diet:"nectarivore",taste:"sweet",price:23,
      nutrition:{protein:28,carbs:59,fat:21,fiber:21,vitamins:40,water:82,calories:535},
      effects:{satiety:33,energy:-4,mood:1,health:10},
      allergen:"dairy",desc:"A braised dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1021",name:"Cured Aiyu Jelly (sour style)",diet:"insectivore",taste:"umami",price:33,
      nutrition:{protein:15,carbs:19,fat:12,fiber:14,vitamins:4,water:45,calories:403},
      effects:{satiety:8,energy:5,mood:6,health:0},
      allergen:"spice",desc:"A cured dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1022",name:"Whipped Bubble Tea Pudding (salty style)",diet:"filter-feeder",taste:"smoky",price:31,
      nutrition:{protein:13,carbs:3,fat:24,fiber:7,vitamins:9,water:86,calories:285},
      effects:{satiety:25,energy:-3,mood:12,health:1},
      allergen:"none",desc:"A whipped dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1023",name:"Herb-crusted Moonmelon (umami style)",diet:"photosynthetic",taste:"bright",price:23,
      nutrition:{protein:38,carbs:50,fat:0,fiber:12,vitamins:12,water:71,calories:550},
      effects:{satiety:29,energy:11,mood:12,health:4},
      allergen:"none",desc:"A herb-crusted dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1024",name:"Broth-simmered Emberpepper (bitter style)",diet:"herbivore",taste:"salty",price:56,
      nutrition:{protein:32,carbs:46,fat:23,fiber:1,vitamins:11,water:86,calories:334},
      effects:{satiety:27,energy:8,mood:1,health:8},
      allergen:"pollen",desc:"A broth-simmered dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1025",name:"Raw Tidekelp (spicy style)",diet:"carnivore",taste:"spicy",price:27,
      nutrition:{protein:35,carbs:55,fat:17,fiber:22,vitamins:9,water:28,calories:82},
      effects:{satiety:19,energy:0,mood:10,health:9},
      allergen:"shellfish",desc:"A raw dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1026",name:"Sun-dried Honeycomb (smoky style)",diet:"omnivore",taste:"earthy",price:29,
      nutrition:{protein:30,carbs:16,fat:34,fiber:4,vitamins:33,water:36,calories:266},
      effects:{satiety:15,energy:6,mood:-2,health:7},
      allergen:"nuts",desc:"A sun-dried dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1027",name:"Stone-baked Starfruit (floral style)",diet:"frugivore",taste:"sour",price:48,
      nutrition:{protein:30,carbs:25,fat:8,fiber:17,vitamins:20,water:63,calories:230},
      effects:{satiety:19,energy:11,mood:5,health:9},
      allergen:"dairy",desc:"A stone-baked dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1028",name:"Wok-tossed Mossberry (earthy style)",diet:"nectarivore",taste:"bitter",price:23,
      nutrition:{protein:2,carbs:11,fat:25,fiber:7,vitamins:12,water:69,calories:374},
      effects:{satiety:41,energy:10,mood:-3,health:9},
      allergen:"spice",desc:"A wok-tossed dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1029",name:"Steamed Golden Yam (bright style)",diet:"insectivore",taste:"floral",price:4,
      nutrition:{protein:26,carbs:46,fat:18,fiber:17,vitamins:5,water:66,calories:246},
      effects:{satiety:36,energy:10,mood:1,health:10},
      allergen:"none",desc:"A steamed dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1030",name:"Grilled Crystal Pear (sweet style)",diet:"filter-feeder",taste:"sweet",price:49,
      nutrition:{protein:9,carbs:3,fat:6,fiber:21,vitamins:22,water:55,calories:464},
      effects:{satiety:28,energy:-1,mood:6,health:7},
      allergen:"none",desc:"A grilled dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1031",name:"Roasted Smoked Eel (sour style)",diet:"photosynthetic",taste:"umami",price:10,
      nutrition:{protein:32,carbs:27,fat:27,fiber:3,vitamins:48,water:2,calories:458},
      effects:{satiety:34,energy:16,mood:5,health:0},
      allergen:"pollen",desc:"A roasted dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1032",name:"Pickled Lotus Seed (salty style)",diet:"herbivore",taste:"smoky",price:17,
      nutrition:{protein:19,carbs:53,fat:5,fiber:6,vitamins:15,water:14,calories:276},
      effects:{satiety:17,energy:2,mood:2,health:3},
      allergen:"shellfish",desc:"A pickled dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1033",name:"Fermented Bamboo Shoot (umami style)",diet:"carnivore",taste:"bright",price:7,
      nutrition:{protein:32,carbs:5,fat:24,fiber:10,vitamins:26,water:39,calories:78},
      effects:{satiety:8,energy:0,mood:6,health:7},
      allergen:"nuts",desc:"A fermented dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1034",name:"Smoked Cloud Mushroom (bitter style)",diet:"omnivore",taste:"salty",price:49,
      nutrition:{protein:6,carbs:34,fat:22,fiber:23,vitamins:37,water:61,calories:159},
      effects:{satiety:34,energy:14,mood:0,health:11},
      allergen:"dairy",desc:"A smoked dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1035",name:"Glazed Salt Plum (spicy style)",diet:"frugivore",taste:"spicy",price:39,
      nutrition:{protein:7,carbs:8,fat:29,fiber:18,vitamins:29,water:85,calories:465},
      effects:{satiety:9,energy:12,mood:1,health:6},
      allergen:"spice",desc:"A glazed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1036",name:"Spiced Firefly Fig (smoky style)",diet:"nectarivore",taste:"earthy",price:11,
      nutrition:{protein:21,carbs:56,fat:0,fiber:19,vitamins:10,water:79,calories:105},
      effects:{satiety:13,energy:2,mood:2,health:4},
      allergen:"none",desc:"A spiced dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1037",name:"Chilled Frost Grape (floral style)",diet:"insectivore",taste:"sour",price:14,
      nutrition:{protein:16,carbs:32,fat:22,fiber:6,vitamins:49,water:62,calories:538},
      effects:{satiety:16,energy:8,mood:9,health:2},
      allergen:"none",desc:"A chilled dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1038",name:"Baked Amber Nut (earthy style)",diet:"filter-feeder",taste:"bitter",price:27,
      nutrition:{protein:26,carbs:5,fat:8,fiber:16,vitamins:25,water:76,calories:329},
      effects:{satiety:39,energy:11,mood:3,health:3},
      allergen:"pollen",desc:"A baked dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1039",name:"Braised Coral Shrimp (bright style)",diet:"photosynthetic",taste:"floral",price:20,
      nutrition:{protein:37,carbs:54,fat:6,fiber:14,vitamins:12,water:41,calories:116},
      effects:{satiety:17,energy:12,mood:9,health:-1},
      allergen:"shellfish",desc:"A braised dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1040",name:"Cured Pine Pollen Cake (sweet style)",diet:"herbivore",taste:"sweet",price:7,
      nutrition:{protein:39,carbs:57,fat:6,fiber:10,vitamins:5,water:44,calories:367},
      effects:{satiety:33,energy:-4,mood:0,health:11},
      allergen:"nuts",desc:"A cured dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1041",name:"Whipped River Trout (sour style)",diet:"carnivore",taste:"umami",price:59,
      nutrition:{protein:6,carbs:33,fat:14,fiber:23,vitamins:31,water:19,calories:201},
      effects:{satiety:37,energy:-3,mood:3,health:10},
      allergen:"dairy",desc:"A whipped dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1042",name:"Caramelized Sun-Dried Tomato (salty style)",diet:"omnivore",taste:"smoky",price:29,
      nutrition:{protein:1,carbs:22,fat:10,fiber:22,vitamins:5,water:57,calories:227},
      effects:{satiety:14,energy:-2,mood:5,health:2},
      allergen:"spice",desc:"A caramelized dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1043",name:"Herb-crusted Velvet Bean (umami style)",diet:"frugivore",taste:"bright",price:21,
      nutrition:{protein:6,carbs:19,fat:29,fiber:15,vitamins:28,water:12,calories:358},
      effects:{satiety:22,energy:6,mood:9,health:6},
      allergen:"none",desc:"A herb-crusted dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1044",name:"Broth-simmered Spice Bark (bitter style)",diet:"nectarivore",taste:"salty",price:36,
      nutrition:{protein:4,carbs:27,fat:6,fiber:21,vitamins:17,water:53,calories:493},
      effects:{satiety:32,energy:17,mood:0,health:11},
      allergen:"none",desc:"A broth-simmered dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1045",name:"Raw Pearl Barley (spicy style)",diet:"insectivore",taste:"spicy",price:37,
      nutrition:{protein:29,carbs:55,fat:28,fiber:4,vitamins:9,water:54,calories:273},
      effects:{satiety:35,energy:7,mood:-2,health:-1},
      allergen:"pollen",desc:"A raw dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1046",name:"Sun-dried Wild Garlic (smoky style)",diet:"filter-feeder",taste:"earthy",price:5,
      nutrition:{protein:9,carbs:25,fat:18,fiber:9,vitamins:5,water:80,calories:236},
      effects:{satiety:20,energy:4,mood:7,health:6},
      allergen:"shellfish",desc:"A sun-dried dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1047",name:"Stone-baked Saffron Rice (floral style)",diet:"photosynthetic",taste:"sour",price:61,
      nutrition:{protein:14,carbs:4,fat:2,fiber:7,vitamins:23,water:16,calories:541},
      effects:{satiety:41,energy:-2,mood:10,health:1},
      allergen:"nuts",desc:"A stone-baked dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1048",name:"Wok-tossed Coconut Heart (earthy style)",diet:"herbivore",taste:"bitter",price:34,
      nutrition:{protein:23,carbs:33,fat:9,fiber:3,vitamins:29,water:39,calories:411},
      effects:{satiety:20,energy:1,mood:1,health:8},
      allergen:"dairy",desc:"A wok-tossed dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1049",name:"Steamed Tamarind Pod (bright style)",diet:"carnivore",taste:"floral",price:43,
      nutrition:{protein:33,carbs:25,fat:22,fiber:11,vitamins:25,water:16,calories:553},
      effects:{satiety:32,energy:10,mood:11,health:4},
      allergen:"spice",desc:"A steamed dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1050",name:"Grilled Quince (sweet style)",diet:"omnivore",taste:"sweet",price:30,
      nutrition:{protein:24,carbs:15,fat:0,fiber:5,vitamins:21,water:20,calories:256},
      effects:{satiety:42,energy:14,mood:13,health:11},
      allergen:"none",desc:"A grilled dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1051",name:"Roasted Persimmon (sour style)",diet:"frugivore",taste:"umami",price:54,
      nutrition:{protein:24,carbs:33,fat:21,fiber:8,vitamins:38,water:62,calories:305},
      effects:{satiety:40,energy:-2,mood:-2,health:6},
      allergen:"none",desc:"A roasted dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1052",name:"Pickled Jujube (salty style)",diet:"nectarivore",taste:"smoky",price:38,
      nutrition:{protein:20,carbs:0,fat:29,fiber:9,vitamins:20,water:27,calories:132},
      effects:{satiety:14,energy:7,mood:0,health:5},
      allergen:"pollen",desc:"A pickled dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1053",name:"Fermented Goji Cluster (umami style)",diet:"insectivore",taste:"bright",price:46,
      nutrition:{protein:11,carbs:55,fat:6,fiber:2,vitamins:3,water:3,calories:215},
      effects:{satiety:33,energy:2,mood:1,health:11},
      allergen:"shellfish",desc:"A fermented dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1054",name:"Smoked Sesame Crisp (bitter style)",diet:"filter-feeder",taste:"salty",price:58,
      nutrition:{protein:24,carbs:23,fat:34,fiber:18,vitamins:2,water:69,calories:422},
      effects:{satiety:28,energy:15,mood:1,health:3},
      allergen:"nuts",desc:"A smoked dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1055",name:"Glazed Miso Broth (spicy style)",diet:"photosynthetic",taste:"spicy",price:52,
      nutrition:{protein:39,carbs:56,fat:16,fiber:21,vitamins:29,water:77,calories:342},
      effects:{satiety:22,energy:-1,mood:2,health:3},
      allergen:"dairy",desc:"A glazed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1056",name:"Spiced Sea Grape (smoky style)",diet:"herbivore",taste:"earthy",price:34,
      nutrition:{protein:23,carbs:48,fat:23,fiber:18,vitamins:4,water:5,calories:302},
      effects:{satiety:41,energy:0,mood:1,health:-1},
      allergen:"spice",desc:"A spiced dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1057",name:"Chilled Dragonfruit (floral style)",diet:"carnivore",taste:"sour",price:39,
      nutrition:{protein:31,carbs:36,fat:34,fiber:22,vitamins:24,water:54,calories:305},
      effects:{satiety:9,energy:17,mood:-3,health:1},
      allergen:"none",desc:"A chilled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1058",name:"Baked Lychee (earthy style)",diet:"omnivore",taste:"bitter",price:44,
      nutrition:{protein:17,carbs:33,fat:28,fiber:8,vitamins:40,water:67,calories:251},
      effects:{satiety:11,energy:15,mood:8,health:3},
      allergen:"none",desc:"A baked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1059",name:"Braised Rambutan (bright style)",diet:"frugivore",taste:"floral",price:41,
      nutrition:{protein:37,carbs:27,fat:20,fiber:9,vitamins:49,water:18,calories:373},
      effects:{satiety:26,energy:11,mood:-1,health:5},
      allergen:"pollen",desc:"A braised dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1060",name:"Cured Mangosteen (sweet style)",diet:"nectarivore",taste:"sweet",price:24,
      nutrition:{protein:4,carbs:23,fat:10,fiber:5,vitamins:17,water:57,calories:363},
      effects:{satiety:19,energy:5,mood:14,health:0},
      allergen:"shellfish",desc:"A cured dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1061",name:"Whipped Durian Custard (sour style)",diet:"insectivore",taste:"umami",price:9,
      nutrition:{protein:34,carbs:20,fat:7,fiber:16,vitamins:48,water:65,calories:317},
      effects:{satiety:35,energy:0,mood:3,health:9},
      allergen:"nuts",desc:"A whipped dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1062",name:"Caramelized Jackfruit (salty style)",diet:"filter-feeder",taste:"smoky",price:34,
      nutrition:{protein:23,carbs:2,fat:15,fiber:1,vitamins:4,water:28,calories:208},
      effects:{satiety:44,energy:-4,mood:7,health:3},
      allergen:"dairy",desc:"A caramelized dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1063",name:"Herb-crusted Breadfruit (umami style)",diet:"photosynthetic",taste:"bright",price:19,
      nutrition:{protein:20,carbs:10,fat:12,fiber:15,vitamins:25,water:60,calories:88},
      effects:{satiety:41,energy:11,mood:-1,health:2},
      allergen:"spice",desc:"A herb-crusted dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1064",name:"Broth-simmered Taro Root (bitter style)",diet:"herbivore",taste:"salty",price:55,
      nutrition:{protein:7,carbs:4,fat:3,fiber:3,vitamins:15,water:64,calories:449},
      effects:{satiety:43,energy:13,mood:5,health:7},
      allergen:"none",desc:"A broth-simmered dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1065",name:"Raw Cassava (spicy style)",diet:"carnivore",taste:"spicy",price:7,
      nutrition:{protein:7,carbs:27,fat:18,fiber:6,vitamins:14,water:79,calories:356},
      effects:{satiety:42,energy:13,mood:11,health:1},
      allergen:"none",desc:"A raw dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1066",name:"Sun-dried Plantain (smoky style)",diet:"omnivore",taste:"earthy",price:22,
      nutrition:{protein:20,carbs:7,fat:6,fiber:1,vitamins:47,water:27,calories:294},
      effects:{satiety:13,energy:7,mood:5,health:8},
      allergen:"pollen",desc:"A sun-dried dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1067",name:"Stone-baked Okra (floral style)",diet:"frugivore",taste:"sour",price:39,
      nutrition:{protein:15,carbs:15,fat:2,fiber:15,vitamins:5,water:51,calories:190},
      effects:{satiety:14,energy:9,mood:7,health:3},
      allergen:"shellfish",desc:"A stone-baked dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1068",name:"Wok-tossed Eggplant (earthy style)",diet:"nectarivore",taste:"bitter",price:23,
      nutrition:{protein:3,carbs:30,fat:33,fiber:14,vitamins:20,water:17,calories:136},
      effects:{satiety:12,energy:1,mood:2,health:11},
      allergen:"nuts",desc:"A wok-tossed dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1069",name:"Steamed Bittermelon (bright style)",diet:"insectivore",taste:"floral",price:59,
      nutrition:{protein:10,carbs:21,fat:11,fiber:19,vitamins:29,water:24,calories:392},
      effects:{satiety:40,energy:3,mood:-1,health:2},
      allergen:"dairy",desc:"A steamed dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1070",name:"Grilled Winter Melon (sweet style)",diet:"filter-feeder",taste:"sweet",price:43,
      nutrition:{protein:23,carbs:28,fat:34,fiber:23,vitamins:45,water:49,calories:397},
      effects:{satiety:42,energy:11,mood:-2,health:11},
      allergen:"spice",desc:"A grilled dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1071",name:"Roasted Daikon (sour style)",diet:"photosynthetic",taste:"umami",price:12,
      nutrition:{protein:37,carbs:14,fat:22,fiber:12,vitamins:29,water:58,calories:227},
      effects:{satiety:45,energy:0,mood:7,health:9},
      allergen:"none",desc:"A roasted dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1072",name:"Pickled Burdock (salty style)",diet:"herbivore",taste:"smoky",price:40,
      nutrition:{protein:17,carbs:48,fat:2,fiber:5,vitamins:18,water:75,calories:371},
      effects:{satiety:11,energy:5,mood:5,health:1},
      allergen:"none",desc:"A pickled dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1073",name:"Fermented Lotus Root (umami style)",diet:"carnivore",taste:"bright",price:27,
      nutrition:{protein:10,carbs:50,fat:0,fiber:23,vitamins:15,water:32,calories:217},
      effects:{satiety:44,energy:-3,mood:-1,health:7},
      allergen:"pollen",desc:"A fermented dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1074",name:"Smoked Water Chestnut (bitter style)",diet:"omnivore",taste:"salty",price:45,
      nutrition:{protein:12,carbs:47,fat:12,fiber:9,vitamins:26,water:40,calories:153},
      effects:{satiety:10,energy:-4,mood:11,health:-1},
      allergen:"shellfish",desc:"A smoked dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1075",name:"Glazed Edamame (spicy style)",diet:"frugivore",taste:"spicy",price:28,
      nutrition:{protein:7,carbs:57,fat:26,fiber:22,vitamins:30,water:51,calories:380},
      effects:{satiety:38,energy:12,mood:7,health:6},
      allergen:"nuts",desc:"A glazed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1076",name:"Spiced Tofu Skin (smoky style)",diet:"nectarivore",taste:"earthy",price:8,
      nutrition:{protein:29,carbs:57,fat:14,fiber:13,vitamins:34,water:8,calories:542},
      effects:{satiety:28,energy:-1,mood:3,health:11},
      allergen:"dairy",desc:"A spiced dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1077",name:"Chilled Tempeh (floral style)",diet:"insectivore",taste:"sour",price:21,
      nutrition:{protein:24,carbs:13,fat:31,fiber:14,vitamins:43,water:54,calories:339},
      effects:{satiety:39,energy:3,mood:5,health:11},
      allergen:"spice",desc:"A chilled dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1078",name:"Baked Natto (earthy style)",diet:"filter-feeder",taste:"bitter",price:39,
      nutrition:{protein:14,carbs:5,fat:29,fiber:3,vitamins:21,water:20,calories:60},
      effects:{satiety:12,energy:2,mood:6,health:8},
      allergen:"none",desc:"A baked dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1079",name:"Braised Kimchi Leaf (bright style)",diet:"photosynthetic",taste:"floral",price:53,
      nutrition:{protein:4,carbs:44,fat:0,fiber:24,vitamins:30,water:85,calories:498},
      effects:{satiety:32,energy:5,mood:6,health:8},
      allergen:"none",desc:"A braised dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1080",name:"Cured Pickled Radish (sweet style)",diet:"herbivore",taste:"sweet",price:37,
      nutrition:{protein:19,carbs:54,fat:5,fiber:4,vitamins:45,water:69,calories:209},
      effects:{satiety:45,energy:13,mood:5,health:2},
      allergen:"pollen",desc:"A cured dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1081",name:"Whipped Fermented Bean Curd (sour style)",diet:"carnivore",taste:"umami",price:16,
      nutrition:{protein:18,carbs:26,fat:29,fiber:18,vitamins:36,water:13,calories:149},
      effects:{satiety:19,energy:4,mood:8,health:1},
      allergen:"shellfish",desc:"A whipped dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1082",name:"Caramelized Tea Egg (salty style)",diet:"omnivore",taste:"smoky",price:30,
      nutrition:{protein:9,carbs:40,fat:10,fiber:8,vitamins:3,water:12,calories:44},
      effects:{satiety:27,energy:13,mood:-3,health:1},
      allergen:"nuts",desc:"A caramelized dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1083",name:"Herb-crusted Century Egg (umami style)",diet:"frugivore",taste:"bright",price:4,
      nutrition:{protein:28,carbs:19,fat:31,fiber:10,vitamins:14,water:64,calories:351},
      effects:{satiety:33,energy:6,mood:5,health:-2},
      allergen:"dairy",desc:"A herb-crusted dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1084",name:"Broth-simmered Salted Duck Egg (bitter style)",diet:"nectarivore",taste:"salty",price:45,
      nutrition:{protein:14,carbs:44,fat:27,fiber:6,vitamins:19,water:32,calories:424},
      effects:{satiety:11,energy:-4,mood:2,health:10},
      allergen:"spice",desc:"A broth-simmered dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1085",name:"Raw Quail Egg (spicy style)",diet:"insectivore",taste:"spicy",price:32,
      nutrition:{protein:14,carbs:53,fat:3,fiber:24,vitamins:42,water:8,calories:344},
      effects:{satiety:12,energy:3,mood:0,health:9},
      allergen:"none",desc:"A raw dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1086",name:"Sun-dried Salmon Roe (smoky style)",diet:"filter-feeder",taste:"earthy",price:52,
      nutrition:{protein:23,carbs:34,fat:7,fiber:2,vitamins:49,water:45,calories:82},
      effects:{satiety:43,energy:12,mood:-2,health:-1},
      allergen:"none",desc:"A sun-dried dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1087",name:"Stone-baked Sea Urchin (floral style)",diet:"photosynthetic",taste:"sour",price:23,
      nutrition:{protein:24,carbs:7,fat:27,fiber:1,vitamins:28,water:7,calories:197},
      effects:{satiety:10,energy:-4,mood:2,health:11},
      allergen:"pollen",desc:"A stone-baked dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1088",name:"Wok-tossed Oyster (earthy style)",diet:"herbivore",taste:"bitter",price:27,
      nutrition:{protein:21,carbs:28,fat:26,fiber:5,vitamins:45,water:58,calories:387},
      effects:{satiety:43,energy:11,mood:11,health:6},
      allergen:"shellfish",desc:"A wok-tossed dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1089",name:"Steamed Scallop (bright style)",diet:"carnivore",taste:"floral",price:59,
      nutrition:{protein:11,carbs:21,fat:26,fiber:10,vitamins:18,water:49,calories:166},
      effects:{satiety:21,energy:2,mood:12,health:4},
      allergen:"nuts",desc:"A steamed dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1090",name:"Grilled Abalone (sweet style)",diet:"omnivore",taste:"sweet",price:21,
      nutrition:{protein:16,carbs:40,fat:11,fiber:10,vitamins:15,water:7,calories:130},
      effects:{satiety:26,energy:-1,mood:4,health:8},
      allergen:"dairy",desc:"A grilled dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1091",name:"Roasted Geoduck (sour style)",diet:"frugivore",taste:"umami",price:4,
      nutrition:{protein:28,carbs:32,fat:34,fiber:6,vitamins:16,water:27,calories:63},
      effects:{satiety:8,energy:-3,mood:3,health:10},
      allergen:"spice",desc:"A roasted dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1092",name:"Pickled Razor Clam (salty style)",diet:"nectarivore",taste:"smoky",price:21,
      nutrition:{protein:33,carbs:18,fat:26,fiber:23,vitamins:19,water:52,calories:59},
      effects:{satiety:17,energy:0,mood:2,health:9},
      allergen:"none",desc:"A pickled dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1093",name:"Fermented Mussel (umami style)",diet:"insectivore",taste:"bright",price:59,
      nutrition:{protein:20,carbs:57,fat:24,fiber:7,vitamins:46,water:39,calories:453},
      effects:{satiety:20,energy:4,mood:7,health:4},
      allergen:"none",desc:"A fermented dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1094",name:"Smoked Squid Ink Noodle (bitter style)",diet:"filter-feeder",taste:"salty",price:20,
      nutrition:{protein:4,carbs:4,fat:34,fiber:4,vitamins:5,water:21,calories:401},
      effects:{satiety:37,energy:-2,mood:-3,health:7},
      allergen:"pollen",desc:"A smoked dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1095",name:"Glazed Octopus Arm (spicy style)",diet:"photosynthetic",taste:"spicy",price:28,
      nutrition:{protein:22,carbs:27,fat:13,fiber:12,vitamins:4,water:88,calories:58},
      effects:{satiety:27,energy:12,mood:8,health:1},
      allergen:"shellfish",desc:"A glazed dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1096",name:"Spiced Crab Roe (smoky style)",diet:"herbivore",taste:"earthy",price:37,
      nutrition:{protein:12,carbs:24,fat:19,fiber:8,vitamins:27,water:37,calories:430},
      effects:{satiety:34,energy:6,mood:10,health:9},
      allergen:"nuts",desc:"A spiced dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1097",name:"Chilled Lobster Tail (floral style)",diet:"carnivore",taste:"sour",price:34,
      nutrition:{protein:0,carbs:16,fat:32,fiber:21,vitamins:45,water:41,calories:187},
      effects:{satiety:29,energy:6,mood:-1,health:1},
      allergen:"dairy",desc:"A chilled dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1098",name:"Baked Shrimp Paste (earthy style)",diet:"omnivore",taste:"bitter",price:62,
      nutrition:{protein:17,carbs:51,fat:5,fiber:5,vitamins:0,water:69,calories:282},
      effects:{satiety:41,energy:10,mood:9,health:3},
      allergen:"spice",desc:"A baked dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1099",name:"Braised Fish Sauce Caramel (bright style)",diet:"frugivore",taste:"floral",price:27,
      nutrition:{protein:28,carbs:0,fat:13,fiber:10,vitamins:22,water:78,calories:491},
      effects:{satiety:23,energy:4,mood:14,health:6},
      allergen:"none",desc:"A braised dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1100",name:"Cured Shrimp Cracker (sweet style)",diet:"nectarivore",taste:"sweet",price:59,
      nutrition:{protein:20,carbs:59,fat:11,fiber:20,vitamins:13,water:74,calories:535},
      effects:{satiety:44,energy:5,mood:13,health:3},
      allergen:"none",desc:"A cured dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1101",name:"Whipped Rice Paper Roll (sour style)",diet:"insectivore",taste:"umami",price:37,
      nutrition:{protein:16,carbs:49,fat:26,fiber:19,vitamins:8,water:19,calories:211},
      effects:{satiety:35,energy:10,mood:0,health:10},
      allergen:"pollen",desc:"A whipped dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1102",name:"Caramelized Spring Roll (salty style)",diet:"filter-feeder",taste:"smoky",price:11,
      nutrition:{protein:21,carbs:33,fat:5,fiber:19,vitamins:9,water:19,calories:511},
      effects:{satiety:36,energy:0,mood:-3,health:8},
      allergen:"shellfish",desc:"A caramelized dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1103",name:"Herb-crusted Dumpling (umami style)",diet:"photosynthetic",taste:"bright",price:58,
      nutrition:{protein:35,carbs:46,fat:28,fiber:6,vitamins:18,water:67,calories:53},
      effects:{satiety:8,energy:17,mood:-3,health:1},
      allergen:"nuts",desc:"A herb-crusted dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1104",name:"Broth-simmered Wonton (bitter style)",diet:"herbivore",taste:"salty",price:23,
      nutrition:{protein:30,carbs:35,fat:12,fiber:0,vitamins:46,water:53,calories:347},
      effects:{satiety:25,energy:7,mood:10,health:6},
      allergen:"dairy",desc:"A broth-simmered dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1105",name:"Raw Bao Bun (spicy style)",diet:"carnivore",taste:"spicy",price:17,
      nutrition:{protein:11,carbs:11,fat:24,fiber:14,vitamins:21,water:47,calories:450},
      effects:{satiety:38,energy:11,mood:3,health:7},
      allergen:"spice",desc:"A raw dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1106",name:"Sun-dried Scallion Pancake (smoky style)",diet:"omnivore",taste:"earthy",price:9,
      nutrition:{protein:2,carbs:5,fat:2,fiber:8,vitamins:49,water:15,calories:309},
      effects:{satiety:26,energy:8,mood:0,health:9},
      allergen:"none",desc:"A sun-dried dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1107",name:"Stone-baked Turnip Cake (floral style)",diet:"frugivore",taste:"sour",price:13,
      nutrition:{protein:17,carbs:22,fat:11,fiber:13,vitamins:37,water:22,calories:180},
      effects:{satiety:35,energy:12,mood:10,health:4},
      allergen:"none",desc:"A stone-baked dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1108",name:"Wok-tossed Taro Cake (earthy style)",diet:"nectarivore",taste:"bitter",price:54,
      nutrition:{protein:16,carbs:38,fat:11,fiber:23,vitamins:18,water:69,calories:437},
      effects:{satiety:30,energy:17,mood:12,health:11},
      allergen:"pollen",desc:"A wok-tossed dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1109",name:"Steamed Pineapple Cake (bright style)",diet:"insectivore",taste:"floral",price:18,
      nutrition:{protein:18,carbs:9,fat:26,fiber:16,vitamins:37,water:89,calories:123},
      effects:{satiety:42,energy:14,mood:-3,health:0},
      allergen:"shellfish",desc:"A steamed dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1110",name:"Grilled Mooncake (sweet style)",diet:"filter-feeder",taste:"sweet",price:54,
      nutrition:{protein:21,carbs:8,fat:0,fiber:21,vitamins:27,water:40,calories:322},
      effects:{satiety:18,energy:1,mood:3,health:3},
      allergen:"nuts",desc:"A grilled dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1111",name:"Roasted Tangyuan (sour style)",diet:"photosynthetic",taste:"umami",price:23,
      nutrition:{protein:10,carbs:47,fat:31,fiber:12,vitamins:19,water:58,calories:417},
      effects:{satiety:28,energy:6,mood:-1,health:9},
      allergen:"dairy",desc:"A roasted dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1112",name:"Pickled Shaved Ice (salty style)",diet:"herbivore",taste:"smoky",price:6,
      nutrition:{protein:7,carbs:58,fat:10,fiber:22,vitamins:17,water:31,calories:122},
      effects:{satiety:43,energy:-1,mood:11,health:-1},
      allergen:"spice",desc:"A pickled dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1113",name:"Fermented Grass Jelly (umami style)",diet:"carnivore",taste:"bright",price:43,
      nutrition:{protein:29,carbs:29,fat:3,fiber:18,vitamins:40,water:77,calories:76},
      effects:{satiety:45,energy:14,mood:3,health:7},
      allergen:"none",desc:"A fermented dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1114",name:"Smoked Aiyu Jelly (bitter style)",diet:"omnivore",taste:"salty",price:14,
      nutrition:{protein:13,carbs:8,fat:28,fiber:22,vitamins:40,water:61,calories:58},
      effects:{satiety:24,energy:-1,mood:10,health:3},
      allergen:"none",desc:"A smoked dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1115",name:"Glazed Bubble Tea Pudding (spicy style)",diet:"frugivore",taste:"spicy",price:9,
      nutrition:{protein:39,carbs:47,fat:3,fiber:1,vitamins:24,water:30,calories:407},
      effects:{satiety:17,energy:5,mood:4,health:5},
      allergen:"pollen",desc:"A glazed dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1116",name:"Chilled Moonmelon (smoky style)",diet:"nectarivore",taste:"earthy",price:43,
      nutrition:{protein:14,carbs:10,fat:33,fiber:13,vitamins:25,water:50,calories:475},
      effects:{satiety:11,energy:7,mood:5,health:-2},
      allergen:"shellfish",desc:"A chilled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1117",name:"Baked Emberpepper (floral style)",diet:"insectivore",taste:"sour",price:29,
      nutrition:{protein:22,carbs:20,fat:9,fiber:16,vitamins:17,water:77,calories:309},
      effects:{satiety:31,energy:7,mood:0,health:6},
      allergen:"nuts",desc:"A baked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1118",name:"Braised Tidekelp (earthy style)",diet:"filter-feeder",taste:"bitter",price:29,
      nutrition:{protein:39,carbs:28,fat:10,fiber:4,vitamins:29,water:20,calories:432},
      effects:{satiety:24,energy:17,mood:-3,health:4},
      allergen:"dairy",desc:"A braised dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1119",name:"Cured Honeycomb (bright style)",diet:"photosynthetic",taste:"floral",price:17,
      nutrition:{protein:21,carbs:58,fat:23,fiber:7,vitamins:45,water:10,calories:228},
      effects:{satiety:43,energy:7,mood:-2,health:11},
      allergen:"spice",desc:"A cured dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1120",name:"Whipped Starfruit (sweet style)",diet:"herbivore",taste:"sweet",price:53,
      nutrition:{protein:31,carbs:57,fat:8,fiber:13,vitamins:2,water:62,calories:251},
      effects:{satiety:25,energy:6,mood:4,health:-1},
      allergen:"none",desc:"A whipped dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1121",name:"Caramelized Mossberry (sour style)",diet:"carnivore",taste:"umami",price:21,
      nutrition:{protein:1,carbs:47,fat:26,fiber:3,vitamins:6,water:18,calories:114},
      effects:{satiety:16,energy:14,mood:8,health:11},
      allergen:"none",desc:"A caramelized dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1122",name:"Herb-crusted Golden Yam (salty style)",diet:"omnivore",taste:"smoky",price:32,
      nutrition:{protein:8,carbs:45,fat:13,fiber:22,vitamins:48,water:68,calories:175},
      effects:{satiety:36,energy:12,mood:-1,health:0},
      allergen:"pollen",desc:"A herb-crusted dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1123",name:"Broth-simmered Crystal Pear (umami style)",diet:"frugivore",taste:"bright",price:60,
      nutrition:{protein:27,carbs:33,fat:8,fiber:1,vitamins:15,water:38,calories:449},
      effects:{satiety:8,energy:3,mood:4,health:7},
      allergen:"shellfish",desc:"A broth-simmered dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1124",name:"Raw Smoked Eel (bitter style)",diet:"nectarivore",taste:"salty",price:21,
      nutrition:{protein:20,carbs:38,fat:11,fiber:5,vitamins:44,water:11,calories:274},
      effects:{satiety:16,energy:15,mood:5,health:3},
      allergen:"nuts",desc:"A raw dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1125",name:"Sun-dried Lotus Seed (spicy style)",diet:"insectivore",taste:"spicy",price:3,
      nutrition:{protein:38,carbs:20,fat:21,fiber:11,vitamins:18,water:39,calories:227},
      effects:{satiety:44,energy:0,mood:11,health:5},
      allergen:"dairy",desc:"A sun-dried dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1126",name:"Stone-baked Bamboo Shoot (smoky style)",diet:"filter-feeder",taste:"earthy",price:36,
      nutrition:{protein:7,carbs:32,fat:31,fiber:7,vitamins:13,water:76,calories:213},
      effects:{satiety:34,energy:3,mood:14,health:-2},
      allergen:"spice",desc:"A stone-baked dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1127",name:"Wok-tossed Cloud Mushroom (floral style)",diet:"photosynthetic",taste:"sour",price:44,
      nutrition:{protein:29,carbs:18,fat:2,fiber:14,vitamins:40,water:67,calories:414},
      effects:{satiety:10,energy:2,mood:14,health:0},
      allergen:"none",desc:"A wok-tossed dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1128",name:"Steamed Salt Plum (earthy style)",diet:"herbivore",taste:"bitter",price:27,
      nutrition:{protein:21,carbs:49,fat:17,fiber:17,vitamins:8,water:20,calories:491},
      effects:{satiety:12,energy:-1,mood:10,health:4},
      allergen:"none",desc:"A steamed dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1129",name:"Grilled Firefly Fig (bright style)",diet:"carnivore",taste:"floral",price:60,
      nutrition:{protein:32,carbs:53,fat:18,fiber:7,vitamins:28,water:80,calories:535},
      effects:{satiety:19,energy:14,mood:3,health:8},
      allergen:"pollen",desc:"A grilled dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1130",name:"Roasted Frost Grape (sweet style)",diet:"omnivore",taste:"sweet",price:53,
      nutrition:{protein:9,carbs:33,fat:24,fiber:10,vitamins:36,water:50,calories:442},
      effects:{satiety:39,energy:1,mood:5,health:3},
      allergen:"shellfish",desc:"A roasted dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1131",name:"Pickled Amber Nut (sour style)",diet:"frugivore",taste:"umami",price:40,
      nutrition:{protein:6,carbs:19,fat:4,fiber:21,vitamins:31,water:7,calories:91},
      effects:{satiety:21,energy:5,mood:2,health:7},
      allergen:"nuts",desc:"A pickled dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1132",name:"Fermented Coral Shrimp (salty style)",diet:"nectarivore",taste:"smoky",price:7,
      nutrition:{protein:34,carbs:1,fat:29,fiber:7,vitamins:1,water:15,calories:529},
      effects:{satiety:13,energy:5,mood:-3,health:2},
      allergen:"dairy",desc:"A fermented dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1133",name:"Smoked Pine Pollen Cake (umami style)",diet:"insectivore",taste:"bright",price:30,
      nutrition:{protein:2,carbs:8,fat:1,fiber:24,vitamins:35,water:41,calories:408},
      effects:{satiety:38,energy:9,mood:-1,health:-1},
      allergen:"spice",desc:"A smoked dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1134",name:"Glazed River Trout (bitter style)",diet:"filter-feeder",taste:"salty",price:51,
      nutrition:{protein:27,carbs:37,fat:21,fiber:17,vitamins:8,water:24,calories:109},
      effects:{satiety:9,energy:-2,mood:5,health:8},
      allergen:"none",desc:"A glazed dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1135",name:"Spiced Sun-Dried Tomato (spicy style)",diet:"photosynthetic",taste:"spicy",price:35,
      nutrition:{protein:5,carbs:18,fat:22,fiber:4,vitamins:46,water:26,calories:398},
      effects:{satiety:19,energy:12,mood:11,health:4},
      allergen:"none",desc:"A spiced dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1136",name:"Chilled Velvet Bean (smoky style)",diet:"herbivore",taste:"earthy",price:54,
      nutrition:{protein:29,carbs:30,fat:6,fiber:11,vitamins:15,water:71,calories:557},
      effects:{satiety:41,energy:2,mood:13,health:-1},
      allergen:"pollen",desc:"A chilled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1137",name:"Baked Spice Bark (floral style)",diet:"carnivore",taste:"sour",price:41,
      nutrition:{protein:33,carbs:15,fat:6,fiber:1,vitamins:2,water:26,calories:43},
      effects:{satiety:33,energy:0,mood:6,health:5},
      allergen:"shellfish",desc:"A baked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1138",name:"Braised Pearl Barley (earthy style)",diet:"omnivore",taste:"bitter",price:47,
      nutrition:{protein:34,carbs:21,fat:17,fiber:10,vitamins:14,water:77,calories:427},
      effects:{satiety:43,energy:4,mood:1,health:9},
      allergen:"nuts",desc:"A braised dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1139",name:"Cured Wild Garlic (bright style)",diet:"frugivore",taste:"floral",price:48,
      nutrition:{protein:21,carbs:28,fat:30,fiber:19,vitamins:40,water:18,calories:425},
      effects:{satiety:30,energy:2,mood:12,health:-1},
      allergen:"dairy",desc:"A cured dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1140",name:"Whipped Saffron Rice (sweet style)",diet:"nectarivore",taste:"sweet",price:14,
      nutrition:{protein:10,carbs:46,fat:32,fiber:18,vitamins:48,water:78,calories:542},
      effects:{satiety:22,energy:-2,mood:-2,health:8},
      allergen:"spice",desc:"A whipped dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1141",name:"Caramelized Coconut Heart (sour style)",diet:"insectivore",taste:"umami",price:16,
      nutrition:{protein:13,carbs:1,fat:29,fiber:14,vitamins:12,water:20,calories:186},
      effects:{satiety:41,energy:2,mood:2,health:1},
      allergen:"none",desc:"A caramelized dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1142",name:"Herb-crusted Tamarind Pod (salty style)",diet:"filter-feeder",taste:"smoky",price:29,
      nutrition:{protein:38,carbs:34,fat:2,fiber:1,vitamins:47,water:10,calories:216},
      effects:{satiety:28,energy:7,mood:3,health:5},
      allergen:"none",desc:"A herb-crusted dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1143",name:"Broth-simmered Quince (umami style)",diet:"photosynthetic",taste:"bright",price:12,
      nutrition:{protein:16,carbs:35,fat:18,fiber:9,vitamins:16,water:22,calories:362},
      effects:{satiety:34,energy:0,mood:4,health:1},
      allergen:"pollen",desc:"A broth-simmered dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1144",name:"Raw Persimmon (bitter style)",diet:"herbivore",taste:"salty",price:35,
      nutrition:{protein:7,carbs:21,fat:33,fiber:2,vitamins:20,water:17,calories:505},
      effects:{satiety:24,energy:2,mood:5,health:0},
      allergen:"shellfish",desc:"A raw dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1145",name:"Sun-dried Jujube (spicy style)",diet:"carnivore",taste:"spicy",price:52,
      nutrition:{protein:21,carbs:43,fat:18,fiber:14,vitamins:25,water:88,calories:121},
      effects:{satiety:44,energy:12,mood:13,health:2},
      allergen:"nuts",desc:"A sun-dried dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1146",name:"Stone-baked Goji Cluster (smoky style)",diet:"omnivore",taste:"earthy",price:6,
      nutrition:{protein:24,carbs:14,fat:5,fiber:6,vitamins:26,water:76,calories:155},
      effects:{satiety:34,energy:11,mood:-3,health:2},
      allergen:"dairy",desc:"A stone-baked dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1147",name:"Wok-tossed Sesame Crisp (floral style)",diet:"frugivore",taste:"sour",price:13,
      nutrition:{protein:27,carbs:8,fat:2,fiber:7,vitamins:30,water:56,calories:518},
      effects:{satiety:18,energy:-3,mood:3,health:7},
      allergen:"spice",desc:"A wok-tossed dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1148",name:"Steamed Miso Broth (earthy style)",diet:"nectarivore",taste:"bitter",price:53,
      nutrition:{protein:39,carbs:2,fat:12,fiber:5,vitamins:21,water:43,calories:475},
      effects:{satiety:23,energy:0,mood:10,health:2},
      allergen:"none",desc:"A steamed dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1149",name:"Grilled Sea Grape (bright style)",diet:"insectivore",taste:"floral",price:14,
      nutrition:{protein:26,carbs:24,fat:19,fiber:13,vitamins:23,water:70,calories:559},
      effects:{satiety:32,energy:8,mood:0,health:9},
      allergen:"none",desc:"A grilled dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1150",name:"Roasted Dragonfruit (sweet style)",diet:"filter-feeder",taste:"sweet",price:4,
      nutrition:{protein:14,carbs:25,fat:9,fiber:14,vitamins:38,water:79,calories:512},
      effects:{satiety:31,energy:9,mood:7,health:9},
      allergen:"pollen",desc:"A roasted dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1151",name:"Pickled Lychee (sour style)",diet:"photosynthetic",taste:"umami",price:14,
      nutrition:{protein:27,carbs:36,fat:16,fiber:0,vitamins:5,water:62,calories:331},
      effects:{satiety:29,energy:10,mood:-3,health:0},
      allergen:"shellfish",desc:"A pickled dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1152",name:"Fermented Rambutan (salty style)",diet:"herbivore",taste:"smoky",price:31,
      nutrition:{protein:20,carbs:23,fat:16,fiber:22,vitamins:33,water:7,calories:513},
      effects:{satiety:45,energy:-4,mood:4,health:7},
      allergen:"nuts",desc:"A fermented dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1153",name:"Smoked Mangosteen (umami style)",diet:"carnivore",taste:"bright",price:56,
      nutrition:{protein:20,carbs:43,fat:25,fiber:15,vitamins:7,water:37,calories:468},
      effects:{satiety:11,energy:-1,mood:1,health:7},
      allergen:"dairy",desc:"A smoked dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1154",name:"Glazed Durian Custard (bitter style)",diet:"omnivore",taste:"salty",price:29,
      nutrition:{protein:30,carbs:10,fat:1,fiber:14,vitamins:36,water:32,calories:253},
      effects:{satiety:12,energy:8,mood:12,health:2},
      allergen:"spice",desc:"A glazed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1155",name:"Spiced Jackfruit (spicy style)",diet:"frugivore",taste:"spicy",price:21,
      nutrition:{protein:8,carbs:10,fat:8,fiber:7,vitamins:20,water:37,calories:44},
      effects:{satiety:27,energy:0,mood:11,health:8},
      allergen:"none",desc:"A spiced dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1156",name:"Chilled Breadfruit (smoky style)",diet:"nectarivore",taste:"earthy",price:8,
      nutrition:{protein:9,carbs:40,fat:11,fiber:0,vitamins:1,water:55,calories:191},
      effects:{satiety:20,energy:9,mood:4,health:8},
      allergen:"none",desc:"A chilled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1157",name:"Baked Taro Root (floral style)",diet:"insectivore",taste:"sour",price:10,
      nutrition:{protein:29,carbs:1,fat:12,fiber:6,vitamins:17,water:82,calories:245},
      effects:{satiety:25,energy:15,mood:4,health:3},
      allergen:"pollen",desc:"A baked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1158",name:"Braised Cassava (earthy style)",diet:"filter-feeder",taste:"bitter",price:5,
      nutrition:{protein:2,carbs:28,fat:27,fiber:22,vitamins:7,water:30,calories:40},
      effects:{satiety:37,energy:-1,mood:9,health:10},
      allergen:"shellfish",desc:"A braised dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1159",name:"Cured Plantain (bright style)",diet:"photosynthetic",taste:"floral",price:10,
      nutrition:{protein:1,carbs:36,fat:10,fiber:15,vitamins:41,water:58,calories:431},
      effects:{satiety:18,energy:8,mood:2,health:-1},
      allergen:"nuts",desc:"A cured dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1160",name:"Whipped Okra (sweet style)",diet:"herbivore",taste:"sweet",price:5,
      nutrition:{protein:37,carbs:6,fat:21,fiber:19,vitamins:10,water:30,calories:454},
      effects:{satiety:41,energy:13,mood:3,health:-1},
      allergen:"dairy",desc:"A whipped dish suited to herbivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1161",name:"Caramelized Eggplant (sour style)",diet:"carnivore",taste:"umami",price:19,
      nutrition:{protein:36,carbs:47,fat:6,fiber:21,vitamins:13,water:10,calories:322},
      effects:{satiety:15,energy:10,mood:7,health:2},
      allergen:"spice",desc:"A caramelized dish suited to carnivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1162",name:"Herb-crusted Bittermelon (salty style)",diet:"omnivore",taste:"smoky",price:9,
      nutrition:{protein:6,carbs:29,fat:21,fiber:23,vitamins:22,water:36,calories:321},
      effects:{satiety:18,energy:-4,mood:12,health:1},
      allergen:"none",desc:"A herb-crusted dish suited to omnivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1163",name:"Broth-simmered Winter Melon (umami style)",diet:"frugivore",taste:"bright",price:20,
      nutrition:{protein:34,carbs:8,fat:7,fiber:18,vitamins:7,water:22,calories:267},
      effects:{satiety:11,energy:-1,mood:9,health:3},
      allergen:"none",desc:"A broth-simmered dish suited to frugivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1164",name:"Raw Daikon (bitter style)",diet:"nectarivore",taste:"salty",price:34,
      nutrition:{protein:39,carbs:12,fat:27,fiber:14,vitamins:49,water:21,calories:341},
      effects:{satiety:23,energy:6,mood:12,health:-1},
      allergen:"pollen",desc:"A raw dish suited to nectarivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1165",name:"Sun-dried Burdock (spicy style)",diet:"insectivore",taste:"spicy",price:9,
      nutrition:{protein:16,carbs:4,fat:4,fiber:11,vitamins:8,water:45,calories:165},
      effects:{satiety:13,energy:5,mood:1,health:-1},
      allergen:"shellfish",desc:"A sun-dried dish suited to insectivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1166",name:"Stone-baked Lotus Root (smoky style)",diet:"filter-feeder",taste:"earthy",price:51,
      nutrition:{protein:30,carbs:50,fat:18,fiber:12,vitamins:43,water:37,calories:379},
      effects:{satiety:41,energy:17,mood:8,health:-2},
      allergen:"nuts",desc:"A stone-baked dish suited to filter-feeder appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1167",name:"Wok-tossed Water Chestnut (floral style)",diet:"photosynthetic",taste:"sour",price:13,
      nutrition:{protein:38,carbs:36,fat:30,fiber:2,vitamins:43,water:7,calories:281},
      effects:{satiety:32,energy:4,mood:6,health:-2},
      allergen:"dairy",desc:"A wok-tossed dish suited to photosynthetic appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1168",name:"Steamed Edamame (earthy style)",diet:"herbivore",taste:"bitter",price:26,
      nutrition:{protein:17,carbs:14,fat:2,fiber:14,vitamins:17,water:10,calories:503},
      effects:{satiety:15,energy:2,mood:14,health:0},
      allergen:"spice",desc:"A steamed dish suited to herbivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1169",name:"Grilled Tofu Skin (bright style)",diet:"carnivore",taste:"floral",price:32,
      nutrition:{protein:12,carbs:47,fat:31,fiber:11,vitamins:6,water:31,calories:140},
      effects:{satiety:29,energy:3,mood:9,health:10},
      allergen:"none",desc:"A grilled dish suited to carnivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1170",name:"Roasted Tempeh (sweet style)",diet:"omnivore",taste:"sweet",price:30,
      nutrition:{protein:2,carbs:15,fat:10,fiber:22,vitamins:29,water:78,calories:216},
      effects:{satiety:26,energy:-1,mood:-1,health:4},
      allergen:"none",desc:"A roasted dish suited to omnivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1171",name:"Pickled Natto (sour style)",diet:"frugivore",taste:"umami",price:8,
      nutrition:{protein:18,carbs:33,fat:0,fiber:8,vitamins:11,water:30,calories:536},
      effects:{satiety:38,energy:4,mood:9,health:8},
      allergen:"pollen",desc:"A pickled dish suited to frugivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1172",name:"Fermented Kimchi Leaf (salty style)",diet:"nectarivore",taste:"smoky",price:41,
      nutrition:{protein:28,carbs:34,fat:9,fiber:19,vitamins:37,water:35,calories:333},
      effects:{satiety:25,energy:2,mood:5,health:7},
      allergen:"shellfish",desc:"A fermented dish suited to nectarivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1173",name:"Smoked Pickled Radish (umami style)",diet:"insectivore",taste:"bright",price:3,
      nutrition:{protein:38,carbs:41,fat:30,fiber:11,vitamins:9,water:85,calories:394},
      effects:{satiety:24,energy:7,mood:14,health:4},
      allergen:"nuts",desc:"A smoked dish suited to insectivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1174",name:"Glazed Fermented Bean Curd (bitter style)",diet:"filter-feeder",taste:"salty",price:16,
      nutrition:{protein:26,carbs:45,fat:0,fiber:6,vitamins:18,water:9,calories:347},
      effects:{satiety:17,energy:13,mood:4,health:2},
      allergen:"dairy",desc:"A glazed dish suited to filter-feeder appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1175",name:"Spiced Tea Egg (spicy style)",diet:"photosynthetic",taste:"spicy",price:50,
      nutrition:{protein:24,carbs:52,fat:13,fiber:14,vitamins:20,water:35,calories:183},
      effects:{satiety:34,energy:3,mood:4,health:3},
      allergen:"spice",desc:"A spiced dish suited to photosynthetic appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1176",name:"Chilled Century Egg (smoky style)",diet:"herbivore",taste:"earthy",price:48,
      nutrition:{protein:17,carbs:12,fat:34,fiber:14,vitamins:43,water:56,calories:129},
      effects:{satiety:25,energy:2,mood:-3,health:4},
      allergen:"none",desc:"A chilled dish suited to herbivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1177",name:"Baked Salted Duck Egg (floral style)",diet:"carnivore",taste:"sour",price:52,
      nutrition:{protein:5,carbs:34,fat:0,fiber:10,vitamins:12,water:46,calories:436},
      effects:{satiety:28,energy:-1,mood:10,health:10},
      allergen:"none",desc:"A baked dish suited to carnivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1178",name:"Braised Quail Egg (earthy style)",diet:"omnivore",taste:"bitter",price:21,
      nutrition:{protein:2,carbs:59,fat:31,fiber:14,vitamins:45,water:60,calories:284},
      effects:{satiety:25,energy:1,mood:14,health:-1},
      allergen:"pollen",desc:"A braised dish suited to omnivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1179",name:"Cured Salmon Roe (bright style)",diet:"frugivore",taste:"floral",price:50,
      nutrition:{protein:38,carbs:23,fat:12,fiber:7,vitamins:27,water:18,calories:317},
      effects:{satiety:39,energy:12,mood:8,health:4},
      allergen:"shellfish",desc:"A cured dish suited to frugivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1180",name:"Whipped Sea Urchin (sweet style)",diet:"nectarivore",taste:"sweet",price:17,
      nutrition:{protein:28,carbs:9,fat:28,fiber:4,vitamins:48,water:3,calories:396},
      effects:{satiety:41,energy:15,mood:13,health:2},
      allergen:"nuts",desc:"A whipped dish suited to nectarivore appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1181",name:"Caramelized Oyster (sour style)",diet:"insectivore",taste:"umami",price:55,
      nutrition:{protein:17,carbs:30,fat:23,fiber:22,vitamins:23,water:49,calories:259},
      effects:{satiety:40,energy:2,mood:2,health:0},
      allergen:"dairy",desc:"A caramelized dish suited to insectivore appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1182",name:"Herb-crusted Scallop (salty style)",diet:"filter-feeder",taste:"smoky",price:24,
      nutrition:{protein:16,carbs:19,fat:17,fiber:15,vitamins:35,water:46,calories:431},
      effects:{satiety:35,energy:16,mood:2,health:0},
      allergen:"spice",desc:"A herb-crusted dish suited to filter-feeder appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1183",name:"Broth-simmered Abalone (umami style)",diet:"photosynthetic",taste:"bright",price:12,
      nutrition:{protein:21,carbs:39,fat:29,fiber:14,vitamins:40,water:3,calories:365},
      effects:{satiety:29,energy:4,mood:8,health:3},
      allergen:"none",desc:"A broth-simmered dish suited to photosynthetic appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1184",name:"Raw Geoduck (bitter style)",diet:"herbivore",taste:"salty",price:49,
      nutrition:{protein:36,carbs:27,fat:8,fiber:12,vitamins:37,water:89,calories:74},
      effects:{satiety:31,energy:6,mood:6,health:7},
      allergen:"none",desc:"A raw dish suited to herbivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1185",name:"Sun-dried Razor Clam (spicy style)",diet:"carnivore",taste:"spicy",price:53,
      nutrition:{protein:30,carbs:32,fat:25,fiber:9,vitamins:14,water:74,calories:332},
      effects:{satiety:26,energy:3,mood:0,health:9},
      allergen:"pollen",desc:"A sun-dried dish suited to carnivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1186",name:"Stone-baked Mussel (smoky style)",diet:"omnivore",taste:"earthy",price:29,
      nutrition:{protein:25,carbs:6,fat:20,fiber:0,vitamins:7,water:74,calories:270},
      effects:{satiety:35,energy:-2,mood:1,health:6},
      allergen:"shellfish",desc:"A stone-baked dish suited to omnivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1187",name:"Wok-tossed Squid Ink Noodle (floral style)",diet:"frugivore",taste:"sour",price:27,
      nutrition:{protein:7,carbs:20,fat:19,fiber:22,vitamins:2,water:19,calories:557},
      effects:{satiety:17,energy:14,mood:-1,health:4},
      allergen:"nuts",desc:"A wok-tossed dish suited to frugivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1188",name:"Steamed Octopus Arm (earthy style)",diet:"nectarivore",taste:"bitter",price:6,
      nutrition:{protein:2,carbs:29,fat:32,fiber:12,vitamins:7,water:57,calories:551},
      effects:{satiety:37,energy:4,mood:3,health:8},
      allergen:"dairy",desc:"A steamed dish suited to nectarivore appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1189",name:"Grilled Crab Roe (bright style)",diet:"insectivore",taste:"floral",price:34,
      nutrition:{protein:29,carbs:33,fat:33,fiber:6,vitamins:28,water:6,calories:127},
      effects:{satiety:20,energy:13,mood:13,health:3},
      allergen:"spice",desc:"A grilled dish suited to insectivore appetites; floral notes linger pleasantly."
    },
    {
      id:"food-1190",name:"Roasted Lobster Tail (sweet style)",diet:"filter-feeder",taste:"sweet",price:61,
      nutrition:{protein:25,carbs:39,fat:14,fiber:2,vitamins:31,water:74,calories:475},
      effects:{satiety:11,energy:-4,mood:-3,health:4},
      allergen:"none",desc:"A roasted dish suited to filter-feeder appetites; sweet notes linger pleasantly."
    },
    {
      id:"food-1191",name:"Pickled Shrimp Paste (sour style)",diet:"photosynthetic",taste:"umami",price:39,
      nutrition:{protein:22,carbs:19,fat:21,fiber:14,vitamins:44,water:41,calories:389},
      effects:{satiety:19,energy:12,mood:5,health:2},
      allergen:"none",desc:"A pickled dish suited to photosynthetic appetites; umami notes linger pleasantly."
    },
    {
      id:"food-1192",name:"Fermented Fish Sauce Caramel (salty style)",diet:"herbivore",taste:"smoky",price:55,
      nutrition:{protein:3,carbs:52,fat:18,fiber:20,vitamins:8,water:24,calories:289},
      effects:{satiety:20,energy:-2,mood:7,health:7},
      allergen:"pollen",desc:"A fermented dish suited to herbivore appetites; smoky notes linger pleasantly."
    },
    {
      id:"food-1193",name:"Smoked Shrimp Cracker (umami style)",diet:"carnivore",taste:"bright",price:15,
      nutrition:{protein:23,carbs:11,fat:23,fiber:8,vitamins:19,water:47,calories:282},
      effects:{satiety:38,energy:0,mood:-1,health:4},
      allergen:"shellfish",desc:"A smoked dish suited to carnivore appetites; bright notes linger pleasantly."
    },
    {
      id:"food-1194",name:"Glazed Rice Paper Roll (bitter style)",diet:"omnivore",taste:"salty",price:8,
      nutrition:{protein:39,carbs:11,fat:21,fiber:20,vitamins:28,water:71,calories:294},
      effects:{satiety:33,energy:6,mood:10,health:-1},
      allergen:"nuts",desc:"A glazed dish suited to omnivore appetites; salty notes linger pleasantly."
    },
    {
      id:"food-1195",name:"Spiced Spring Roll (spicy style)",diet:"frugivore",taste:"spicy",price:21,
      nutrition:{protein:37,carbs:44,fat:31,fiber:20,vitamins:23,water:19,calories:150},
      effects:{satiety:45,energy:5,mood:6,health:-1},
      allergen:"dairy",desc:"A spiced dish suited to frugivore appetites; spicy notes linger pleasantly."
    },
    {
      id:"food-1196",name:"Chilled Dumpling (smoky style)",diet:"nectarivore",taste:"earthy",price:7,
      nutrition:{protein:6,carbs:5,fat:33,fiber:1,vitamins:15,water:7,calories:317},
      effects:{satiety:30,energy:-3,mood:8,health:0},
      allergen:"spice",desc:"A chilled dish suited to nectarivore appetites; earthy notes linger pleasantly."
    },
    {
      id:"food-1197",name:"Baked Wonton (floral style)",diet:"insectivore",taste:"sour",price:61,
      nutrition:{protein:35,carbs:3,fat:26,fiber:2,vitamins:21,water:31,calories:334},
      effects:{satiety:35,energy:4,mood:3,health:5},
      allergen:"none",desc:"A baked dish suited to insectivore appetites; sour notes linger pleasantly."
    },
    {
      id:"food-1198",name:"Braised Bao Bun (earthy style)",diet:"filter-feeder",taste:"bitter",price:52,
      nutrition:{protein:26,carbs:11,fat:19,fiber:11,vitamins:29,water:13,calories:369},
      effects:{satiety:9,energy:0,mood:-2,health:1},
      allergen:"none",desc:"A braised dish suited to filter-feeder appetites; bitter notes linger pleasantly."
    },
    {
      id:"food-1199",name:"Cured Scallion Pancake (bright style)",diet:"photosynthetic",taste:"floral",price:49,
      nutrition:{protein:29,carbs:20,fat:32,fiber:0,vitamins:23,water:2,calories:323},
      effects:{satiety:27,energy:6,mood:6,health:8},
      allergen:"pollen",desc:"A cured dish suited to photosynthetic appetites; floral notes linger pleasantly."
    },
  ];
  D.toys = [
    {
      id:"toy-0000",name:"Bamboo Ball",price:40,durability:61,minStage:"egg",
      effects:{mood:29,bond:9,agility:3,intelligence:1,energy:-11},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0001",name:"Cedar Kite",price:42,durability:89,minStage:"hatchling",
      effects:{mood:11,bond:6,agility:7,intelligence:3,energy:-6},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0002",name:"Felt Puzzle Box",price:16,durability:97,minStage:"juvenile",
      effects:{mood:15,bond:9,agility:3,intelligence:7,energy:-5},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0003",name:"Copper Rattle",price:32,durability:45,minStage:"adolescent",
      effects:{mood:7,bond:15,agility:7,intelligence:2,energy:-10},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0004",name:"Glass Plush Companion",price:74,durability:90,minStage:"adult",
      effects:{mood:25,bond:5,agility:5,intelligence:8,energy:-8},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0005",name:"Silk Hoop",price:56,durability:80,minStage:"egg",
      effects:{mood:20,bond:7,agility:4,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0006",name:"Stone Mirror",price:36,durability:44,minStage:"hatchling",
      effects:{mood:6,bond:11,agility:1,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0007",name:"Cork Drum",price:37,durability:34,minStage:"juvenile",
      effects:{mood:23,bond:2,agility:9,intelligence:1,energy:-7},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0008",name:"Linen Flute",price:53,durability:64,minStage:"adolescent",
      effects:{mood:11,bond:8,agility:2,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0009",name:"Ceramic Ribbon Wand",price:15,durability:71,minStage:"adult",
      effects:{mood:13,bond:15,agility:2,intelligence:3,energy:-4},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0010",name:"Amber Stacking Stones",price:68,durability:96,minStage:"egg",
      effects:{mood:23,bond:12,agility:0,intelligence:7,energy:-16},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0011",name:"Shell Water Wheel",price:39,durability:40,minStage:"hatchling",
      effects:{mood:23,bond:15,agility:2,intelligence:9,energy:-13},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0012",name:"Bone-White Resin Sand Tray",price:32,durability:93,minStage:"juvenile",
      effects:{mood:7,bond:11,agility:5,intelligence:1,energy:-4},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0013",name:"Woven Grass Feather Lure",price:14,durability:24,minStage:"adolescent",
      effects:{mood:20,bond:8,agility:8,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0014",name:"Bamboo Glow Orb",price:54,durability:24,minStage:"adult",
      effects:{mood:15,bond:15,agility:3,intelligence:3,energy:-14},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0015",name:"Cedar Tunnel",price:38,durability:61,minStage:"egg",
      effects:{mood:24,bond:6,agility:4,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0016",name:"Felt Climbing Frame",price:86,durability:76,minStage:"hatchling",
      effects:{mood:11,bond:10,agility:5,intelligence:9,energy:-15},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0017",name:"Copper Swing",price:57,durability:87,minStage:"juvenile",
      effects:{mood:24,bond:8,agility:3,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0018",name:"Glass Maze Board",price:58,durability:21,minStage:"adolescent",
      effects:{mood:6,bond:2,agility:0,intelligence:8,energy:-8},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0019",name:"Silk Spinning Top",price:25,durability:63,minStage:"adult",
      effects:{mood:17,bond:8,agility:1,intelligence:5,energy:-15},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0020",name:"Stone Bubble Blower",price:82,durability:42,minStage:"egg",
      effects:{mood:23,bond:8,agility:2,intelligence:7,energy:-13},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0021",name:"Cork Kite Tail",price:29,durability:78,minStage:"hatchling",
      effects:{mood:21,bond:5,agility:6,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0022",name:"Linen Scent Sachet",price:81,durability:39,minStage:"juvenile",
      effects:{mood:26,bond:13,agility:7,intelligence:3,energy:-16},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0023",name:"Ceramic Chew Root",price:51,durability:34,minStage:"adolescent",
      effects:{mood:10,bond:3,agility:8,intelligence:6,energy:-8},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0024",name:"Amber Scratching Post",price:30,durability:26,minStage:"adult",
      effects:{mood:12,bond:7,agility:8,intelligence:1,energy:-11},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0025",name:"Shell Perch",price:19,durability:38,minStage:"egg",
      effects:{mood:28,bond:10,agility:9,intelligence:8,energy:-7},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0026",name:"Bone-White Resin Hammock",price:82,durability:32,minStage:"hatchling",
      effects:{mood:7,bond:7,agility:6,intelligence:1,energy:-5},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0027",name:"Woven Grass Toy Boat",price:57,durability:62,minStage:"juvenile",
      effects:{mood:28,bond:9,agility:3,intelligence:3,energy:-14},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0028",name:"Bamboo Marble Run",price:41,durability:66,minStage:"adolescent",
      effects:{mood:10,bond:4,agility:7,intelligence:7,energy:-14},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0029",name:"Cedar Xylophone",price:32,durability:28,minStage:"adult",
      effects:{mood:14,bond:14,agility:0,intelligence:6,energy:-5},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0030",name:"Felt Rain Stick",price:59,durability:93,minStage:"egg",
      effects:{mood:29,bond:7,agility:3,intelligence:7,energy:-12},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0031",name:"Copper Kalimba",price:31,durability:35,minStage:"hatchling",
      effects:{mood:8,bond:7,agility:6,intelligence:2,energy:-7},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0032",name:"Glass Oar Drum",price:51,durability:59,minStage:"juvenile",
      effects:{mood:8,bond:13,agility:0,intelligence:4,energy:-14},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0033",name:"Silk Shadow Puppet",price:52,durability:75,minStage:"adolescent",
      effects:{mood:15,bond:14,agility:7,intelligence:3,energy:-3},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0034",name:"Stone Story Cards",price:87,durability:52,minStage:"adult",
      effects:{mood:12,bond:9,agility:3,intelligence:2,energy:-11},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0035",name:"Cork Abacus",price:7,durability:41,minStage:"egg",
      effects:{mood:8,bond:5,agility:0,intelligence:6,energy:-11},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0036",name:"Linen Compass",price:82,durability:97,minStage:"hatchling",
      effects:{mood:12,bond:5,agility:0,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0037",name:"Ceramic Telescope Toy",price:30,durability:67,minStage:"juvenile",
      effects:{mood:15,bond:11,agility:8,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0038",name:"Amber Ball",price:64,durability:89,minStage:"adolescent",
      effects:{mood:29,bond:2,agility:9,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0039",name:"Shell Kite",price:13,durability:46,minStage:"adult",
      effects:{mood:13,bond:12,agility:0,intelligence:3,energy:-9},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0040",name:"Bone-White Resin Puzzle Box",price:50,durability:37,minStage:"egg",
      effects:{mood:28,bond:2,agility:3,intelligence:4,energy:-13},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0041",name:"Woven Grass Rattle",price:12,durability:64,minStage:"hatchling",
      effects:{mood:9,bond:13,agility:1,intelligence:6,energy:-9},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0042",name:"Bamboo Hoop",price:39,durability:32,minStage:"juvenile",
      effects:{mood:9,bond:4,agility:9,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0043",name:"Cedar Mirror",price:53,durability:54,minStage:"adolescent",
      effects:{mood:12,bond:13,agility:5,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0044",name:"Felt Drum",price:68,durability:72,minStage:"adult",
      effects:{mood:7,bond:13,agility:2,intelligence:2,energy:-14},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0045",name:"Copper Flute",price:68,durability:93,minStage:"egg",
      effects:{mood:22,bond:2,agility:5,intelligence:2,energy:-11},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0046",name:"Glass Ribbon Wand",price:53,durability:99,minStage:"hatchling",
      effects:{mood:27,bond:11,agility:5,intelligence:2,energy:-6},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0047",name:"Silk Stacking Stones",price:14,durability:31,minStage:"juvenile",
      effects:{mood:13,bond:7,agility:4,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0048",name:"Stone Water Wheel",price:71,durability:82,minStage:"adolescent",
      effects:{mood:18,bond:15,agility:7,intelligence:9,energy:-16},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0049",name:"Cork Sand Tray",price:10,durability:32,minStage:"adult",
      effects:{mood:21,bond:9,agility:9,intelligence:5,energy:-15},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0050",name:"Linen Feather Lure",price:51,durability:80,minStage:"egg",
      effects:{mood:22,bond:12,agility:6,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0051",name:"Ceramic Bell Collar",price:89,durability:62,minStage:"hatchling",
      effects:{mood:12,bond:2,agility:2,intelligence:8,energy:-5},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0052",name:"Amber Glow Orb",price:25,durability:40,minStage:"juvenile",
      effects:{mood:25,bond:5,agility:8,intelligence:6,energy:-10},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0053",name:"Shell Tunnel",price:17,durability:33,minStage:"adolescent",
      effects:{mood:21,bond:10,agility:2,intelligence:6,energy:-9},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0054",name:"Bone-White Resin Climbing Frame",price:87,durability:49,minStage:"adult",
      effects:{mood:27,bond:15,agility:2,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0055",name:"Woven Grass Swing",price:7,durability:34,minStage:"egg",
      effects:{mood:24,bond:13,agility:7,intelligence:3,energy:-7},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0056",name:"Bamboo Spinning Top",price:18,durability:86,minStage:"hatchling",
      effects:{mood:9,bond:7,agility:1,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0057",name:"Cedar Bubble Blower",price:6,durability:21,minStage:"juvenile",
      effects:{mood:29,bond:11,agility:4,intelligence:2,energy:-6},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0058",name:"Felt Kite Tail",price:71,durability:90,minStage:"adolescent",
      effects:{mood:16,bond:12,agility:3,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0059",name:"Copper Scent Sachet",price:42,durability:52,minStage:"adult",
      effects:{mood:24,bond:13,agility:7,intelligence:3,energy:-8},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0060",name:"Glass Chew Root",price:68,durability:80,minStage:"egg",
      effects:{mood:6,bond:10,agility:3,intelligence:3,energy:-15},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0061",name:"Silk Scratching Post",price:74,durability:76,minStage:"hatchling",
      effects:{mood:20,bond:2,agility:9,intelligence:7,energy:-7},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0062",name:"Stone Perch",price:45,durability:93,minStage:"juvenile",
      effects:{mood:22,bond:9,agility:4,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0063",name:"Cork Hammock",price:28,durability:89,minStage:"adolescent",
      effects:{mood:25,bond:12,agility:0,intelligence:1,energy:-8},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0064",name:"Linen Toy Boat",price:9,durability:82,minStage:"adult",
      effects:{mood:13,bond:4,agility:1,intelligence:1,energy:-3},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0065",name:"Ceramic Paper Plane Kit",price:25,durability:37,minStage:"egg",
      effects:{mood:11,bond:10,agility:4,intelligence:4,energy:-13},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0066",name:"Amber Marble Run",price:83,durability:29,minStage:"hatchling",
      effects:{mood:13,bond:10,agility:6,intelligence:8,energy:-10},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0067",name:"Shell Xylophone",price:59,durability:73,minStage:"juvenile",
      effects:{mood:8,bond:4,agility:4,intelligence:4,energy:-11},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0068",name:"Bone-White Resin Rain Stick",price:84,durability:62,minStage:"adolescent",
      effects:{mood:19,bond:4,agility:6,intelligence:7,energy:-14},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0069",name:"Woven Grass Kalimba",price:20,durability:98,minStage:"adult",
      effects:{mood:25,bond:5,agility:5,intelligence:1,energy:-8},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0070",name:"Bamboo Shadow Puppet",price:41,durability:74,minStage:"egg",
      effects:{mood:17,bond:13,agility:7,intelligence:6,energy:-16},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0071",name:"Cedar Story Cards",price:56,durability:40,minStage:"hatchling",
      effects:{mood:14,bond:13,agility:3,intelligence:8,energy:-13},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0072",name:"Felt Abacus",price:76,durability:42,minStage:"juvenile",
      effects:{mood:9,bond:15,agility:5,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0073",name:"Copper Compass",price:10,durability:47,minStage:"adolescent",
      effects:{mood:18,bond:14,agility:6,intelligence:8,energy:-13},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0074",name:"Glass Telescope Toy",price:82,durability:68,minStage:"adult",
      effects:{mood:24,bond:6,agility:6,intelligence:4,energy:-14},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0075",name:"Silk Ball",price:33,durability:55,minStage:"egg",
      effects:{mood:10,bond:7,agility:3,intelligence:3,energy:-5},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0076",name:"Stone Kite",price:76,durability:67,minStage:"hatchling",
      effects:{mood:10,bond:5,agility:8,intelligence:1,energy:-10},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0077",name:"Cork Puzzle Box",price:33,durability:46,minStage:"juvenile",
      effects:{mood:18,bond:9,agility:8,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0078",name:"Linen Rattle",price:7,durability:25,minStage:"adolescent",
      effects:{mood:13,bond:13,agility:8,intelligence:3,energy:-13},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0079",name:"Ceramic Plush Companion",price:80,durability:31,minStage:"adult",
      effects:{mood:28,bond:4,agility:4,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0080",name:"Amber Hoop",price:73,durability:28,minStage:"egg",
      effects:{mood:14,bond:4,agility:3,intelligence:5,energy:-16},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0081",name:"Shell Mirror",price:88,durability:87,minStage:"hatchling",
      effects:{mood:12,bond:3,agility:7,intelligence:7,energy:-5},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0082",name:"Bone-White Resin Drum",price:6,durability:97,minStage:"juvenile",
      effects:{mood:29,bond:9,agility:7,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0083",name:"Woven Grass Flute",price:69,durability:56,minStage:"adolescent",
      effects:{mood:26,bond:4,agility:7,intelligence:5,energy:-13},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0084",name:"Bamboo Stacking Stones",price:71,durability:67,minStage:"adult",
      effects:{mood:25,bond:4,agility:3,intelligence:5,energy:-14},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0085",name:"Cedar Water Wheel",price:32,durability:28,minStage:"egg",
      effects:{mood:25,bond:10,agility:3,intelligence:9,energy:-5},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0086",name:"Felt Sand Tray",price:60,durability:40,minStage:"hatchling",
      effects:{mood:29,bond:13,agility:7,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0087",name:"Copper Feather Lure",price:74,durability:91,minStage:"juvenile",
      effects:{mood:20,bond:11,agility:9,intelligence:8,energy:-4},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0088",name:"Glass Bell Collar",price:77,durability:94,minStage:"adolescent",
      effects:{mood:19,bond:8,agility:8,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0089",name:"Silk Glow Orb",price:58,durability:46,minStage:"adult",
      effects:{mood:9,bond:6,agility:5,intelligence:1,energy:-7},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0090",name:"Stone Tunnel",price:67,durability:86,minStage:"egg",
      effects:{mood:10,bond:11,agility:9,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0091",name:"Cork Climbing Frame",price:26,durability:89,minStage:"hatchling",
      effects:{mood:29,bond:4,agility:0,intelligence:4,energy:-7},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0092",name:"Linen Swing",price:19,durability:42,minStage:"juvenile",
      effects:{mood:8,bond:4,agility:8,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0093",name:"Ceramic Maze Board",price:62,durability:22,minStage:"adolescent",
      effects:{mood:19,bond:7,agility:5,intelligence:3,energy:-3},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0094",name:"Amber Spinning Top",price:22,durability:86,minStage:"adult",
      effects:{mood:21,bond:7,agility:5,intelligence:6,energy:-5},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0095",name:"Shell Bubble Blower",price:7,durability:30,minStage:"egg",
      effects:{mood:18,bond:10,agility:8,intelligence:8,energy:-10},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0096",name:"Bone-White Resin Kite Tail",price:20,durability:97,minStage:"hatchling",
      effects:{mood:29,bond:15,agility:2,intelligence:6,energy:-6},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0097",name:"Woven Grass Scent Sachet",price:85,durability:83,minStage:"juvenile",
      effects:{mood:26,bond:7,agility:3,intelligence:0,energy:-7},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0098",name:"Bamboo Scratching Post",price:36,durability:31,minStage:"adolescent",
      effects:{mood:8,bond:8,agility:1,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0099",name:"Cedar Perch",price:74,durability:88,minStage:"adult",
      effects:{mood:10,bond:12,agility:3,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0100",name:"Felt Hammock",price:37,durability:63,minStage:"egg",
      effects:{mood:21,bond:3,agility:4,intelligence:0,energy:-5},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0101",name:"Copper Toy Boat",price:30,durability:21,minStage:"hatchling",
      effects:{mood:29,bond:13,agility:4,intelligence:1,energy:-13},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0102",name:"Glass Paper Plane Kit",price:54,durability:52,minStage:"juvenile",
      effects:{mood:20,bond:4,agility:0,intelligence:1,energy:-5},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0103",name:"Silk Marble Run",price:54,durability:94,minStage:"adolescent",
      effects:{mood:27,bond:7,agility:8,intelligence:9,energy:-4},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0104",name:"Stone Xylophone",price:33,durability:24,minStage:"adult",
      effects:{mood:26,bond:12,agility:3,intelligence:1,energy:-9},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0105",name:"Cork Rain Stick",price:12,durability:46,minStage:"egg",
      effects:{mood:7,bond:10,agility:0,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0106",name:"Linen Kalimba",price:84,durability:31,minStage:"hatchling",
      effects:{mood:24,bond:11,agility:8,intelligence:8,energy:-11},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0107",name:"Ceramic Oar Drum",price:65,durability:96,minStage:"juvenile",
      effects:{mood:29,bond:12,agility:1,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0108",name:"Amber Shadow Puppet",price:27,durability:61,minStage:"adolescent",
      effects:{mood:22,bond:15,agility:3,intelligence:1,energy:-9},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0109",name:"Shell Story Cards",price:82,durability:42,minStage:"adult",
      effects:{mood:18,bond:11,agility:7,intelligence:4,energy:-6},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0110",name:"Bone-White Resin Abacus",price:49,durability:68,minStage:"egg",
      effects:{mood:14,bond:7,agility:9,intelligence:8,energy:-16},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0111",name:"Woven Grass Compass",price:67,durability:23,minStage:"hatchling",
      effects:{mood:7,bond:7,agility:1,intelligence:3,energy:-10},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0112",name:"Bamboo Ball Salty",price:5,durability:88,minStage:"juvenile",
      effects:{mood:16,bond:2,agility:5,intelligence:6,energy:-8},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0113",name:"Cedar Kite Umami",price:41,durability:59,minStage:"adolescent",
      effects:{mood:24,bond:6,agility:1,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0114",name:"Felt Puzzle Box Bitter",price:35,durability:74,minStage:"adult",
      effects:{mood:12,bond:8,agility:3,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0115",name:"Copper Rattle Spicy",price:61,durability:69,minStage:"egg",
      effects:{mood:11,bond:8,agility:5,intelligence:6,energy:-14},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0116",name:"Glass Plush Companion Smoky",price:68,durability:53,minStage:"hatchling",
      effects:{mood:8,bond:14,agility:4,intelligence:0,energy:-3},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0117",name:"Silk Hoop Floral",price:31,durability:26,minStage:"juvenile",
      effects:{mood:12,bond:7,agility:5,intelligence:9,energy:-15},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0118",name:"Stone Mirror Earthy",price:11,durability:25,minStage:"adolescent",
      effects:{mood:8,bond:14,agility:7,intelligence:9,energy:-10},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0119",name:"Cork Drum Bright",price:28,durability:36,minStage:"adult",
      effects:{mood:14,bond:15,agility:2,intelligence:2,energy:-6},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0120",name:"Linen Flute Sweet",price:87,durability:31,minStage:"egg",
      effects:{mood:22,bond:6,agility:0,intelligence:3,energy:-11},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0121",name:"Ceramic Ribbon Wand Sour",price:72,durability:65,minStage:"hatchling",
      effects:{mood:8,bond:11,agility:6,intelligence:9,energy:-3},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0122",name:"Amber Stacking Stones Salty",price:52,durability:95,minStage:"juvenile",
      effects:{mood:10,bond:8,agility:6,intelligence:5,energy:-5},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0123",name:"Shell Water Wheel Umami",price:28,durability:37,minStage:"adolescent",
      effects:{mood:28,bond:7,agility:6,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0124",name:"Bone-White Resin Sand Tray Bitter",price:56,durability:50,minStage:"adult",
      effects:{mood:24,bond:5,agility:3,intelligence:4,energy:-13},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0125",name:"Woven Grass Feather Lure Spicy",price:10,durability:89,minStage:"egg",
      effects:{mood:22,bond:11,agility:2,intelligence:6,energy:-10},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0126",name:"Bamboo Glow Orb Smoky",price:89,durability:83,minStage:"hatchling",
      effects:{mood:7,bond:12,agility:1,intelligence:2,energy:-11},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0127",name:"Cedar Tunnel Floral",price:11,durability:95,minStage:"juvenile",
      effects:{mood:28,bond:11,agility:1,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0128",name:"Felt Climbing Frame Earthy",price:60,durability:45,minStage:"adolescent",
      effects:{mood:26,bond:13,agility:3,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0129",name:"Copper Swing Bright",price:61,durability:48,minStage:"adult",
      effects:{mood:14,bond:8,agility:7,intelligence:1,energy:-3},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0130",name:"Glass Maze Board Sweet",price:54,durability:83,minStage:"egg",
      effects:{mood:22,bond:3,agility:3,intelligence:0,energy:-13},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0131",name:"Silk Spinning Top Sour",price:85,durability:59,minStage:"hatchling",
      effects:{mood:19,bond:15,agility:7,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0132",name:"Stone Bubble Blower Salty",price:88,durability:49,minStage:"juvenile",
      effects:{mood:25,bond:8,agility:6,intelligence:0,energy:-14},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0133",name:"Cork Kite Tail Umami",price:88,durability:97,minStage:"adolescent",
      effects:{mood:13,bond:4,agility:2,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0134",name:"Linen Scent Sachet Bitter",price:33,durability:34,minStage:"adult",
      effects:{mood:18,bond:2,agility:5,intelligence:8,energy:-11},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0135",name:"Ceramic Chew Root Spicy",price:40,durability:21,minStage:"egg",
      effects:{mood:29,bond:8,agility:3,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0136",name:"Amber Scratching Post Smoky",price:40,durability:82,minStage:"hatchling",
      effects:{mood:22,bond:9,agility:1,intelligence:8,energy:-5},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0137",name:"Shell Perch Floral",price:13,durability:27,minStage:"juvenile",
      effects:{mood:25,bond:7,agility:3,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0138",name:"Bone-White Resin Hammock Earthy",price:28,durability:72,minStage:"adolescent",
      effects:{mood:10,bond:7,agility:6,intelligence:7,energy:-15},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0139",name:"Woven Grass Toy Boat Bright",price:30,durability:33,minStage:"adult",
      effects:{mood:29,bond:14,agility:9,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0140",name:"Bamboo Marble Run Sweet",price:9,durability:62,minStage:"egg",
      effects:{mood:11,bond:8,agility:2,intelligence:8,energy:-10},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0141",name:"Cedar Xylophone Sour",price:22,durability:56,minStage:"hatchling",
      effects:{mood:19,bond:2,agility:8,intelligence:7,energy:-14},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0142",name:"Felt Rain Stick Salty",price:52,durability:30,minStage:"juvenile",
      effects:{mood:7,bond:10,agility:7,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0143",name:"Copper Kalimba Umami",price:81,durability:63,minStage:"adolescent",
      effects:{mood:28,bond:11,agility:6,intelligence:7,energy:-16},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0144",name:"Glass Oar Drum Bitter",price:92,durability:50,minStage:"adult",
      effects:{mood:12,bond:5,agility:7,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0145",name:"Silk Shadow Puppet Spicy",price:60,durability:70,minStage:"egg",
      effects:{mood:11,bond:10,agility:7,intelligence:1,energy:-7},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0146",name:"Stone Story Cards Smoky",price:8,durability:91,minStage:"hatchling",
      effects:{mood:17,bond:2,agility:7,intelligence:6,energy:-12},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0147",name:"Cork Abacus Floral",price:30,durability:87,minStage:"juvenile",
      effects:{mood:16,bond:15,agility:8,intelligence:8,energy:-4},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0148",name:"Linen Compass Earthy",price:87,durability:29,minStage:"adolescent",
      effects:{mood:20,bond:6,agility:1,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0149",name:"Ceramic Telescope Toy Bright",price:16,durability:22,minStage:"adult",
      effects:{mood:23,bond:8,agility:9,intelligence:5,energy:-10},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0150",name:"Amber Ball Sweet",price:56,durability:90,minStage:"egg",
      effects:{mood:8,bond:5,agility:3,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0151",name:"Shell Kite Sour",price:56,durability:71,minStage:"hatchling",
      effects:{mood:24,bond:10,agility:9,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0152",name:"Bone-White Resin Puzzle Box Salty",price:67,durability:74,minStage:"juvenile",
      effects:{mood:15,bond:15,agility:0,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0153",name:"Woven Grass Rattle Umami",price:42,durability:67,minStage:"adolescent",
      effects:{mood:28,bond:6,agility:3,intelligence:8,energy:-4},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0154",name:"Bamboo Hoop Bitter",price:27,durability:82,minStage:"adult",
      effects:{mood:12,bond:14,agility:4,intelligence:9,energy:-3},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0155",name:"Cedar Mirror Spicy",price:41,durability:32,minStage:"egg",
      effects:{mood:10,bond:8,agility:3,intelligence:6,energy:-5},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0156",name:"Felt Drum Smoky",price:15,durability:49,minStage:"hatchling",
      effects:{mood:8,bond:12,agility:3,intelligence:2,energy:-8},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0157",name:"Copper Flute Floral",price:6,durability:93,minStage:"juvenile",
      effects:{mood:12,bond:4,agility:5,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0158",name:"Glass Ribbon Wand Earthy",price:62,durability:39,minStage:"adolescent",
      effects:{mood:11,bond:5,agility:6,intelligence:6,energy:-13},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0159",name:"Silk Stacking Stones Bright",price:80,durability:63,minStage:"adult",
      effects:{mood:17,bond:4,agility:8,intelligence:9,energy:-10},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0160",name:"Stone Water Wheel Sweet",price:52,durability:70,minStage:"egg",
      effects:{mood:12,bond:12,agility:1,intelligence:1,energy:-8},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0161",name:"Cork Sand Tray Sour",price:92,durability:40,minStage:"hatchling",
      effects:{mood:29,bond:10,agility:2,intelligence:0,energy:-4},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0162",name:"Linen Feather Lure Salty",price:81,durability:70,minStage:"juvenile",
      effects:{mood:18,bond:10,agility:0,intelligence:2,energy:-8},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0163",name:"Ceramic Bell Collar Umami",price:62,durability:86,minStage:"adolescent",
      effects:{mood:27,bond:6,agility:1,intelligence:0,energy:-14},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0164",name:"Amber Glow Orb Bitter",price:6,durability:29,minStage:"adult",
      effects:{mood:22,bond:9,agility:6,intelligence:7,energy:-13},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0165",name:"Shell Tunnel Spicy",price:80,durability:75,minStage:"egg",
      effects:{mood:24,bond:12,agility:0,intelligence:7,energy:-9},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0166",name:"Bone-White Resin Climbing Frame Smoky",price:70,durability:98,minStage:"hatchling",
      effects:{mood:20,bond:11,agility:5,intelligence:2,energy:-8},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0167",name:"Woven Grass Swing Floral",price:94,durability:93,minStage:"juvenile",
      effects:{mood:26,bond:3,agility:2,intelligence:8,energy:-14},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0168",name:"Bamboo Spinning Top Earthy",price:92,durability:24,minStage:"adolescent",
      effects:{mood:7,bond:15,agility:0,intelligence:5,energy:-16},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0169",name:"Cedar Bubble Blower Bright",price:63,durability:43,minStage:"adult",
      effects:{mood:24,bond:12,agility:7,intelligence:6,energy:-10},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0170",name:"Felt Kite Tail Sweet",price:44,durability:81,minStage:"egg",
      effects:{mood:11,bond:5,agility:3,intelligence:0,energy:-15},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0171",name:"Copper Scent Sachet Sour",price:16,durability:29,minStage:"hatchling",
      effects:{mood:14,bond:6,agility:6,intelligence:8,energy:-4},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0172",name:"Glass Chew Root Salty",price:38,durability:38,minStage:"juvenile",
      effects:{mood:25,bond:14,agility:8,intelligence:2,energy:-14},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0173",name:"Silk Scratching Post Umami",price:19,durability:71,minStage:"adolescent",
      effects:{mood:26,bond:14,agility:4,intelligence:9,energy:-9},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0174",name:"Stone Perch Bitter",price:93,durability:60,minStage:"adult",
      effects:{mood:20,bond:9,agility:8,intelligence:3,energy:-16},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0175",name:"Cork Hammock Spicy",price:59,durability:36,minStage:"egg",
      effects:{mood:19,bond:8,agility:4,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0176",name:"Linen Toy Boat Smoky",price:70,durability:59,minStage:"hatchling",
      effects:{mood:11,bond:11,agility:0,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0177",name:"Ceramic Paper Plane Kit Floral",price:24,durability:71,minStage:"juvenile",
      effects:{mood:27,bond:6,agility:7,intelligence:1,energy:-9},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0178",name:"Amber Marble Run Earthy",price:84,durability:47,minStage:"adolescent",
      effects:{mood:22,bond:9,agility:1,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0179",name:"Shell Xylophone Bright",price:55,durability:34,minStage:"adult",
      effects:{mood:9,bond:14,agility:5,intelligence:4,energy:-14},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0180",name:"Bone-White Resin Rain Stick Sweet",price:29,durability:62,minStage:"egg",
      effects:{mood:25,bond:14,agility:8,intelligence:3,energy:-3},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0181",name:"Woven Grass Kalimba Sour",price:77,durability:44,minStage:"hatchling",
      effects:{mood:27,bond:14,agility:2,intelligence:0,energy:-7},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0182",name:"Bamboo Shadow Puppet Salty",price:10,durability:52,minStage:"juvenile",
      effects:{mood:14,bond:8,agility:9,intelligence:0,energy:-10},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0183",name:"Cedar Story Cards Umami",price:67,durability:68,minStage:"adolescent",
      effects:{mood:16,bond:15,agility:4,intelligence:1,energy:-9},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0184",name:"Felt Abacus Bitter",price:72,durability:32,minStage:"adult",
      effects:{mood:21,bond:11,agility:3,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0185",name:"Copper Compass Spicy",price:56,durability:65,minStage:"egg",
      effects:{mood:21,bond:8,agility:9,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0186",name:"Glass Telescope Toy Smoky",price:75,durability:71,minStage:"hatchling",
      effects:{mood:17,bond:2,agility:1,intelligence:9,energy:-12},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0187",name:"Silk Ball Floral",price:32,durability:97,minStage:"juvenile",
      effects:{mood:7,bond:9,agility:0,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0188",name:"Stone Kite Earthy",price:26,durability:89,minStage:"adolescent",
      effects:{mood:8,bond:14,agility:8,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0189",name:"Cork Puzzle Box Bright",price:51,durability:20,minStage:"adult",
      effects:{mood:28,bond:7,agility:9,intelligence:4,energy:-15},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0190",name:"Linen Rattle Sweet",price:16,durability:91,minStage:"egg",
      effects:{mood:23,bond:12,agility:7,intelligence:7,energy:-13},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0191",name:"Ceramic Plush Companion Sour",price:50,durability:64,minStage:"hatchling",
      effects:{mood:29,bond:13,agility:2,intelligence:8,energy:-11},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0192",name:"Amber Hoop Salty",price:22,durability:93,minStage:"juvenile",
      effects:{mood:8,bond:12,agility:9,intelligence:8,energy:-8},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0193",name:"Shell Mirror Umami",price:73,durability:86,minStage:"adolescent",
      effects:{mood:22,bond:5,agility:0,intelligence:4,energy:-8},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0194",name:"Bone-White Resin Drum Bitter",price:13,durability:23,minStage:"adult",
      effects:{mood:8,bond:15,agility:4,intelligence:4,energy:-16},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0195",name:"Woven Grass Flute Spicy",price:46,durability:27,minStage:"egg",
      effects:{mood:7,bond:7,agility:1,intelligence:9,energy:-6},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0196",name:"Bamboo Stacking Stones Smoky",price:43,durability:75,minStage:"hatchling",
      effects:{mood:29,bond:4,agility:4,intelligence:7,energy:-8},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0197",name:"Cedar Water Wheel Floral",price:73,durability:67,minStage:"juvenile",
      effects:{mood:28,bond:7,agility:3,intelligence:5,energy:-9},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0198",name:"Felt Sand Tray Earthy",price:87,durability:51,minStage:"adolescent",
      effects:{mood:7,bond:8,agility:3,intelligence:6,energy:-4},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0199",name:"Copper Feather Lure Bright",price:80,durability:39,minStage:"adult",
      effects:{mood:17,bond:9,agility:5,intelligence:9,energy:-7},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0200",name:"Glass Bell Collar Sweet",price:40,durability:26,minStage:"egg",
      effects:{mood:27,bond:6,agility:5,intelligence:6,energy:-8},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0201",name:"Silk Glow Orb Sour",price:83,durability:61,minStage:"hatchling",
      effects:{mood:17,bond:15,agility:5,intelligence:5,energy:-15},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0202",name:"Stone Tunnel Salty",price:62,durability:30,minStage:"juvenile",
      effects:{mood:9,bond:13,agility:6,intelligence:2,energy:-9},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0203",name:"Cork Climbing Frame Umami",price:88,durability:88,minStage:"adolescent",
      effects:{mood:16,bond:10,agility:1,intelligence:3,energy:-6},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0204",name:"Linen Swing Bitter",price:72,durability:84,minStage:"adult",
      effects:{mood:24,bond:11,agility:1,intelligence:5,energy:-8},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0205",name:"Ceramic Maze Board Spicy",price:48,durability:30,minStage:"egg",
      effects:{mood:11,bond:7,agility:4,intelligence:3,energy:-12},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0206",name:"Amber Spinning Top Smoky",price:57,durability:26,minStage:"hatchling",
      effects:{mood:12,bond:6,agility:7,intelligence:0,energy:-7},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0207",name:"Shell Bubble Blower Floral",price:83,durability:84,minStage:"juvenile",
      effects:{mood:15,bond:9,agility:3,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0208",name:"Bone-White Resin Kite Tail Earthy",price:5,durability:20,minStage:"adolescent",
      effects:{mood:16,bond:9,agility:3,intelligence:3,energy:-5},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0209",name:"Woven Grass Scent Sachet Bright",price:56,durability:22,minStage:"adult",
      effects:{mood:10,bond:4,agility:2,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0210",name:"Bamboo Scratching Post Sweet",price:46,durability:23,minStage:"egg",
      effects:{mood:9,bond:2,agility:4,intelligence:5,energy:-15},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0211",name:"Cedar Perch Sour",price:83,durability:98,minStage:"hatchling",
      effects:{mood:14,bond:7,agility:1,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0212",name:"Felt Hammock Salty",price:92,durability:54,minStage:"juvenile",
      effects:{mood:8,bond:12,agility:2,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0213",name:"Copper Toy Boat Umami",price:53,durability:43,minStage:"adolescent",
      effects:{mood:24,bond:12,agility:0,intelligence:8,energy:-11},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0214",name:"Glass Paper Plane Kit Bitter",price:7,durability:36,minStage:"adult",
      effects:{mood:10,bond:7,agility:2,intelligence:3,energy:-14},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0215",name:"Silk Marble Run Spicy",price:46,durability:54,minStage:"egg",
      effects:{mood:18,bond:14,agility:2,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0216",name:"Stone Xylophone Smoky",price:82,durability:30,minStage:"hatchling",
      effects:{mood:20,bond:4,agility:7,intelligence:9,energy:-12},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0217",name:"Cork Rain Stick Floral",price:85,durability:73,minStage:"juvenile",
      effects:{mood:22,bond:3,agility:9,intelligence:1,energy:-9},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0218",name:"Linen Kalimba Earthy",price:17,durability:66,minStage:"adolescent",
      effects:{mood:29,bond:15,agility:5,intelligence:5,energy:-9},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0219",name:"Ceramic Oar Drum Bright",price:90,durability:89,minStage:"adult",
      effects:{mood:16,bond:12,agility:4,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0220",name:"Amber Shadow Puppet Sweet",price:94,durability:78,minStage:"egg",
      effects:{mood:28,bond:12,agility:3,intelligence:4,energy:-4},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0221",name:"Shell Story Cards Sour",price:83,durability:49,minStage:"hatchling",
      effects:{mood:11,bond:10,agility:2,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0222",name:"Bone-White Resin Abacus Salty",price:39,durability:39,minStage:"juvenile",
      effects:{mood:28,bond:9,agility:8,intelligence:3,energy:-7},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0223",name:"Woven Grass Compass Umami",price:74,durability:41,minStage:"adolescent",
      effects:{mood:26,bond:11,agility:3,intelligence:6,energy:-5},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0224",name:"Bamboo Ball Bitter",price:14,durability:43,minStage:"adult",
      effects:{mood:25,bond:12,agility:6,intelligence:6,energy:-7},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0225",name:"Cedar Kite Spicy",price:61,durability:28,minStage:"egg",
      effects:{mood:8,bond:9,agility:3,intelligence:6,energy:-5},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0226",name:"Felt Puzzle Box Smoky",price:46,durability:65,minStage:"hatchling",
      effects:{mood:19,bond:9,agility:3,intelligence:4,energy:-9},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0227",name:"Copper Rattle Floral",price:41,durability:30,minStage:"juvenile",
      effects:{mood:26,bond:15,agility:6,intelligence:2,energy:-7},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0228",name:"Glass Plush Companion Earthy",price:66,durability:88,minStage:"adolescent",
      effects:{mood:25,bond:9,agility:8,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0229",name:"Silk Hoop Bright",price:76,durability:32,minStage:"adult",
      effects:{mood:13,bond:13,agility:0,intelligence:8,energy:-8},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0230",name:"Stone Mirror Sweet",price:74,durability:41,minStage:"egg",
      effects:{mood:15,bond:12,agility:0,intelligence:4,energy:-4},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0231",name:"Cork Drum Sour",price:89,durability:72,minStage:"hatchling",
      effects:{mood:10,bond:2,agility:4,intelligence:0,energy:-15},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0232",name:"Linen Flute Salty",price:14,durability:88,minStage:"juvenile",
      effects:{mood:8,bond:4,agility:0,intelligence:5,energy:-16},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0233",name:"Ceramic Ribbon Wand Umami",price:56,durability:82,minStage:"adolescent",
      effects:{mood:17,bond:8,agility:0,intelligence:2,energy:-13},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0234",name:"Amber Stacking Stones Bitter",price:93,durability:96,minStage:"adult",
      effects:{mood:22,bond:12,agility:9,intelligence:2,energy:-15},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0235",name:"Shell Water Wheel Spicy",price:27,durability:50,minStage:"egg",
      effects:{mood:8,bond:2,agility:9,intelligence:8,energy:-3},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0236",name:"Bone-White Resin Sand Tray Smoky",price:42,durability:91,minStage:"hatchling",
      effects:{mood:21,bond:11,agility:1,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0237",name:"Woven Grass Feather Lure Floral",price:11,durability:96,minStage:"juvenile",
      effects:{mood:8,bond:14,agility:2,intelligence:5,energy:-7},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0238",name:"Bamboo Glow Orb Earthy",price:12,durability:84,minStage:"adolescent",
      effects:{mood:6,bond:14,agility:4,intelligence:7,energy:-15},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0239",name:"Cedar Tunnel Bright",price:27,durability:51,minStage:"adult",
      effects:{mood:19,bond:8,agility:6,intelligence:3,energy:-10},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0240",name:"Felt Climbing Frame Sweet",price:42,durability:20,minStage:"egg",
      effects:{mood:13,bond:13,agility:2,intelligence:9,energy:-15},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0241",name:"Copper Swing Sour",price:69,durability:49,minStage:"hatchling",
      effects:{mood:14,bond:13,agility:6,intelligence:0,energy:-10},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0242",name:"Glass Maze Board Salty",price:41,durability:53,minStage:"juvenile",
      effects:{mood:20,bond:3,agility:4,intelligence:9,energy:-5},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0243",name:"Silk Spinning Top Umami",price:93,durability:90,minStage:"adolescent",
      effects:{mood:23,bond:8,agility:9,intelligence:4,energy:-8},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0244",name:"Stone Bubble Blower Bitter",price:69,durability:42,minStage:"adult",
      effects:{mood:23,bond:5,agility:8,intelligence:6,energy:-11},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0245",name:"Cork Kite Tail Spicy",price:24,durability:92,minStage:"egg",
      effects:{mood:16,bond:13,agility:7,intelligence:0,energy:-16},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0246",name:"Linen Scent Sachet Smoky",price:63,durability:86,minStage:"hatchling",
      effects:{mood:25,bond:7,agility:1,intelligence:9,energy:-4},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0247",name:"Ceramic Chew Root Floral",price:51,durability:96,minStage:"juvenile",
      effects:{mood:14,bond:3,agility:3,intelligence:2,energy:-8},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0248",name:"Amber Scratching Post Earthy",price:57,durability:99,minStage:"adolescent",
      effects:{mood:11,bond:10,agility:0,intelligence:2,energy:-7},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0249",name:"Shell Perch Bright",price:81,durability:47,minStage:"adult",
      effects:{mood:8,bond:2,agility:5,intelligence:2,energy:-15},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0250",name:"Bone-White Resin Hammock Sweet",price:79,durability:79,minStage:"egg",
      effects:{mood:9,bond:4,agility:6,intelligence:2,energy:-15},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0251",name:"Woven Grass Toy Boat Sour",price:86,durability:52,minStage:"hatchling",
      effects:{mood:15,bond:7,agility:4,intelligence:7,energy:-16},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0252",name:"Bamboo Marble Run Salty",price:38,durability:94,minStage:"juvenile",
      effects:{mood:14,bond:12,agility:7,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0253",name:"Cedar Xylophone Umami",price:78,durability:98,minStage:"adolescent",
      effects:{mood:25,bond:3,agility:7,intelligence:0,energy:-16},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0254",name:"Felt Rain Stick Bitter",price:83,durability:41,minStage:"adult",
      effects:{mood:18,bond:14,agility:2,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0255",name:"Copper Kalimba Spicy",price:67,durability:72,minStage:"egg",
      effects:{mood:18,bond:6,agility:2,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0256",name:"Glass Oar Drum Smoky",price:54,durability:29,minStage:"hatchling",
      effects:{mood:27,bond:14,agility:5,intelligence:9,energy:-9},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0257",name:"Silk Shadow Puppet Floral",price:11,durability:22,minStage:"juvenile",
      effects:{mood:28,bond:3,agility:5,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0258",name:"Stone Story Cards Earthy",price:71,durability:69,minStage:"adolescent",
      effects:{mood:20,bond:14,agility:9,intelligence:9,energy:-9},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0259",name:"Cork Abacus Bright",price:9,durability:54,minStage:"adult",
      effects:{mood:20,bond:12,agility:6,intelligence:4,energy:-5},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0260",name:"Linen Compass Sweet",price:46,durability:92,minStage:"egg",
      effects:{mood:25,bond:10,agility:9,intelligence:4,energy:-13},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0261",name:"Ceramic Telescope Toy Sour",price:50,durability:87,minStage:"hatchling",
      effects:{mood:23,bond:5,agility:0,intelligence:7,energy:-9},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0262",name:"Amber Ball Salty",price:93,durability:25,minStage:"juvenile",
      effects:{mood:13,bond:4,agility:7,intelligence:5,energy:-5},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0263",name:"Shell Kite Umami",price:50,durability:61,minStage:"adolescent",
      effects:{mood:25,bond:14,agility:6,intelligence:4,energy:-9},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0264",name:"Bone-White Resin Puzzle Box Bitter",price:15,durability:75,minStage:"adult",
      effects:{mood:26,bond:15,agility:8,intelligence:4,energy:-4},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0265",name:"Woven Grass Rattle Spicy",price:69,durability:36,minStage:"egg",
      effects:{mood:8,bond:8,agility:2,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0266",name:"Bamboo Hoop Smoky",price:91,durability:22,minStage:"hatchling",
      effects:{mood:10,bond:2,agility:0,intelligence:0,energy:-6},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0267",name:"Cedar Mirror Floral",price:19,durability:76,minStage:"juvenile",
      effects:{mood:24,bond:12,agility:4,intelligence:8,energy:-4},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0268",name:"Felt Drum Earthy",price:53,durability:57,minStage:"adolescent",
      effects:{mood:22,bond:11,agility:8,intelligence:8,energy:-8},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0269",name:"Copper Flute Bright",price:15,durability:92,minStage:"adult",
      effects:{mood:7,bond:6,agility:2,intelligence:1,energy:-5},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0270",name:"Glass Ribbon Wand Sweet",price:53,durability:87,minStage:"egg",
      effects:{mood:25,bond:8,agility:0,intelligence:9,energy:-9},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0271",name:"Silk Stacking Stones Sour",price:35,durability:44,minStage:"hatchling",
      effects:{mood:21,bond:14,agility:2,intelligence:7,energy:-9},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0272",name:"Stone Water Wheel Salty",price:69,durability:61,minStage:"juvenile",
      effects:{mood:16,bond:13,agility:3,intelligence:4,energy:-6},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0273",name:"Cork Sand Tray Umami",price:46,durability:51,minStage:"adolescent",
      effects:{mood:22,bond:8,agility:1,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0274",name:"Linen Feather Lure Bitter",price:15,durability:22,minStage:"adult",
      effects:{mood:21,bond:4,agility:5,intelligence:1,energy:-13},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0275",name:"Ceramic Bell Collar Spicy",price:76,durability:53,minStage:"egg",
      effects:{mood:27,bond:14,agility:0,intelligence:7,energy:-14},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0276",name:"Amber Glow Orb Smoky",price:10,durability:25,minStage:"hatchling",
      effects:{mood:25,bond:4,agility:9,intelligence:1,energy:-14},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0277",name:"Shell Tunnel Floral",price:10,durability:80,minStage:"juvenile",
      effects:{mood:26,bond:9,agility:0,intelligence:4,energy:-7},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0278",name:"Bone-White Resin Climbing Frame Earthy",price:78,durability:83,minStage:"adolescent",
      effects:{mood:29,bond:8,agility:1,intelligence:2,energy:-13},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0279",name:"Woven Grass Swing Bright",price:50,durability:97,minStage:"adult",
      effects:{mood:19,bond:3,agility:1,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0280",name:"Bamboo Spinning Top Mk.4",price:63,durability:50,minStage:"egg",
      effects:{mood:18,bond:4,agility:5,intelligence:2,energy:-11},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0281",name:"Cedar Bubble Blower Mk.4",price:43,durability:45,minStage:"hatchling",
      effects:{mood:25,bond:9,agility:0,intelligence:7,energy:-13},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0282",name:"Felt Kite Tail Mk.4",price:24,durability:88,minStage:"juvenile",
      effects:{mood:11,bond:15,agility:3,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0283",name:"Copper Scent Sachet Mk.4",price:84,durability:75,minStage:"adolescent",
      effects:{mood:22,bond:4,agility:7,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0284",name:"Glass Chew Root Mk.4",price:42,durability:73,minStage:"adult",
      effects:{mood:18,bond:11,agility:9,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0285",name:"Silk Scratching Post Mk.4",price:18,durability:20,minStage:"egg",
      effects:{mood:25,bond:9,agility:3,intelligence:9,energy:-15},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0286",name:"Stone Perch Mk.4",price:79,durability:84,minStage:"hatchling",
      effects:{mood:27,bond:6,agility:7,intelligence:3,energy:-10},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0287",name:"Cork Hammock Mk.4",price:11,durability:94,minStage:"juvenile",
      effects:{mood:12,bond:8,agility:2,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0288",name:"Linen Toy Boat Mk.4",price:73,durability:42,minStage:"adolescent",
      effects:{mood:9,bond:8,agility:8,intelligence:7,energy:-16},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0289",name:"Ceramic Paper Plane Kit Mk.4",price:82,durability:41,minStage:"adult",
      effects:{mood:6,bond:14,agility:9,intelligence:9,energy:-5},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0290",name:"Amber Marble Run Mk.4",price:71,durability:93,minStage:"egg",
      effects:{mood:11,bond:10,agility:1,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0291",name:"Shell Xylophone Mk.4",price:20,durability:93,minStage:"hatchling",
      effects:{mood:10,bond:7,agility:7,intelligence:5,energy:-10},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0292",name:"Bone-White Resin Rain Stick Mk.4",price:28,durability:93,minStage:"juvenile",
      effects:{mood:25,bond:13,agility:0,intelligence:1,energy:-5},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0293",name:"Woven Grass Kalimba Mk.4",price:76,durability:86,minStage:"adolescent",
      effects:{mood:21,bond:14,agility:5,intelligence:7,energy:-14},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0294",name:"Bamboo Shadow Puppet Mk.4",price:94,durability:87,minStage:"adult",
      effects:{mood:11,bond:5,agility:1,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0295",name:"Cedar Story Cards Mk.4",price:64,durability:73,minStage:"egg",
      effects:{mood:24,bond:15,agility:2,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0296",name:"Felt Abacus Mk.4",price:84,durability:56,minStage:"hatchling",
      effects:{mood:11,bond:13,agility:6,intelligence:5,energy:-10},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0297",name:"Copper Compass Mk.4",price:88,durability:44,minStage:"juvenile",
      effects:{mood:10,bond:12,agility:8,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0298",name:"Glass Telescope Toy Mk.4",price:85,durability:21,minStage:"adolescent",
      effects:{mood:16,bond:14,agility:4,intelligence:3,energy:-3},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0299",name:"Silk Ball Mk.4",price:32,durability:94,minStage:"adult",
      effects:{mood:25,bond:14,agility:5,intelligence:0,energy:-14},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0300",name:"Stone Kite Mk.4",price:27,durability:99,minStage:"egg",
      effects:{mood:18,bond:5,agility:9,intelligence:8,energy:-14},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0301",name:"Cork Puzzle Box Mk.4",price:60,durability:70,minStage:"hatchling",
      effects:{mood:10,bond:15,agility:4,intelligence:0,energy:-6},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0302",name:"Linen Rattle Mk.4",price:65,durability:65,minStage:"juvenile",
      effects:{mood:26,bond:15,agility:6,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0303",name:"Ceramic Plush Companion Mk.4",price:35,durability:86,minStage:"adolescent",
      effects:{mood:15,bond:5,agility:7,intelligence:6,energy:-16},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0304",name:"Amber Hoop Mk.4",price:75,durability:86,minStage:"adult",
      effects:{mood:7,bond:12,agility:0,intelligence:4,energy:-14},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0305",name:"Shell Mirror Mk.4",price:27,durability:62,minStage:"egg",
      effects:{mood:16,bond:15,agility:2,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0306",name:"Bone-White Resin Drum Mk.4",price:78,durability:24,minStage:"hatchling",
      effects:{mood:23,bond:3,agility:1,intelligence:4,energy:-7},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0307",name:"Woven Grass Flute Mk.4",price:45,durability:93,minStage:"juvenile",
      effects:{mood:8,bond:13,agility:4,intelligence:9,energy:-3},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0308",name:"Bamboo Stacking Stones Mk.4",price:37,durability:71,minStage:"adolescent",
      effects:{mood:28,bond:13,agility:6,intelligence:7,energy:-9},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0309",name:"Cedar Water Wheel Mk.4",price:43,durability:39,minStage:"adult",
      effects:{mood:22,bond:3,agility:7,intelligence:2,energy:-7},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0310",name:"Felt Sand Tray Mk.4",price:49,durability:27,minStage:"egg",
      effects:{mood:22,bond:3,agility:9,intelligence:3,energy:-7},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0311",name:"Copper Feather Lure Mk.4",price:37,durability:31,minStage:"hatchling",
      effects:{mood:13,bond:13,agility:5,intelligence:9,energy:-14},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0312",name:"Glass Bell Collar Mk.4",price:30,durability:34,minStage:"juvenile",
      effects:{mood:10,bond:2,agility:8,intelligence:9,energy:-6},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0313",name:"Silk Glow Orb Mk.4",price:52,durability:31,minStage:"adolescent",
      effects:{mood:17,bond:5,agility:5,intelligence:8,energy:-9},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0314",name:"Stone Tunnel Mk.4",price:12,durability:37,minStage:"adult",
      effects:{mood:13,bond:3,agility:4,intelligence:1,energy:-4},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0315",name:"Cork Climbing Frame Mk.4",price:5,durability:45,minStage:"egg",
      effects:{mood:23,bond:11,agility:2,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0316",name:"Linen Swing Mk.4",price:16,durability:52,minStage:"hatchling",
      effects:{mood:14,bond:8,agility:7,intelligence:8,energy:-3},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0317",name:"Ceramic Maze Board Mk.4",price:81,durability:59,minStage:"juvenile",
      effects:{mood:10,bond:3,agility:9,intelligence:4,energy:-4},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0318",name:"Amber Spinning Top Mk.4",price:60,durability:63,minStage:"adolescent",
      effects:{mood:14,bond:7,agility:4,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0319",name:"Shell Bubble Blower Mk.4",price:50,durability:83,minStage:"adult",
      effects:{mood:15,bond:12,agility:3,intelligence:8,energy:-9},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0320",name:"Bone-White Resin Kite Tail Mk.4",price:15,durability:76,minStage:"egg",
      effects:{mood:15,bond:12,agility:3,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0321",name:"Woven Grass Scent Sachet Mk.4",price:27,durability:68,minStage:"hatchling",
      effects:{mood:16,bond:10,agility:2,intelligence:3,energy:-9},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0322",name:"Bamboo Scratching Post Mk.4",price:30,durability:82,minStage:"juvenile",
      effects:{mood:22,bond:5,agility:1,intelligence:6,energy:-7},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0323",name:"Cedar Perch Mk.4",price:63,durability:22,minStage:"adolescent",
      effects:{mood:29,bond:7,agility:8,intelligence:4,energy:-9},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0324",name:"Felt Hammock Mk.4",price:28,durability:96,minStage:"adult",
      effects:{mood:15,bond:8,agility:7,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0325",name:"Copper Toy Boat Mk.4",price:42,durability:63,minStage:"egg",
      effects:{mood:15,bond:15,agility:6,intelligence:3,energy:-10},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0326",name:"Glass Paper Plane Kit Mk.4",price:22,durability:25,minStage:"hatchling",
      effects:{mood:23,bond:12,agility:1,intelligence:0,energy:-10},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0327",name:"Silk Marble Run Mk.4",price:55,durability:38,minStage:"juvenile",
      effects:{mood:29,bond:7,agility:6,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0328",name:"Stone Xylophone Mk.4",price:39,durability:63,minStage:"adolescent",
      effects:{mood:21,bond:5,agility:9,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0329",name:"Cork Rain Stick Mk.4",price:43,durability:91,minStage:"adult",
      effects:{mood:8,bond:3,agility:4,intelligence:8,energy:-15},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0330",name:"Linen Kalimba Mk.4",price:71,durability:58,minStage:"egg",
      effects:{mood:24,bond:9,agility:1,intelligence:8,energy:-5},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0331",name:"Ceramic Oar Drum Mk.4",price:92,durability:89,minStage:"hatchling",
      effects:{mood:28,bond:6,agility:4,intelligence:9,energy:-6},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0332",name:"Amber Shadow Puppet Mk.4",price:62,durability:30,minStage:"juvenile",
      effects:{mood:11,bond:2,agility:1,intelligence:4,energy:-16},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0333",name:"Shell Story Cards Mk.4",price:88,durability:54,minStage:"adolescent",
      effects:{mood:22,bond:10,agility:4,intelligence:9,energy:-3},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0334",name:"Bone-White Resin Abacus Mk.4",price:38,durability:26,minStage:"adult",
      effects:{mood:7,bond:14,agility:6,intelligence:3,energy:-13},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0335",name:"Woven Grass Compass Mk.4",price:64,durability:85,minStage:"egg",
      effects:{mood:7,bond:10,agility:2,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0336",name:"Bamboo Ball Mk.4",price:22,durability:51,minStage:"hatchling",
      effects:{mood:28,bond:13,agility:7,intelligence:6,energy:-16},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0337",name:"Cedar Kite Mk.4",price:36,durability:26,minStage:"juvenile",
      effects:{mood:11,bond:12,agility:1,intelligence:2,energy:-3},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0338",name:"Felt Puzzle Box Mk.4",price:14,durability:68,minStage:"adolescent",
      effects:{mood:8,bond:2,agility:9,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0339",name:"Copper Rattle Mk.4",price:41,durability:79,minStage:"adult",
      effects:{mood:8,bond:5,agility:4,intelligence:6,energy:-9},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0340",name:"Glass Plush Companion Mk.4",price:40,durability:32,minStage:"egg",
      effects:{mood:11,bond:3,agility:9,intelligence:0,energy:-3},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0341",name:"Silk Hoop Mk.4",price:11,durability:98,minStage:"hatchling",
      effects:{mood:16,bond:9,agility:0,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0342",name:"Stone Mirror Mk.4",price:66,durability:47,minStage:"juvenile",
      effects:{mood:28,bond:14,agility:6,intelligence:3,energy:-12},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0343",name:"Cork Drum Mk.4",price:33,durability:67,minStage:"adolescent",
      effects:{mood:18,bond:9,agility:2,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0344",name:"Linen Flute Mk.4",price:48,durability:27,minStage:"adult",
      effects:{mood:6,bond:4,agility:4,intelligence:4,energy:-11},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0345",name:"Ceramic Ribbon Wand Mk.4",price:19,durability:81,minStage:"egg",
      effects:{mood:8,bond:8,agility:7,intelligence:7,energy:-15},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0346",name:"Amber Stacking Stones Mk.4",price:65,durability:29,minStage:"hatchling",
      effects:{mood:20,bond:3,agility:7,intelligence:1,energy:-12},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0347",name:"Shell Water Wheel Mk.4",price:42,durability:32,minStage:"juvenile",
      effects:{mood:12,bond:9,agility:3,intelligence:0,energy:-7},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0348",name:"Bone-White Resin Sand Tray Mk.4",price:21,durability:32,minStage:"adolescent",
      effects:{mood:18,bond:5,agility:2,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0349",name:"Woven Grass Feather Lure Mk.4",price:12,durability:67,minStage:"adult",
      effects:{mood:17,bond:15,agility:3,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0350",name:"Bamboo Glow Orb Mk.5",price:77,durability:42,minStage:"egg",
      effects:{mood:14,bond:5,agility:8,intelligence:3,energy:-8},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0351",name:"Cedar Tunnel Mk.5",price:84,durability:74,minStage:"hatchling",
      effects:{mood:25,bond:10,agility:5,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0352",name:"Felt Climbing Frame Mk.5",price:60,durability:95,minStage:"juvenile",
      effects:{mood:24,bond:10,agility:2,intelligence:3,energy:-14},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0353",name:"Copper Swing Mk.5",price:81,durability:82,minStage:"adolescent",
      effects:{mood:7,bond:5,agility:8,intelligence:6,energy:-11},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0354",name:"Glass Maze Board Mk.5",price:44,durability:39,minStage:"adult",
      effects:{mood:8,bond:4,agility:2,intelligence:7,energy:-7},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0355",name:"Silk Spinning Top Mk.5",price:63,durability:68,minStage:"egg",
      effects:{mood:19,bond:15,agility:8,intelligence:5,energy:-7},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0356",name:"Stone Bubble Blower Mk.5",price:43,durability:61,minStage:"hatchling",
      effects:{mood:11,bond:15,agility:9,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0357",name:"Cork Kite Tail Mk.5",price:27,durability:97,minStage:"juvenile",
      effects:{mood:6,bond:7,agility:7,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0358",name:"Linen Scent Sachet Mk.5",price:9,durability:35,minStage:"adolescent",
      effects:{mood:12,bond:12,agility:4,intelligence:5,energy:-7},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0359",name:"Ceramic Chew Root Mk.5",price:26,durability:26,minStage:"adult",
      effects:{mood:18,bond:13,agility:0,intelligence:1,energy:-10},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0360",name:"Amber Scratching Post Mk.5",price:9,durability:58,minStage:"egg",
      effects:{mood:9,bond:5,agility:0,intelligence:0,energy:-11},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0361",name:"Shell Perch Mk.5",price:29,durability:70,minStage:"hatchling",
      effects:{mood:13,bond:4,agility:2,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0362",name:"Bone-White Resin Hammock Mk.5",price:69,durability:88,minStage:"juvenile",
      effects:{mood:27,bond:14,agility:9,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0363",name:"Woven Grass Toy Boat Mk.5",price:59,durability:81,minStage:"adolescent",
      effects:{mood:20,bond:7,agility:9,intelligence:4,energy:-7},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0364",name:"Bamboo Marble Run Mk.5",price:47,durability:67,minStage:"adult",
      effects:{mood:11,bond:14,agility:4,intelligence:5,energy:-9},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0365",name:"Cedar Xylophone Mk.5",price:34,durability:60,minStage:"egg",
      effects:{mood:25,bond:2,agility:6,intelligence:1,energy:-13},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0366",name:"Felt Rain Stick Mk.5",price:75,durability:75,minStage:"hatchling",
      effects:{mood:23,bond:15,agility:6,intelligence:4,energy:-4},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0367",name:"Copper Kalimba Mk.5",price:87,durability:73,minStage:"juvenile",
      effects:{mood:20,bond:4,agility:7,intelligence:3,energy:-16},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0368",name:"Glass Oar Drum Mk.5",price:73,durability:37,minStage:"adolescent",
      effects:{mood:10,bond:3,agility:0,intelligence:5,energy:-4},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0369",name:"Silk Shadow Puppet Mk.5",price:59,durability:34,minStage:"adult",
      effects:{mood:23,bond:4,agility:2,intelligence:9,energy:-13},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0370",name:"Stone Story Cards Mk.5",price:27,durability:33,minStage:"egg",
      effects:{mood:13,bond:11,agility:3,intelligence:2,energy:-6},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0371",name:"Cork Abacus Mk.5",price:41,durability:62,minStage:"hatchling",
      effects:{mood:19,bond:13,agility:1,intelligence:6,energy:-14},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0372",name:"Linen Compass Mk.5",price:83,durability:85,minStage:"juvenile",
      effects:{mood:27,bond:7,agility:1,intelligence:1,energy:-13},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0373",name:"Ceramic Telescope Toy Mk.5",price:50,durability:36,minStage:"adolescent",
      effects:{mood:15,bond:13,agility:0,intelligence:4,energy:-10},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0374",name:"Amber Ball Mk.5",price:37,durability:98,minStage:"adult",
      effects:{mood:23,bond:13,agility:7,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0375",name:"Shell Kite Mk.5",price:5,durability:61,minStage:"egg",
      effects:{mood:9,bond:10,agility:4,intelligence:3,energy:-12},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0376",name:"Bone-White Resin Puzzle Box Mk.5",price:85,durability:58,minStage:"hatchling",
      effects:{mood:24,bond:2,agility:5,intelligence:3,energy:-4},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0377",name:"Woven Grass Rattle Mk.5",price:23,durability:74,minStage:"juvenile",
      effects:{mood:17,bond:14,agility:5,intelligence:9,energy:-14},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0378",name:"Bamboo Hoop Mk.5",price:83,durability:79,minStage:"adolescent",
      effects:{mood:6,bond:15,agility:8,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0379",name:"Cedar Mirror Mk.5",price:18,durability:92,minStage:"adult",
      effects:{mood:9,bond:14,agility:2,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0380",name:"Felt Drum Mk.5",price:46,durability:60,minStage:"egg",
      effects:{mood:26,bond:11,agility:1,intelligence:0,energy:-15},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0381",name:"Copper Flute Mk.5",price:86,durability:47,minStage:"hatchling",
      effects:{mood:15,bond:14,agility:7,intelligence:6,energy:-12},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0382",name:"Glass Ribbon Wand Mk.5",price:45,durability:74,minStage:"juvenile",
      effects:{mood:10,bond:10,agility:1,intelligence:2,energy:-12},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0383",name:"Silk Stacking Stones Mk.5",price:7,durability:55,minStage:"adolescent",
      effects:{mood:17,bond:14,agility:9,intelligence:8,energy:-11},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0384",name:"Stone Water Wheel Mk.5",price:84,durability:96,minStage:"adult",
      effects:{mood:15,bond:3,agility:9,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0385",name:"Cork Sand Tray Mk.5",price:25,durability:97,minStage:"egg",
      effects:{mood:23,bond:13,agility:0,intelligence:0,energy:-14},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0386",name:"Linen Feather Lure Mk.5",price:63,durability:76,minStage:"hatchling",
      effects:{mood:25,bond:8,agility:6,intelligence:6,energy:-16},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0387",name:"Ceramic Bell Collar Mk.5",price:74,durability:70,minStage:"juvenile",
      effects:{mood:26,bond:9,agility:4,intelligence:4,energy:-15},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0388",name:"Amber Glow Orb Mk.5",price:22,durability:85,minStage:"adolescent",
      effects:{mood:15,bond:3,agility:9,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0389",name:"Shell Tunnel Mk.5",price:71,durability:24,minStage:"adult",
      effects:{mood:26,bond:2,agility:1,intelligence:9,energy:-16},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0390",name:"Bone-White Resin Climbing Frame Mk.5",price:29,durability:86,minStage:"egg",
      effects:{mood:23,bond:2,agility:6,intelligence:3,energy:-12},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0391",name:"Woven Grass Swing Mk.5",price:56,durability:27,minStage:"hatchling",
      effects:{mood:12,bond:6,agility:2,intelligence:2,energy:-15},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0392",name:"Bamboo Spinning Top Mk.5",price:12,durability:21,minStage:"juvenile",
      effects:{mood:7,bond:14,agility:3,intelligence:6,energy:-6},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0393",name:"Cedar Bubble Blower Mk.5",price:80,durability:39,minStage:"adolescent",
      effects:{mood:24,bond:9,agility:7,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0394",name:"Felt Kite Tail Mk.5",price:82,durability:25,minStage:"adult",
      effects:{mood:28,bond:11,agility:0,intelligence:3,energy:-7},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0395",name:"Copper Scent Sachet Mk.5",price:10,durability:92,minStage:"egg",
      effects:{mood:10,bond:5,agility:8,intelligence:6,energy:-13},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0396",name:"Glass Chew Root Mk.5",price:44,durability:71,minStage:"hatchling",
      effects:{mood:24,bond:7,agility:2,intelligence:7,energy:-13},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0397",name:"Silk Scratching Post Mk.5",price:61,durability:66,minStage:"juvenile",
      effects:{mood:19,bond:10,agility:7,intelligence:2,energy:-15},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0398",name:"Stone Perch Mk.5",price:21,durability:98,minStage:"adolescent",
      effects:{mood:22,bond:10,agility:6,intelligence:2,energy:-3},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0399",name:"Cork Hammock Mk.5",price:87,durability:36,minStage:"adult",
      effects:{mood:19,bond:4,agility:8,intelligence:6,energy:-15},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0400",name:"Linen Toy Boat Mk.5",price:54,durability:71,minStage:"egg",
      effects:{mood:15,bond:10,agility:7,intelligence:8,energy:-12},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0401",name:"Ceramic Paper Plane Kit Mk.5",price:44,durability:23,minStage:"hatchling",
      effects:{mood:12,bond:14,agility:9,intelligence:3,energy:-11},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0402",name:"Amber Marble Run Mk.5",price:34,durability:38,minStage:"juvenile",
      effects:{mood:15,bond:3,agility:4,intelligence:9,energy:-7},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0403",name:"Shell Xylophone Mk.5",price:45,durability:62,minStage:"adolescent",
      effects:{mood:27,bond:15,agility:9,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0404",name:"Bone-White Resin Rain Stick Mk.5",price:17,durability:90,minStage:"adult",
      effects:{mood:21,bond:2,agility:3,intelligence:9,energy:-3},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0405",name:"Woven Grass Kalimba Mk.5",price:47,durability:83,minStage:"egg",
      effects:{mood:11,bond:13,agility:0,intelligence:1,energy:-14},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0406",name:"Bamboo Shadow Puppet Mk.5",price:57,durability:57,minStage:"hatchling",
      effects:{mood:22,bond:2,agility:7,intelligence:9,energy:-11},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0407",name:"Cedar Story Cards Mk.5",price:21,durability:88,minStage:"juvenile",
      effects:{mood:18,bond:15,agility:1,intelligence:5,energy:-9},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0408",name:"Felt Abacus Mk.5",price:72,durability:35,minStage:"adolescent",
      effects:{mood:6,bond:4,agility:4,intelligence:4,energy:-8},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0409",name:"Copper Compass Mk.5",price:28,durability:77,minStage:"adult",
      effects:{mood:29,bond:10,agility:4,intelligence:5,energy:-9},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0410",name:"Glass Telescope Toy Mk.5",price:42,durability:97,minStage:"egg",
      effects:{mood:27,bond:11,agility:3,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0411",name:"Silk Ball Mk.5",price:57,durability:36,minStage:"hatchling",
      effects:{mood:8,bond:11,agility:5,intelligence:9,energy:-10},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0412",name:"Stone Kite Mk.5",price:6,durability:49,minStage:"juvenile",
      effects:{mood:12,bond:10,agility:2,intelligence:6,energy:-15},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0413",name:"Cork Puzzle Box Mk.5",price:35,durability:51,minStage:"adolescent",
      effects:{mood:27,bond:8,agility:0,intelligence:1,energy:-4},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0414",name:"Linen Rattle Mk.5",price:38,durability:98,minStage:"adult",
      effects:{mood:22,bond:5,agility:0,intelligence:3,energy:-15},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0415",name:"Ceramic Plush Companion Mk.5",price:77,durability:74,minStage:"egg",
      effects:{mood:29,bond:5,agility:7,intelligence:9,energy:-5},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0416",name:"Amber Hoop Mk.5",price:18,durability:69,minStage:"hatchling",
      effects:{mood:20,bond:12,agility:6,intelligence:4,energy:-5},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0417",name:"Shell Mirror Mk.5",price:83,durability:33,minStage:"juvenile",
      effects:{mood:25,bond:14,agility:2,intelligence:2,energy:-13},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0418",name:"Bone-White Resin Drum Mk.5",price:68,durability:93,minStage:"adolescent",
      effects:{mood:15,bond:2,agility:2,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0419",name:"Woven Grass Flute Mk.5",price:65,durability:84,minStage:"adult",
      effects:{mood:12,bond:3,agility:2,intelligence:8,energy:-3},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0420",name:"Bamboo Stacking Stones Mk.6",price:29,durability:31,minStage:"egg",
      effects:{mood:9,bond:14,agility:0,intelligence:8,energy:-7},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0421",name:"Cedar Water Wheel Mk.6",price:32,durability:74,minStage:"hatchling",
      effects:{mood:27,bond:3,agility:9,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0422",name:"Felt Sand Tray Mk.6",price:32,durability:77,minStage:"juvenile",
      effects:{mood:24,bond:5,agility:4,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0423",name:"Copper Feather Lure Mk.6",price:16,durability:38,minStage:"adolescent",
      effects:{mood:12,bond:11,agility:8,intelligence:6,energy:-9},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0424",name:"Glass Bell Collar Mk.6",price:73,durability:48,minStage:"adult",
      effects:{mood:12,bond:3,agility:0,intelligence:3,energy:-7},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0425",name:"Silk Glow Orb Mk.6",price:60,durability:63,minStage:"egg",
      effects:{mood:20,bond:15,agility:3,intelligence:4,energy:-12},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0426",name:"Stone Tunnel Mk.6",price:17,durability:67,minStage:"hatchling",
      effects:{mood:29,bond:10,agility:7,intelligence:8,energy:-5},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0427",name:"Cork Climbing Frame Mk.6",price:24,durability:64,minStage:"juvenile",
      effects:{mood:7,bond:7,agility:9,intelligence:5,energy:-16},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0428",name:"Linen Swing Mk.6",price:43,durability:70,minStage:"adolescent",
      effects:{mood:7,bond:3,agility:5,intelligence:5,energy:-14},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0429",name:"Ceramic Maze Board Mk.6",price:88,durability:45,minStage:"adult",
      effects:{mood:24,bond:7,agility:3,intelligence:5,energy:-3},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0430",name:"Amber Spinning Top Mk.6",price:22,durability:22,minStage:"egg",
      effects:{mood:21,bond:8,agility:0,intelligence:0,energy:-12},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0431",name:"Shell Bubble Blower Mk.6",price:45,durability:94,minStage:"hatchling",
      effects:{mood:13,bond:14,agility:5,intelligence:5,energy:-5},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0432",name:"Bone-White Resin Kite Tail Mk.6",price:23,durability:53,minStage:"juvenile",
      effects:{mood:6,bond:6,agility:4,intelligence:4,energy:-6},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0433",name:"Woven Grass Scent Sachet Mk.6",price:7,durability:61,minStage:"adolescent",
      effects:{mood:17,bond:9,agility:2,intelligence:6,energy:-15},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0434",name:"Bamboo Scratching Post Mk.6",price:20,durability:30,minStage:"adult",
      effects:{mood:28,bond:14,agility:3,intelligence:1,energy:-7},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0435",name:"Cedar Perch Mk.6",price:14,durability:22,minStage:"egg",
      effects:{mood:25,bond:5,agility:6,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0436",name:"Felt Hammock Mk.6",price:46,durability:80,minStage:"hatchling",
      effects:{mood:20,bond:11,agility:1,intelligence:7,energy:-7},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0437",name:"Copper Toy Boat Mk.6",price:33,durability:86,minStage:"juvenile",
      effects:{mood:14,bond:14,agility:0,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0438",name:"Glass Paper Plane Kit Mk.6",price:50,durability:59,minStage:"adolescent",
      effects:{mood:27,bond:7,agility:6,intelligence:2,energy:-6},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0439",name:"Silk Marble Run Mk.6",price:82,durability:98,minStage:"adult",
      effects:{mood:20,bond:8,agility:5,intelligence:9,energy:-16},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0440",name:"Stone Xylophone Mk.6",price:32,durability:85,minStage:"egg",
      effects:{mood:22,bond:13,agility:3,intelligence:8,energy:-3},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0441",name:"Cork Rain Stick Mk.6",price:35,durability:61,minStage:"hatchling",
      effects:{mood:25,bond:9,agility:8,intelligence:9,energy:-16},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0442",name:"Linen Kalimba Mk.6",price:67,durability:69,minStage:"juvenile",
      effects:{mood:8,bond:8,agility:2,intelligence:7,energy:-8},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0443",name:"Ceramic Oar Drum Mk.6",price:21,durability:59,minStage:"adolescent",
      effects:{mood:12,bond:8,agility:0,intelligence:6,energy:-14},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0444",name:"Amber Shadow Puppet Mk.6",price:71,durability:51,minStage:"adult",
      effects:{mood:10,bond:14,agility:0,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0445",name:"Shell Story Cards Mk.6",price:79,durability:23,minStage:"egg",
      effects:{mood:17,bond:5,agility:9,intelligence:4,energy:-12},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0446",name:"Bone-White Resin Abacus Mk.6",price:81,durability:73,minStage:"hatchling",
      effects:{mood:19,bond:8,agility:0,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0447",name:"Woven Grass Compass Mk.6",price:63,durability:82,minStage:"juvenile",
      effects:{mood:19,bond:13,agility:6,intelligence:5,energy:-8},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0448",name:"Bamboo Ball Mk.6",price:25,durability:60,minStage:"adolescent",
      effects:{mood:15,bond:5,agility:2,intelligence:0,energy:-4},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0449",name:"Cedar Kite Mk.6",price:22,durability:77,minStage:"adult",
      effects:{mood:9,bond:8,agility:7,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0450",name:"Felt Puzzle Box Mk.6",price:81,durability:46,minStage:"egg",
      effects:{mood:22,bond:6,agility:2,intelligence:8,energy:-13},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0451",name:"Copper Rattle Mk.6",price:50,durability:47,minStage:"hatchling",
      effects:{mood:29,bond:4,agility:9,intelligence:9,energy:-14},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0452",name:"Glass Plush Companion Mk.6",price:20,durability:84,minStage:"juvenile",
      effects:{mood:6,bond:3,agility:4,intelligence:2,energy:-13},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0453",name:"Silk Hoop Mk.6",price:17,durability:75,minStage:"adolescent",
      effects:{mood:26,bond:15,agility:5,intelligence:6,energy:-14},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0454",name:"Stone Mirror Mk.6",price:18,durability:39,minStage:"adult",
      effects:{mood:23,bond:7,agility:4,intelligence:0,energy:-12},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0455",name:"Cork Drum Mk.6",price:59,durability:88,minStage:"egg",
      effects:{mood:20,bond:9,agility:4,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0456",name:"Linen Flute Mk.6",price:41,durability:33,minStage:"hatchling",
      effects:{mood:7,bond:13,agility:7,intelligence:3,energy:-4},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0457",name:"Ceramic Ribbon Wand Mk.6",price:81,durability:23,minStage:"juvenile",
      effects:{mood:21,bond:3,agility:1,intelligence:5,energy:-4},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0458",name:"Amber Stacking Stones Mk.6",price:75,durability:37,minStage:"adolescent",
      effects:{mood:8,bond:12,agility:7,intelligence:5,energy:-10},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0459",name:"Shell Water Wheel Mk.6",price:20,durability:32,minStage:"adult",
      effects:{mood:9,bond:6,agility:1,intelligence:6,energy:-15},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0460",name:"Bone-White Resin Sand Tray Mk.6",price:68,durability:35,minStage:"egg",
      effects:{mood:13,bond:6,agility:6,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0461",name:"Woven Grass Feather Lure Mk.6",price:51,durability:34,minStage:"hatchling",
      effects:{mood:9,bond:8,agility:8,intelligence:2,energy:-14},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0462",name:"Bamboo Glow Orb Mk.6",price:83,durability:76,minStage:"juvenile",
      effects:{mood:15,bond:2,agility:9,intelligence:5,energy:-10},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0463",name:"Cedar Tunnel Mk.6",price:5,durability:66,minStage:"adolescent",
      effects:{mood:7,bond:13,agility:8,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0464",name:"Felt Climbing Frame Mk.6",price:25,durability:35,minStage:"adult",
      effects:{mood:24,bond:14,agility:6,intelligence:7,energy:-16},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0465",name:"Copper Swing Mk.6",price:31,durability:67,minStage:"egg",
      effects:{mood:17,bond:5,agility:4,intelligence:7,energy:-15},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0466",name:"Glass Maze Board Mk.6",price:88,durability:91,minStage:"hatchling",
      effects:{mood:28,bond:15,agility:5,intelligence:6,energy:-5},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0467",name:"Silk Spinning Top Mk.6",price:60,durability:69,minStage:"juvenile",
      effects:{mood:16,bond:8,agility:4,intelligence:8,energy:-11},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0468",name:"Stone Bubble Blower Mk.6",price:50,durability:71,minStage:"adolescent",
      effects:{mood:18,bond:9,agility:3,intelligence:0,energy:-6},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0469",name:"Cork Kite Tail Mk.6",price:43,durability:43,minStage:"adult",
      effects:{mood:28,bond:11,agility:7,intelligence:2,energy:-4},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0470",name:"Linen Scent Sachet Mk.6",price:62,durability:57,minStage:"egg",
      effects:{mood:20,bond:4,agility:4,intelligence:5,energy:-15},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0471",name:"Ceramic Chew Root Mk.6",price:10,durability:42,minStage:"hatchling",
      effects:{mood:22,bond:4,agility:0,intelligence:7,energy:-13},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0472",name:"Amber Scratching Post Mk.6",price:31,durability:86,minStage:"juvenile",
      effects:{mood:24,bond:4,agility:2,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0473",name:"Shell Perch Mk.6",price:83,durability:71,minStage:"adolescent",
      effects:{mood:9,bond:5,agility:7,intelligence:0,energy:-12},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0474",name:"Bone-White Resin Hammock Mk.6",price:62,durability:66,minStage:"adult",
      effects:{mood:23,bond:7,agility:2,intelligence:1,energy:-11},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0475",name:"Woven Grass Toy Boat Mk.6",price:56,durability:63,minStage:"egg",
      effects:{mood:20,bond:10,agility:3,intelligence:0,energy:-11},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0476",name:"Bamboo Marble Run Mk.6",price:72,durability:84,minStage:"hatchling",
      effects:{mood:14,bond:3,agility:1,intelligence:3,energy:-13},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0477",name:"Cedar Xylophone Mk.6",price:11,durability:61,minStage:"juvenile",
      effects:{mood:26,bond:8,agility:2,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0478",name:"Felt Rain Stick Mk.6",price:55,durability:77,minStage:"adolescent",
      effects:{mood:24,bond:8,agility:0,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0479",name:"Copper Kalimba Mk.6",price:27,durability:21,minStage:"adult",
      effects:{mood:11,bond:3,agility:5,intelligence:3,energy:-9},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0480",name:"Glass Oar Drum Mk.6",price:35,durability:76,minStage:"egg",
      effects:{mood:27,bond:12,agility:3,intelligence:9,energy:-11},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0481",name:"Silk Shadow Puppet Mk.6",price:51,durability:45,minStage:"hatchling",
      effects:{mood:21,bond:14,agility:5,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0482",name:"Stone Story Cards Mk.6",price:8,durability:52,minStage:"juvenile",
      effects:{mood:22,bond:4,agility:5,intelligence:9,energy:-7},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0483",name:"Cork Abacus Mk.6",price:80,durability:31,minStage:"adolescent",
      effects:{mood:28,bond:11,agility:7,intelligence:3,energy:-4},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0484",name:"Linen Compass Mk.6",price:17,durability:20,minStage:"adult",
      effects:{mood:27,bond:11,agility:6,intelligence:9,energy:-9},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0485",name:"Ceramic Telescope Toy Mk.6",price:74,durability:50,minStage:"egg",
      effects:{mood:8,bond:14,agility:7,intelligence:6,energy:-3},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0486",name:"Amber Ball Mk.6",price:44,durability:27,minStage:"hatchling",
      effects:{mood:22,bond:5,agility:4,intelligence:2,energy:-9},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0487",name:"Shell Kite Mk.6",price:84,durability:27,minStage:"juvenile",
      effects:{mood:12,bond:4,agility:3,intelligence:3,energy:-8},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0488",name:"Bone-White Resin Puzzle Box Mk.6",price:53,durability:78,minStage:"adolescent",
      effects:{mood:23,bond:2,agility:9,intelligence:1,energy:-16},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0489",name:"Woven Grass Rattle Mk.6",price:29,durability:57,minStage:"adult",
      effects:{mood:11,bond:10,agility:7,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0490",name:"Bamboo Hoop Mk.7",price:47,durability:75,minStage:"egg",
      effects:{mood:24,bond:14,agility:3,intelligence:2,energy:-8},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0491",name:"Cedar Mirror Mk.7",price:63,durability:55,minStage:"hatchling",
      effects:{mood:22,bond:5,agility:7,intelligence:1,energy:-13},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0492",name:"Felt Drum Mk.7",price:36,durability:87,minStage:"juvenile",
      effects:{mood:7,bond:4,agility:3,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0493",name:"Copper Flute Mk.7",price:37,durability:93,minStage:"adolescent",
      effects:{mood:9,bond:3,agility:7,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0494",name:"Glass Ribbon Wand Mk.7",price:58,durability:96,minStage:"adult",
      effects:{mood:18,bond:15,agility:4,intelligence:6,energy:-13},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0495",name:"Silk Stacking Stones Mk.7",price:66,durability:37,minStage:"egg",
      effects:{mood:12,bond:15,agility:8,intelligence:2,energy:-13},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0496",name:"Stone Water Wheel Mk.7",price:22,durability:42,minStage:"hatchling",
      effects:{mood:18,bond:10,agility:8,intelligence:0,energy:-11},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0497",name:"Cork Sand Tray Mk.7",price:49,durability:95,minStage:"juvenile",
      effects:{mood:20,bond:6,agility:6,intelligence:8,energy:-5},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0498",name:"Linen Feather Lure Mk.7",price:53,durability:57,minStage:"adolescent",
      effects:{mood:28,bond:10,agility:4,intelligence:1,energy:-13},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0499",name:"Ceramic Bell Collar Mk.7",price:66,durability:68,minStage:"adult",
      effects:{mood:20,bond:15,agility:1,intelligence:9,energy:-16},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0500",name:"Amber Glow Orb Mk.7",price:57,durability:75,minStage:"egg",
      effects:{mood:17,bond:5,agility:0,intelligence:6,energy:-9},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0501",name:"Shell Tunnel Mk.7",price:57,durability:27,minStage:"hatchling",
      effects:{mood:29,bond:7,agility:8,intelligence:3,energy:-5},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0502",name:"Bone-White Resin Climbing Frame Mk.7",price:5,durability:62,minStage:"juvenile",
      effects:{mood:8,bond:15,agility:8,intelligence:9,energy:-6},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0503",name:"Woven Grass Swing Mk.7",price:90,durability:25,minStage:"adolescent",
      effects:{mood:9,bond:13,agility:7,intelligence:4,energy:-6},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0504",name:"Bamboo Spinning Top Mk.7",price:22,durability:33,minStage:"adult",
      effects:{mood:17,bond:10,agility:1,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0505",name:"Cedar Bubble Blower Mk.7",price:64,durability:79,minStage:"egg",
      effects:{mood:21,bond:9,agility:1,intelligence:3,energy:-4},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0506",name:"Felt Kite Tail Mk.7",price:59,durability:69,minStage:"hatchling",
      effects:{mood:10,bond:14,agility:5,intelligence:2,energy:-8},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0507",name:"Copper Scent Sachet Mk.7",price:59,durability:93,minStage:"juvenile",
      effects:{mood:25,bond:13,agility:6,intelligence:0,energy:-6},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0508",name:"Glass Chew Root Mk.7",price:48,durability:38,minStage:"adolescent",
      effects:{mood:25,bond:6,agility:4,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0509",name:"Silk Scratching Post Mk.7",price:8,durability:35,minStage:"adult",
      effects:{mood:7,bond:7,agility:4,intelligence:3,energy:-11},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0510",name:"Stone Perch Mk.7",price:86,durability:97,minStage:"egg",
      effects:{mood:25,bond:6,agility:9,intelligence:9,energy:-4},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0511",name:"Cork Hammock Mk.7",price:91,durability:76,minStage:"hatchling",
      effects:{mood:12,bond:15,agility:5,intelligence:9,energy:-12},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0512",name:"Linen Toy Boat Mk.7",price:72,durability:27,minStage:"juvenile",
      effects:{mood:19,bond:14,agility:0,intelligence:4,energy:-4},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0513",name:"Ceramic Paper Plane Kit Mk.7",price:25,durability:92,minStage:"adolescent",
      effects:{mood:27,bond:11,agility:0,intelligence:8,energy:-10},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0514",name:"Amber Marble Run Mk.7",price:75,durability:36,minStage:"adult",
      effects:{mood:10,bond:14,agility:7,intelligence:7,energy:-3},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0515",name:"Shell Xylophone Mk.7",price:27,durability:94,minStage:"egg",
      effects:{mood:20,bond:7,agility:0,intelligence:7,energy:-5},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0516",name:"Bone-White Resin Rain Stick Mk.7",price:10,durability:31,minStage:"hatchling",
      effects:{mood:9,bond:3,agility:0,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0517",name:"Woven Grass Kalimba Mk.7",price:13,durability:64,minStage:"juvenile",
      effects:{mood:22,bond:3,agility:1,intelligence:5,energy:-7},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0518",name:"Bamboo Shadow Puppet Mk.7",price:53,durability:59,minStage:"adolescent",
      effects:{mood:11,bond:8,agility:7,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0519",name:"Cedar Story Cards Mk.7",price:79,durability:80,minStage:"adult",
      effects:{mood:29,bond:4,agility:7,intelligence:2,energy:-5},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0520",name:"Felt Abacus Mk.7",price:9,durability:52,minStage:"egg",
      effects:{mood:28,bond:7,agility:2,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0521",name:"Copper Compass Mk.7",price:77,durability:89,minStage:"hatchling",
      effects:{mood:13,bond:7,agility:6,intelligence:3,energy:-3},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0522",name:"Glass Telescope Toy Mk.7",price:76,durability:25,minStage:"juvenile",
      effects:{mood:28,bond:13,agility:6,intelligence:9,energy:-7},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0523",name:"Silk Ball Mk.7",price:88,durability:23,minStage:"adolescent",
      effects:{mood:15,bond:5,agility:9,intelligence:1,energy:-9},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0524",name:"Stone Kite Mk.7",price:56,durability:45,minStage:"adult",
      effects:{mood:22,bond:6,agility:2,intelligence:6,energy:-4},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0525",name:"Cork Puzzle Box Mk.7",price:77,durability:62,minStage:"egg",
      effects:{mood:8,bond:4,agility:0,intelligence:6,energy:-13},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0526",name:"Linen Rattle Mk.7",price:27,durability:80,minStage:"hatchling",
      effects:{mood:25,bond:11,agility:3,intelligence:9,energy:-16},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0527",name:"Ceramic Plush Companion Mk.7",price:36,durability:59,minStage:"juvenile",
      effects:{mood:8,bond:9,agility:5,intelligence:5,energy:-10},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0528",name:"Amber Hoop Mk.7",price:81,durability:27,minStage:"adolescent",
      effects:{mood:7,bond:6,agility:7,intelligence:6,energy:-4},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0529",name:"Shell Mirror Mk.7",price:52,durability:96,minStage:"adult",
      effects:{mood:23,bond:5,agility:5,intelligence:0,energy:-13},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0530",name:"Bone-White Resin Drum Mk.7",price:64,durability:86,minStage:"egg",
      effects:{mood:7,bond:13,agility:9,intelligence:2,energy:-14},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0531",name:"Woven Grass Flute Mk.7",price:67,durability:55,minStage:"hatchling",
      effects:{mood:27,bond:6,agility:5,intelligence:8,energy:-13},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0532",name:"Bamboo Stacking Stones Mk.7",price:14,durability:77,minStage:"juvenile",
      effects:{mood:14,bond:15,agility:6,intelligence:5,energy:-16},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0533",name:"Cedar Water Wheel Mk.7",price:36,durability:29,minStage:"adolescent",
      effects:{mood:21,bond:12,agility:4,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0534",name:"Felt Sand Tray Mk.7",price:43,durability:80,minStage:"adult",
      effects:{mood:7,bond:5,agility:5,intelligence:0,energy:-3},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0535",name:"Copper Feather Lure Mk.7",price:90,durability:22,minStage:"egg",
      effects:{mood:26,bond:6,agility:4,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0536",name:"Glass Bell Collar Mk.7",price:55,durability:30,minStage:"hatchling",
      effects:{mood:22,bond:3,agility:4,intelligence:9,energy:-9},
      desc:"Play builds bond and burns energy; this bell collar rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0537",name:"Silk Glow Orb Mk.7",price:35,durability:41,minStage:"juvenile",
      effects:{mood:9,bond:2,agility:7,intelligence:6,energy:-16},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0538",name:"Stone Tunnel Mk.7",price:24,durability:81,minStage:"adolescent",
      effects:{mood:8,bond:15,agility:6,intelligence:8,energy:-8},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0539",name:"Cork Climbing Frame Mk.7",price:82,durability:50,minStage:"adult",
      effects:{mood:27,bond:14,agility:1,intelligence:7,energy:-11},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0540",name:"Linen Swing Mk.7",price:17,durability:82,minStage:"egg",
      effects:{mood:12,bond:9,agility:1,intelligence:6,energy:-16},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0541",name:"Ceramic Maze Board Mk.7",price:68,durability:58,minStage:"hatchling",
      effects:{mood:11,bond:3,agility:6,intelligence:7,energy:-14},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0542",name:"Amber Spinning Top Mk.7",price:15,durability:59,minStage:"juvenile",
      effects:{mood:25,bond:8,agility:8,intelligence:7,energy:-6},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0543",name:"Shell Bubble Blower Mk.7",price:28,durability:50,minStage:"adolescent",
      effects:{mood:18,bond:3,agility:4,intelligence:2,energy:-3},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0544",name:"Bone-White Resin Kite Tail Mk.7",price:24,durability:62,minStage:"adult",
      effects:{mood:7,bond:3,agility:9,intelligence:7,energy:-9},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0545",name:"Woven Grass Scent Sachet Mk.7",price:89,durability:37,minStage:"egg",
      effects:{mood:29,bond:9,agility:8,intelligence:5,energy:-6},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0546",name:"Bamboo Scratching Post Mk.7",price:83,durability:61,minStage:"hatchling",
      effects:{mood:18,bond:3,agility:6,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0547",name:"Cedar Perch Mk.7",price:8,durability:48,minStage:"juvenile",
      effects:{mood:20,bond:15,agility:4,intelligence:4,energy:-6},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0548",name:"Felt Hammock Mk.7",price:62,durability:87,minStage:"adolescent",
      effects:{mood:14,bond:4,agility:2,intelligence:8,energy:-10},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0549",name:"Copper Toy Boat Mk.7",price:57,durability:88,minStage:"adult",
      effects:{mood:11,bond:2,agility:1,intelligence:1,energy:-6},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0550",name:"Glass Paper Plane Kit Mk.7",price:55,durability:82,minStage:"egg",
      effects:{mood:10,bond:5,agility:6,intelligence:8,energy:-14},
      desc:"Play builds bond and burns energy; this paper plane kit rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0551",name:"Silk Marble Run Mk.7",price:81,durability:96,minStage:"hatchling",
      effects:{mood:6,bond:8,agility:3,intelligence:7,energy:-12},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0552",name:"Stone Xylophone Mk.7",price:61,durability:94,minStage:"juvenile",
      effects:{mood:15,bond:5,agility:6,intelligence:9,energy:-8},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0553",name:"Cork Rain Stick Mk.7",price:51,durability:51,minStage:"adolescent",
      effects:{mood:19,bond:9,agility:9,intelligence:0,energy:-6},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0554",name:"Linen Kalimba Mk.7",price:80,durability:48,minStage:"adult",
      effects:{mood:16,bond:14,agility:7,intelligence:5,energy:-11},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0555",name:"Ceramic Oar Drum Mk.7",price:13,durability:43,minStage:"egg",
      effects:{mood:14,bond:6,agility:9,intelligence:2,energy:-14},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0556",name:"Amber Shadow Puppet Mk.7",price:74,durability:99,minStage:"hatchling",
      effects:{mood:23,bond:4,agility:9,intelligence:0,energy:-16},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0557",name:"Shell Story Cards Mk.7",price:90,durability:82,minStage:"juvenile",
      effects:{mood:23,bond:10,agility:5,intelligence:0,energy:-5},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0558",name:"Bone-White Resin Abacus Mk.7",price:92,durability:38,minStage:"adolescent",
      effects:{mood:26,bond:11,agility:9,intelligence:9,energy:-11},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0559",name:"Woven Grass Compass Mk.7",price:47,durability:48,minStage:"adult",
      effects:{mood:11,bond:4,agility:1,intelligence:7,energy:-10},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0560",name:"Bamboo Ball Mk.8",price:75,durability:94,minStage:"egg",
      effects:{mood:9,bond:2,agility:9,intelligence:2,energy:-15},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0561",name:"Cedar Kite Mk.8",price:86,durability:93,minStage:"hatchling",
      effects:{mood:15,bond:13,agility:6,intelligence:9,energy:-7},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0562",name:"Felt Puzzle Box Mk.8",price:35,durability:68,minStage:"juvenile",
      effects:{mood:25,bond:10,agility:9,intelligence:8,energy:-14},
      desc:"Play builds bond and burns energy; this puzzle box rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0563",name:"Copper Rattle Mk.8",price:57,durability:37,minStage:"adolescent",
      effects:{mood:26,bond:14,agility:4,intelligence:5,energy:-12},
      desc:"Play builds bond and burns energy; this rattle rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0564",name:"Glass Plush Companion Mk.8",price:51,durability:33,minStage:"adult",
      effects:{mood:29,bond:13,agility:7,intelligence:4,energy:-14},
      desc:"Play builds bond and burns energy; this plush companion rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0565",name:"Silk Hoop Mk.8",price:79,durability:88,minStage:"egg",
      effects:{mood:18,bond:12,agility:9,intelligence:1,energy:-15},
      desc:"Play builds bond and burns energy; this hoop rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0566",name:"Stone Mirror Mk.8",price:45,durability:99,minStage:"hatchling",
      effects:{mood:11,bond:11,agility:9,intelligence:4,energy:-9},
      desc:"Play builds bond and burns energy; this mirror rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0567",name:"Cork Drum Mk.8",price:89,durability:55,minStage:"juvenile",
      effects:{mood:27,bond:7,agility:8,intelligence:0,energy:-8},
      desc:"Play builds bond and burns energy; this drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0568",name:"Linen Flute Mk.8",price:55,durability:34,minStage:"adolescent",
      effects:{mood:10,bond:6,agility:9,intelligence:6,energy:-6},
      desc:"Play builds bond and burns energy; this flute rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0569",name:"Ceramic Ribbon Wand Mk.8",price:25,durability:26,minStage:"adult",
      effects:{mood:20,bond:9,agility:7,intelligence:3,energy:-16},
      desc:"Play builds bond and burns energy; this ribbon wand rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0570",name:"Amber Stacking Stones Mk.8",price:71,durability:50,minStage:"egg",
      effects:{mood:13,bond:2,agility:8,intelligence:2,energy:-9},
      desc:"Play builds bond and burns energy; this stacking stones rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0571",name:"Shell Water Wheel Mk.8",price:93,durability:48,minStage:"hatchling",
      effects:{mood:27,bond:3,agility:8,intelligence:6,energy:-10},
      desc:"Play builds bond and burns energy; this water wheel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0572",name:"Bone-White Resin Sand Tray Mk.8",price:30,durability:42,minStage:"juvenile",
      effects:{mood:20,bond:8,agility:0,intelligence:8,energy:-12},
      desc:"Play builds bond and burns energy; this sand tray rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0573",name:"Woven Grass Feather Lure Mk.8",price:32,durability:99,minStage:"adolescent",
      effects:{mood:16,bond:8,agility:9,intelligence:7,energy:-16},
      desc:"Play builds bond and burns energy; this feather lure rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0574",name:"Bamboo Glow Orb Mk.8",price:58,durability:54,minStage:"adult",
      effects:{mood:17,bond:9,agility:5,intelligence:9,energy:-12},
      desc:"Play builds bond and burns energy; this glow orb rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0575",name:"Cedar Tunnel Mk.8",price:11,durability:83,minStage:"egg",
      effects:{mood:24,bond:7,agility:4,intelligence:7,energy:-5},
      desc:"Play builds bond and burns energy; this tunnel rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0576",name:"Felt Climbing Frame Mk.8",price:39,durability:68,minStage:"hatchling",
      effects:{mood:15,bond:9,agility:9,intelligence:4,energy:-3},
      desc:"Play builds bond and burns energy; this climbing frame rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0577",name:"Copper Swing Mk.8",price:70,durability:90,minStage:"juvenile",
      effects:{mood:26,bond:6,agility:3,intelligence:0,energy:-5},
      desc:"Play builds bond and burns energy; this swing rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0578",name:"Glass Maze Board Mk.8",price:34,durability:39,minStage:"adolescent",
      effects:{mood:26,bond:14,agility:7,intelligence:8,energy:-9},
      desc:"Play builds bond and burns energy; this maze board rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0579",name:"Silk Spinning Top Mk.8",price:29,durability:68,minStage:"adult",
      effects:{mood:28,bond:4,agility:1,intelligence:4,energy:-7},
      desc:"Play builds bond and burns energy; this spinning top rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0580",name:"Stone Bubble Blower Mk.8",price:30,durability:81,minStage:"egg",
      effects:{mood:21,bond:6,agility:6,intelligence:9,energy:-6},
      desc:"Play builds bond and burns energy; this bubble blower rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0581",name:"Cork Kite Tail Mk.8",price:37,durability:37,minStage:"hatchling",
      effects:{mood:10,bond:13,agility:9,intelligence:2,energy:-3},
      desc:"Play builds bond and burns energy; this kite tail rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0582",name:"Linen Scent Sachet Mk.8",price:90,durability:89,minStage:"juvenile",
      effects:{mood:15,bond:12,agility:0,intelligence:3,energy:-3},
      desc:"Play builds bond and burns energy; this scent sachet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0583",name:"Ceramic Chew Root Mk.8",price:84,durability:75,minStage:"adolescent",
      effects:{mood:27,bond:15,agility:8,intelligence:3,energy:-8},
      desc:"Play builds bond and burns energy; this chew root rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0584",name:"Amber Scratching Post Mk.8",price:53,durability:34,minStage:"adult",
      effects:{mood:15,bond:8,agility:7,intelligence:9,energy:-7},
      desc:"Play builds bond and burns energy; this scratching post rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0585",name:"Shell Perch Mk.8",price:54,durability:41,minStage:"egg",
      effects:{mood:29,bond:9,agility:7,intelligence:8,energy:-16},
      desc:"Play builds bond and burns energy; this perch rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0586",name:"Bone-White Resin Hammock Mk.8",price:28,durability:69,minStage:"hatchling",
      effects:{mood:18,bond:5,agility:1,intelligence:1,energy:-8},
      desc:"Play builds bond and burns energy; this hammock rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0587",name:"Woven Grass Toy Boat Mk.8",price:52,durability:74,minStage:"juvenile",
      effects:{mood:21,bond:2,agility:7,intelligence:7,energy:-12},
      desc:"Play builds bond and burns energy; this toy boat rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0588",name:"Bamboo Marble Run Mk.8",price:23,durability:51,minStage:"adolescent",
      effects:{mood:8,bond:3,agility:0,intelligence:2,energy:-16},
      desc:"Play builds bond and burns energy; this marble run rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0589",name:"Cedar Xylophone Mk.8",price:60,durability:26,minStage:"adult",
      effects:{mood:22,bond:12,agility:9,intelligence:8,energy:-3},
      desc:"Play builds bond and burns energy; this xylophone rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0590",name:"Felt Rain Stick Mk.8",price:10,durability:71,minStage:"egg",
      effects:{mood:27,bond:11,agility:5,intelligence:6,energy:-8},
      desc:"Play builds bond and burns energy; this rain stick rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0591",name:"Copper Kalimba Mk.8",price:17,durability:38,minStage:"hatchling",
      effects:{mood:22,bond:9,agility:0,intelligence:0,energy:-12},
      desc:"Play builds bond and burns energy; this kalimba rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0592",name:"Glass Oar Drum Mk.8",price:87,durability:98,minStage:"juvenile",
      effects:{mood:26,bond:13,agility:1,intelligence:0,energy:-15},
      desc:"Play builds bond and burns energy; this oar drum rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0593",name:"Silk Shadow Puppet Mk.8",price:27,durability:87,minStage:"adolescent",
      effects:{mood:28,bond:6,agility:0,intelligence:3,energy:-10},
      desc:"Play builds bond and burns energy; this shadow puppet rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0594",name:"Stone Story Cards Mk.8",price:82,durability:38,minStage:"adult",
      effects:{mood:13,bond:13,agility:4,intelligence:3,energy:-4},
      desc:"Play builds bond and burns energy; this story cards rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0595",name:"Cork Abacus Mk.8",price:64,durability:43,minStage:"egg",
      effects:{mood:9,bond:11,agility:4,intelligence:0,energy:-9},
      desc:"Play builds bond and burns energy; this abacus rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0596",name:"Linen Compass Mk.8",price:55,durability:44,minStage:"hatchling",
      effects:{mood:18,bond:15,agility:1,intelligence:7,energy:-12},
      desc:"Play builds bond and burns energy; this compass rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0597",name:"Ceramic Telescope Toy Mk.8",price:15,durability:49,minStage:"juvenile",
      effects:{mood:28,bond:5,agility:2,intelligence:5,energy:-15},
      desc:"Play builds bond and burns energy; this telescope toy rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0598",name:"Amber Ball Mk.8",price:37,durability:30,minStage:"adolescent",
      effects:{mood:22,bond:3,agility:9,intelligence:0,energy:-10},
      desc:"Play builds bond and burns energy; this ball rewards curiosity and gentle repetition."
    },
    {
      id:"toy-0599",name:"Shell Kite Mk.8",price:83,durability:62,minStage:"adult",
      effects:{mood:9,bond:6,agility:6,intelligence:7,energy:-5},
      desc:"Play builds bond and burns energy; this kite rewards curiosity and gentle repetition."
    },
  ];
  D.medicines = [
    {
      id:"med-0000",name:"Willow Bark Tonic",cures:"fever",price:12,potency:61,
      effects:{health:35,energy:7,mood:6},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0001",name:"Ginseng Root Tonic",cures:"digestive",price:34,potency:34,
      effects:{health:14,energy:-6,mood:5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0002",name:"Chrysanthemum Tonic",cures:"respiratory",price:66,potency:21,
      effects:{health:13,energy:4,mood:-1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0003",name:"Licorice Tonic",cures:"skin",price:73,potency:11,
      effects:{health:17,energy:1,mood:0},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0004",name:"Astragalus Tonic",cures:"parasite",price:20,potency:56,
      effects:{health:10,energy:-4,mood:3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0005",name:"Reishi Spore Tonic",cures:"fatigue",price:83,potency:47,
      effects:{health:19,energy:-3,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0006",name:"Mint Leaf Tonic",cures:"mood",price:79,potency:40,
      effects:{health:19,energy:-3,mood:-3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0007",name:"Ginger Tonic",cures:"injury",price:80,potency:40,
      effects:{health:36,energy:6,mood:-2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0008",name:"Turmeric Tonic",cures:"allergy",price:11,potency:51,
      effects:{health:30,energy:1,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0009",name:"Propolis Tonic",cures:"sleep",price:75,potency:32,
      effects:{health:28,energy:1,mood:6},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0010",name:"Pearl Powder Tonic",cures:"fever",price:85,potency:48,
      effects:{health:33,energy:-3,mood:1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0011",name:"Seaweed Extract Tonic",cures:"digestive",price:32,potency:37,
      effects:{health:33,energy:4,mood:-3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0012",name:"Pine Needle Tonic",cures:"respiratory",price:81,potency:62,
      effects:{health:27,energy:-3,mood:2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0013",name:"Lotus Plumule Tonic",cures:"skin",price:13,potency:64,
      effects:{health:35,energy:7,mood:0},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0014",name:"Jujube Seed Tonic",cures:"parasite",price:27,potency:22,
      effects:{health:9,energy:-4,mood:1},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0015",name:"Goji Extract Tonic",cures:"fatigue",price:31,potency:15,
      effects:{health:14,energy:-6,mood:-5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0016",name:"Schisandra Tonic",cures:"mood",price:81,potency:48,
      effects:{health:27,energy:8,mood:6},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0017",name:"Codonopsis Tonic",cures:"injury",price:31,potency:26,
      effects:{health:10,energy:7,mood:5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0018",name:"Angelica Tonic",cures:"allergy",price:57,potency:12,
      effects:{health:35,energy:7,mood:-1},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0019",name:"Peony Root Tonic",cures:"sleep",price:43,potency:39,
      effects:{health:19,energy:-1,mood:-4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0020",name:"Rehmannia Tonic",cures:"fever",price:21,potency:46,
      effects:{health:34,energy:3,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0021",name:"Poria Fungus Tonic",cures:"digestive",price:62,potency:50,
      effects:{health:37,energy:6,mood:5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0022",name:"Atractylodes Tonic",cures:"respiratory",price:68,potency:14,
      effects:{health:36,energy:-6,mood:3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0023",name:"Dioscorea Tonic",cures:"skin",price:74,potency:35,
      effects:{health:20,energy:-6,mood:-2},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0024",name:"Euryale Seed Tonic",cures:"parasite",price:73,potency:18,
      effects:{health:21,energy:-4,mood:2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0025",name:"Willow Bark Poultice",cures:"fatigue",price:71,potency:51,
      effects:{health:24,energy:5,mood:6},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0026",name:"Ginseng Root Poultice",cures:"mood",price:19,potency:30,
      effects:{health:39,energy:4,mood:-4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0027",name:"Chrysanthemum Poultice",cures:"injury",price:30,potency:51,
      effects:{health:31,energy:0,mood:-4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0028",name:"Licorice Poultice",cures:"allergy",price:85,potency:19,
      effects:{health:35,energy:-5,mood:1},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0029",name:"Astragalus Poultice",cures:"sleep",price:46,potency:54,
      effects:{health:26,energy:7,mood:-1},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0030",name:"Reishi Spore Poultice",cures:"fever",price:23,potency:31,
      effects:{health:23,energy:4,mood:-1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0031",name:"Mint Leaf Poultice",cures:"digestive",price:65,potency:20,
      effects:{health:14,energy:6,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0032",name:"Ginger Poultice",cures:"respiratory",price:66,potency:69,
      effects:{health:20,energy:5,mood:1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0033",name:"Turmeric Poultice",cures:"skin",price:39,potency:59,
      effects:{health:39,energy:8,mood:-5},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0034",name:"Propolis Poultice",cures:"parasite",price:74,potency:23,
      effects:{health:17,energy:6,mood:0},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0035",name:"Pearl Powder Poultice",cures:"fatigue",price:78,potency:69,
      effects:{health:10,energy:1,mood:0},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0036",name:"Seaweed Extract Poultice",cures:"mood",price:77,potency:31,
      effects:{health:39,energy:7,mood:-2},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0037",name:"Pine Needle Poultice",cures:"injury",price:60,potency:58,
      effects:{health:17,energy:-1,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0038",name:"Lotus Plumule Poultice",cures:"allergy",price:65,potency:15,
      effects:{health:25,energy:-2,mood:-4},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0039",name:"Jujube Seed Poultice",cures:"sleep",price:32,potency:43,
      effects:{health:17,energy:5,mood:-4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0040",name:"Goji Extract Poultice",cures:"fever",price:35,potency:39,
      effects:{health:34,energy:-5,mood:-3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0041",name:"Schisandra Poultice",cures:"digestive",price:25,potency:28,
      effects:{health:33,energy:-1,mood:5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0042",name:"Codonopsis Poultice",cures:"respiratory",price:62,potency:45,
      effects:{health:39,energy:-4,mood:1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0043",name:"Angelica Poultice",cures:"skin",price:57,potency:53,
      effects:{health:33,energy:7,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0044",name:"Peony Root Poultice",cures:"parasite",price:30,potency:48,
      effects:{health:28,energy:-3,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0045",name:"Rehmannia Poultice",cures:"fatigue",price:52,potency:10,
      effects:{health:12,energy:4,mood:5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0046",name:"Poria Fungus Poultice",cures:"mood",price:69,potency:38,
      effects:{health:38,energy:-5,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0047",name:"Atractylodes Poultice",cures:"injury",price:44,potency:37,
      effects:{health:19,energy:8,mood:-3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0048",name:"Dioscorea Poultice",cures:"allergy",price:66,potency:64,
      effects:{health:18,energy:-3,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0049",name:"Euryale Seed Poultice",cures:"sleep",price:18,potency:55,
      effects:{health:36,energy:8,mood:5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0050",name:"Willow Bark Lozenge",cures:"fever",price:87,potency:15,
      effects:{health:28,energy:-5,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0051",name:"Ginseng Root Lozenge",cures:"digestive",price:52,potency:29,
      effects:{health:21,energy:7,mood:-2},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0052",name:"Chrysanthemum Lozenge",cures:"respiratory",price:60,potency:28,
      effects:{health:35,energy:4,mood:-2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0053",name:"Licorice Lozenge",cures:"skin",price:66,potency:39,
      effects:{health:12,energy:0,mood:1},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0054",name:"Astragalus Lozenge",cures:"parasite",price:57,potency:41,
      effects:{health:37,energy:5,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0055",name:"Reishi Spore Lozenge",cures:"fatigue",price:75,potency:46,
      effects:{health:11,energy:4,mood:-2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0056",name:"Mint Leaf Lozenge",cures:"mood",price:87,potency:22,
      effects:{health:21,energy:-1,mood:5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0057",name:"Ginger Lozenge",cures:"injury",price:50,potency:30,
      effects:{health:37,energy:-5,mood:3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0058",name:"Turmeric Lozenge",cures:"allergy",price:54,potency:44,
      effects:{health:37,energy:-4,mood:4},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0059",name:"Propolis Lozenge",cures:"sleep",price:10,potency:66,
      effects:{health:22,energy:-2,mood:3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0060",name:"Pearl Powder Lozenge",cures:"fever",price:70,potency:10,
      effects:{health:15,energy:-4,mood:1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0061",name:"Seaweed Extract Lozenge",cures:"digestive",price:20,potency:28,
      effects:{health:19,energy:6,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0062",name:"Pine Needle Lozenge",cures:"respiratory",price:29,potency:49,
      effects:{health:20,energy:1,mood:-2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0063",name:"Lotus Plumule Lozenge",cures:"skin",price:51,potency:37,
      effects:{health:10,energy:6,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0064",name:"Jujube Seed Lozenge",cures:"parasite",price:83,potency:52,
      effects:{health:23,energy:2,mood:1},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0065",name:"Goji Extract Lozenge",cures:"fatigue",price:46,potency:63,
      effects:{health:8,energy:-5,mood:4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0066",name:"Schisandra Lozenge",cures:"mood",price:38,potency:35,
      effects:{health:14,energy:6,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0067",name:"Codonopsis Lozenge",cures:"injury",price:81,potency:51,
      effects:{health:32,energy:-1,mood:-3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0068",name:"Angelica Lozenge",cures:"allergy",price:84,potency:25,
      effects:{health:25,energy:9,mood:1},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0069",name:"Peony Root Lozenge",cures:"sleep",price:82,potency:38,
      effects:{health:22,energy:6,mood:6},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0070",name:"Rehmannia Lozenge",cures:"fever",price:76,potency:35,
      effects:{health:15,energy:6,mood:-3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0071",name:"Poria Fungus Lozenge",cures:"digestive",price:78,potency:54,
      effects:{health:38,energy:8,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0072",name:"Atractylodes Lozenge",cures:"respiratory",price:40,potency:14,
      effects:{health:41,energy:0,mood:1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0073",name:"Dioscorea Lozenge",cures:"skin",price:34,potency:53,
      effects:{health:37,energy:-3,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0074",name:"Euryale Seed Lozenge",cures:"parasite",price:36,potency:60,
      effects:{health:41,energy:4,mood:6},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0075",name:"Willow Bark Tea",cures:"fatigue",price:14,potency:68,
      effects:{health:19,energy:8,mood:-2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0076",name:"Ginseng Root Tea",cures:"mood",price:83,potency:34,
      effects:{health:10,energy:-6,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0077",name:"Chrysanthemum Tea",cures:"injury",price:26,potency:28,
      effects:{health:9,energy:1,mood:2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0078",name:"Licorice Tea",cures:"allergy",price:75,potency:62,
      effects:{health:19,energy:3,mood:-1},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0079",name:"Astragalus Tea",cures:"sleep",price:17,potency:39,
      effects:{health:25,energy:-1,mood:2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0080",name:"Reishi Spore Tea",cures:"fever",price:48,potency:49,
      effects:{health:9,energy:4,mood:-1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0081",name:"Mint Leaf Tea",cures:"digestive",price:67,potency:52,
      effects:{health:28,energy:5,mood:6},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0082",name:"Ginger Tea",cures:"respiratory",price:16,potency:16,
      effects:{health:20,energy:8,mood:0},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0083",name:"Turmeric Tea",cures:"skin",price:84,potency:32,
      effects:{health:37,energy:-4,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0084",name:"Propolis Tea",cures:"parasite",price:81,potency:14,
      effects:{health:8,energy:-3,mood:5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0085",name:"Pearl Powder Tea",cures:"fatigue",price:38,potency:43,
      effects:{health:18,energy:5,mood:0},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0086",name:"Seaweed Extract Tea",cures:"mood",price:64,potency:35,
      effects:{health:8,energy:7,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0087",name:"Pine Needle Tea",cures:"injury",price:14,potency:54,
      effects:{health:27,energy:8,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0088",name:"Lotus Plumule Tea",cures:"allergy",price:87,potency:35,
      effects:{health:20,energy:-1,mood:-3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0089",name:"Jujube Seed Tea",cures:"sleep",price:20,potency:38,
      effects:{health:14,energy:2,mood:5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0090",name:"Goji Extract Tea",cures:"fever",price:9,potency:37,
      effects:{health:23,energy:6,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0091",name:"Schisandra Tea",cures:"digestive",price:78,potency:10,
      effects:{health:34,energy:1,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0092",name:"Codonopsis Tea",cures:"respiratory",price:15,potency:10,
      effects:{health:30,energy:5,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0093",name:"Angelica Tea",cures:"skin",price:13,potency:63,
      effects:{health:24,energy:-2,mood:-4},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0094",name:"Peony Root Tea",cures:"parasite",price:23,potency:65,
      effects:{health:37,energy:6,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0095",name:"Rehmannia Tea",cures:"fatigue",price:82,potency:49,
      effects:{health:35,energy:6,mood:0},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0096",name:"Poria Fungus Tea",cures:"mood",price:83,potency:15,
      effects:{health:37,energy:-2,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0097",name:"Atractylodes Tea",cures:"injury",price:85,potency:41,
      effects:{health:19,energy:3,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0098",name:"Dioscorea Tea",cures:"allergy",price:75,potency:54,
      effects:{health:21,energy:-6,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0099",name:"Euryale Seed Tea",cures:"sleep",price:61,potency:65,
      effects:{health:23,energy:4,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0100",name:"Willow Bark Salve",cures:"fever",price:28,potency:24,
      effects:{health:15,energy:5,mood:6},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0101",name:"Ginseng Root Salve",cures:"digestive",price:26,potency:69,
      effects:{health:24,energy:8,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0102",name:"Chrysanthemum Salve",cures:"respiratory",price:65,potency:49,
      effects:{health:34,energy:-5,mood:-1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0103",name:"Licorice Salve",cures:"skin",price:69,potency:49,
      effects:{health:28,energy:3,mood:5},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0104",name:"Astragalus Salve",cures:"parasite",price:21,potency:58,
      effects:{health:35,energy:-6,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0105",name:"Reishi Spore Salve",cures:"fatigue",price:41,potency:33,
      effects:{health:11,energy:6,mood:5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0106",name:"Mint Leaf Salve",cures:"mood",price:14,potency:17,
      effects:{health:31,energy:3,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0107",name:"Ginger Salve",cures:"injury",price:64,potency:37,
      effects:{health:16,energy:-4,mood:0},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0108",name:"Turmeric Salve",cures:"allergy",price:43,potency:49,
      effects:{health:9,energy:-1,mood:-2},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0109",name:"Propolis Salve",cures:"sleep",price:51,potency:34,
      effects:{health:39,energy:6,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0110",name:"Pearl Powder Salve",cures:"fever",price:75,potency:22,
      effects:{health:25,energy:-1,mood:0},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0111",name:"Seaweed Extract Salve",cures:"digestive",price:37,potency:30,
      effects:{health:39,energy:9,mood:5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0112",name:"Pine Needle Salve",cures:"respiratory",price:53,potency:14,
      effects:{health:41,energy:7,mood:5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0113",name:"Lotus Plumule Salve",cures:"skin",price:13,potency:32,
      effects:{health:10,energy:3,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0114",name:"Jujube Seed Salve",cures:"parasite",price:24,potency:38,
      effects:{health:28,energy:-6,mood:0},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0115",name:"Goji Extract Salve",cures:"fatigue",price:56,potency:61,
      effects:{health:35,energy:-3,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0116",name:"Schisandra Salve",cures:"mood",price:67,potency:11,
      effects:{health:19,energy:0,mood:-3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0117",name:"Codonopsis Salve",cures:"injury",price:83,potency:24,
      effects:{health:37,energy:-4,mood:-5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0118",name:"Angelica Salve",cures:"allergy",price:11,potency:11,
      effects:{health:25,energy:3,mood:2},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0119",name:"Peony Root Salve",cures:"sleep",price:73,potency:21,
      effects:{health:29,energy:2,mood:-4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0120",name:"Rehmannia Salve",cures:"fever",price:66,potency:31,
      effects:{health:22,energy:-6,mood:-2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0121",name:"Poria Fungus Salve",cures:"digestive",price:32,potency:48,
      effects:{health:35,energy:5,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0122",name:"Atractylodes Salve",cures:"respiratory",price:31,potency:30,
      effects:{health:19,energy:3,mood:3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0123",name:"Dioscorea Salve",cures:"skin",price:36,potency:14,
      effects:{health:22,energy:2,mood:-1},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0124",name:"Euryale Seed Salve",cures:"parasite",price:46,potency:39,
      effects:{health:35,energy:1,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0125",name:"Willow Bark Drops",cures:"fatigue",price:18,potency:44,
      effects:{health:41,energy:4,mood:6},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0126",name:"Ginseng Root Drops",cures:"mood",price:60,potency:67,
      effects:{health:41,energy:-1,mood:0},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0127",name:"Chrysanthemum Drops",cures:"injury",price:19,potency:13,
      effects:{health:36,energy:-1,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0128",name:"Licorice Drops",cures:"allergy",price:15,potency:21,
      effects:{health:30,energy:-5,mood:2},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0129",name:"Astragalus Drops",cures:"sleep",price:51,potency:17,
      effects:{health:33,energy:-6,mood:2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0130",name:"Reishi Spore Drops",cures:"fever",price:65,potency:32,
      effects:{health:19,energy:5,mood:1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0131",name:"Mint Leaf Drops",cures:"digestive",price:64,potency:63,
      effects:{health:32,energy:-5,mood:0},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0132",name:"Ginger Drops",cures:"respiratory",price:55,potency:30,
      effects:{health:15,energy:8,mood:3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0133",name:"Turmeric Drops",cures:"skin",price:66,potency:63,
      effects:{health:28,energy:4,mood:-4},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0134",name:"Propolis Drops",cures:"parasite",price:86,potency:60,
      effects:{health:29,energy:5,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0135",name:"Pearl Powder Drops",cures:"fatigue",price:45,potency:30,
      effects:{health:41,energy:1,mood:-5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0136",name:"Seaweed Extract Drops",cures:"mood",price:58,potency:38,
      effects:{health:19,energy:2,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0137",name:"Pine Needle Drops",cures:"injury",price:26,potency:12,
      effects:{health:40,energy:6,mood:2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0138",name:"Lotus Plumule Drops",cures:"allergy",price:18,potency:43,
      effects:{health:20,energy:6,mood:5},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0139",name:"Jujube Seed Drops",cures:"sleep",price:53,potency:48,
      effects:{health:12,energy:2,mood:-4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0140",name:"Goji Extract Drops",cures:"fever",price:63,potency:33,
      effects:{health:23,energy:-5,mood:-3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0141",name:"Schisandra Drops",cures:"digestive",price:14,potency:59,
      effects:{health:19,energy:0,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0142",name:"Codonopsis Drops",cures:"respiratory",price:9,potency:46,
      effects:{health:23,energy:-6,mood:-3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0143",name:"Angelica Drops",cures:"skin",price:42,potency:47,
      effects:{health:13,energy:-5,mood:-2},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0144",name:"Peony Root Drops",cures:"parasite",price:55,potency:48,
      effects:{health:38,energy:-5,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0145",name:"Rehmannia Drops",cures:"fatigue",price:62,potency:22,
      effects:{health:17,energy:5,mood:6},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0146",name:"Poria Fungus Drops",cures:"mood",price:58,potency:25,
      effects:{health:8,energy:-6,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0147",name:"Atractylodes Drops",cures:"injury",price:44,potency:24,
      effects:{health:34,energy:6,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0148",name:"Dioscorea Drops",cures:"allergy",price:17,potency:66,
      effects:{health:30,energy:9,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0149",name:"Euryale Seed Drops",cures:"sleep",price:10,potency:28,
      effects:{health:37,energy:-6,mood:-3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0150",name:"Willow Bark Powder",cures:"fever",price:46,potency:21,
      effects:{health:23,energy:0,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0151",name:"Ginseng Root Powder",cures:"digestive",price:74,potency:38,
      effects:{health:27,energy:5,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0152",name:"Chrysanthemum Powder",cures:"respiratory",price:75,potency:56,
      effects:{health:27,energy:-6,mood:2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0153",name:"Licorice Powder",cures:"skin",price:58,potency:39,
      effects:{health:12,energy:1,mood:1},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0154",name:"Astragalus Powder",cures:"parasite",price:66,potency:22,
      effects:{health:17,energy:-3,mood:5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0155",name:"Reishi Spore Powder",cures:"fatigue",price:30,potency:37,
      effects:{health:41,energy:0,mood:-4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0156",name:"Mint Leaf Powder",cures:"mood",price:73,potency:58,
      effects:{health:41,energy:7,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0157",name:"Ginger Powder",cures:"injury",price:54,potency:45,
      effects:{health:21,energy:-5,mood:-4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0158",name:"Turmeric Powder",cures:"allergy",price:67,potency:30,
      effects:{health:32,energy:-3,mood:-4},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0159",name:"Propolis Powder",cures:"sleep",price:34,potency:26,
      effects:{health:41,energy:8,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0160",name:"Pearl Powder Powder",cures:"fever",price:49,potency:35,
      effects:{health:15,energy:1,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0161",name:"Seaweed Extract Powder",cures:"digestive",price:50,potency:22,
      effects:{health:21,energy:-5,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0162",name:"Pine Needle Powder",cures:"respiratory",price:9,potency:43,
      effects:{health:36,energy:-1,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0163",name:"Lotus Plumule Powder",cures:"skin",price:49,potency:57,
      effects:{health:15,energy:-1,mood:5},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0164",name:"Jujube Seed Powder",cures:"parasite",price:44,potency:48,
      effects:{health:8,energy:-2,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0165",name:"Goji Extract Powder",cures:"fatigue",price:52,potency:31,
      effects:{health:35,energy:8,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0166",name:"Schisandra Powder",cures:"mood",price:8,potency:25,
      effects:{health:32,energy:7,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0167",name:"Codonopsis Powder",cures:"injury",price:33,potency:21,
      effects:{health:8,energy:-2,mood:-1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0168",name:"Angelica Powder",cures:"allergy",price:9,potency:67,
      effects:{health:11,energy:2,mood:2},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0169",name:"Peony Root Powder",cures:"sleep",price:15,potency:24,
      effects:{health:13,energy:-1,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0170",name:"Rehmannia Powder",cures:"fever",price:16,potency:57,
      effects:{health:14,energy:1,mood:5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0171",name:"Poria Fungus Powder",cures:"digestive",price:74,potency:20,
      effects:{health:14,energy:6,mood:2},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0172",name:"Atractylodes Powder",cures:"respiratory",price:52,potency:39,
      effects:{health:17,energy:-3,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0173",name:"Dioscorea Powder",cures:"skin",price:49,potency:65,
      effects:{health:30,energy:-3,mood:-5},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0174",name:"Euryale Seed Powder",cures:"parasite",price:64,potency:52,
      effects:{health:20,energy:3,mood:0},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0175",name:"Willow Bark Broth",cures:"fatigue",price:51,potency:48,
      effects:{health:18,energy:5,mood:4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0176",name:"Ginseng Root Broth",cures:"mood",price:53,potency:28,
      effects:{health:15,energy:-5,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0177",name:"Chrysanthemum Broth",cures:"injury",price:38,potency:28,
      effects:{health:32,energy:9,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0178",name:"Licorice Broth",cures:"allergy",price:12,potency:19,
      effects:{health:17,energy:9,mood:4},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0179",name:"Astragalus Broth",cures:"sleep",price:51,potency:26,
      effects:{health:11,energy:0,mood:5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0180",name:"Reishi Spore Broth",cures:"fever",price:83,potency:37,
      effects:{health:12,energy:1,mood:6},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0181",name:"Mint Leaf Broth",cures:"digestive",price:51,potency:20,
      effects:{health:23,energy:-2,mood:2},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0182",name:"Ginger Broth",cures:"respiratory",price:79,potency:55,
      effects:{health:30,energy:1,mood:-1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0183",name:"Turmeric Broth",cures:"skin",price:28,potency:67,
      effects:{health:23,energy:2,mood:-1},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0184",name:"Propolis Broth",cures:"parasite",price:74,potency:58,
      effects:{health:40,energy:-4,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0185",name:"Pearl Powder Broth",cures:"fatigue",price:14,potency:65,
      effects:{health:15,energy:2,mood:0},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0186",name:"Seaweed Extract Broth",cures:"mood",price:42,potency:50,
      effects:{health:29,energy:9,mood:-1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0187",name:"Pine Needle Broth",cures:"injury",price:69,potency:18,
      effects:{health:25,energy:6,mood:1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0188",name:"Lotus Plumule Broth",cures:"allergy",price:58,potency:40,
      effects:{health:36,energy:5,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0189",name:"Jujube Seed Broth",cures:"sleep",price:15,potency:33,
      effects:{health:21,energy:1,mood:0},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0190",name:"Goji Extract Broth",cures:"fever",price:8,potency:50,
      effects:{health:15,energy:2,mood:-4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0191",name:"Schisandra Broth",cures:"digestive",price:21,potency:25,
      effects:{health:8,energy:-4,mood:-3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0192",name:"Codonopsis Broth",cures:"respiratory",price:66,potency:58,
      effects:{health:40,energy:-2,mood:-5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0193",name:"Angelica Broth",cures:"skin",price:43,potency:32,
      effects:{health:37,energy:2,mood:-2},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0194",name:"Peony Root Broth",cures:"parasite",price:60,potency:33,
      effects:{health:21,energy:5,mood:-4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0195",name:"Rehmannia Broth",cures:"fatigue",price:64,potency:15,
      effects:{health:26,energy:6,mood:5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0196",name:"Poria Fungus Broth",cures:"mood",price:26,potency:48,
      effects:{health:35,energy:-1,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0197",name:"Atractylodes Broth",cures:"injury",price:47,potency:26,
      effects:{health:14,energy:1,mood:-3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0198",name:"Dioscorea Broth",cures:"allergy",price:34,potency:57,
      effects:{health:27,energy:1,mood:-5},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0199",name:"Euryale Seed Broth",cures:"sleep",price:45,potency:44,
      effects:{health:24,energy:5,mood:1},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0200",name:"Willow Bark Compress",cures:"fever",price:70,potency:10,
      effects:{health:11,energy:-6,mood:1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0201",name:"Ginseng Root Compress",cures:"digestive",price:82,potency:69,
      effects:{health:38,energy:3,mood:-2},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0202",name:"Chrysanthemum Compress",cures:"respiratory",price:71,potency:26,
      effects:{health:25,energy:-4,mood:-5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0203",name:"Licorice Compress",cures:"skin",price:43,potency:10,
      effects:{health:40,energy:-5,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0204",name:"Astragalus Compress",cures:"parasite",price:15,potency:57,
      effects:{health:38,energy:7,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0205",name:"Reishi Spore Compress",cures:"fatigue",price:22,potency:28,
      effects:{health:28,energy:5,mood:5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0206",name:"Mint Leaf Compress",cures:"mood",price:52,potency:15,
      effects:{health:10,energy:1,mood:4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0207",name:"Ginger Compress",cures:"injury",price:70,potency:37,
      effects:{health:29,energy:6,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0208",name:"Turmeric Compress",cures:"allergy",price:65,potency:20,
      effects:{health:28,energy:-4,mood:-5},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0209",name:"Propolis Compress",cures:"sleep",price:8,potency:37,
      effects:{health:29,energy:8,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0210",name:"Pearl Powder Compress",cures:"fever",price:56,potency:55,
      effects:{health:38,energy:8,mood:5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0211",name:"Seaweed Extract Compress",cures:"digestive",price:27,potency:32,
      effects:{health:23,energy:-4,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0212",name:"Pine Needle Compress",cures:"respiratory",price:55,potency:47,
      effects:{health:32,energy:-1,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0213",name:"Lotus Plumule Compress",cures:"skin",price:77,potency:31,
      effects:{health:25,energy:6,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0214",name:"Jujube Seed Compress",cures:"parasite",price:54,potency:69,
      effects:{health:12,energy:8,mood:2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0215",name:"Goji Extract Compress",cures:"fatigue",price:41,potency:49,
      effects:{health:14,energy:-2,mood:-2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0216",name:"Schisandra Compress",cures:"mood",price:86,potency:66,
      effects:{health:14,energy:1,mood:-1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0217",name:"Codonopsis Compress",cures:"injury",price:33,potency:36,
      effects:{health:32,energy:2,mood:0},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0218",name:"Angelica Compress",cures:"allergy",price:80,potency:64,
      effects:{health:39,energy:-6,mood:-4},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0219",name:"Peony Root Compress",cures:"sleep",price:55,potency:23,
      effects:{health:14,energy:3,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0220",name:"Rehmannia Compress",cures:"fever",price:44,potency:24,
      effects:{health:8,energy:-4,mood:0},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0221",name:"Poria Fungus Compress",cures:"digestive",price:77,potency:37,
      effects:{health:39,energy:3,mood:-4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0222",name:"Atractylodes Compress",cures:"respiratory",price:38,potency:10,
      effects:{health:16,energy:5,mood:1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0223",name:"Dioscorea Compress",cures:"skin",price:72,potency:65,
      effects:{health:14,energy:-6,mood:6},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0224",name:"Euryale Seed Compress",cures:"parasite",price:56,potency:62,
      effects:{health:21,energy:7,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0225",name:"Willow Bark Capsule",cures:"fatigue",price:32,potency:54,
      effects:{health:8,energy:-4,mood:-4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0226",name:"Ginseng Root Capsule",cures:"mood",price:56,potency:42,
      effects:{health:11,energy:3,mood:-1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0227",name:"Chrysanthemum Capsule",cures:"injury",price:46,potency:54,
      effects:{health:35,energy:9,mood:-1},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0228",name:"Licorice Capsule",cures:"allergy",price:61,potency:56,
      effects:{health:32,energy:4,mood:0},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0229",name:"Astragalus Capsule",cures:"sleep",price:44,potency:59,
      effects:{health:15,energy:6,mood:0},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0230",name:"Reishi Spore Capsule",cures:"fever",price:34,potency:50,
      effects:{health:19,energy:3,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0231",name:"Mint Leaf Capsule",cures:"digestive",price:13,potency:63,
      effects:{health:8,energy:-3,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0232",name:"Ginger Capsule",cures:"respiratory",price:68,potency:67,
      effects:{health:13,energy:6,mood:3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0233",name:"Turmeric Capsule",cures:"skin",price:79,potency:29,
      effects:{health:24,energy:-3,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0234",name:"Propolis Capsule",cures:"parasite",price:83,potency:16,
      effects:{health:21,energy:-5,mood:6},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0235",name:"Pearl Powder Capsule",cures:"fatigue",price:14,potency:21,
      effects:{health:9,energy:6,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0236",name:"Seaweed Extract Capsule",cures:"mood",price:12,potency:42,
      effects:{health:13,energy:-4,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0237",name:"Pine Needle Capsule",cures:"injury",price:69,potency:43,
      effects:{health:26,energy:3,mood:-5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0238",name:"Lotus Plumule Capsule",cures:"allergy",price:47,potency:21,
      effects:{health:37,energy:-6,mood:-3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0239",name:"Jujube Seed Capsule",cures:"sleep",price:40,potency:38,
      effects:{health:33,energy:-1,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0240",name:"Goji Extract Capsule",cures:"fever",price:15,potency:65,
      effects:{health:8,energy:6,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0241",name:"Schisandra Capsule",cures:"digestive",price:50,potency:43,
      effects:{health:22,energy:7,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0242",name:"Codonopsis Capsule",cures:"respiratory",price:82,potency:56,
      effects:{health:39,energy:-1,mood:0},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0243",name:"Angelica Capsule",cures:"skin",price:70,potency:57,
      effects:{health:23,energy:3,mood:4},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0244",name:"Peony Root Capsule",cures:"parasite",price:36,potency:50,
      effects:{health:14,energy:3,mood:4},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0245",name:"Rehmannia Capsule",cures:"fatigue",price:19,potency:12,
      effects:{health:30,energy:2,mood:1},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0246",name:"Poria Fungus Capsule",cures:"mood",price:57,potency:17,
      effects:{health:16,energy:-3,mood:-4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0247",name:"Atractylodes Capsule",cures:"injury",price:37,potency:45,
      effects:{health:35,energy:-1,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0248",name:"Dioscorea Capsule",cures:"allergy",price:42,potency:43,
      effects:{health:9,energy:-2,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0249",name:"Euryale Seed Capsule",cures:"sleep",price:11,potency:55,
      effects:{health:25,energy:6,mood:-3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0250",name:"Willow Bark Tonic Forte",cures:"fever",price:12,potency:40,
      effects:{health:31,energy:5,mood:-4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0251",name:"Ginseng Root Tonic Forte",cures:"digestive",price:35,potency:51,
      effects:{health:15,energy:-4,mood:-3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0252",name:"Chrysanthemum Tonic Forte",cures:"respiratory",price:27,potency:61,
      effects:{health:20,energy:8,mood:5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0253",name:"Licorice Tonic Forte",cures:"skin",price:82,potency:41,
      effects:{health:22,energy:-3,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0254",name:"Astragalus Tonic Forte",cures:"parasite",price:30,potency:63,
      effects:{health:19,energy:-2,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0255",name:"Reishi Spore Tonic Forte",cures:"fatigue",price:29,potency:49,
      effects:{health:23,energy:-5,mood:-3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0256",name:"Mint Leaf Tonic Forte",cures:"mood",price:69,potency:64,
      effects:{health:23,energy:5,mood:-2},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0257",name:"Ginger Tonic Forte",cures:"injury",price:23,potency:19,
      effects:{health:19,energy:1,mood:4},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0258",name:"Turmeric Tonic Forte",cures:"allergy",price:52,potency:49,
      effects:{health:35,energy:-1,mood:-4},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0259",name:"Propolis Tonic Forte",cures:"sleep",price:26,potency:57,
      effects:{health:18,energy:3,mood:-3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0260",name:"Pearl Powder Tonic Forte",cures:"fever",price:39,potency:64,
      effects:{health:22,energy:3,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0261",name:"Seaweed Extract Tonic Forte",cures:"digestive",price:29,potency:11,
      effects:{health:21,energy:6,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0262",name:"Pine Needle Tonic Forte",cures:"respiratory",price:44,potency:39,
      effects:{health:35,energy:2,mood:2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0263",name:"Lotus Plumule Tonic Forte",cures:"skin",price:49,potency:60,
      effects:{health:28,energy:-3,mood:3},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0264",name:"Jujube Seed Tonic Forte",cures:"parasite",price:45,potency:45,
      effects:{health:22,energy:7,mood:2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0265",name:"Goji Extract Tonic Forte",cures:"fatigue",price:73,potency:29,
      effects:{health:13,energy:-1,mood:4},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0266",name:"Schisandra Tonic Forte",cures:"mood",price:48,potency:66,
      effects:{health:12,energy:9,mood:1},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0267",name:"Codonopsis Tonic Forte",cures:"injury",price:23,potency:15,
      effects:{health:18,energy:5,mood:-5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0268",name:"Angelica Tonic Forte",cures:"allergy",price:57,potency:37,
      effects:{health:24,energy:-5,mood:-5},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0269",name:"Peony Root Tonic Forte",cures:"sleep",price:48,potency:37,
      effects:{health:28,energy:5,mood:-3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0270",name:"Rehmannia Tonic Forte",cures:"fever",price:53,potency:60,
      effects:{health:22,energy:-6,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0271",name:"Poria Fungus Tonic Forte",cures:"digestive",price:86,potency:25,
      effects:{health:15,energy:-6,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0272",name:"Atractylodes Tonic Forte",cures:"respiratory",price:14,potency:57,
      effects:{health:30,energy:0,mood:-3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0273",name:"Dioscorea Tonic Forte",cures:"skin",price:74,potency:19,
      effects:{health:17,energy:1,mood:1},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0274",name:"Euryale Seed Tonic Forte",cures:"parasite",price:86,potency:14,
      effects:{health:32,energy:-6,mood:1},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0275",name:"Willow Bark Poultice Forte",cures:"fatigue",price:76,potency:10,
      effects:{health:8,energy:6,mood:-5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0276",name:"Ginseng Root Poultice Forte",cures:"mood",price:40,potency:30,
      effects:{health:35,energy:-5,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0277",name:"Chrysanthemum Poultice Forte",cures:"injury",price:37,potency:33,
      effects:{health:19,energy:-1,mood:3},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0278",name:"Licorice Poultice Forte",cures:"allergy",price:13,potency:61,
      effects:{health:16,energy:-6,mood:1},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0279",name:"Astragalus Poultice Forte",cures:"sleep",price:27,potency:53,
      effects:{health:38,energy:0,mood:-3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0280",name:"Reishi Spore Poultice Forte",cures:"fever",price:68,potency:44,
      effects:{health:41,energy:-5,mood:-5},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0281",name:"Mint Leaf Poultice Forte",cures:"digestive",price:21,potency:28,
      effects:{health:8,energy:-1,mood:0},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0282",name:"Ginger Poultice Forte",cures:"respiratory",price:14,potency:50,
      effects:{health:31,energy:3,mood:5},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0283",name:"Turmeric Poultice Forte",cures:"skin",price:13,potency:15,
      effects:{health:40,energy:0,mood:-2},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0284",name:"Propolis Poultice Forte",cures:"parasite",price:33,potency:25,
      effects:{health:15,energy:-4,mood:2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0285",name:"Pearl Powder Poultice Forte",cures:"fatigue",price:23,potency:29,
      effects:{health:32,energy:7,mood:2},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0286",name:"Seaweed Extract Poultice Forte",cures:"mood",price:13,potency:20,
      effects:{health:12,energy:-4,mood:-5},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0287",name:"Pine Needle Poultice Forte",cures:"injury",price:65,potency:27,
      effects:{health:38,energy:-4,mood:6},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0288",name:"Lotus Plumule Poultice Forte",cures:"allergy",price:72,potency:35,
      effects:{health:23,energy:3,mood:5},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0289",name:"Jujube Seed Poultice Forte",cures:"sleep",price:54,potency:17,
      effects:{health:32,energy:0,mood:-2},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0290",name:"Goji Extract Poultice Forte",cures:"fever",price:53,potency:39,
      effects:{health:32,energy:-1,mood:3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fever troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0291",name:"Schisandra Poultice Forte",cures:"digestive",price:80,potency:14,
      effects:{health:40,energy:6,mood:-4},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for digestive troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0292",name:"Codonopsis Poultice Forte",cures:"respiratory",price:24,potency:25,
      effects:{health:19,energy:-6,mood:-2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for respiratory troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0293",name:"Angelica Poultice Forte",cures:"skin",price:9,potency:19,
      effects:{health:11,energy:6,mood:0},sideEffect:"none",
      desc:"Traditional-style remedy for skin troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0294",name:"Peony Root Poultice Forte",cures:"parasite",price:66,potency:43,
      effects:{health:33,energy:3,mood:-3},sideEffect:"hiccups",
      desc:"Traditional-style remedy for parasite troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0295",name:"Rehmannia Poultice Forte",cures:"fatigue",price:75,potency:16,
      effects:{health:28,energy:1,mood:-3},sideEffect:"drowsiness",
      desc:"Traditional-style remedy for fatigue troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0296",name:"Poria Fungus Poultice Forte",cures:"mood",price:11,potency:51,
      effects:{health:31,energy:6,mood:3},sideEffect:"mild thirst",
      desc:"Traditional-style remedy for mood troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0297",name:"Atractylodes Poultice Forte",cures:"injury",price:65,potency:14,
      effects:{health:35,energy:2,mood:-2},sideEffect:"vivid dreams",
      desc:"Traditional-style remedy for injury troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0298",name:"Dioscorea Poultice Forte",cures:"allergy",price:12,potency:34,
      effects:{health:41,energy:2,mood:2},sideEffect:"none",
      desc:"Traditional-style remedy for allergy troubles. Fictional 示意 — not medical advice."
    },
    {
      id:"med-0299",name:"Euryale Seed Poultice Forte",cures:"sleep",price:14,potency:50,
      effects:{health:29,energy:8,mood:-5},sideEffect:"hiccups",
      desc:"Traditional-style remedy for sleep troubles. Fictional 示意 — not medical advice."
    },
  ];
})(typeof window !== 'undefined' ? window : globalThis);
