/* WhiskyBoss Beyond — 4D Explorer lessons. Copyright © WhiskyBoss, All Rights Reserved. */
/* Lesson, glossary and timeline banks consumed by the lesson reader and glossary search. */
(function () {
'use strict';
var root = typeof window !== 'undefined' ? window : globalThis;
var WB = root.WB || (root.WB = {});
WB.fourdData = WB.fourdData || {};
var LESSONS = [
  {
    id: "lesson-1", chapter: "1. Seeing the Fourth Dimension",
    title: "Flatland and the analogy ladder", minutes: 5,
    idea: "A 2D being sees a 3D sphere as a growing then shrinking circle; we see a 4D hypersphere as a growing then shrinking ball.",
    formula: "Section of x\u00b2+y\u00b2+z\u00b2+w\u00b2=R\u00b2 at height w is a ball of radius sqrt(R\u00b2\u2212w\u00b2).",
    activity: "Slice the hypersphere sample in Slice Lab and watch the section radius follow sqrt(R\u00b2\u2212w\u00b2).",
    objectives: [
      "State the key idea: A 2D being sees a 3D sphere as a growing then shrinking circle; we see a 4D hypersphere as a growing then shrinking ball.",
      "Use the formula or fact: Section of x\u00b2+y\u00b2+z\u00b2+w\u00b2=R\u00b2 at height w is a ball of radius sqrt(R\u00b2\u2212w\u00b2).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A 2D being sees a 3D sphere as a growing then shrinking circle; we see a 4D hypersphere as a growing then shrinking ball.",
      "The working formula is: Section of x\u00b2+y\u00b2+z\u00b2+w\u00b2=R\u00b2 at height w is a ball of radius sqrt(R\u00b2\u2212w\u00b2).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-6 duoprism has V=24, E=48, F=34, C=10, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 15\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Slice the hypersphere sample in Slice Lab and watch the section radius follow sqrt(R\u00b2\u2212w\u00b2).",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A 2D being sees a 3D sphere as a growing then shrinking circle; we see a 4D hypersphere as a growing then shrinking ball.",
      "Section of x\u00b2+y\u00b2+z\u00b2+w\u00b2=R\u00b2 at height w is a ball of radius sqrt(R\u00b2\u2212w\u00b2).",
      "Slice the hypersphere sample in Slice Lab and watch the section radius follow sqrt(R\u00b2\u2212w\u00b2).",
    ],
    checkpoint: {
      question: "Which statement best captures 'Flatland and the analogy ladder'?",
      choices: [
        "A 2D being sees a 3D sphere as a growing then shrinking circle; we see a 4D hypersphere as a growing then shrinking ball.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["flatland and the analogy ladder", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-2", chapter: "1. Seeing the Fourth Dimension",
    title: "Ana and kata: two new directions", minutes: 6,
    idea: "Hinton named the +w direction ana and the \u2212w direction kata, extending up/down and left/right.",
    formula: "A point (x,y,z,w) leaves our hyperplane when w\u22600.",
    activity: "Move the w slider in Walk mode and note when the section appears and vanishes.",
    objectives: [
      "State the key idea: Hinton named the +w direction ana and the \u2212w direction kata, extending up/down and left/right.",
      "Use the formula or fact: A point (x,y,z,w) leaves our hyperplane when w\u22600.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Hinton named the +w direction ana and the \u2212w direction kata, extending up/down and left/right.",
      "The working formula is: A point (x,y,z,w) leaves our hyperplane when w\u22600.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-9 duoprism has V=45, E=90, F=59, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 30\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Move the w slider in Walk mode and note when the section appears and vanishes.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Hinton named the +w direction ana and the \u2212w direction kata, extending up/down and left/right.",
      "A point (x,y,z,w) leaves our hyperplane when w\u22600.",
      "Move the w slider in Walk mode and note when the section appears and vanishes.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Ana and kata: two new directions'?",
      choices: [
        "Hinton named the +w direction ana and the \u2212w direction kata, extending up/down and left/right.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["ana and kata: two new directions", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-3", chapter: "1. Seeing the Fourth Dimension",
    title: "Shadows of 4D objects", minutes: 7,
    idea: "A projection is a shadow: a tesseract casts a cube-in-a-cube shadow, just as a cube casts a square-in-a-square shadow.",
    formula: "Perspective scale = d/(d\u2212w).",
    activity: "Rotate the tesseract in XW and watch the inner cube swell as it nears the camera.",
    objectives: [
      "State the key idea: A projection is a shadow: a tesseract casts a cube-in-a-cube shadow, just as a cube casts a square-in-a-square shadow.",
      "Use the formula or fact: Perspective scale = d/(d\u2212w).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A projection is a shadow: a tesseract casts a cube-in-a-cube shadow, just as a cube casts a square-in-a-square shadow.",
      "The working formula is: Perspective scale = d/(d\u2212w).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-12 duoprism has V=72, E=144, F=90, C=18, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 45\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate the tesseract in XW and watch the inner cube swell as it nears the camera.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A projection is a shadow: a tesseract casts a cube-in-a-cube shadow, just as a cube casts a square-in-a-square shadow.",
      "Perspective scale = d/(d\u2212w).",
      "Rotate the tesseract in XW and watch the inner cube swell as it nears the camera.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Shadows of 4D objects'?",
      choices: [
        "A projection is a shadow: a tesseract casts a cube-in-a-cube shadow, just as a cube casts a square-in-a-square shadow.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["shadows of 4d objects", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-4", chapter: "1. Seeing the Fourth Dimension",
    title: "Cross-sections vs projections", minutes: 8,
    idea: "Sections show what is in our space now; projections show everything at once, distorted.",
    formula: "Section: intersect with w=const. Projection: divide by (d\u2212w).",
    activity: "Compare the same tesseract in Explorer (projection) and Slice Lab (section).",
    objectives: [
      "State the key idea: Sections show what is in our space now; projections show everything at once, distorted.",
      "Use the formula or fact: Section: intersect with w=const. Projection: divide by (d\u2212w).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Sections show what is in our space now; projections show everything at once, distorted.",
      "The working formula is: Section: intersect with w=const. Projection: divide by (d\u2212w).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-4 duoprism has V=28, E=56, F=39, C=11, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 60\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compare the same tesseract in Explorer (projection) and Slice Lab (section).",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Sections show what is in our space now; projections show everything at once, distorted.",
      "Section: intersect with w=const. Projection: divide by (d\u2212w).",
      "Compare the same tesseract in Explorer (projection) and Slice Lab (section).",
    ],
    checkpoint: {
      question: "Which statement best captures 'Cross-sections vs projections'?",
      choices: [
        "Sections show what is in our space now; projections show everything at once, distorted.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["cross-sections vs projections", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-5", chapter: "1. Seeing the Fourth Dimension",
    title: "Why 4D is not time here", minutes: 9,
    idea: "This world treats w as a fourth spatial direction; spacetime is a different use of four coordinates.",
    formula: "Euclidean 4-space metric: ds\u00b2=dx\u00b2+dy\u00b2+dz\u00b2+dw\u00b2.",
    activity: "Check that rotating in XW preserves lengths exactly in the stats panel.",
    objectives: [
      "State the key idea: This world treats w as a fourth spatial direction; spacetime is a different use of four coordinates.",
      "Use the formula or fact: Euclidean 4-space metric: ds\u00b2=dx\u00b2+dy\u00b2+dz\u00b2+dw\u00b2.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "This world treats w as a fourth spatial direction; spacetime is a different use of four coordinates.",
      "The working formula is: Euclidean 4-space metric: ds\u00b2=dx\u00b2+dy\u00b2+dz\u00b2+dw\u00b2.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-7 duoprism has V=56, E=112, F=71, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 75\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Check that rotating in XW preserves lengths exactly in the stats panel.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "This world treats w as a fourth spatial direction; spacetime is a different use of four coordinates.",
      "Euclidean 4-space metric: ds\u00b2=dx\u00b2+dy\u00b2+dz\u00b2+dw\u00b2.",
      "Check that rotating in XW preserves lengths exactly in the stats panel.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Why 4D is not time here'?",
      choices: [
        "This world treats w as a fourth spatial direction; spacetime is a different use of four coordinates.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["why 4d is not time here", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-6", chapter: "1. Seeing the Fourth Dimension",
    title: "Coordinates and distance", minutes: 10,
    idea: "Distance generalises by Pythagoras: square every coordinate difference and add.",
    formula: "|p\u2212q| = sqrt(\u03a3(p_i\u2212q_i)\u00b2), i=1..4.",
    activity: "Verify two tesseract vertices at distance 1 are joined by an edge.",
    objectives: [
      "State the key idea: Distance generalises by Pythagoras: square every coordinate difference and add.",
      "Use the formula or fact: |p\u2212q| = sqrt(\u03a3(p_i\u2212q_i)\u00b2), i=1..4.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Distance generalises by Pythagoras: square every coordinate difference and add.",
      "The working formula is: |p\u2212q| = sqrt(\u03a3(p_i\u2212q_i)\u00b2), i=1..4.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-10 duoprism has V=90, E=180, F=109, C=19, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 90\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Verify two tesseract vertices at distance 1 are joined by an edge.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Distance generalises by Pythagoras: square every coordinate difference and add.",
      "|p\u2212q| = sqrt(\u03a3(p_i\u2212q_i)\u00b2), i=1..4.",
      "Verify two tesseract vertices at distance 1 are joined by an edge.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Coordinates and distance'?",
      choices: [
        "Distance generalises by Pythagoras: square every coordinate difference and add.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["coordinates and distance", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-7", chapter: "1. Seeing the Fourth Dimension",
    title: "The hyperplane we live in", minutes: 4,
    idea: "Our 3D space is the hyperplane w=0 inside R\u2074, like a plane z=0 inside R\u00b3.",
    formula: "Hyperplane: a\u00b7x = c for a unit normal a.",
    activity: "Slice at w=0 and count section vertices for each regular polytope.",
    objectives: [
      "State the key idea: Our 3D space is the hyperplane w=0 inside R\u2074, like a plane z=0 inside R\u00b3.",
      "Use the formula or fact: Hyperplane: a\u00b7x = c for a unit normal a.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Our 3D space is the hyperplane w=0 inside R\u2074, like a plane z=0 inside R\u00b3.",
      "The working formula is: Hyperplane: a\u00b7x = c for a unit normal a.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-13 duoprism has V=130, E=260, F=153, C=23, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 105\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Slice at w=0 and count section vertices for each regular polytope.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Our 3D space is the hyperplane w=0 inside R\u2074, like a plane z=0 inside R\u00b3.",
      "Hyperplane: a\u00b7x = c for a unit normal a.",
      "Slice at w=0 and count section vertices for each regular polytope.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The hyperplane we live in'?",
      choices: [
        "Our 3D space is the hyperplane w=0 inside R\u2074, like a plane z=0 inside R\u00b3.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the hyperplane we live in", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-8", chapter: "1. Seeing the Fourth Dimension",
    title: "Intuition traps", minutes: 5,
    idea: "Inner and outer cubes in a tesseract shadow are the same size in 4D; perspective makes one look smaller.",
    formula: "Equal 4D size, unequal shadow size when w differs.",
    activity: "Set camera distance large (near-orthographic) and see the cubes equalise.",
    objectives: [
      "State the key idea: Inner and outer cubes in a tesseract shadow are the same size in 4D; perspective makes one look smaller.",
      "Use the formula or fact: Equal 4D size, unequal shadow size when w differs.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Inner and outer cubes in a tesseract shadow are the same size in 4D; perspective makes one look smaller.",
      "The working formula is: Equal 4D size, unequal shadow size when w differs.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-5 duoprism has V=55, E=110, F=71, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 120\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Set camera distance large (near-orthographic) and see the cubes equalise.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Inner and outer cubes in a tesseract shadow are the same size in 4D; perspective makes one look smaller.",
      "Equal 4D size, unequal shadow size when w differs.",
      "Set camera distance large (near-orthographic) and see the cubes equalise.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Intuition traps'?",
      choices: [
        "Inner and outer cubes in a tesseract shadow are the same size in 4D; perspective makes one look smaller.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["intuition traps", "seeing the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-9", chapter: "2. Vectors and Matrices in R4",
    title: "4D vectors", minutes: 6,
    idea: "A vector is an ordered quadruple; addition and scaling act coordinate by coordinate.",
    formula: "u+v=(u1+v1,u2+v2,u3+v3,u4+v4).",
    activity: "Add two vertex coordinates in the quiz bank topic 'vectors'.",
    objectives: [
      "State the key idea: A vector is an ordered quadruple; addition and scaling act coordinate by coordinate.",
      "Use the formula or fact: u+v=(u1+v1,u2+v2,u3+v3,u4+v4).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A vector is an ordered quadruple; addition and scaling act coordinate by coordinate.",
      "The working formula is: u+v=(u1+v1,u2+v2,u3+v3,u4+v4).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-8 duoprism has V=24, E=48, F=35, C=11, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 135\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Add two vertex coordinates in the quiz bank topic 'vectors'.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A vector is an ordered quadruple; addition and scaling act coordinate by coordinate.",
      "u+v=(u1+v1,u2+v2,u3+v3,u4+v4).",
      "Add two vertex coordinates in the quiz bank topic 'vectors'.",
    ],
    checkpoint: {
      question: "Which statement best captures '4D vectors'?",
      choices: [
        "A vector is an ordered quadruple; addition and scaling act coordinate by coordinate.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["4d vectors", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-10", chapter: "2. Vectors and Matrices in R4",
    title: "Dot product and angle", minutes: 7,
    idea: "The dot product measures alignment in any dimension.",
    formula: "cos \u03b8 = (u\u00b7v)/(|u||v|).",
    activity: "Find two 16-cell vertices that are orthogonal.",
    objectives: [
      "State the key idea: The dot product measures alignment in any dimension.",
      "Use the formula or fact: cos \u03b8 = (u\u00b7v)/(|u||v|).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The dot product measures alignment in any dimension.",
      "The working formula is: cos \u03b8 = (u\u00b7v)/(|u||v|).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-11 duoprism has V=44, E=88, F=59, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 150\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Find two 16-cell vertices that are orthogonal.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The dot product measures alignment in any dimension.",
      "cos \u03b8 = (u\u00b7v)/(|u||v|).",
      "Find two 16-cell vertices that are orthogonal.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Dot product and angle'?",
      choices: [
        "The dot product measures alignment in any dimension.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["dot product and angle", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-11", chapter: "2. Vectors and Matrices in R4",
    title: "Orthogonality in 4D", minutes: 8,
    idea: "A vector can be orthogonal to a whole plane, not just a line.",
    formula: "In R\u2074 the orthogonal complement of a plane is another plane.",
    activity: "Rotate in XY and note ZW coordinates never change.",
    objectives: [
      "State the key idea: A vector can be orthogonal to a whole plane, not just a line.",
      "Use the formula or fact: In R\u2074 the orthogonal complement of a plane is another plane.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A vector can be orthogonal to a whole plane, not just a line.",
      "The working formula is: In R\u2074 the orthogonal complement of a plane is another plane.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-3 duoprism has V=15, E=30, F=23, C=8, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 165\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate in XY and note ZW coordinates never change.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A vector can be orthogonal to a whole plane, not just a line.",
      "In R\u2074 the orthogonal complement of a plane is another plane.",
      "Rotate in XY and note ZW coordinates never change.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Orthogonality in 4D'?",
      choices: [
        "A vector can be orthogonal to a whole plane, not just a line.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["orthogonality in 4d", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-12", chapter: "2. Vectors and Matrices in R4",
    title: "Ternary cross product", minutes: 9,
    idea: "Three vectors in R\u2074 have a common perpendicular, given by 3\u00d73 minors with alternating signs.",
    formula: "u\u00d7v\u00d7w is orthogonal to u, v and w.",
    activity: "Use it to find a cell normal of the 5-cell.",
    objectives: [
      "State the key idea: Three vectors in R\u2074 have a common perpendicular, given by 3\u00d73 minors with alternating signs.",
      "Use the formula or fact: u\u00d7v\u00d7w is orthogonal to u, v and w.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Three vectors in R\u2074 have a common perpendicular, given by 3\u00d73 minors with alternating signs.",
      "The working formula is: u\u00d7v\u00d7w is orthogonal to u, v and w.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-6 duoprism has V=36, E=72, F=48, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 180\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Use it to find a cell normal of the 5-cell.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Three vectors in R\u2074 have a common perpendicular, given by 3\u00d73 minors with alternating signs.",
      "u\u00d7v\u00d7w is orthogonal to u, v and w.",
      "Use it to find a cell normal of the 5-cell.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Ternary cross product'?",
      choices: [
        "Three vectors in R\u2074 have a common perpendicular, given by 3\u00d73 minors with alternating signs.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["ternary cross product", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-13", chapter: "2. Vectors and Matrices in R4",
    title: "4\u00d74 matrices", minutes: 10,
    idea: "Linear maps of R\u2074 are 4\u00d74 matrices; rotations are orthogonal with determinant +1.",
    formula: "R\u1d40R=I, det R=+1.",
    activity: "Check a rotation matrix from the worked examples.",
    objectives: [
      "State the key idea: Linear maps of R\u2074 are 4\u00d74 matrices; rotations are orthogonal with determinant +1.",
      "Use the formula or fact: R\u1d40R=I, det R=+1.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Linear maps of R\u2074 are 4\u00d74 matrices; rotations are orthogonal with determinant +1.",
      "The working formula is: R\u1d40R=I, det R=+1.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-9 duoprism has V=63, E=126, F=79, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 195\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Check a rotation matrix from the worked examples.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Linear maps of R\u2074 are 4\u00d74 matrices; rotations are orthogonal with determinant +1.",
      "R\u1d40R=I, det R=+1.",
      "Check a rotation matrix from the worked examples.",
    ],
    checkpoint: {
      question: "Which statement best captures '4\u00d74 matrices'?",
      choices: [
        "Linear maps of R\u2074 are 4\u00d74 matrices; rotations are orthogonal with determinant +1.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["4×4 matrices", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-14", chapter: "2. Vectors and Matrices in R4",
    title: "Determinant as 4-volume", minutes: 4,
    idea: "The determinant scales 4-dimensional volume; a reflection flips its sign.",
    formula: "det(reflection)=\u22121.",
    activity: "Reflect a tesseract across w=0: the shadow mirrors.",
    objectives: [
      "State the key idea: The determinant scales 4-dimensional volume; a reflection flips its sign.",
      "Use the formula or fact: det(reflection)=\u22121.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The determinant scales 4-dimensional volume; a reflection flips its sign.",
      "The working formula is: det(reflection)=\u22121.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-12 duoprism has V=96, E=192, F=116, C=20, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 210\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Reflect a tesseract across w=0: the shadow mirrors.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The determinant scales 4-dimensional volume; a reflection flips its sign.",
      "det(reflection)=\u22121.",
      "Reflect a tesseract across w=0: the shadow mirrors.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Determinant as 4-volume'?",
      choices: [
        "The determinant scales 4-dimensional volume; a reflection flips its sign.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["determinant as 4-volume", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-15", chapter: "2. Vectors and Matrices in R4",
    title: "Inverse and transpose", minutes: 5,
    idea: "For rotations the inverse is the transpose: undoing a rotation is rotating back.",
    formula: "R\u207b\u00b9=R\u1d40 for orthogonal R.",
    activity: "Rotate by +30\u00b0 then \u221230\u00b0 in one plane and return to start.",
    objectives: [
      "State the key idea: For rotations the inverse is the transpose: undoing a rotation is rotating back.",
      "Use the formula or fact: R\u207b\u00b9=R\u1d40 for orthogonal R.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "For rotations the inverse is the transpose: undoing a rotation is rotating back.",
      "The working formula is: R\u207b\u00b9=R\u1d40 for orthogonal R.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-4 duoprism has V=36, E=72, F=49, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 225\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate by +30\u00b0 then \u221230\u00b0 in one plane and return to start.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "For rotations the inverse is the transpose: undoing a rotation is rotating back.",
      "R\u207b\u00b9=R\u1d40 for orthogonal R.",
      "Rotate by +30\u00b0 then \u221230\u00b0 in one plane and return to start.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Inverse and transpose'?",
      choices: [
        "For rotations the inverse is the transpose: undoing a rotation is rotating back.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["inverse and transpose", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-16", chapter: "2. Vectors and Matrices in R4",
    title: "Eigenplanes, not axes", minutes: 6,
    idea: "A generic 4D rotation fixes no axis; it rotates two orthogonal planes at once.",
    formula: "Double rotation: angles (\u03b1,\u03b2) in orthogonal planes.",
    activity: "Try a double rotation preset and look for fixed points \u2014 there are none except the origin.",
    objectives: [
      "State the key idea: A generic 4D rotation fixes no axis; it rotates two orthogonal planes at once.",
      "Use the formula or fact: Double rotation: angles (\u03b1,\u03b2) in orthogonal planes.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A generic 4D rotation fixes no axis; it rotates two orthogonal planes at once.",
      "The working formula is: Double rotation: angles (\u03b1,\u03b2) in orthogonal planes.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-7 duoprism has V=70, E=140, F=87, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 240\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Try a double rotation preset and look for fixed points \u2014 there are none except the origin.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A generic 4D rotation fixes no axis; it rotates two orthogonal planes at once.",
      "Double rotation: angles (\u03b1,\u03b2) in orthogonal planes.",
      "Try a double rotation preset and look for fixed points \u2014 there are none except the origin.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Eigenplanes, not axes'?",
      choices: [
        "A generic 4D rotation fixes no axis; it rotates two orthogonal planes at once.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["eigenplanes, not axes", "vectors and matrices in r4", "4d", "四維"]
  },
  {
    id: "lesson-17", chapter: "3. Rotations in Six Planes",
    title: "Six planes, not three axes", minutes: 7,
    idea: "R\u2074 has C(4,2)=6 coordinate planes: XY, XZ, XW, YZ, YW, ZW.",
    formula: "Planes = pairs of axes.",
    activity: "Drag each of the six sliders one at a time on the 24-cell.",
    objectives: [
      "State the key idea: R\u2074 has C(4,2)=6 coordinate planes: XY, XZ, XW, YZ, YW, ZW.",
      "Use the formula or fact: Planes = pairs of axes.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "R\u2074 has C(4,2)=6 coordinate planes: XY, XZ, XW, YZ, YW, ZW.",
      "The working formula is: Planes = pairs of axes.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-10 duoprism has V=110, E=220, F=131, C=21, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 255\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Drag each of the six sliders one at a time on the 24-cell.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "R\u2074 has C(4,2)=6 coordinate planes: XY, XZ, XW, YZ, YW, ZW.",
      "Planes = pairs of axes.",
      "Drag each of the six sliders one at a time on the 24-cell.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Six planes, not three axes'?",
      choices: [
        "R\u2074 has C(4,2)=6 coordinate planes: XY, XZ, XW, YZ, YW, ZW.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["six planes, not three axes", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-18", chapter: "3. Rotations in Six Planes",
    title: "Simple rotation", minutes: 8,
    idea: "A simple rotation turns one plane and fixes the orthogonal plane pointwise.",
    formula: "Block [[cos\u03b8,\u2212sin\u03b8],[sin\u03b8,cos\u03b8]] on two axes.",
    activity: "Rotate in XW only: y and z coordinates of every vertex stay put.",
    objectives: [
      "State the key idea: A simple rotation turns one plane and fixes the orthogonal plane pointwise.",
      "Use the formula or fact: Block [[cos\u03b8,\u2212sin\u03b8],[sin\u03b8,cos\u03b8]] on two axes.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A simple rotation turns one plane and fixes the orthogonal plane pointwise.",
      "The working formula is: Block [[cos\u03b8,\u2212sin\u03b8],[sin\u03b8,cos\u03b8]] on two axes.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-13 duoprism has V=39, E=78, F=55, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 270\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate in XW only: y and z coordinates of every vertex stay put.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A simple rotation turns one plane and fixes the orthogonal plane pointwise.",
      "Block [[cos\u03b8,\u2212sin\u03b8],[sin\u03b8,cos\u03b8]] on two axes.",
      "Rotate in XW only: y and z coordinates of every vertex stay put.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Simple rotation'?",
      choices: [
        "A simple rotation turns one plane and fixes the orthogonal plane pointwise.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["simple rotation", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-19", chapter: "3. Rotations in Six Planes",
    title: "Double rotation", minutes: 9,
    idea: "Rotating two orthogonal planes simultaneously is the generic 4D rotation.",
    formula: "XY by \u03b1 and ZW by \u03b2 commute.",
    activity: "Apply a double-rotation preset from the atlas.",
    objectives: [
      "State the key idea: Rotating two orthogonal planes simultaneously is the generic 4D rotation.",
      "Use the formula or fact: XY by \u03b1 and ZW by \u03b2 commute.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Rotating two orthogonal planes simultaneously is the generic 4D rotation.",
      "The working formula is: XY by \u03b1 and ZW by \u03b2 commute.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-5 duoprism has V=20, E=40, F=29, C=9, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 285\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Apply a double-rotation preset from the atlas.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Rotating two orthogonal planes simultaneously is the generic 4D rotation.",
      "XY by \u03b1 and ZW by \u03b2 commute.",
      "Apply a double-rotation preset from the atlas.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Double rotation'?",
      choices: [
        "Rotating two orthogonal planes simultaneously is the generic 4D rotation.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["double rotation", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-20", chapter: "3. Rotations in Six Planes",
    title: "Isoclinic rotation", minutes: 10,
    idea: "Equal angles in orthogonal planes give an isoclinic rotation: every point turns through the same angle.",
    formula: "|\u03b1|=|\u03b2|.",
    activity: "Compare isoclinic and non-isoclinic presets on the 600-cell.",
    objectives: [
      "State the key idea: Equal angles in orthogonal planes give an isoclinic rotation: every point turns through the same angle.",
      "Use the formula or fact: |\u03b1|=|\u03b2|.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Equal angles in orthogonal planes give an isoclinic rotation: every point turns through the same angle.",
      "The working formula is: |\u03b1|=|\u03b2|.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-8 duoprism has V=40, E=80, F=53, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 300\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compare isoclinic and non-isoclinic presets on the 600-cell.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Equal angles in orthogonal planes give an isoclinic rotation: every point turns through the same angle.",
      "|\u03b1|=|\u03b2|.",
      "Compare isoclinic and non-isoclinic presets on the 600-cell.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Isoclinic rotation'?",
      choices: [
        "Equal angles in orthogonal planes give an isoclinic rotation: every point turns through the same angle.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["isoclinic rotation", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-21", chapter: "3. Rotations in Six Planes",
    title: "Left and right isoclinic", minutes: 4,
    idea: "Sign of the second angle splits isoclinic rotations into left- and right-handed families.",
    formula: "(\u03b8,\u03b8) vs (\u03b8,\u2212\u03b8).",
    activity: "Flip the sign of the ZW angle and watch the motion mirror.",
    objectives: [
      "State the key idea: Sign of the second angle splits isoclinic rotations into left- and right-handed families.",
      "Use the formula or fact: (\u03b8,\u03b8) vs (\u03b8,\u2212\u03b8).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Sign of the second angle splits isoclinic rotations into left- and right-handed families.",
      "The working formula is: (\u03b8,\u03b8) vs (\u03b8,\u2212\u03b8).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-11 duoprism has V=66, E=132, F=83, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 315\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Flip the sign of the ZW angle and watch the motion mirror.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Sign of the second angle splits isoclinic rotations into left- and right-handed families.",
      "(\u03b8,\u03b8) vs (\u03b8,\u2212\u03b8).",
      "Flip the sign of the ZW angle and watch the motion mirror.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Left and right isoclinic'?",
      choices: [
        "Sign of the second angle splits isoclinic rotations into left- and right-handed families.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["left and right isoclinic", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-22", chapter: "3. Rotations in Six Planes",
    title: "Commuting planes", minutes: 5,
    idea: "Rotations commute exactly when their planes share no axis.",
    formula: "XY commutes with ZW; XY does not commute with XZ.",
    activity: "Swap slider order mentally: XW then YW differs from YW then XW.",
    objectives: [
      "State the key idea: Rotations commute exactly when their planes share no axis.",
      "Use the formula or fact: XY commutes with ZW; XY does not commute with XZ.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Rotations commute exactly when their planes share no axis.",
      "The working formula is: XY commutes with ZW; XY does not commute with XZ.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-3 duoprism has V=21, E=42, F=31, C=10, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 330\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Swap slider order mentally: XW then YW differs from YW then XW.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Rotations commute exactly when their planes share no axis.",
      "XY commutes with ZW; XY does not commute with XZ.",
      "Swap slider order mentally: XW then YW differs from YW then XW.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Commuting planes'?",
      choices: [
        "Rotations commute exactly when their planes share no axis.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["commuting planes", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-23", chapter: "3. Rotations in Six Planes",
    title: "Quaternions as rotations", minutes: 6,
    idea: "Unit quaternions act on R\u2074 by multiplication, producing isoclinic rotations.",
    formula: "q \u21a6 (p \u21a6 q p q\u207b\u00b9) for 3D; left multiplication for 4D isoclinic.",
    activity: "Read the quaternion lesson cards in the flashcard deck.",
    objectives: [
      "State the key idea: Unit quaternions act on R\u2074 by multiplication, producing isoclinic rotations.",
      "Use the formula or fact: q \u21a6 (p \u21a6 q p q\u207b\u00b9) for 3D; left multiplication for 4D isoclinic.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Unit quaternions act on R\u2074 by multiplication, producing isoclinic rotations.",
      "The working formula is: q \u21a6 (p \u21a6 q p q\u207b\u00b9) for 3D; left multiplication for 4D isoclinic.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-6 duoprism has V=48, E=96, F=62, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 345\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Read the quaternion lesson cards in the flashcard deck.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Unit quaternions act on R\u2074 by multiplication, producing isoclinic rotations.",
      "q \u21a6 (p \u21a6 q p q\u207b\u00b9) for 3D; left multiplication for 4D isoclinic.",
      "Read the quaternion lesson cards in the flashcard deck.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Quaternions as rotations'?",
      choices: [
        "Unit quaternions act on R\u2074 by multiplication, producing isoclinic rotations.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["quaternions as rotations", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-24", chapter: "3. Rotations in Six Planes",
    title: "Rotation presets atlas", minutes: 7,
    idea: "The atlas stores thousands of named angle combinations so motions can be replayed exactly.",
    formula: "Angles stored in degrees per plane.",
    activity: "Load three presets and describe how the shadow changes.",
    objectives: [
      "State the key idea: The atlas stores thousands of named angle combinations so motions can be replayed exactly.",
      "Use the formula or fact: Angles stored in degrees per plane.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The atlas stores thousands of named angle combinations so motions can be replayed exactly.",
      "The working formula is: Angles stored in degrees per plane.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-9 duoprism has V=81, E=162, F=99, C=18, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 0\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Load three presets and describe how the shadow changes.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The atlas stores thousands of named angle combinations so motions can be replayed exactly.",
      "Angles stored in degrees per plane.",
      "Load three presets and describe how the shadow changes.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Rotation presets atlas'?",
      choices: [
        "The atlas stores thousands of named angle combinations so motions can be replayed exactly.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["rotation presets atlas", "rotations in six planes", "4d", "四維"]
  },
  {
    id: "lesson-25", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Perspective from a 4D camera", minutes: 8,
    idea: "A camera on the w-axis projects R\u2074 to a 3D hyperplane, scaling by d/(d\u2212w).",
    formula: "p \u21a6 (dx,dy,dz)/(d\u2212w).",
    activity: "Move the camera closer and watch near cells balloon.",
    objectives: [
      "State the key idea: A camera on the w-axis projects R\u2074 to a 3D hyperplane, scaling by d/(d\u2212w).",
      "Use the formula or fact: p \u21a6 (dx,dy,dz)/(d\u2212w).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A camera on the w-axis projects R\u2074 to a 3D hyperplane, scaling by d/(d\u2212w).",
      "The working formula is: p \u21a6 (dx,dy,dz)/(d\u2212w).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-12 duoprism has V=120, E=240, F=142, C=22, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 15\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Move the camera closer and watch near cells balloon.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A camera on the w-axis projects R\u2074 to a 3D hyperplane, scaling by d/(d\u2212w).",
      "p \u21a6 (dx,dy,dz)/(d\u2212w).",
      "Move the camera closer and watch near cells balloon.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Perspective from a 4D camera'?",
      choices: [
        "A camera on the w-axis projects R\u2074 to a 3D hyperplane, scaling by d/(d\u2212w).",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["perspective from a 4d camera", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-26", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Orthographic projection", minutes: 9,
    idea: "Dropping w is the shadow of parallel light: no size distortion, more overlap.",
    formula: "(x,y,z,w) \u21a6 (x,y,z).",
    activity: "Toggle ortho mode on the 120-cell.",
    objectives: [
      "State the key idea: Dropping w is the shadow of parallel light: no size distortion, more overlap.",
      "Use the formula or fact: (x,y,z,w) \u21a6 (x,y,z).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Dropping w is the shadow of parallel light: no size distortion, more overlap.",
      "The working formula is: (x,y,z,w) \u21a6 (x,y,z).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-4 duoprism has V=44, E=88, F=59, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 30\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Toggle ortho mode on the 120-cell.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Dropping w is the shadow of parallel light: no size distortion, more overlap.",
      "(x,y,z,w) \u21a6 (x,y,z).",
      "Toggle ortho mode on the 120-cell.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Orthographic projection'?",
      choices: [
        "Dropping w is the shadow of parallel light: no size distortion, more overlap.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["orthographic projection", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-27", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Stereographic projection", minutes: 10,
    idea: "Projecting S\u00b3 from its north pole flattens it to R\u00b3, sending circles to circles.",
    formula: "(x,y,z,w) \u21a6 (x,y,z)/(1\u2212w) on S\u00b3.",
    activity: "Stereographic view of Hopf fibers gives nested tori (\u793a\u610f).",
    objectives: [
      "State the key idea: Projecting S\u00b3 from its north pole flattens it to R\u00b3, sending circles to circles.",
      "Use the formula or fact: (x,y,z,w) \u21a6 (x,y,z)/(1\u2212w) on S\u00b3.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Projecting S\u00b3 from its north pole flattens it to R\u00b3, sending circles to circles.",
      "The working formula is: (x,y,z,w) \u21a6 (x,y,z)/(1\u2212w) on S\u00b3.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-7 duoprism has V=21, E=42, F=31, C=10, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 45\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Stereographic view of Hopf fibers gives nested tori (\u793a\u610f).",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Projecting S\u00b3 from its north pole flattens it to R\u00b3, sending circles to circles.",
      "(x,y,z,w) \u21a6 (x,y,z)/(1\u2212w) on S\u00b3.",
      "Stereographic view of Hopf fibers gives nested tori (\u793a\u610f).",
    ],
    checkpoint: {
      question: "Which statement best captures 'Stereographic projection'?",
      choices: [
        "Projecting S\u00b3 from its north pole flattens it to R\u00b3, sending circles to circles.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["stereographic projection", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-28", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Depth cueing by w", minutes: 4,
    idea: "Colour and scale by w restore the dimension the shadow lost.",
    formula: "Near (ana) = larger and brighter.",
    activity: "Use w-colouring to tell inner from outer cube.",
    objectives: [
      "State the key idea: Colour and scale by w restore the dimension the shadow lost.",
      "Use the formula or fact: Near (ana) = larger and brighter.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Colour and scale by w restore the dimension the shadow lost.",
      "The working formula is: Near (ana) = larger and brighter.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-10 duoprism has V=40, E=80, F=54, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 60\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Use w-colouring to tell inner from outer cube.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Colour and scale by w restore the dimension the shadow lost.",
      "Near (ana) = larger and brighter.",
      "Use w-colouring to tell inner from outer cube.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Depth cueing by w'?",
      choices: [
        "Colour and scale by w restore the dimension the shadow lost.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["depth cueing by w", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-29", chapter: "4. Projection: 4D to 3D to 2D",
    title: "The second projection", minutes: 5,
    idea: "The 3D shadow is then projected to the 2D screen with its own camera.",
    formula: "Scale again by d\u2083/(d\u2083\u2212z).",
    activity: "Orbit the 3D shadow with XY/XZ/YZ sliders.",
    objectives: [
      "State the key idea: The 3D shadow is then projected to the 2D screen with its own camera.",
      "Use the formula or fact: Scale again by d\u2083/(d\u2083\u2212z).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The 3D shadow is then projected to the 2D screen with its own camera.",
      "The working formula is: Scale again by d\u2083/(d\u2083\u2212z).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-13 duoprism has V=65, E=130, F=83, C=18, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 75\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Orbit the 3D shadow with XY/XZ/YZ sliders.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The 3D shadow is then projected to the 2D screen with its own camera.",
      "Scale again by d\u2083/(d\u2083\u2212z).",
      "Orbit the 3D shadow with XY/XZ/YZ sliders.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The second projection'?",
      choices: [
        "The 3D shadow is then projected to the 2D screen with its own camera.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the second projection", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-30", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Clipping at the camera plane", minutes: 6,
    idea: "Points with w\u2265d are behind the 4D camera; the scale blows up near w=d.",
    formula: "Denominator d\u2212w \u2192 0.",
    activity: "Push camera distance below the object radius and see the singularity guard.",
    objectives: [
      "State the key idea: Points with w\u2265d are behind the 4D camera; the scale blows up near w=d.",
      "Use the formula or fact: Denominator d\u2212w \u2192 0.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Points with w\u2265d are behind the 4D camera; the scale blows up near w=d.",
      "The working formula is: Denominator d\u2212w \u2192 0.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-5 duoprism has V=30, E=60, F=41, C=11, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 90\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Push camera distance below the object radius and see the singularity guard.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Points with w\u2265d are behind the 4D camera; the scale blows up near w=d.",
      "Denominator d\u2212w \u2192 0.",
      "Push camera distance below the object radius and see the singularity guard.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Clipping at the camera plane'?",
      choices: [
        "Points with w\u2265d are behind the 4D camera; the scale blows up near w=d.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["clipping at the camera plane", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-31", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Cell-first, face-first, vertex-first views", minutes: 7,
    idea: "Aligning a cell, face, edge or vertex toward the camera gives the classic symmetric shadows.",
    formula: "Tesseract cell-first: cube in cube.",
    activity: "Find the vertex-first tesseract shadow (rhombic dodecahedron outline).",
    objectives: [
      "State the key idea: Aligning a cell, face, edge or vertex toward the camera gives the classic symmetric shadows.",
      "Use the formula or fact: Tesseract cell-first: cube in cube.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Aligning a cell, face, edge or vertex toward the camera gives the classic symmetric shadows.",
      "The working formula is: Tesseract cell-first: cube in cube.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-8 duoprism has V=56, E=112, F=71, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 105\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Find the vertex-first tesseract shadow (rhombic dodecahedron outline).",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Aligning a cell, face, edge or vertex toward the camera gives the classic symmetric shadows.",
      "Tesseract cell-first: cube in cube.",
      "Find the vertex-first tesseract shadow (rhombic dodecahedron outline).",
    ],
    checkpoint: {
      question: "Which statement best captures 'Cell-first, face-first, vertex-first views'?",
      choices: [
        "Aligning a cell, face, edge or vertex toward the camera gives the classic symmetric shadows.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["cell-first, face-first, vertex-first views", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-32", chapter: "4. Projection: 4D to 3D to 2D",
    title: "Reading a shadow", minutes: 8,
    idea: "Vertices of the shadow that look adjacent may be far apart in w; trust the edge list, not proximity.",
    formula: "Edges are data, not screen distance.",
    activity: "Pick a vertex and read its true neighbours in the inspector.",
    objectives: [
      "State the key idea: Vertices of the shadow that look adjacent may be far apart in w; trust the edge list, not proximity.",
      "Use the formula or fact: Edges are data, not screen distance.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Vertices of the shadow that look adjacent may be far apart in w; trust the edge list, not proximity.",
      "The working formula is: Edges are data, not screen distance.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-11 duoprism has V=88, E=176, F=107, C=19, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 120\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Pick a vertex and read its true neighbours in the inspector.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Vertices of the shadow that look adjacent may be far apart in w; trust the edge list, not proximity.",
      "Edges are data, not screen distance.",
      "Pick a vertex and read its true neighbours in the inspector.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Reading a shadow'?",
      choices: [
        "Vertices of the shadow that look adjacent may be far apart in w; trust the edge list, not proximity.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["reading a shadow", "projection: 4d to 3d to 2d", "4d", "四維"]
  },
  {
    id: "lesson-33", chapter: "5. The Six Regular Polytopes",
    title: "Only six in 4D", minutes: 9,
    idea: "Where 3D has five Platonic solids, 4D has six convex regular polytopes; higher dimensions have three.",
    formula: "{3,3,3} {4,3,3} {3,3,4} {3,4,3} {5,3,3} {3,3,5}.",
    activity: "List them from memory, then check the catalog.",
    objectives: [
      "State the key idea: Where 3D has five Platonic solids, 4D has six convex regular polytopes; higher dimensions have three.",
      "Use the formula or fact: {3,3,3} {4,3,3} {3,3,4} {3,4,3} {5,3,3} {3,3,5}.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Where 3D has five Platonic solids, 4D has six convex regular polytopes; higher dimensions have three.",
      "The working formula is: {3,3,3} {4,3,3} {3,3,4} {3,4,3} {5,3,3} {3,3,5}.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-3 duoprism has V=27, E=54, F=39, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 135\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: List them from memory, then check the catalog.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Where 3D has five Platonic solids, 4D has six convex regular polytopes; higher dimensions have three.",
      "{3,3,3} {4,3,3} {3,3,4} {3,4,3} {5,3,3} {3,3,5}.",
      "List them from memory, then check the catalog.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Only six in 4D'?",
      choices: [
        "Where 3D has five Platonic solids, 4D has six convex regular polytopes; higher dimensions have three.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["only six in 4d", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-34", chapter: "5. The Six Regular Polytopes",
    title: "The 5-cell", minutes: 10,
    idea: "The 4-simplex: 5 tetrahedral cells, every vertex joined to every other.",
    formula: "V=5,E=10,F=10,C=5.",
    activity: "Slice it: sections are tetrahedra that grow and shrink.",
    objectives: [
      "State the key idea: The 4-simplex: 5 tetrahedral cells, every vertex joined to every other.",
      "Use the formula or fact: V=5,E=10,F=10,C=5.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The 4-simplex: 5 tetrahedral cells, every vertex joined to every other.",
      "The working formula is: V=5,E=10,F=10,C=5.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-6 duoprism has V=60, E=120, F=76, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 150\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Slice it: sections are tetrahedra that grow and shrink.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The 4-simplex: 5 tetrahedral cells, every vertex joined to every other.",
      "V=5,E=10,F=10,C=5.",
      "Slice it: sections are tetrahedra that grow and shrink.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The 5-cell'?",
      choices: [
        "The 4-simplex: 5 tetrahedral cells, every vertex joined to every other.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the 5-cell", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-35", chapter: "5. The Six Regular Polytopes",
    title: "The tesseract", minutes: 4,
    idea: "The 4-cube: 8 cubic cells, 16 vertices, dual to the 16-cell.",
    formula: "V=16,E=32,F=24,C=8.",
    activity: "Count cubes in its net in Nets mode.",
    objectives: [
      "State the key idea: The 4-cube: 8 cubic cells, 16 vertices, dual to the 16-cell.",
      "Use the formula or fact: V=16,E=32,F=24,C=8.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The 4-cube: 8 cubic cells, 16 vertices, dual to the 16-cell.",
      "The working formula is: V=16,E=32,F=24,C=8.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-9 duoprism has V=99, E=198, F=119, C=20, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 165\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Count cubes in its net in Nets mode.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The 4-cube: 8 cubic cells, 16 vertices, dual to the 16-cell.",
      "V=16,E=32,F=24,C=8.",
      "Count cubes in its net in Nets mode.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The tesseract'?",
      choices: [
        "The 4-cube: 8 cubic cells, 16 vertices, dual to the 16-cell.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the tesseract", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-36", chapter: "5. The Six Regular Polytopes",
    title: "The 16-cell", minutes: 5,
    idea: "The 4-cross-polytope: 16 tetrahedral cells, vertices \u00b1e_i.",
    formula: "V=8,E=24,F=32,C=16.",
    activity: "Its vertices are the tesseract's cell centres.",
    objectives: [
      "State the key idea: The 4-cross-polytope: 16 tetrahedral cells, vertices \u00b1e_i.",
      "Use the formula or fact: V=8,E=24,F=32,C=16.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The 4-cross-polytope: 16 tetrahedral cells, vertices \u00b1e_i.",
      "The working formula is: V=8,E=24,F=32,C=16.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-12 duoprism has V=36, E=72, F=51, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 180\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Its vertices are the tesseract's cell centres.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The 4-cross-polytope: 16 tetrahedral cells, vertices \u00b1e_i.",
      "V=8,E=24,F=32,C=16.",
      "Its vertices are the tesseract's cell centres.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The 16-cell'?",
      choices: [
        "The 4-cross-polytope: 16 tetrahedral cells, vertices \u00b1e_i.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the 16-cell", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-37", chapter: "5. The Six Regular Polytopes",
    title: "The 24-cell", minutes: 6,
    idea: "Self-dual, tiled by octahedra; its vertices are the D4 roots and it has no 3D analogue.",
    formula: "V=24,E=96,F=96,C=24.",
    activity: "Check each vertex has degree 8.",
    objectives: [
      "State the key idea: Self-dual, tiled by octahedra; its vertices are the D4 roots and it has no 3D analogue.",
      "Use the formula or fact: V=24,E=96,F=96,C=24.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Self-dual, tiled by octahedra; its vertices are the D4 roots and it has no 3D analogue.",
      "The working formula is: V=24,E=96,F=96,C=24.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-4 duoprism has V=16, E=32, F=24, C=8, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 195\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Check each vertex has degree 8.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Self-dual, tiled by octahedra; its vertices are the D4 roots and it has no 3D analogue.",
      "V=24,E=96,F=96,C=24.",
      "Check each vertex has degree 8.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The 24-cell'?",
      choices: [
        "Self-dual, tiled by octahedra; its vertices are the D4 roots and it has no 3D analogue.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the 24-cell", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-38", chapter: "5. The Six Regular Polytopes",
    title: "The 120-cell", minutes: 7,
    idea: "120 dodecahedral cells, 600 vertices, golden-ratio geometry.",
    formula: "V=600,E=1200,F=720,C=120.",
    activity: "Zoom the projection: dodecahedra nest inside dodecahedra.",
    objectives: [
      "State the key idea: 120 dodecahedral cells, 600 vertices, golden-ratio geometry.",
      "Use the formula or fact: V=600,E=1200,F=720,C=120.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "120 dodecahedral cells, 600 vertices, golden-ratio geometry.",
      "The working formula is: V=600,E=1200,F=720,C=120.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-7 duoprism has V=35, E=70, F=47, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 210\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Zoom the projection: dodecahedra nest inside dodecahedra.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "120 dodecahedral cells, 600 vertices, golden-ratio geometry.",
      "V=600,E=1200,F=720,C=120.",
      "Zoom the projection: dodecahedra nest inside dodecahedra.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The 120-cell'?",
      choices: [
        "120 dodecahedral cells, 600 vertices, golden-ratio geometry.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the 120-cell", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-39", chapter: "5. The Six Regular Polytopes",
    title: "The 600-cell", minutes: 8,
    idea: "600 tetrahedral cells, 120 vertices, icosahedral vertex figures.",
    formula: "V=120,E=720,F=1200,C=600.",
    activity: "Each vertex has 12 neighbours like a kissing configuration.",
    objectives: [
      "State the key idea: 600 tetrahedral cells, 120 vertices, icosahedral vertex figures.",
      "Use the formula or fact: V=120,E=720,F=1200,C=600.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "600 tetrahedral cells, 120 vertices, icosahedral vertex figures.",
      "The working formula is: V=120,E=720,F=1200,C=600.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-10 duoprism has V=60, E=120, F=76, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 225\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Each vertex has 12 neighbours like a kissing configuration.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "600 tetrahedral cells, 120 vertices, icosahedral vertex figures.",
      "V=120,E=720,F=1200,C=600.",
      "Each vertex has 12 neighbours like a kissing configuration.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The 600-cell'?",
      choices: [
        "600 tetrahedral cells, 120 vertices, icosahedral vertex figures.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the 600-cell", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-40", chapter: "5. The Six Regular Polytopes",
    title: "Duality", minutes: 9,
    idea: "Dual polytopes swap vertices and cells and reverse the Schl\u00e4fli symbol.",
    formula: "{p,q,r} \u2194 {r,q,p}.",
    activity: "Pair each regular polytope with its dual from the catalog.",
    objectives: [
      "State the key idea: Dual polytopes swap vertices and cells and reverse the Schl\u00e4fli symbol.",
      "Use the formula or fact: {p,q,r} \u2194 {r,q,p}.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Dual polytopes swap vertices and cells and reverse the Schl\u00e4fli symbol.",
      "The working formula is: {p,q,r} \u2194 {r,q,p}.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-13 duoprism has V=91, E=182, F=111, C=20, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 240\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Pair each regular polytope with its dual from the catalog.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Dual polytopes swap vertices and cells and reverse the Schl\u00e4fli symbol.",
      "{p,q,r} \u2194 {r,q,p}.",
      "Pair each regular polytope with its dual from the catalog.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Duality'?",
      choices: [
        "Dual polytopes swap vertices and cells and reverse the Schl\u00e4fli symbol.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["duality", "the six regular polytopes", "4d", "四維"]
  },
  {
    id: "lesson-41", chapter: "6. Uniform Polytopes and Operations",
    title: "Rectification", minutes: 10,
    idea: "Cutting to edge midpoints turns the tesseract into a 24-cell-like rectified form.",
    formula: "Rectified vertices = edge midpoints.",
    activity: "Open rectified-tesseract geometry and count vertices.",
    objectives: [
      "State the key idea: Cutting to edge midpoints turns the tesseract into a 24-cell-like rectified form.",
      "Use the formula or fact: Rectified vertices = edge midpoints.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Cutting to edge midpoints turns the tesseract into a 24-cell-like rectified form.",
      "The working formula is: Rectified vertices = edge midpoints.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-5 duoprism has V=40, E=80, F=53, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 255\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Open rectified-tesseract geometry and count vertices.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Cutting to edge midpoints turns the tesseract into a 24-cell-like rectified form.",
      "Rectified vertices = edge midpoints.",
      "Open rectified-tesseract geometry and count vertices.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Rectification'?",
      choices: [
        "Cutting to edge midpoints turns the tesseract into a 24-cell-like rectified form.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["rectification", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-42", chapter: "6. Uniform Polytopes and Operations",
    title: "Truncation", minutes: 4,
    idea: "Slicing off vertices creates new cells where vertices were.",
    formula: "Truncated tesseract: 64 vertices.",
    activity: "Compare truncated and original shadows.",
    objectives: [
      "State the key idea: Slicing off vertices creates new cells where vertices were.",
      "Use the formula or fact: Truncated tesseract: 64 vertices.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Slicing off vertices creates new cells where vertices were.",
      "The working formula is: Truncated tesseract: 64 vertices.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-8 duoprism has V=72, E=144, F=89, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 270\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compare truncated and original shadows.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Slicing off vertices creates new cells where vertices were.",
      "Truncated tesseract: 64 vertices.",
      "Compare truncated and original shadows.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Truncation'?",
      choices: [
        "Slicing off vertices creates new cells where vertices were.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["truncation", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-43", chapter: "6. Uniform Polytopes and Operations",
    title: "Cantellation", minutes: 5,
    idea: "Expanding faces apart inserts new cells between them.",
    formula: "Cantellated = expanded faces.",
    activity: "Open expanded-24-cell (\u793a\u610f) and find the gaps filled.",
    objectives: [
      "State the key idea: Expanding faces apart inserts new cells between them.",
      "Use the formula or fact: Cantellated = expanded faces.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Expanding faces apart inserts new cells between them.",
      "The working formula is: Cantellated = expanded faces.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-11 duoprism has V=110, E=220, F=131, C=21, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 285\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Open expanded-24-cell (\u793a\u610f) and find the gaps filled.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Expanding faces apart inserts new cells between them.",
      "Cantellated = expanded faces.",
      "Open expanded-24-cell (\u793a\u610f) and find the gaps filled.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Cantellation'?",
      choices: [
        "Expanding faces apart inserts new cells between them.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["cantellation", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-44", chapter: "6. Uniform Polytopes and Operations",
    title: "Runcination", minutes: 6,
    idea: "Expanding cells apart inserts prisms between every pair of adjacent cells.",
    formula: "Runcinated tesseract has 64 vertices.",
    activity: "Read its catalog entry and operation note.",
    objectives: [
      "State the key idea: Expanding cells apart inserts prisms between every pair of adjacent cells.",
      "Use the formula or fact: Runcinated tesseract has 64 vertices.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Expanding cells apart inserts prisms between every pair of adjacent cells.",
      "The working formula is: Runcinated tesseract has 64 vertices.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-3 duoprism has V=33, E=66, F=47, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 300\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Read its catalog entry and operation note.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Expanding cells apart inserts prisms between every pair of adjacent cells.",
      "Runcinated tesseract has 64 vertices.",
      "Read its catalog entry and operation note.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Runcination'?",
      choices: [
        "Expanding cells apart inserts prisms between every pair of adjacent cells.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["runcination", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-45", chapter: "6. Uniform Polytopes and Operations",
    title: "Omnitruncation", minutes: 7,
    idea: "Applying every truncation at once gives the most subdivided uniform form.",
    formula: "Omnitruncated 120-cell: 14400 vertices.",
    activity: "Search the catalog for omnitruncated entries.",
    objectives: [
      "State the key idea: Applying every truncation at once gives the most subdivided uniform form.",
      "Use the formula or fact: Omnitruncated 120-cell: 14400 vertices.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Applying every truncation at once gives the most subdivided uniform form.",
      "The working formula is: Omnitruncated 120-cell: 14400 vertices.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-6 duoprism has V=18, E=36, F=27, C=9, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 315\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Search the catalog for omnitruncated entries.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Applying every truncation at once gives the most subdivided uniform form.",
      "Omnitruncated 120-cell: 14400 vertices.",
      "Search the catalog for omnitruncated entries.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Omnitruncation'?",
      choices: [
        "Applying every truncation at once gives the most subdivided uniform form.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["omnitruncation", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-46", chapter: "6. Uniform Polytopes and Operations",
    title: "Snub forms", minutes: 8,
    idea: "Alternating an omnitruncated polytope twists cells apart with tetrahedra filling gaps.",
    formula: "Snub 24-cell is uniform with 96 vertices.",
    activity: "Find snub entries in the uniform catalog.",
    objectives: [
      "State the key idea: Alternating an omnitruncated polytope twists cells apart with tetrahedra filling gaps.",
      "Use the formula or fact: Snub 24-cell is uniform with 96 vertices.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Alternating an omnitruncated polytope twists cells apart with tetrahedra filling gaps.",
      "The working formula is: Snub 24-cell is uniform with 96 vertices.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-9 duoprism has V=36, E=72, F=49, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 330\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Find snub entries in the uniform catalog.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Alternating an omnitruncated polytope twists cells apart with tetrahedra filling gaps.",
      "Snub 24-cell is uniform with 96 vertices.",
      "Find snub entries in the uniform catalog.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Snub forms'?",
      choices: [
        "Alternating an omnitruncated polytope twists cells apart with tetrahedra filling gaps.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["snub forms", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-47", chapter: "6. Uniform Polytopes and Operations",
    title: "Prisms", minutes: 9,
    idea: "A prism is a polyhedron times a segment: two copies joined vertex to vertex.",
    formula: "V'=2V, E'=2E+V, F'=2F+E, C'=F+2.",
    activity: "Open the dodecahedral prism and count its cells.",
    objectives: [
      "State the key idea: A prism is a polyhedron times a segment: two copies joined vertex to vertex.",
      "Use the formula or fact: V'=2V, E'=2E+V, F'=2F+E, C'=F+2.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A prism is a polyhedron times a segment: two copies joined vertex to vertex.",
      "The working formula is: V'=2V, E'=2E+V, F'=2F+E, C'=F+2.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-12 duoprism has V=60, E=120, F=77, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 345\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Open the dodecahedral prism and count its cells.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A prism is a polyhedron times a segment: two copies joined vertex to vertex.",
      "V'=2V, E'=2E+V, F'=2F+E, C'=F+2.",
      "Open the dodecahedral prism and count its cells.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Prisms'?",
      choices: [
        "A prism is a polyhedron times a segment: two copies joined vertex to vertex.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["prisms", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-48", chapter: "6. Uniform Polytopes and Operations",
    title: "Duoprisms", minutes: 10,
    idea: "A duoprism is a polygon times a polygon in orthogonal planes.",
    formula: "V=pq, E=2pq, F=pq+p+q, C=p+q.",
    activity: "Explore duoprism-5-5 and duoprism-3-10 shadows.",
    objectives: [
      "State the key idea: A duoprism is a polygon times a polygon in orthogonal planes.",
      "Use the formula or fact: V=pq, E=2pq, F=pq+p+q, C=p+q.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A duoprism is a polygon times a polygon in orthogonal planes.",
      "The working formula is: V=pq, E=2pq, F=pq+p+q, C=p+q.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-4 duoprism has V=24, E=48, F=34, C=10, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 0\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Explore duoprism-5-5 and duoprism-3-10 shadows.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A duoprism is a polygon times a polygon in orthogonal planes.",
      "V=pq, E=2pq, F=pq+p+q, C=p+q.",
      "Explore duoprism-5-5 and duoprism-3-10 shadows.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Duoprisms'?",
      choices: [
        "A duoprism is a polygon times a polygon in orthogonal planes.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["duoprisms", "uniform polytopes and operations", "4d", "四維"]
  },
  {
    id: "lesson-49", chapter: "7. Slicing and Cross-Sections",
    title: "Sections morph", minutes: 4,
    idea: "As w sweeps, the 3D section of a polytope changes combinatorial type at vertex heights.",
    formula: "Section vertices lie on edges crossing w=const.",
    activity: "Scrub w through the 24-cell and note each morph.",
    objectives: [
      "State the key idea: As w sweeps, the 3D section of a polytope changes combinatorial type at vertex heights.",
      "Use the formula or fact: Section vertices lie on edges crossing w=const.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "As w sweeps, the 3D section of a polytope changes combinatorial type at vertex heights.",
      "The working formula is: Section vertices lie on edges crossing w=const.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-7 duoprism has V=49, E=98, F=63, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 15\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Scrub w through the 24-cell and note each morph.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "As w sweeps, the 3D section of a polytope changes combinatorial type at vertex heights.",
      "Section vertices lie on edges crossing w=const.",
      "Scrub w through the 24-cell and note each morph.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Sections morph'?",
      choices: [
        "As w sweeps, the 3D section of a polytope changes combinatorial type at vertex heights.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["sections morph", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-50", chapter: "7. Slicing and Cross-Sections",
    title: "Corner-first tesseract", minutes: 5,
    idea: "Passing corner-first, sections run tetrahedron \u2192 truncated tetrahedron \u2192 octahedron \u2192 mirror.",
    formula: "Centre section can be a cuboctahedron for other orientations.",
    activity: "Rotate XW 45\u00b0 then slice slowly.",
    objectives: [
      "State the key idea: Passing corner-first, sections run tetrahedron \u2192 truncated tetrahedron \u2192 octahedron \u2192 mirror.",
      "Use the formula or fact: Centre section can be a cuboctahedron for other orientations.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Passing corner-first, sections run tetrahedron \u2192 truncated tetrahedron \u2192 octahedron \u2192 mirror.",
      "The working formula is: Centre section can be a cuboctahedron for other orientations.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-10 duoprism has V=80, E=160, F=98, C=18, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 30\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate XW 45\u00b0 then slice slowly.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Passing corner-first, sections run tetrahedron \u2192 truncated tetrahedron \u2192 octahedron \u2192 mirror.",
      "Centre section can be a cuboctahedron for other orientations.",
      "Rotate XW 45\u00b0 then slice slowly.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Corner-first tesseract'?",
      choices: [
        "Passing corner-first, sections run tetrahedron \u2192 truncated tetrahedron \u2192 octahedron \u2192 mirror.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["corner-first tesseract", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-51", chapter: "7. Slicing and Cross-Sections",
    title: "Hypersphere sections", minutes: 6,
    idea: "Sections of a hypersphere are balls shrinking to points at the poles.",
    formula: "r=sqrt(R\u00b2\u2212w\u00b2).",
    activity: "Fit the slice atlas curve for the hypersphere sample.",
    objectives: [
      "State the key idea: Sections of a hypersphere are balls shrinking to points at the poles.",
      "Use the formula or fact: r=sqrt(R\u00b2\u2212w\u00b2).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Sections of a hypersphere are balls shrinking to points at the poles.",
      "The working formula is: r=sqrt(R\u00b2\u2212w\u00b2).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-13 duoprism has V=117, E=234, F=139, C=22, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 45\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Fit the slice atlas curve for the hypersphere sample.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Sections of a hypersphere are balls shrinking to points at the poles.",
      "r=sqrt(R\u00b2\u2212w\u00b2).",
      "Fit the slice atlas curve for the hypersphere sample.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Hypersphere sections'?",
      choices: [
        "Sections of a hypersphere are balls shrinking to points at the poles.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["hypersphere sections", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-52", chapter: "7. Slicing and Cross-Sections",
    title: "Slice atlas data", minutes: 7,
    idea: "Precomputed section counts and radii for many objects let you graph morphs without recomputing.",
    formula: "Atlas rows: object, w, count, radius.",
    activity: "Plot count vs w for the 600-cell in Atlas mode.",
    objectives: [
      "State the key idea: Precomputed section counts and radii for many objects let you graph morphs without recomputing.",
      "Use the formula or fact: Atlas rows: object, w, count, radius.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Precomputed section counts and radii for many objects let you graph morphs without recomputing.",
      "The working formula is: Atlas rows: object, w, count, radius.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-5 duoprism has V=50, E=100, F=65, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 60\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Plot count vs w for the 600-cell in Atlas mode.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Precomputed section counts and radii for many objects let you graph morphs without recomputing.",
      "Atlas rows: object, w, count, radius.",
      "Plot count vs w for the 600-cell in Atlas mode.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Slice atlas data'?",
      choices: [
        "Precomputed section counts and radii for many objects let you graph morphs without recomputing.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["slice atlas data", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-53", chapter: "7. Slicing and Cross-Sections",
    title: "Walk-through mode", minutes: 8,
    idea: "Walking in w is like time-lapse: objects appear, grow, morph and vanish.",
    formula: "First-person section = our hyperplane moving.",
    activity: "Walk through the 120-cell at constant speed.",
    objectives: [
      "State the key idea: Walking in w is like time-lapse: objects appear, grow, morph and vanish.",
      "Use the formula or fact: First-person section = our hyperplane moving.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Walking in w is like time-lapse: objects appear, grow, morph and vanish.",
      "The working formula is: First-person section = our hyperplane moving.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-8 duoprism has V=88, E=176, F=107, C=19, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 75\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Walk through the 120-cell at constant speed.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Walking in w is like time-lapse: objects appear, grow, morph and vanish.",
      "First-person section = our hyperplane moving.",
      "Walk through the 120-cell at constant speed.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Walk-through mode'?",
      choices: [
        "Walking in w is like time-lapse: objects appear, grow, morph and vanish.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["walk-through mode", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-54", chapter: "7. Slicing and Cross-Sections",
    title: "Section of a duoprism", minutes: 9,
    idea: "Slicing a duoprism mixes prism sections of both polygons.",
    formula: "p-gon \u00d7 q-gon sections are prism-like.",
    activity: "Slice duoprism-6-6 at several heights.",
    objectives: [
      "State the key idea: Slicing a duoprism mixes prism sections of both polygons.",
      "Use the formula or fact: p-gon \u00d7 q-gon sections are prism-like.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Slicing a duoprism mixes prism sections of both polygons.",
      "The working formula is: p-gon \u00d7 q-gon sections are prism-like.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-11 duoprism has V=33, E=66, F=47, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 90\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Slice duoprism-6-6 at several heights.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Slicing a duoprism mixes prism sections of both polygons.",
      "p-gon \u00d7 q-gon sections are prism-like.",
      "Slice duoprism-6-6 at several heights.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Section of a duoprism'?",
      choices: [
        "Slicing a duoprism mixes prism sections of both polygons.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["section of a duoprism", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-55", chapter: "7. Slicing and Cross-Sections",
    title: "Volumes by slicing", minutes: 10,
    idea: "Integrating section volumes over w recovers 4-volume (Cavalieri in 4D).",
    formula: "V\u2084=\u222bV\u2083(w)dw.",
    activity: "Integrate hypersphere sections to get \u03c0\u00b2R\u2074/2.",
    objectives: [
      "State the key idea: Integrating section volumes over w recovers 4-volume (Cavalieri in 4D).",
      "Use the formula or fact: V\u2084=\u222bV\u2083(w)dw.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Integrating section volumes over w recovers 4-volume (Cavalieri in 4D).",
      "The working formula is: V\u2084=\u222bV\u2083(w)dw.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-3 duoprism has V=12, E=24, F=19, C=7, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 105\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Integrate hypersphere sections to get \u03c0\u00b2R\u2074/2.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Integrating section volumes over w recovers 4-volume (Cavalieri in 4D).",
      "V\u2084=\u222bV\u2083(w)dw.",
      "Integrate hypersphere sections to get \u03c0\u00b2R\u2074/2.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Volumes by slicing'?",
      choices: [
        "Integrating section volumes over w recovers 4-volume (Cavalieri in 4D).",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["volumes by slicing", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-56", chapter: "7. Slicing and Cross-Sections",
    title: "Diagonal sections", minutes: 4,
    idea: "Tilted hyperplanes give richer sections than axis-aligned ones.",
    formula: "Section by x+y+z+w=s has B-spline volume.",
    activity: "Rotate first, then slice: equivalent to a tilted cut.",
    objectives: [
      "State the key idea: Tilted hyperplanes give richer sections than axis-aligned ones.",
      "Use the formula or fact: Section by x+y+z+w=s has B-spline volume.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Tilted hyperplanes give richer sections than axis-aligned ones.",
      "The working formula is: Section by x+y+z+w=s has B-spline volume.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-6 duoprism has V=30, E=60, F=41, C=11, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 120\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate first, then slice: equivalent to a tilted cut.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Tilted hyperplanes give richer sections than axis-aligned ones.",
      "Section by x+y+z+w=s has B-spline volume.",
      "Rotate first, then slice: equivalent to a tilted cut.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Diagonal sections'?",
      choices: [
        "Tilted hyperplanes give richer sections than axis-aligned ones.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["diagonal sections", "slicing and cross-sections", "4d", "四維"]
  },
  {
    id: "lesson-57", chapter: "8. Nets and Unfoldings",
    title: "Unfolding a tesseract", minutes: 5,
    idea: "A net lays the 8 cubes flat in 3D; folding in 4D closes it up.",
    formula: "261 distinct tesseract nets.",
    activity: "Browse nets and fold each mentally to a tesseract.",
    objectives: [
      "State the key idea: A net lays the 8 cubes flat in 3D; folding in 4D closes it up.",
      "Use the formula or fact: 261 distinct tesseract nets.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A net lays the 8 cubes flat in 3D; folding in 4D closes it up.",
      "The working formula is: 261 distinct tesseract nets.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-9 duoprism has V=54, E=108, F=69, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 135\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Browse nets and fold each mentally to a tesseract.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A net lays the 8 cubes flat in 3D; folding in 4D closes it up.",
      "261 distinct tesseract nets.",
      "Browse nets and fold each mentally to a tesseract.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Unfolding a tesseract'?",
      choices: [
        "A net lays the 8 cubes flat in 3D; folding in 4D closes it up.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["unfolding a tesseract", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-58", chapter: "8. Nets and Unfoldings",
    title: "The Dal\u00ed cross", minutes: 6,
    idea: "The famous cross-shaped net: a column of four cubes with one on each side of the second.",
    formula: "Salvador Dal\u00ed, Crucifixion (Corpus Hypercubus), 1954.",
    activity: "Find a cross net in the net catalog.",
    objectives: [
      "State the key idea: The famous cross-shaped net: a column of four cubes with one on each side of the second.",
      "Use the formula or fact: Salvador Dal\u00ed, Crucifixion (Corpus Hypercubus), 1954.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The famous cross-shaped net: a column of four cubes with one on each side of the second.",
      "The working formula is: Salvador Dal\u00ed, Crucifixion (Corpus Hypercubus), 1954.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-12 duoprism has V=84, E=168, F=103, C=19, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 150\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Find a cross net in the net catalog.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The famous cross-shaped net: a column of four cubes with one on each side of the second.",
      "Salvador Dal\u00ed, Crucifixion (Corpus Hypercubus), 1954.",
      "Find a cross net in the net catalog.",
    ],
    checkpoint: {
      question: "Which statement best captures 'The Dal\u00ed cross'?",
      choices: [
        "The famous cross-shaped net: a column of four cubes with one on each side of the second.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["the dalí cross", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-59", chapter: "8. Nets and Unfoldings",
    title: "Net adjacency trees", minutes: 7,
    idea: "Net joins form a tree on 8 cubes: 7 joins, no cycles.",
    formula: "Tree edges = cubes \u2212 1.",
    activity: "Check adjacency counts in Nets mode.",
    objectives: [
      "State the key idea: Net joins form a tree on 8 cubes: 7 joins, no cycles.",
      "Use the formula or fact: Tree edges = cubes \u2212 1.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Net joins form a tree on 8 cubes: 7 joins, no cycles.",
      "The working formula is: Tree edges = cubes \u2212 1.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-4 duoprism has V=32, E=64, F=44, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 165\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Check adjacency counts in Nets mode.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Net joins form a tree on 8 cubes: 7 joins, no cycles.",
      "Tree edges = cubes \u2212 1.",
      "Check adjacency counts in Nets mode.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Net adjacency trees'?",
      choices: [
        "Net joins form a tree on 8 cubes: 7 joins, no cycles.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["net adjacency trees", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-60", chapter: "8. Nets and Unfoldings",
    title: "Which octacubes fold?", minutes: 8,
    idea: "Most arrangements of 8 cubes overlap when folded; only 261 fold into a tesseract.",
    formula: "Folding assigns each cube a distinct cell direction \u00b1x,\u00b1y,\u00b1z,\u00b1w.",
    activity: "Validate a random net with the folder logic.",
    objectives: [
      "State the key idea: Most arrangements of 8 cubes overlap when folded; only 261 fold into a tesseract.",
      "Use the formula or fact: Folding assigns each cube a distinct cell direction \u00b1x,\u00b1y,\u00b1z,\u00b1w.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Most arrangements of 8 cubes overlap when folded; only 261 fold into a tesseract.",
      "The working formula is: Folding assigns each cube a distinct cell direction \u00b1x,\u00b1y,\u00b1z,\u00b1w.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-7 duoprism has V=63, E=126, F=79, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 180\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Validate a random net with the folder logic.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Most arrangements of 8 cubes overlap when folded; only 261 fold into a tesseract.",
      "Folding assigns each cube a distinct cell direction \u00b1x,\u00b1y,\u00b1z,\u00b1w.",
      "Validate a random net with the folder logic.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Which octacubes fold?'?",
      choices: [
        "Most arrangements of 8 cubes overlap when folded; only 261 fold into a tesseract.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["which octacubes fold?", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-61", chapter: "8. Nets and Unfoldings",
    title: "Nets of other polytopes", minutes: 9,
    idea: "120-cell nets unfold 120 dodecahedra; they are studied but hard to draw.",
    formula: "Net cells = polytope cells.",
    activity: "Imagine a 600-cell net of 600 tetrahedra.",
    objectives: [
      "State the key idea: 120-cell nets unfold 120 dodecahedra; they are studied but hard to draw.",
      "Use the formula or fact: Net cells = polytope cells.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "120-cell nets unfold 120 dodecahedra; they are studied but hard to draw.",
      "The working formula is: Net cells = polytope cells.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-10 duoprism has V=100, E=200, F=120, C=20, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 195\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Imagine a 600-cell net of 600 tetrahedra.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "120-cell nets unfold 120 dodecahedra; they are studied but hard to draw.",
      "Net cells = polytope cells.",
      "Imagine a 600-cell net of 600 tetrahedra.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Nets of other polytopes'?",
      choices: [
        "120-cell nets unfold 120 dodecahedra; they are studied but hard to draw.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["nets of other polytopes", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-62", chapter: "8. Nets and Unfoldings",
    title: "Folding as rotation", minutes: 10,
    idea: "Folding a net is rotating cubes around shared faces through the fourth dimension.",
    formula: "Hinge rotation in a plane containing w.",
    activity: "Animate the fold slider (\u793a\u610f) in Nets mode.",
    objectives: [
      "State the key idea: Folding a net is rotating cubes around shared faces through the fourth dimension.",
      "Use the formula or fact: Hinge rotation in a plane containing w.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Folding a net is rotating cubes around shared faces through the fourth dimension.",
      "The working formula is: Hinge rotation in a plane containing w.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-13 duoprism has V=143, E=286, F=167, C=24, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 210\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Animate the fold slider (\u793a\u610f) in Nets mode.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Folding a net is rotating cubes around shared faces through the fourth dimension.",
      "Hinge rotation in a plane containing w.",
      "Animate the fold slider (\u793a\u610f) in Nets mode.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Folding as rotation'?",
      choices: [
        "Folding a net is rotating cubes around shared faces through the fourth dimension.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["folding as rotation", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-63", chapter: "8. Nets and Unfoldings",
    title: "Dual nets", minutes: 4,
    idea: "The dual view: net adjacency mirrors the 16-cell graph of cell directions.",
    formula: "Cell adjacency graph of tesseract = 16-cell graph.",
    activity: "Map each net cube to its \u00b1axis direction.",
    objectives: [
      "State the key idea: The dual view: net adjacency mirrors the 16-cell graph of cell directions.",
      "Use the formula or fact: Cell adjacency graph of tesseract = 16-cell graph.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The dual view: net adjacency mirrors the 16-cell graph of cell directions.",
      "The working formula is: Cell adjacency graph of tesseract = 16-cell graph.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-5 duoprism has V=15, E=30, F=23, C=8, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 225\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Map each net cube to its \u00b1axis direction.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The dual view: net adjacency mirrors the 16-cell graph of cell directions.",
      "Cell adjacency graph of tesseract = 16-cell graph.",
      "Map each net cube to its \u00b1axis direction.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Dual nets'?",
      choices: [
        "The dual view: net adjacency mirrors the 16-cell graph of cell directions.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["dual nets", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-64", chapter: "8. Nets and Unfoldings",
    title: "Counting nets", minutes: 5,
    idea: "Enumerating nets is a combinatorial search with symmetry reduction.",
    formula: "261 free nets of the tesseract.",
    activity: "Compare with 11 nets of a cube and 1 net of a tetrahedron family counts.",
    objectives: [
      "State the key idea: Enumerating nets is a combinatorial search with symmetry reduction.",
      "Use the formula or fact: 261 free nets of the tesseract.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Enumerating nets is a combinatorial search with symmetry reduction.",
      "The working formula is: 261 free nets of the tesseract.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-8 duoprism has V=32, E=64, F=44, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 240\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compare with 11 nets of a cube and 1 net of a tetrahedron family counts.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Enumerating nets is a combinatorial search with symmetry reduction.",
      "261 free nets of the tesseract.",
      "Compare with 11 nets of a cube and 1 net of a tetrahedron family counts.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Counting nets'?",
      choices: [
        "Enumerating nets is a combinatorial search with symmetry reduction.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["counting nets", "nets and unfoldings", "4d", "四維"]
  },
  {
    id: "lesson-65", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "S\u00b3, the hypersphere surface", minutes: 6,
    idea: "Points at unit distance in R\u2074 form S\u00b3, a 3D space with no boundary.",
    formula: "x\u00b2+y\u00b2+z\u00b2+w\u00b2=1.",
    activity: "Sample points on S\u00b3 in the hypersphere geometry.",
    objectives: [
      "State the key idea: Points at unit distance in R\u2074 form S\u00b3, a 3D space with no boundary.",
      "Use the formula or fact: x\u00b2+y\u00b2+z\u00b2+w\u00b2=1.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Points at unit distance in R\u2074 form S\u00b3, a 3D space with no boundary.",
      "The working formula is: x\u00b2+y\u00b2+z\u00b2+w\u00b2=1.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-11 duoprism has V=55, E=110, F=71, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 255\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Sample points on S\u00b3 in the hypersphere geometry.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Points at unit distance in R\u2074 form S\u00b3, a 3D space with no boundary.",
      "x\u00b2+y\u00b2+z\u00b2+w\u00b2=1.",
      "Sample points on S\u00b3 in the hypersphere geometry.",
    ],
    checkpoint: {
      question: "Which statement best captures 'S\u00b3, the hypersphere surface'?",
      choices: [
        "Points at unit distance in R\u2074 form S\u00b3, a 3D space with no boundary.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["s³, the hypersphere surface", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-66", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Volume and surface", minutes: 7,
    idea: "The 4-ball volume peaks in usefulness of \u03c0\u00b2: V=\u03c0\u00b2R\u2074/2.",
    formula: "Surface volume of S\u00b3: 2\u03c0\u00b2R\u00b3.",
    activity: "Compute both for R=2 in the quiz.",
    objectives: [
      "State the key idea: The 4-ball volume peaks in usefulness of \u03c0\u00b2: V=\u03c0\u00b2R\u2074/2.",
      "Use the formula or fact: Surface volume of S\u00b3: 2\u03c0\u00b2R\u00b3.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The 4-ball volume peaks in usefulness of \u03c0\u00b2: V=\u03c0\u00b2R\u2074/2.",
      "The working formula is: Surface volume of S\u00b3: 2\u03c0\u00b2R\u00b3.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-3 duoprism has V=18, E=36, F=27, C=9, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 270\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compute both for R=2 in the quiz.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The 4-ball volume peaks in usefulness of \u03c0\u00b2: V=\u03c0\u00b2R\u2074/2.",
      "Surface volume of S\u00b3: 2\u03c0\u00b2R\u00b3.",
      "Compute both for R=2 in the quiz.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Volume and surface'?",
      choices: [
        "The 4-ball volume peaks in usefulness of \u03c0\u00b2: V=\u03c0\u00b2R\u2074/2.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["volume and surface", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-67", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Clifford torus", minutes: 8,
    idea: "The product of two circles sits flat inside S\u00b3, dividing it into two solid tori.",
    formula: "(cos u,sin u,cos v,sin v)/\u221a2.",
    activity: "Rotate the Clifford grid and watch the two circle families.",
    objectives: [
      "State the key idea: The product of two circles sits flat inside S\u00b3, dividing it into two solid tori.",
      "Use the formula or fact: (cos u,sin u,cos v,sin v)/\u221a2.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The product of two circles sits flat inside S\u00b3, dividing it into two solid tori.",
      "The working formula is: (cos u,sin u,cos v,sin v)/\u221a2.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-6 duoprism has V=42, E=84, F=55, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 285\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Rotate the Clifford grid and watch the two circle families.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The product of two circles sits flat inside S\u00b3, dividing it into two solid tori.",
      "(cos u,sin u,cos v,sin v)/\u221a2.",
      "Rotate the Clifford grid and watch the two circle families.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Clifford torus'?",
      choices: [
        "The product of two circles sits flat inside S\u00b3, dividing it into two solid tori.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["clifford torus", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-68", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Hopf fibration", minutes: 9,
    idea: "S\u00b3 fibres over S\u00b2 with circle fibers; any two fibers link exactly once.",
    formula: "Hopf map: (2(xz+yw), 2(yz\u2212xw), x\u00b2+y\u00b2\u2212z\u00b2\u2212w\u00b2).",
    activity: "Open hopf-fibers geometry: 20 linked circles.",
    objectives: [
      "State the key idea: S\u00b3 fibres over S\u00b2 with circle fibers; any two fibers link exactly once.",
      "Use the formula or fact: Hopf map: (2(xz+yw), 2(yz\u2212xw), x\u00b2+y\u00b2\u2212z\u00b2\u2212w\u00b2).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "S\u00b3 fibres over S\u00b2 with circle fibers; any two fibers link exactly once.",
      "The working formula is: Hopf map: (2(xz+yw), 2(yz\u2212xw), x\u00b2+y\u00b2\u2212z\u00b2\u2212w\u00b2).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-9 duoprism has V=72, E=144, F=89, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 300\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Open hopf-fibers geometry: 20 linked circles.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "S\u00b3 fibres over S\u00b2 with circle fibers; any two fibers link exactly once.",
      "Hopf map: (2(xz+yw), 2(yz\u2212xw), x\u00b2+y\u00b2\u2212z\u00b2\u2212w\u00b2).",
      "Open hopf-fibers geometry: 20 linked circles.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Hopf fibration'?",
      choices: [
        "S\u00b3 fibres over S\u00b2 with circle fibers; any two fibers link exactly once.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["hopf fibration", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-69", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Stereographic tori", minutes: 10,
    idea: "Stereographic projection turns Hopf fibers into nested tori in R\u00b3.",
    formula: "Circles map to circles.",
    activity: "Switch projection mode to stereo.",
    objectives: [
      "State the key idea: Stereographic projection turns Hopf fibers into nested tori in R\u00b3.",
      "Use the formula or fact: Circles map to circles.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Stereographic projection turns Hopf fibers into nested tori in R\u00b3.",
      "The working formula is: Circles map to circles.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-12 duoprism has V=108, E=216, F=129, C=21, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 315\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Switch projection mode to stereo.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Stereographic projection turns Hopf fibers into nested tori in R\u00b3.",
      "Circles map to circles.",
      "Switch projection mode to stereo.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Stereographic tori'?",
      choices: [
        "Stereographic projection turns Hopf fibers into nested tori in R\u00b3.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["stereographic tori", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-70", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Great circles", minutes: 4,
    idea: "Every plane through the origin cuts S\u00b3 in a great circle; Hopf fibers are great circles.",
    formula: "Plane \u2229 S\u00b3 = circle.",
    activity: "Double-rotate a point isoclinically: it traces a great circle.",
    objectives: [
      "State the key idea: Every plane through the origin cuts S\u00b3 in a great circle; Hopf fibers are great circles.",
      "Use the formula or fact: Plane \u2229 S\u00b3 = circle.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Every plane through the origin cuts S\u00b3 in a great circle; Hopf fibers are great circles.",
      "The working formula is: Plane \u2229 S\u00b3 = circle.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-4 duoprism has V=40, E=80, F=54, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 330\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Double-rotate a point isoclinically: it traces a great circle.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Every plane through the origin cuts S\u00b3 in a great circle; Hopf fibers are great circles.",
      "Plane \u2229 S\u00b3 = circle.",
      "Double-rotate a point isoclinically: it traces a great circle.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Great circles'?",
      choices: [
        "Every plane through the origin cuts S\u00b3 in a great circle; Hopf fibers are great circles.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["great circles", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-71", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Sphere packings and D4", minutes: 5,
    idea: "24 spheres kiss a central sphere in 4D, at 24-cell vertices: the D4 lattice packing.",
    formula: "Kissing number in 4D = 24 (proved 2003).",
    activity: "Open the D4 lattice shell geometry.",
    objectives: [
      "State the key idea: 24 spheres kiss a central sphere in 4D, at 24-cell vertices: the D4 lattice packing.",
      "Use the formula or fact: Kissing number in 4D = 24 (proved 2003).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "24 spheres kiss a central sphere in 4D, at 24-cell vertices: the D4 lattice packing.",
      "The working formula is: Kissing number in 4D = 24 (proved 2003).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-7 duoprism has V=77, E=154, F=95, C=18, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 345\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Open the D4 lattice shell geometry.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "24 spheres kiss a central sphere in 4D, at 24-cell vertices: the D4 lattice packing.",
      "Kissing number in 4D = 24 (proved 2003).",
      "Open the D4 lattice shell geometry.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Sphere packings and D4'?",
      choices: [
        "24 spheres kiss a central sphere in 4D, at 24-cell vertices: the D4 lattice packing.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["sphere packings and d4", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-72", chapter: "9. The Hypersphere, Hopf Fibration and Clifford Torus",
    title: "Curvature intuition", minutes: 6,
    idea: "S\u00b3 is positively curved and finite yet unbounded, like S\u00b2 one dimension up.",
    formula: "Volume of unit S\u00b3 = 2\u03c0\u00b2.",
    activity: "Compare with unit S\u00b2 area 4\u03c0.",
    objectives: [
      "State the key idea: S\u00b3 is positively curved and finite yet unbounded, like S\u00b2 one dimension up.",
      "Use the formula or fact: Volume of unit S\u00b3 = 2\u03c0\u00b2.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "S\u00b3 is positively curved and finite yet unbounded, like S\u00b2 one dimension up.",
      "The working formula is: Volume of unit S\u00b3 = 2\u03c0\u00b2.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-10 duoprism has V=30, E=60, F=43, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 0\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compare with unit S\u00b2 area 4\u03c0.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "S\u00b3 is positively curved and finite yet unbounded, like S\u00b2 one dimension up.",
      "Volume of unit S\u00b3 = 2\u03c0\u00b2.",
      "Compare with unit S\u00b2 area 4\u03c0.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Curvature intuition'?",
      choices: [
        "S\u00b3 is positively curved and finite yet unbounded, like S\u00b2 one dimension up.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["curvature intuition", "the hypersphere, hopf fibration and clifford torus", "4d", "四維"]
  },
  {
    id: "lesson-73", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "4D grid graphs", minutes: 7,
    idea: "Cells of a 4D grid each have up to 8 neighbours.",
    formula: "Degree \u2264 2\u00b74 = 8.",
    activity: "Play the maze and use ana/kata moves.",
    objectives: [
      "State the key idea: Cells of a 4D grid each have up to 8 neighbours.",
      "Use the formula or fact: Degree \u2264 2\u00b74 = 8.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Cells of a 4D grid each have up to 8 neighbours.",
      "The working formula is: Degree \u2264 2\u00b74 = 8.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-13 duoprism has V=52, E=104, F=69, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 15\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Play the maze and use ana/kata moves.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Cells of a 4D grid each have up to 8 neighbours.",
      "Degree \u2264 2\u00b74 = 8.",
      "Play the maze and use ana/kata moves.",
    ],
    checkpoint: {
      question: "Which statement best captures '4D grid graphs'?",
      choices: [
        "Cells of a 4D grid each have up to 8 neighbours.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["4d grid graphs", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-74", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Maze generation", minutes: 8,
    idea: "A spanning tree of the grid graph makes a perfect maze: exactly one route between cells.",
    formula: "Passages = cells \u2212 1.",
    activity: "Check maze stats for a level: passages vs cells.",
    objectives: [
      "State the key idea: A spanning tree of the grid graph makes a perfect maze: exactly one route between cells.",
      "Use the formula or fact: Passages = cells \u2212 1.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A spanning tree of the grid graph makes a perfect maze: exactly one route between cells.",
      "The working formula is: Passages = cells \u2212 1.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-5 duoprism has V=25, E=50, F=35, C=10, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 30\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Check maze stats for a level: passages vs cells.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A spanning tree of the grid graph makes a perfect maze: exactly one route between cells.",
      "Passages = cells \u2212 1.",
      "Check maze stats for a level: passages vs cells.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Maze generation'?",
      choices: [
        "A spanning tree of the grid graph makes a perfect maze: exactly one route between cells.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["maze generation", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-75", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Breadth-first solving", minutes: 9,
    idea: "BFS in 4D works exactly as in 2D; only the neighbour list grows.",
    formula: "Queue over 8 directions.",
    activity: "Request a hint and follow the BFS path length.",
    objectives: [
      "State the key idea: BFS in 4D works exactly as in 2D; only the neighbour list grows.",
      "Use the formula or fact: Queue over 8 directions.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "BFS in 4D works exactly as in 2D; only the neighbour list grows.",
      "The working formula is: Queue over 8 directions.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-8 duoprism has V=48, E=96, F=62, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 45\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Request a hint and follow the BFS path length.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "BFS in 4D works exactly as in 2D; only the neighbour list grows.",
      "Queue over 8 directions.",
      "Request a hint and follow the BFS path length.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Breadth-first solving'?",
      choices: [
        "BFS in 4D works exactly as in 2D; only the neighbour list grows.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["breadth-first solving", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-76", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Polytope graphs", minutes: 10,
    idea: "Vertices and edges of a polytope form a planar-in-4D graph; the 600-cell graph has degree 12.",
    formula: "Graph diameter of tesseract = 4.",
    activity: "Compute diameters from geometry data in tests.",
    objectives: [
      "State the key idea: Vertices and edges of a polytope form a planar-in-4D graph; the 600-cell graph has degree 12.",
      "Use the formula or fact: Graph diameter of tesseract = 4.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Vertices and edges of a polytope form a planar-in-4D graph; the 600-cell graph has degree 12.",
      "The working formula is: Graph diameter of tesseract = 4.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-11 duoprism has V=77, E=154, F=95, C=18, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 60\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compute diameters from geometry data in tests.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Vertices and edges of a polytope form a planar-in-4D graph; the 600-cell graph has degree 12.",
      "Graph diameter of tesseract = 4.",
      "Compute diameters from geometry data in tests.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Polytope graphs'?",
      choices: [
        "Vertices and edges of a polytope form a planar-in-4D graph; the 600-cell graph has degree 12.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["polytope graphs", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-77", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Euler characteristic", minutes: 4,
    idea: "For convex 4-polytopes V\u2212E+F\u2212C=0, the 4D Euler formula.",
    formula: "Alternating sum = 1\u2212(\u22121)\u2074 = 0.",
    activity: "Verify for every catalog duoprism.",
    objectives: [
      "State the key idea: For convex 4-polytopes V\u2212E+F\u2212C=0, the 4D Euler formula.",
      "Use the formula or fact: Alternating sum = 1\u2212(\u22121)\u2074 = 0.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "For convex 4-polytopes V\u2212E+F\u2212C=0, the 4D Euler formula.",
      "The working formula is: Alternating sum = 1\u2212(\u22121)\u2074 = 0.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-3 duoprism has V=24, E=48, F=35, C=11, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 75\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Verify for every catalog duoprism.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "For convex 4-polytopes V\u2212E+F\u2212C=0, the 4D Euler formula.",
      "Alternating sum = 1\u2212(\u22121)\u2074 = 0.",
      "Verify for every catalog duoprism.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Euler characteristic'?",
      choices: [
        "For convex 4-polytopes V\u2212E+F\u2212C=0, the 4D Euler formula.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["euler characteristic", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-78", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Knots unknot in 4D", minutes: 5,
    idea: "A knotted loop in 3D can be untied using the fourth dimension without cutting.",
    formula: "Crossings resolve by lifting a strand ana.",
    activity: "Imagine lifting one strand in +w at each crossing.",
    objectives: [
      "State the key idea: A knotted loop in 3D can be untied using the fourth dimension without cutting.",
      "Use the formula or fact: Crossings resolve by lifting a strand ana.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "A knotted loop in 3D can be untied using the fourth dimension without cutting.",
      "The working formula is: Crossings resolve by lifting a strand ana.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-6 duoprism has V=54, E=108, F=69, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 90\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Imagine lifting one strand in +w at each crossing.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "A knotted loop in 3D can be untied using the fourth dimension without cutting.",
      "Crossings resolve by lifting a strand ana.",
      "Imagine lifting one strand in +w at each crossing.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Knots unknot in 4D'?",
      choices: [
        "A knotted loop in 3D can be untied using the fourth dimension without cutting.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["knots unknot in 4d", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-79", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Surfaces in 4D", minutes: 6,
    idea: "Closed surfaces embed in R\u2074 with room to spare; the Klein bottle embeds without self-intersection.",
    formula: "Klein bottle needs 4D to embed.",
    activity: "Contrast with its self-intersecting 3D shadow.",
    objectives: [
      "State the key idea: Closed surfaces embed in R\u2074 with room to spare; the Klein bottle embeds without self-intersection.",
      "Use the formula or fact: Klein bottle needs 4D to embed.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Closed surfaces embed in R\u2074 with room to spare; the Klein bottle embeds without self-intersection.",
      "The working formula is: Klein bottle needs 4D to embed.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-9 duoprism has V=90, E=180, F=109, C=19, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 105\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Contrast with its self-intersecting 3D shadow.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Closed surfaces embed in R\u2074 with room to spare; the Klein bottle embeds without self-intersection.",
      "Klein bottle needs 4D to embed.",
      "Contrast with its self-intersecting 3D shadow.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Surfaces in 4D'?",
      choices: [
        "Closed surfaces embed in R\u2074 with room to spare; the Klein bottle embeds without self-intersection.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["surfaces in 4d", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-80", chapter: "10. Mazes, Graphs and 4D Topology",
    title: "Regular maps and symmetry", minutes: 7,
    idea: "Symmetry groups of regular polytopes reach order 14400 for the 120/600 pair.",
    formula: "|H4| = 14400.",
    activity: "Find symmetry orders in the catalog.",
    objectives: [
      "State the key idea: Symmetry groups of regular polytopes reach order 14400 for the 120/600 pair.",
      "Use the formula or fact: |H4| = 14400.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Symmetry groups of regular polytopes reach order 14400 for the 120/600 pair.",
      "The working formula is: |H4| = 14400.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-12 duoprism has V=132, E=264, F=155, C=23, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 120\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Find symmetry orders in the catalog.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Symmetry groups of regular polytopes reach order 14400 for the 120/600 pair.",
      "|H4| = 14400.",
      "Find symmetry orders in the catalog.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Regular maps and symmetry'?",
      choices: [
        "Symmetry groups of regular polytopes reach order 14400 for the 120/600 pair.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["regular maps and symmetry", "mazes, graphs and 4d topology", "4d", "四維"]
  },
  {
    id: "lesson-81", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Schl\u00e4fli's polytopes", minutes: 8,
    idea: "Ludwig Schl\u00e4fli classified regular polytopes in the 1850s, decades before publication.",
    formula: "Six regular convex 4-polytopes.",
    activity: "Read the timeline entries for the 1850s.",
    objectives: [
      "State the key idea: Ludwig Schl\u00e4fli classified regular polytopes in the 1850s, decades before publication.",
      "Use the formula or fact: Six regular convex 4-polytopes.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Ludwig Schl\u00e4fli classified regular polytopes in the 1850s, decades before publication.",
      "The working formula is: Six regular convex 4-polytopes.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-4 duoprism has V=12, E=24, F=19, C=7, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 135\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Read the timeline entries for the 1850s.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Ludwig Schl\u00e4fli classified regular polytopes in the 1850s, decades before publication.",
      "Six regular convex 4-polytopes.",
      "Read the timeline entries for the 1850s.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Schl\u00e4fli's polytopes'?",
      choices: [
        "Ludwig Schl\u00e4fli classified regular polytopes in the 1850s, decades before publication.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["schläfli's polytopes", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-82", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Hinton and tesseract visualisation", minutes: 9,
    idea: "Charles Howard Hinton coined 'tesseract' and trained readers to visualise 4D cubes.",
    formula: "A New Era of Thought, 1888.",
    activity: "Try Hinton's coloured-cube exercise mentally with Nets mode.",
    objectives: [
      "State the key idea: Charles Howard Hinton coined 'tesseract' and trained readers to visualise 4D cubes.",
      "Use the formula or fact: A New Era of Thought, 1888.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Charles Howard Hinton coined 'tesseract' and trained readers to visualise 4D cubes.",
      "The working formula is: A New Era of Thought, 1888.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-7 duoprism has V=28, E=56, F=39, C=11, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 150\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Try Hinton's coloured-cube exercise mentally with Nets mode.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Charles Howard Hinton coined 'tesseract' and trained readers to visualise 4D cubes.",
      "A New Era of Thought, 1888.",
      "Try Hinton's coloured-cube exercise mentally with Nets mode.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Hinton and tesseract visualisation'?",
      choices: [
        "Charles Howard Hinton coined 'tesseract' and trained readers to visualise 4D cubes.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["hinton and tesseract visualisation", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-83", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Flatland", minutes: 10,
    idea: "Edwin Abbott's 1884 novella taught dimension analogy through a 2D world.",
    formula: "A. Square meets a sphere.",
    activity: "Use the analogy ladder from chapter 1.",
    objectives: [
      "State the key idea: Edwin Abbott's 1884 novella taught dimension analogy through a 2D world.",
      "Use the formula or fact: A. Square meets a sphere.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Edwin Abbott's 1884 novella taught dimension analogy through a 2D world.",
      "The working formula is: A. Square meets a sphere.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-10 duoprism has V=50, E=100, F=65, C=15, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 165\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Use the analogy ladder from chapter 1.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Edwin Abbott's 1884 novella taught dimension analogy through a 2D world.",
      "A. Square meets a sphere.",
      "Use the analogy ladder from chapter 1.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Flatland'?",
      choices: [
        "Edwin Abbott's 1884 novella taught dimension analogy through a 2D world.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["flatland", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-84", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Minkowski and spacetime", minutes: 4,
    idea: "1908: time joined space as a fourth coordinate with a different metric sign.",
    formula: "ds\u00b2=\u2212c\u00b2dt\u00b2+dx\u00b2+dy\u00b2+dz\u00b2.",
    activity: "Contrast with Euclidean ds\u00b2 in this world.",
    objectives: [
      "State the key idea: 1908: time joined space as a fourth coordinate with a different metric sign.",
      "Use the formula or fact: ds\u00b2=\u2212c\u00b2dt\u00b2+dx\u00b2+dy\u00b2+dz\u00b2.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "1908: time joined space as a fourth coordinate with a different metric sign.",
      "The working formula is: ds\u00b2=\u2212c\u00b2dt\u00b2+dx\u00b2+dy\u00b2+dz\u00b2.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-13 duoprism has V=78, E=156, F=97, C=19, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 180\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Contrast with Euclidean ds\u00b2 in this world.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "1908: time joined space as a fourth coordinate with a different metric sign.",
      "ds\u00b2=\u2212c\u00b2dt\u00b2+dx\u00b2+dy\u00b2+dz\u00b2.",
      "Contrast with Euclidean ds\u00b2 in this world.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Minkowski and spacetime'?",
      choices: [
        "1908: time joined space as a fourth coordinate with a different metric sign.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["minkowski and spacetime", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-85", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Coxeter and regular polytopes", minutes: 5,
    idea: "H. S. M. Coxeter's Regular Polytopes (1948) systematised symmetry and Schl\u00e4fli symbols.",
    formula: "Coxeter groups H4, F4, B4, A4.",
    activity: "Match each regular polytope to its Coxeter group.",
    objectives: [
      "State the key idea: H. S. M. Coxeter's Regular Polytopes (1948) systematised symmetry and Schl\u00e4fli symbols.",
      "Use the formula or fact: Coxeter groups H4, F4, B4, A4.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "H. S. M. Coxeter's Regular Polytopes (1948) systematised symmetry and Schl\u00e4fli symbols.",
      "The working formula is: Coxeter groups H4, F4, B4, A4.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-5 duoprism has V=35, E=70, F=47, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 195\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Match each regular polytope to its Coxeter group.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "H. S. M. Coxeter's Regular Polytopes (1948) systematised symmetry and Schl\u00e4fli symbols.",
      "Coxeter groups H4, F4, B4, A4.",
      "Match each regular polytope to its Coxeter group.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Coxeter and regular polytopes'?",
      choices: [
        "H. S. M. Coxeter's Regular Polytopes (1948) systematised symmetry and Schl\u00e4fli symbols.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["coxeter and regular polytopes", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-86", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Dal\u00ed's hypercube cross", minutes: 6,
    idea: "Dal\u00ed painted Christ on a tesseract net in 1954.",
    formula: "Crucifixion (Corpus Hypercubus).",
    activity: "Find the cross net in the catalog.",
    objectives: [
      "State the key idea: Dal\u00ed painted Christ on a tesseract net in 1954.",
      "Use the formula or fact: Crucifixion (Corpus Hypercubus).",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Dal\u00ed painted Christ on a tesseract net in 1954.",
      "The working formula is: Crucifixion (Corpus Hypercubus).",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-8 duoprism has V=64, E=128, F=80, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 210\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Find the cross net in the catalog.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Dal\u00ed painted Christ on a tesseract net in 1954.",
      "Crucifixion (Corpus Hypercubus).",
      "Find the cross net in the catalog.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Dal\u00ed's hypercube cross'?",
      choices: [
        "Dal\u00ed painted Christ on a tesseract net in 1954.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["dalí's hypercube cross", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-87", chapter: "11. History and Culture of the Fourth Dimension",
    title: "4D in games and computing", minutes: 7,
    idea: "4D rotations are quaternions in disguise; games use them for 3D orientation.",
    formula: "Unit quaternion = point on S\u00b3.",
    activity: "Connect quaternion norm exercises to game engines.",
    objectives: [
      "State the key idea: 4D rotations are quaternions in disguise; games use them for 3D orientation.",
      "Use the formula or fact: Unit quaternion = point on S\u00b3.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "4D rotations are quaternions in disguise; games use them for 3D orientation.",
      "The working formula is: Unit quaternion = point on S\u00b3.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-11 duoprism has V=99, E=198, F=119, C=20, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 225\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Connect quaternion norm exercises to game engines.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "4D rotations are quaternions in disguise; games use them for 3D orientation.",
      "Unit quaternion = point on S\u00b3.",
      "Connect quaternion norm exercises to game engines.",
    ],
    checkpoint: {
      question: "Which statement best captures '4D in games and computing'?",
      choices: [
        "4D rotations are quaternions in disguise; games use them for 3D orientation.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["4d in games and computing", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-88", chapter: "11. History and Culture of the Fourth Dimension",
    title: "Viazovska and sphere packing", minutes: 8,
    idea: "Maryna Viazovska proved the E8 lattice optimal in 8D (2016); D4 optimality in 4D came in 2003.",
    formula: "Kissing number 24 in 4D.",
    activity: "Open the D4 shell and count neighbours.",
    objectives: [
      "State the key idea: Maryna Viazovska proved the E8 lattice optimal in 8D (2016); D4 optimality in 4D came in 2003.",
      "Use the formula or fact: Kissing number 24 in 4D.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Maryna Viazovska proved the E8 lattice optimal in 8D (2016); D4 optimality in 4D came in 2003.",
      "The working formula is: Kissing number 24 in 4D.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 10-3 duoprism has V=30, E=60, F=43, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 240\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Open the D4 shell and count neighbours.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Maryna Viazovska proved the E8 lattice optimal in 8D (2016); D4 optimality in 4D came in 2003.",
      "Kissing number 24 in 4D.",
      "Open the D4 shell and count neighbours.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Viazovska and sphere packing'?",
      choices: [
        "Maryna Viazovska proved the E8 lattice optimal in 8D (2016); D4 optimality in 4D came in 2003.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["viazovska and sphere packing", "history and culture of the fourth dimension", "4d", "四維"]
  },
  {
    id: "lesson-89", chapter: "12. Building Your Own 4D Intuition",
    title: "Daily shadow reading", minutes: 9,
    idea: "Name the object from its shadow before checking the label.",
    formula: "Cell-first vs vertex-first silhouettes.",
    activity: "Quiz yourself with random presets.",
    objectives: [
      "State the key idea: Name the object from its shadow before checking the label.",
      "Use the formula or fact: Cell-first vs vertex-first silhouettes.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Name the object from its shadow before checking the label.",
      "The working formula is: Cell-first vs vertex-first silhouettes.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 11-6 duoprism has V=66, E=132, F=83, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 255\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Quiz yourself with random presets.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Name the object from its shadow before checking the label.",
      "Cell-first vs vertex-first silhouettes.",
      "Quiz yourself with random presets.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Daily shadow reading'?",
      choices: [
        "Name the object from its shadow before checking the label.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["daily shadow reading", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-90", chapter: "12. Building Your Own 4D Intuition",
    title: "Predict the section", minutes: 10,
    idea: "Before scrubbing w, predict the next section shape.",
    formula: "Morphs happen at vertex heights.",
    activity: "Slice the 16-cell and predict octahedron sections.",
    objectives: [
      "State the key idea: Before scrubbing w, predict the next section shape.",
      "Use the formula or fact: Morphs happen at vertex heights.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Before scrubbing w, predict the next section shape.",
      "The working formula is: Morphs happen at vertex heights.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 3-9 duoprism has V=27, E=54, F=39, C=12, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 270\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.8, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.600. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Slice the 16-cell and predict octahedron sections.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Before scrubbing w, predict the next section shape.",
      "Morphs happen at vertex heights.",
      "Slice the 16-cell and predict octahedron sections.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Predict the section'?",
      choices: [
        "Before scrubbing w, predict the next section shape.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["predict the section", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-91", chapter: "12. Building Your Own 4D Intuition",
    title: "Rotate one plane at a time", minutes: 4,
    idea: "Master single-plane rotations before composing them.",
    formula: "Six sliders, one at a time.",
    activity: "Describe XW rotation of a cube cell in words.",
    objectives: [
      "State the key idea: Master single-plane rotations before composing them.",
      "Use the formula or fact: Six sliders, one at a time.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Master single-plane rotations before composing them.",
      "The working formula is: Six sliders, one at a time.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 4-12 duoprism has V=48, E=96, F=64, C=16, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 285\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.6, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.800. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Describe XW rotation of a cube cell in words.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Master single-plane rotations before composing them.",
      "Six sliders, one at a time.",
      "Describe XW rotation of a cube cell in words.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Rotate one plane at a time'?",
      choices: [
        "Master single-plane rotations before composing them.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["rotate one plane at a time", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-92", chapter: "12. Building Your Own 4D Intuition",
    title: "Use duality", minutes: 5,
    idea: "When a polytope is confusing, look at its dual: cells become vertices.",
    formula: "120 \u2194 600, tesseract \u2194 16-cell.",
    activity: "Compare shadows of dual pairs side by side.",
    objectives: [
      "State the key idea: When a polytope is confusing, look at its dual: cells become vertices.",
      "Use the formula or fact: 120 \u2194 600, tesseract \u2194 16-cell.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "When a polytope is confusing, look at its dual: cells become vertices.",
      "The working formula is: 120 \u2194 600, tesseract \u2194 16-cell.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 5-4 duoprism has V=20, E=40, F=29, C=9, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 300\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compare shadows of dual pairs side by side.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "When a polytope is confusing, look at its dual: cells become vertices.",
      "120 \u2194 600, tesseract \u2194 16-cell.",
      "Compare shadows of dual pairs side by side.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Use duality'?",
      choices: [
        "When a polytope is confusing, look at its dual: cells become vertices.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["use duality", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-93", chapter: "12. Building Your Own 4D Intuition",
    title: "Count with Euler", minutes: 6,
    idea: "Use V\u2212E+F\u2212C=0 to sanity-check any count you make.",
    formula: "One equation, four unknowns.",
    activity: "Audit a duoprism catalog row.",
    objectives: [
      "State the key idea: Use V\u2212E+F\u2212C=0 to sanity-check any count you make.",
      "Use the formula or fact: One equation, four unknowns.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Use V\u2212E+F\u2212C=0 to sanity-check any count you make.",
      "The working formula is: One equation, four unknowns.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 6-7 duoprism has V=42, E=84, F=55, C=13, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 315\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=-0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Audit a duoprism catalog row.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Use V\u2212E+F\u2212C=0 to sanity-check any count you make.",
      "One equation, four unknowns.",
      "Audit a duoprism catalog row.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Count with Euler'?",
      choices: [
        "Use V\u2212E+F\u2212C=0 to sanity-check any count you make.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["count with euler", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-94", chapter: "12. Building Your Own 4D Intuition",
    title: "Think in analogies, verify in coordinates", minutes: 7,
    idea: "Analogy suggests; coordinates decide. Every claim here is checkable in the data tables.",
    formula: "Geometry tables are explicit.",
    activity: "Pick a claim from a lesson and verify it in the inspector.",
    objectives: [
      "State the key idea: Analogy suggests; coordinates decide. Every claim here is checkable in the data tables.",
      "Use the formula or fact: Geometry tables are explicit.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Analogy suggests; coordinates decide. Every claim here is checkable in the data tables.",
      "The working formula is: Geometry tables are explicit.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 7-10 duoprism has V=70, E=140, F=87, C=17, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 330\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.0, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 1.000. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Pick a claim from a lesson and verify it in the inspector.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Analogy suggests; coordinates decide. Every claim here is checkable in the data tables.",
      "Geometry tables are explicit.",
      "Pick a claim from a lesson and verify it in the inspector.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Think in analogies, verify in coordinates'?",
      choices: [
        "Analogy suggests; coordinates decide. Every claim here is checkable in the data tables.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["think in analogies, verify in coordinates", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-95", chapter: "12. Building Your Own 4D Intuition",
    title: "Design a challenge", minutes: 8,
    idea: "Set a target section shape and find the rotation and w that produce it.",
    formula: "Inverse problems build intuition.",
    activity: "Use Atlas challenges as starting points.",
    objectives: [
      "State the key idea: Set a target section shape and find the rotation and w that produce it.",
      "Use the formula or fact: Inverse problems build intuition.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "Set a target section shape and find the rotation and w that produce it.",
      "The working formula is: Inverse problems build intuition.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 8-13 duoprism has V=104, E=208, F=125, C=21, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 345\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.2, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.980. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Use Atlas challenges as starting points.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "Set a target section shape and find the rotation and w that produce it.",
      "Inverse problems build intuition.",
      "Use Atlas challenges as starting points.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Design a challenge'?",
      choices: [
        "Set a target section shape and find the rotation and w that produce it.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["design a challenge", "building your own 4d intuition", "4d", "四維"]
  },
  {
    id: "lesson-96", chapter: "12. Building Your Own 4D Intuition",
    title: "Beyond four dimensions", minutes: 9,
    idea: "The same algebra extends: n-cubes, n-simplices, and only three regular families above 4D.",
    formula: "2^n vertices for the n-cube.",
    activity: "Compute 10-cube counts in the quiz.",
    objectives: [
      "State the key idea: The same algebra extends: n-cubes, n-simplices, and only three regular families above 4D.",
      "Use the formula or fact: 2^n vertices for the n-cube.",
      "Connect the idea to a concrete object in the explorer.",
      "Predict what changes when w or a rotation angle changes.",
    ],
    body: [
      "The same algebra extends: n-cubes, n-simplices, and only three regular families above 4D.",
      "The working formula is: 2^n vertices for the n-cube.",
      "Start from the analogy ladder: replace 4D by 3D and 3D by 2D, solve the easier picture, then lift the answer back. The analogy is reliable for counting, sections and shadows, and unreliable for visualisation details, which is why this world always pairs pictures with coordinate tables.",
      "Numeric anchor: a 9-5 duoprism has V=45, E=90, F=59, C=14, and V\u2212E+F\u2212C=0. Counts like these are the fastest sanity check on any 4D claim.",
      "Rotation anchor: turning 0\u00b0 in one coordinate plane changes only two coordinates of each point; the other two are untouched. Most 4D confusion comes from imagining an axis of rotation \u2014 in 4D, rotation happens in a plane.",
      "Section anchor: at w=0.4, a unit hypersphere section has radius sqrt(1\u2212w\u00b2) = 0.917. Sections shrink smoothly, while their combinatorial type changes only at special heights.",
      "Projection anchor: with camera distance d=3, a point at w=1 is scaled by 3/(3\u22121)=1.5 and a point at w=\u22121 by 3/4=0.75. The near cell of a tesseract shadow looks twice the linear size of the far cell, though they are identical in 4D.",
      "Common pitfall: treating the shadow as the object. Screen adjacency is not 4D adjacency, screen size is not 4D size, and the 'inside' of a shadow is usually the far side, not an interior.",
      "Hands-on: Compute 10-cube counts in the quiz.",
      "Check yourself with the checkpoint below, then try the matching quiz topic. Spaced repetition across chapters beats rereading: revisit this lesson after finishing the next chapter.",
      "\u793a\u610f note: renderings in this world are projections and sampled sections (\u793a\u610f), not literal views of 4D space; the underlying coordinates, counts and formulas are exact.",
    ],
    keyPoints: [
      "The same algebra extends: n-cubes, n-simplices, and only three regular families above 4D.",
      "2^n vertices for the n-cube.",
      "Compute 10-cube counts in the quiz.",
    ],
    checkpoint: {
      question: "Which statement best captures 'Beyond four dimensions'?",
      choices: [
        "The same algebra extends: n-cubes, n-simplices, and only three regular families above 4D.",
        "4D objects cannot be described with coordinates.",
        "Projections preserve all sizes exactly.",
        "Sections never change shape as w varies.",
      ],
      answer: 0,
      explanation: "The first statement is the lesson's key idea; the others contradict the coordinate model used throughout this world."
    },
    keywords: ["beyond four dimensions", "building your own 4d intuition", "4d", "四維"]
  },
];
var GLOSSARY = [
  {
    term: "ana", zh: "ana（正 w 方向）",
    definition: "Hinton's term for the +w direction, perpendicular to our 3D hyperplane."
  },
  {
    term: "kata", zh: "kata（負 w 方向）",
    definition: "Hinton's term for the \u2212w direction."
  },
  {
    term: "tesseract", zh: "超立方體",
    definition: "The 4D cube, {4,3,3}, with 16 vertices and 8 cubic cells."
  },
  {
    term: "pentachoron", zh: "五胞體",
    definition: "The 5-cell, the 4D simplex {3,3,3}."
  },
  {
    term: "hexadecachoron", zh: "十六胞體",
    definition: "The 16-cell, the 4D cross-polytope {3,3,4}."
  },
  {
    term: "icositetrachoron", zh: "二十四胞體",
    definition: "The 24-cell {3,4,3}, self-dual with octahedral cells."
  },
  {
    term: "hecatonicosachoron", zh: "一百二十胞體",
    definition: "The 120-cell {5,3,3} with dodecahedral cells."
  },
  {
    term: "hexacosichoron", zh: "六百胞體",
    definition: "The 600-cell {3,3,5} with tetrahedral cells."
  },
  {
    term: "polytope", zh: "多胞體",
    definition: "Generalisation of polygon and polyhedron to any dimension."
  },
  {
    term: "cell", zh: "胞",
    definition: "A 3-dimensional facet of a 4-polytope."
  },
  {
    term: "facet", zh: "刻面",
    definition: "A maximal face: a cell in 4D, a face in 3D."
  },
  {
    term: "vertex figure", zh: "頂點圖形",
    definition: "The polyhedron formed by vertices adjacent to a given vertex."
  },
  {
    term: "Schl\u00e4fli symbol", zh: "施萊夫利符號",
    definition: "{p,q,r} encodes a regular 4-polytope: p-gon faces, q around each edge, r cells around each edge in the dual sense."
  },
  {
    term: "dual polytope", zh: "對偶多胞體",
    definition: "Polytope with vertices and cells swapped; Schl\u00e4fli symbol reversed."
  },
  {
    term: "duoprism", zh: "雙柱體",
    definition: "Cartesian product of two polygons in orthogonal planes."
  },
  {
    term: "duopyramid", zh: "雙錐體",
    definition: "Join of two polygons in orthogonal planes; cells are tetrahedra."
  },
  {
    term: "prism", zh: "柱體",
    definition: "Cartesian product of a polyhedron with a segment."
  },
  {
    term: "rectification", zh: "整流",
    definition: "Cutting a polytope to its edge midpoints."
  },
  {
    term: "truncation", zh: "截角",
    definition: "Cutting off vertices of a polytope."
  },
  {
    term: "cantellation", zh: "切棱",
    definition: "Expanding faces apart and filling gaps with new cells."
  },
  {
    term: "runcination", zh: "切面擴展",
    definition: "Expanding cells apart and filling gaps with prisms."
  },
  {
    term: "omnitruncation", zh: "全截",
    definition: "Applying all truncations simultaneously."
  },
  {
    term: "snub", zh: "扭稜",
    definition: "Alternating an omnitruncated polytope, twisting cells apart."
  },
  {
    term: "uniform polytope", zh: "均勻多胞體",
    definition: "Vertex-transitive polytope with uniform cells and regular faces."
  },
  {
    term: "regular polytope", zh: "正多胞體",
    definition: "Polytope with all cells congruent regular polyhedra and symmetric flags."
  },
  {
    term: "star polytope", zh: "星形多胞體",
    definition: "Self-intersecting regular polytope such as the Schlafli-Hess polytopes."
  },
  {
    term: "hypersphere", zh: "超球面",
    definition: "S\u00b3: points at fixed distance from a centre in R\u2074; also used for the 4-ball."
  },
  {
    term: "hyperplane", zh: "超平面",
    definition: "A 3D flat subspace of R\u2074, given by a\u00b7x=c."
  },
  {
    term: "hypersurface", zh: "超曲面",
    definition: "A 3D surface inside R\u2074."
  },
  {
    term: "hypervolume", zh: "超體積",
    definition: "4-dimensional volume."
  },
  {
    term: "cross-section", zh: "截面",
    definition: "Intersection of a 4D object with a hyperplane, a 3D solid."
  },
  {
    term: "projection", zh: "投影",
    definition: "Mapping 4D points to 3D or 2D, e.g. perspective division by (d\u2212w)."
  },
  {
    term: "stereographic projection", zh: "球極投影",
    definition: "Projection of S\u00b3 from a pole to R\u00b3, preserving circles."
  },
  {
    term: "Clifford torus", zh: "克利福德環面",
    definition: "Flat torus S\u00b9\u00d7S\u00b9 embedded in S\u00b3."
  },
  {
    term: "Hopf fibration", zh: "霍普夫纖維化",
    definition: "Fibration of S\u00b3 over S\u00b2 with circle fibers."
  },
  {
    term: "isoclinic rotation", zh: "等斜旋轉",
    definition: "Double rotation with equal angles in orthogonal planes."
  },
  {
    term: "double rotation", zh: "雙重旋轉",
    definition: "Simultaneous rotation in two orthogonal planes."
  },
  {
    term: "simple rotation", zh: "簡單旋轉",
    definition: "Rotation in one plane, fixing the orthogonal plane."
  },
  {
    term: "quaternion", zh: "四元數",
    definition: "Number a+bi+cj+dk; unit quaternions form S\u00b3 and give rotations."
  },
  {
    term: "Euler characteristic", zh: "歐拉示性數",
    definition: "V\u2212E+F\u2212C=0 for convex 4-polytopes."
  },
  {
    term: "f-vector", zh: "f 向量",
    definition: "Counts (V,E,F,C) of vertices, edges, faces and cells."
  },
  {
    term: "net", zh: "展開圖",
    definition: "Unfolding of a polytope's cells into lower-dimensional space."
  },
  {
    term: "D4 lattice", zh: "D4 晶格",
    definition: "Integer points in R\u2074 with even coordinate sum; densest 4D lattice packing."
  },
  {
    term: "kissing number", zh: "接吻數",
    definition: "Maximum spheres touching a central sphere; 24 in 4D."
  },
  {
    term: "Coxeter group", zh: "考克斯特群",
    definition: "Reflection symmetry group such as H4 (order 14400)."
  },
  {
    term: "dihedral angle", zh: "二面角",
    definition: "Angle between two cells along a face in 4D."
  },
  {
    term: "great circle", zh: "大圓",
    definition: "Circle on S\u00b3 cut by a plane through the origin."
  },
  {
    term: "join", zh: "聯結",
    definition: "Construction spanning two polytopes in orthogonal subspaces."
  },
  {
    term: "Cartesian product", zh: "笛卡兒積",
    definition: "Product of polytopes in orthogonal subspaces, e.g. duoprism."
  },
  {
    term: "compound polytope", zh: "複合多胞體",
    definition: "Union of several polytopes sharing a centre."
  },
  {
    term: "vertex-transitive", zh: "頂點可遞",
    definition: "Symmetry group acts transitively on vertices."
  },
  {
    term: "flag", zh: "旗",
    definition: "Chain vertex \u2282 edge \u2282 face \u2282 cell."
  },
  {
    term: "Weyl group", zh: "外爾群",
    definition: "Reflection group of a root system."
  },
  {
    term: "root system", zh: "根系",
    definition: "Symmetric vector configuration such as the 24-cell vertices (D4 roots)."
  },
  {
    term: "ana/kata axis", zh: "ana/kata 軸",
    definition: "The w-axis through our hyperplane."
  },
  {
    term: "shadow", zh: "影子",
    definition: "Informal term for a projection of a 4D object."
  },
  {
    term: "section morph", zh: "截面變形",
    definition: "Change of section shape as the hyperplane sweeps."
  },
  {
    term: "maze graph", zh: "迷宮圖",
    definition: "Grid graph whose spanning tree defines maze passages."
  },
  {
    term: "breadth-first search", zh: "廣度優先搜尋",
    definition: "Queue search giving shortest paths in unweighted graphs."
  },
  {
    term: "Manhattan distance", zh: "曼哈頓距離",
    definition: "Sum of absolute coordinate differences."
  },
  {
    term: "golden ratio", zh: "黃金比例",
    definition: "\u03c6=(1+\u221a5)/2, governing 120/600-cell coordinates."
  },
  {
    term: "icosahedral symmetry", zh: "二十面體對稱",
    definition: "H4 symmetry of the 120/600-cell pair."
  },
  {
    term: "cell-first projection", zh: "胞優先投影",
    definition: "Projection with a cell nearest the camera."
  },
  {
    term: "vertex-first projection", zh: "頂點優先投影",
    definition: "Projection with a vertex nearest the camera."
  },
  {
    term: "orthographic projection", zh: "正投影",
    definition: "Parallel projection dropping one coordinate."
  },
  {
    term: "perspective projection", zh: "透視投影",
    definition: "Projection scaling by d/(d\u2212w)."
  },
  {
    term: "homogeneous coordinates", zh: "齊次坐標",
    definition: "Extra coordinate used to encode perspective division."
  },
  {
    term: "barycentric coordinates", zh: "重心坐標",
    definition: "Coordinates relative to simplex vertices."
  },
  {
    term: "convex hull", zh: "凸包",
    definition: "Smallest convex set containing given points."
  },
  {
    term: "supporting hyperplane", zh: "支撐超平面",
    definition: "Hyperplane touching a convex body with the body on one side."
  },
  {
    term: "normal vector", zh: "法向量",
    definition: "Vector perpendicular to a hyperplane or cell."
  },
  {
    term: "Gram matrix", zh: "格拉姆矩陣",
    definition: "Matrix of pairwise dot products."
  },
  {
    term: "orthogonal complement", zh: "正交補",
    definition: "All vectors perpendicular to a given subspace."
  },
  {
    term: "eigenplane", zh: "特徵平面",
    definition: "Invariant plane of a 4D rotation."
  },
  {
    term: "rotation plane", zh: "旋轉平面",
    definition: "Plane in which a simple rotation acts."
  },
  {
    term: "invariant plane", zh: "不變平面",
    definition: "Plane mapped to itself by a transformation."
  },
  {
    term: "reflection", zh: "反射",
    definition: "Mirror map across a hyperplane, determinant \u22121."
  },
  {
    term: "orientation", zh: "定向",
    definition: "Sign choice distinguishing mirror images."
  },
  {
    term: "chirality", zh: "手性",
    definition: "Property of not being superposable on a mirror image."
  },
  {
    term: "unknotting in 4D", zh: "四維解結",
    definition: "Any knot unties using a fourth dimension."
  },
  {
    term: "Klein bottle", zh: "克萊因瓶",
    definition: "Closed non-orientable surface embedding in R\u2074."
  },
  {
    term: "regular map", zh: "正地圖",
    definition: "Highly symmetric cell decomposition of a surface."
  },
  {
    term: "torus", zh: "環面",
    definition: "S\u00b9\u00d7S\u00b9 surface."
  },
  {
    term: "solid torus", zh: "實心環面",
    definition: "Torus filled in; S\u00b3 splits into two solid tori along a Clifford torus."
  },
  {
    term: "lens space", zh: "透鏡空間",
    definition: "Quotient of S\u00b3 by a cyclic group action."
  },
  {
    term: "quaternionic projective line", zh: "四元數射影直線",
    definition: "HP\u00b9, which is S\u2074."
  },
  {
    term: "sphere packing", zh: "球堆積",
    definition: "Arrangement of equal non-overlapping spheres."
  },
  {
    term: "Voronoi cell", zh: "沃羅諾伊胞",
    definition: "Region closer to one lattice point than any other; for D4 it is a 24-cell."
  },
  {
    term: "dual lattice", zh: "對偶晶格",
    definition: "Lattice of vectors with integer dot products against a lattice."
  },
  {
    term: "basis", zh: "基底",
    definition: "Independent vectors spanning a space."
  },
  {
    term: "dimension", zh: "維度",
    definition: "Number of coordinates needed; R\u2074 has dimension four."
  },
  {
    term: "coordinate plane", zh: "坐標平面",
    definition: "Plane spanned by two coordinate axes; six in R\u2074."
  },
  {
    term: "unit sphere", zh: "單位球面",
    definition: "S\u00b3 of radius 1 in R\u2074."
  },
  {
    term: "geodesic", zh: "測地線",
    definition: "Shortest path on a curved space; great-circle arcs on S\u00b3."
  },
  {
    term: "curvature", zh: "曲率",
    definition: "Measure of deviation from flatness; S\u00b3 is positively curved."
  },
  {
    term: "fibration", zh: "纖維化",
    definition: "Space decomposed into fibers over a base, as in Hopf."
  },
  {
    term: "fiber", zh: "纖維",
    definition: "Preimage of a base point, a circle in the Hopf fibration."
  },
  {
    term: "linking number", zh: "環繞數",
    definition: "How many times two closed curves link; Hopf fibers link once."
  },
  {
    term: "Flatland", zh: "平面國",
    definition: "Abbott's 1884 novella about a 2D world."
  },
  {
    term: "Hinton", zh: "辛頓",
    definition: "Charles Howard Hinton, who coined 'tesseract'."
  },
  {
    term: "Schl\u00e4fli", zh: "施萊夫利",
    definition: "Ludwig Schl\u00e4fli, classified regular polytopes in the 1850s."
  },
  {
    term: "Coxeter", zh: "考克斯特",
    definition: "H. S. M. Coxeter, author of Regular Polytopes."
  },
  {
    term: "Dal\u00ed cross", zh: "達利十字",
    definition: "Cross-shaped tesseract net in Dal\u00ed's 1954 Crucifixion."
  },
  {
    term: "spacetime", zh: "時空",
    definition: "Four coordinates with Lorentzian metric, distinct from Euclidean R\u2074."
  },
  {
    term: "Minkowski space", zh: "閔可夫斯基空間",
    definition: "R^{3,1} with metric signature (\u2212,+,+,+)."
  },
  {
    term: "Euclidean 4-space", zh: "歐幾里得四維空間",
    definition: "R\u2074 with ds\u00b2=dx\u00b2+dy\u00b2+dz\u00b2+dw\u00b2, the setting of this world."
  },
  {
    term: "hypercube graph", zh: "超立方體圖",
    definition: "Graph of hypercube vertices and edges; Q4 for the tesseract."
  },
  {
    term: "diameter of a graph", zh: "圖直徑",
    definition: "Longest shortest-path distance between vertices."
  },
  {
    term: "spanning tree", zh: "生成樹",
    definition: "Tree connecting all vertices; defines a perfect maze."
  },
  {
    term: "dead end", zh: "死路",
    definition: "Maze cell with one passage."
  },
  {
    term: "junction", zh: "岔路",
    definition: "Maze cell with three or more passages."
  },
  {
    term: "perfect maze", zh: "完美迷宮",
    definition: "Maze with exactly one route between any two cells."
  },
  {
    term: "level seed", zh: "關卡種子",
    definition: "Integer seed regenerating a maze deterministically."
  },
  {
    term: "folding", zh: "摺疊",
    definition: "Rotating net cubes through 4D to close a tesseract."
  },
  {
    term: "octacube", zh: "八立方體",
    definition: "Arrangement of 8 cubes; only 261 fold into a tesseract."
  },
  {
    term: "polycube", zh: "多立方體",
    definition: "Face-connected arrangement of cubes."
  },
  {
    term: "hinge", zh: "鉸鏈",
    definition: "Shared face around which net cubes fold."
  },
  {
    term: "cell direction", zh: "胞方向",
    definition: "One of \u00b1x,\u00b1y,\u00b1z,\u00b1w labelling tesseract cells."
  },
  {
    term: "adjacency", zh: "鄰接",
    definition: "Sharing an edge or face, depending on context."
  },
  {
    term: "degree", zh: "度數",
    definition: "Number of edges at a vertex."
  },
  {
    term: "regular graph", zh: "正則圖",
    definition: "Graph where every vertex has the same degree."
  },
  {
    term: "bipartite graph", zh: "二分圖",
    definition: "Graph whose vertices split into two independent sets; hypercube graphs are bipartite."
  },
  {
    term: "Hamiltonian cycle", zh: "哈密頓圈",
    definition: "Cycle visiting every vertex exactly once."
  },
  {
    term: "Gray code", zh: "格雷碼",
    definition: "Ordering of hypercube vertices changing one bit at a time."
  },
  {
    term: "bit flip", zh: "位元翻轉",
    definition: "Moving along a hypercube edge changes one coordinate sign."
  },
  {
    term: "sign vector", zh: "符號向量",
    definition: "Vector of \u00b11 entries; tesseract vertices are sign vectors scaled."
  },
  {
    term: "permutation matrix", zh: "置換矩陣",
    definition: "Matrix permuting coordinates."
  },
  {
    term: "signed permutation", zh: "帶符號置換",
    definition: "Permutation with sign flips; symmetries of cube and tesseract."
  },
  {
    term: "hyperoctahedral group", zh: "超八面體群",
    definition: "Symmetry group of hypercube/cross-polytope, order 384 in 4D."
  },
  {
    term: "alternating group", zh: "交錯群",
    definition: "Even permutations; part of 5-cell symmetry."
  },
  {
    term: "icosian", zh: "二十面體四元數",
    definition: "Quaternion with golden-ratio coordinates; 600-cell vertices form a group."
  },
  {
    term: "binary icosahedral group", zh: "二元二十面體群",
    definition: "Group of 120 unit quaternions, the 600-cell vertices."
  },
  {
    term: "Hurwitz integers", zh: "赫維茨整數",
    definition: "Quaternion integers forming the D4 lattice structure."
  },
  {
    term: "E8 lattice", zh: "E8 晶格",
    definition: "Densest lattice packing in 8D, proved optimal in 2016."
  },
  {
    term: "Leech lattice", zh: "利奇晶格",
    definition: "Densest packing lattice in 24D."
  },
  {
    term: "spherical code", zh: "球面碼",
    definition: "Points on a sphere with angular separation constraints."
  },
  {
    term: "tammes problem", zh: "塔梅斯問題",
    definition: "Arranging points on a sphere to maximise minimal distance."
  },
  {
    term: "convex position", zh: "凸位置",
    definition: "Points all on their convex hull boundary."
  },
  {
    term: "affine subspace", zh: "仿射子空間",
    definition: "Flat subspace not necessarily through the origin."
  },
  {
    term: "linear subspace", zh: "線性子空間",
    definition: "Flat subspace through the origin closed under scaling."
  },
  {
    term: "span", zh: "張成",
    definition: "All linear combinations of given vectors."
  },
  {
    term: "rank", zh: "秩",
    definition: "Dimension of the span of a set of vectors."
  },
  {
    term: "null space", zh: "零空間",
    definition: "Vectors mapped to zero by a matrix."
  },
  {
    term: "image", zh: "像",
    definition: "Outputs of a linear map."
  },
  {
    term: "trace", zh: "跡",
    definition: "Sum of diagonal entries; for a rotation, 2cos\u03b1+2cos\u03b2."
  },
  {
    term: "characteristic polynomial", zh: "特徵多項式",
    definition: "Polynomial whose roots are eigenvalues."
  },
  {
    term: "complex eigenvalues", zh: "複特徵值",
    definition: "Rotation plane angles appear as e^{\u00b1i\u03b1}, e^{\u00b1i\u03b2}."
  },
  {
    term: "SO(4)", zh: "SO(4)",
    definition: "Group of orientation-preserving rotations of R\u2074."
  },
  {
    term: "SU(2)", zh: "SU(2)",
    definition: "Unit quaternions; double cover of SO(3), factor of SO(4)."
  },
  {
    term: "double cover", zh: "雙重覆蓋",
    definition: "Map where each target has two preimages, as S\u00b3\u2192SO(3)."
  },
  {
    term: "spinor", zh: "旋量",
    definition: "Object transforming under the double cover of rotations."
  },
  {
    term: "rotor", zh: "旋子",
    definition: "Geometric-algebra element encoding a rotation."
  },
  {
    term: "bivector", zh: "雙向量",
    definition: "Oriented plane element; six basis bivectors in R\u2074."
  },
  {
    term: "wedge product", zh: "外積",
    definition: "Antisymmetric product u\u2227v encoding oriented area and plane."
  },
  {
    term: "Hodge dual", zh: "霍奇對偶",
    definition: "Maps k-vectors to (4\u2212k)-vectors in R\u2074."
  },
  {
    term: "geometric algebra", zh: "幾何代數",
    definition: "Algebra unifying vectors, planes and rotations."
  },
  {
    term: "Clifford algebra", zh: "克利福德代數",
    definition: "Algebra generated by vectors with v\u00b2=|v|\u00b2."
  },
  {
    term: "versor", zh: "旋量（versor）",
    definition: "Product of unit vectors giving a rotation or reflection."
  },
  {
    term: "screw motion", zh: "螺旋運動",
    definition: "Rotation plus translation along an invariant plane."
  },
  {
    term: "glide reflection", zh: "滑移反射",
    definition: "Reflection plus translation."
  },
  {
    term: "point group", zh: "點群",
    definition: "Symmetry group fixing a point."
  },
  {
    term: "space group", zh: "空間群",
    definition: "Symmetries of a periodic lattice including translations."
  },
  {
    term: "fundamental domain", zh: "基本域",
    definition: "Smallest region whose symmetry copies tile space."
  },
  {
    term: "orbifold", zh: "軌形",
    definition: "Quotient of space by a symmetry group."
  },
  {
    term: "moduli space", zh: "模空間",
    definition: "Space of shapes of a given type."
  },
  {
    term: "configuration space", zh: "構形空間",
    definition: "Space of all positions of a system."
  },
  {
    term: "phase space", zh: "相空間",
    definition: "Position-momentum space of a dynamical system."
  },
  {
    term: "Hamiltonian flow", zh: "哈密頓流",
    definition: "Dynamics preserving symplectic structure."
  },
  {
    term: "symplectic geometry", zh: "辛幾何",
    definition: "Geometry of phase spaces; R\u2074 is the smallest nontrivial example."
  },
  {
    term: "almost complex structure", zh: "殆複結構",
    definition: "Linear map J with J\u00b2=\u2212I, making R\u2074 into C\u00b2."
  },
  {
    term: "complex structure", zh: "複結構",
    definition: "Identification of R\u2074 with C\u00b2."
  },
  {
    term: "K\u00e4hler manifold", zh: "凱勒流形",
    definition: "Manifold with compatible complex, symplectic and metric structures."
  },
  {
    term: "hyperk\u00e4hler", zh: "超凱勒",
    definition: "Manifold with three complex structures, quaternionic flavour."
  },
  {
    term: "instanton", zh: "瞬子",
    definition: "Self-dual Yang-Mills solution on R\u2074."
  },
  {
    term: "Yang-Mills", zh: "楊-米爾斯",
    definition: "Gauge theory where 4D is the critical dimension."
  },
  {
    term: "exotic R\u2074", zh: "奇異 R⁴",
    definition: "Smooth structure on R\u2074 not diffeomorphic to the standard one; unique to 4D."
  },
  {
    term: "smooth structure", zh: "光滑結構",
    definition: "Choice of differentiable atlas on a topological space."
  },
  {
    term: "Poincar\u00e9 conjecture", zh: "龐加萊猜想",
    definition: "Simply connected closed 3-manifolds are S\u00b3; proved by Perelman."
  },
  {
    term: "topology", zh: "拓撲學",
    definition: "Study of properties preserved under continuous deformation."
  },
  {
    term: "homotopy", zh: "同倫",
    definition: "Continuous deformation of maps."
  },
  {
    term: "fundamental group", zh: "基本群",
    definition: "Loops up to deformation; trivial for S\u00b3."
  },
  {
    term: "covering space", zh: "覆蓋空間",
    definition: "Space locally identical to another, like S\u00b3 over SO(3)."
  },
];
var HISTORY = [
  {
    year: 1852, event: "Ludwig Schl\u00e4fli classifies regular polytopes in manuscript (published decades later)."
  },
  {
    year: 1852, event: "Study milestone: Schl\u00e4fli symbol and f-vector V=5,E=10,F=10,C=5 recorded for the 5-cell in this catalog."
  },
  {
    year: 1853, event: "Study milestone: Schl\u00e4fli symbol and f-vector V=16,E=32,F=24,C=8 recorded for the tesseract in this catalog."
  },
  {
    year: 1854, event: "Study milestone: Schl\u00e4fli symbol and f-vector V=8,E=24,F=32,C=16 recorded for the 16-cell in this catalog."
  },
  {
    year: 1855, event: "Study milestone: Schl\u00e4fli symbol and f-vector V=24,E=96,F=96,C=24 recorded for the 24-cell in this catalog."
  },
  {
    year: 1856, event: "Study milestone: Schl\u00e4fli symbol and f-vector V=600,E=1200,F=720,C=120 recorded for the 120-cell in this catalog."
  },
  {
    year: 1857, event: "Study milestone: Schl\u00e4fli symbol and f-vector V=120,E=720,F=1200,C=600 recorded for the 600-cell in this catalog."
  },
  {
    year: 1880, event: "Charles Howard Hinton writes on the fourth dimension and coins ana/kata terminology."
  },
  {
    year: 1884, event: "Edwin Abbott publishes Flatland."
  },
  {
    year: 1888, event: "Hinton publishes A New Era of Thought, introducing the tesseract."
  },
  {
    year: 1895, event: "Alicia Boole Stott begins visualising 4D polytope sections."
  },
  {
    year: 1904, event: "Hinton publishes The Fourth Dimension with coloured cube exercises."
  },
  {
    year: 1905, event: "Einstein's special relativity sets up spacetime as four coordinates."
  },
  {
    year: 1908, event: "Minkowski presents spacetime geometry."
  },
  {
    year: 1910, event: "Alicia Boole Stott publishes on sections of 4D polytopes."
  },
  {
    year: 1923, event: "Pieter Schoute's work on 4D polytopes circulates in English."
  },
  {
    year: 1948, event: "Coxeter publishes Regular Polytopes."
  },
  {
    year: 1954, event: "Dal\u00ed paints Crucifixion (Corpus Hypercubus) on a tesseract net."
  },
  {
    year: 1963, event: "Coxeter's Regular Complex Polytopes extends the theory."
  },
  {
    year: 1973, event: "Norman Johnson catalogues Johnson solids, bases for many prisms."
  },
  {
    year: 1982, event: "Freedman proves the 4D topological Poincar\u00e9 conjecture."
  },
  {
    year: 1983, event: "Donaldson discovers exotic smooth structures phenomena in 4D."
  },
  {
    year: 1990, event: "Hopf fibration visualisations spread in computer graphics."
  },
  {
    year: 2003, event: "Musin proves the 4D kissing number is 24."
  },
  {
    year: 2006, event: "Perelman's proof of the Poincar\u00e9 conjecture is confirmed."
  },
  {
    year: 2016, event: "Viazovska proves E8 sphere packing optimal in 8D."
  },
  {
    year: 2017, event: "Cohn et al. prove Leech lattice packing optimal in 24D."
  },
  {
    year: 2020, event: "Interactive 4D explorers in browsers make sections and shadows routine."
  },
];
var FORMULAS = [
  { id: 'formula-1', topic: 'duoprisms', label: '3-3 duoprism Euler check', expression: 'V-E+F-C = 9-18+15-6 = 0' },
  { id: 'formula-2', topic: 'duoprisms', label: '3-5 duoprism Euler check', expression: 'V-E+F-C = 15-30+23-8 = 0' },
  { id: 'formula-3', topic: 'duoprisms', label: '3-7 duoprism Euler check', expression: 'V-E+F-C = 21-42+31-10 = 0' },
  { id: 'formula-4', topic: 'duoprisms', label: '3-9 duoprism Euler check', expression: 'V-E+F-C = 27-54+39-12 = 0' },
  { id: 'formula-5', topic: 'duoprisms', label: '3-11 duoprism Euler check', expression: 'V-E+F-C = 33-66+47-14 = 0' },
  { id: 'formula-6', topic: 'duoprisms', label: '3-13 duoprism Euler check', expression: 'V-E+F-C = 39-78+55-16 = 0' },
  { id: 'formula-7', topic: 'duoprisms', label: '3-15 duoprism Euler check', expression: 'V-E+F-C = 45-90+63-18 = 0' },
  { id: 'formula-8', topic: 'duoprisms', label: '3-17 duoprism Euler check', expression: 'V-E+F-C = 51-102+71-20 = 0' },
  { id: 'formula-9', topic: 'duoprisms', label: '3-19 duoprism Euler check', expression: 'V-E+F-C = 57-114+79-22 = 0' },
  { id: 'formula-10', topic: 'duoprisms', label: '3-21 duoprism Euler check', expression: 'V-E+F-C = 63-126+87-24 = 0' },
  { id: 'formula-11', topic: 'duoprisms', label: '3-23 duoprism Euler check', expression: 'V-E+F-C = 69-138+95-26 = 0' },
  { id: 'formula-12', topic: 'duoprisms', label: '3-25 duoprism Euler check', expression: 'V-E+F-C = 75-150+103-28 = 0' },
  { id: 'formula-13', topic: 'duoprisms', label: '3-27 duoprism Euler check', expression: 'V-E+F-C = 81-162+111-30 = 0' },
  { id: 'formula-14', topic: 'duoprisms', label: '3-29 duoprism Euler check', expression: 'V-E+F-C = 87-174+119-32 = 0' },
  { id: 'formula-15', topic: 'duoprisms', label: '4-4 duoprism Euler check', expression: 'V-E+F-C = 16-32+24-8 = 0' },
  { id: 'formula-16', topic: 'duoprisms', label: '4-6 duoprism Euler check', expression: 'V-E+F-C = 24-48+34-10 = 0' },
  { id: 'formula-17', topic: 'duoprisms', label: '4-8 duoprism Euler check', expression: 'V-E+F-C = 32-64+44-12 = 0' },
  { id: 'formula-18', topic: 'duoprisms', label: '4-10 duoprism Euler check', expression: 'V-E+F-C = 40-80+54-14 = 0' },
  { id: 'formula-19', topic: 'duoprisms', label: '4-12 duoprism Euler check', expression: 'V-E+F-C = 48-96+64-16 = 0' },
  { id: 'formula-20', topic: 'duoprisms', label: '4-14 duoprism Euler check', expression: 'V-E+F-C = 56-112+74-18 = 0' },
  { id: 'formula-21', topic: 'duoprisms', label: '4-16 duoprism Euler check', expression: 'V-E+F-C = 64-128+84-20 = 0' },
  { id: 'formula-22', topic: 'duoprisms', label: '4-18 duoprism Euler check', expression: 'V-E+F-C = 72-144+94-22 = 0' },
  { id: 'formula-23', topic: 'duoprisms', label: '4-20 duoprism Euler check', expression: 'V-E+F-C = 80-160+104-24 = 0' },
  { id: 'formula-24', topic: 'duoprisms', label: '4-22 duoprism Euler check', expression: 'V-E+F-C = 88-176+114-26 = 0' },
  { id: 'formula-25', topic: 'duoprisms', label: '4-24 duoprism Euler check', expression: 'V-E+F-C = 96-192+124-28 = 0' },
  { id: 'formula-26', topic: 'duoprisms', label: '4-26 duoprism Euler check', expression: 'V-E+F-C = 104-208+134-30 = 0' },
  { id: 'formula-27', topic: 'duoprisms', label: '4-28 duoprism Euler check', expression: 'V-E+F-C = 112-224+144-32 = 0' },
  { id: 'formula-28', topic: 'duoprisms', label: '4-30 duoprism Euler check', expression: 'V-E+F-C = 120-240+154-34 = 0' },
  { id: 'formula-29', topic: 'duoprisms', label: '5-3 duoprism Euler check', expression: 'V-E+F-C = 15-30+23-8 = 0' },
  { id: 'formula-30', topic: 'duoprisms', label: '5-5 duoprism Euler check', expression: 'V-E+F-C = 25-50+35-10 = 0' },
  { id: 'formula-31', topic: 'duoprisms', label: '5-7 duoprism Euler check', expression: 'V-E+F-C = 35-70+47-12 = 0' },
  { id: 'formula-32', topic: 'duoprisms', label: '5-9 duoprism Euler check', expression: 'V-E+F-C = 45-90+59-14 = 0' },
  { id: 'formula-33', topic: 'duoprisms', label: '5-11 duoprism Euler check', expression: 'V-E+F-C = 55-110+71-16 = 0' },
  { id: 'formula-34', topic: 'duoprisms', label: '5-13 duoprism Euler check', expression: 'V-E+F-C = 65-130+83-18 = 0' },
  { id: 'formula-35', topic: 'duoprisms', label: '5-15 duoprism Euler check', expression: 'V-E+F-C = 75-150+95-20 = 0' },
  { id: 'formula-36', topic: 'duoprisms', label: '5-17 duoprism Euler check', expression: 'V-E+F-C = 85-170+107-22 = 0' },
  { id: 'formula-37', topic: 'duoprisms', label: '5-19 duoprism Euler check', expression: 'V-E+F-C = 95-190+119-24 = 0' },
  { id: 'formula-38', topic: 'duoprisms', label: '5-21 duoprism Euler check', expression: 'V-E+F-C = 105-210+131-26 = 0' },
  { id: 'formula-39', topic: 'duoprisms', label: '5-23 duoprism Euler check', expression: 'V-E+F-C = 115-230+143-28 = 0' },
  { id: 'formula-40', topic: 'duoprisms', label: '5-25 duoprism Euler check', expression: 'V-E+F-C = 125-250+155-30 = 0' },
  { id: 'formula-41', topic: 'duoprisms', label: '5-27 duoprism Euler check', expression: 'V-E+F-C = 135-270+167-32 = 0' },
  { id: 'formula-42', topic: 'duoprisms', label: '5-29 duoprism Euler check', expression: 'V-E+F-C = 145-290+179-34 = 0' },
  { id: 'formula-43', topic: 'duoprisms', label: '6-4 duoprism Euler check', expression: 'V-E+F-C = 24-48+34-10 = 0' },
  { id: 'formula-44', topic: 'duoprisms', label: '6-6 duoprism Euler check', expression: 'V-E+F-C = 36-72+48-12 = 0' },
  { id: 'formula-45', topic: 'duoprisms', label: '6-8 duoprism Euler check', expression: 'V-E+F-C = 48-96+62-14 = 0' },
  { id: 'formula-46', topic: 'duoprisms', label: '6-10 duoprism Euler check', expression: 'V-E+F-C = 60-120+76-16 = 0' },
  { id: 'formula-47', topic: 'duoprisms', label: '6-12 duoprism Euler check', expression: 'V-E+F-C = 72-144+90-18 = 0' },
  { id: 'formula-48', topic: 'duoprisms', label: '6-14 duoprism Euler check', expression: 'V-E+F-C = 84-168+104-20 = 0' },
  { id: 'formula-49', topic: 'duoprisms', label: '6-16 duoprism Euler check', expression: 'V-E+F-C = 96-192+118-22 = 0' },
  { id: 'formula-50', topic: 'duoprisms', label: '6-18 duoprism Euler check', expression: 'V-E+F-C = 108-216+132-24 = 0' },
  { id: 'formula-51', topic: 'duoprisms', label: '6-20 duoprism Euler check', expression: 'V-E+F-C = 120-240+146-26 = 0' },
  { id: 'formula-52', topic: 'duoprisms', label: '6-22 duoprism Euler check', expression: 'V-E+F-C = 132-264+160-28 = 0' },
  { id: 'formula-53', topic: 'duoprisms', label: '6-24 duoprism Euler check', expression: 'V-E+F-C = 144-288+174-30 = 0' },
  { id: 'formula-54', topic: 'duoprisms', label: '6-26 duoprism Euler check', expression: 'V-E+F-C = 156-312+188-32 = 0' },
  { id: 'formula-55', topic: 'duoprisms', label: '6-28 duoprism Euler check', expression: 'V-E+F-C = 168-336+202-34 = 0' },
  { id: 'formula-56', topic: 'duoprisms', label: '6-30 duoprism Euler check', expression: 'V-E+F-C = 180-360+216-36 = 0' },
  { id: 'formula-57', topic: 'duoprisms', label: '7-3 duoprism Euler check', expression: 'V-E+F-C = 21-42+31-10 = 0' },
  { id: 'formula-58', topic: 'duoprisms', label: '7-5 duoprism Euler check', expression: 'V-E+F-C = 35-70+47-12 = 0' },
  { id: 'formula-59', topic: 'duoprisms', label: '7-7 duoprism Euler check', expression: 'V-E+F-C = 49-98+63-14 = 0' },
  { id: 'formula-60', topic: 'duoprisms', label: '7-9 duoprism Euler check', expression: 'V-E+F-C = 63-126+79-16 = 0' },
  { id: 'formula-61', topic: 'duoprisms', label: '7-11 duoprism Euler check', expression: 'V-E+F-C = 77-154+95-18 = 0' },
  { id: 'formula-62', topic: 'duoprisms', label: '7-13 duoprism Euler check', expression: 'V-E+F-C = 91-182+111-20 = 0' },
  { id: 'formula-63', topic: 'duoprisms', label: '7-15 duoprism Euler check', expression: 'V-E+F-C = 105-210+127-22 = 0' },
  { id: 'formula-64', topic: 'duoprisms', label: '7-17 duoprism Euler check', expression: 'V-E+F-C = 119-238+143-24 = 0' },
  { id: 'formula-65', topic: 'duoprisms', label: '7-19 duoprism Euler check', expression: 'V-E+F-C = 133-266+159-26 = 0' },
  { id: 'formula-66', topic: 'duoprisms', label: '7-21 duoprism Euler check', expression: 'V-E+F-C = 147-294+175-28 = 0' },
  { id: 'formula-67', topic: 'duoprisms', label: '7-23 duoprism Euler check', expression: 'V-E+F-C = 161-322+191-30 = 0' },
  { id: 'formula-68', topic: 'duoprisms', label: '7-25 duoprism Euler check', expression: 'V-E+F-C = 175-350+207-32 = 0' },
  { id: 'formula-69', topic: 'duoprisms', label: '7-27 duoprism Euler check', expression: 'V-E+F-C = 189-378+223-34 = 0' },
  { id: 'formula-70', topic: 'duoprisms', label: '7-29 duoprism Euler check', expression: 'V-E+F-C = 203-406+239-36 = 0' },
  { id: 'formula-71', topic: 'duoprisms', label: '8-4 duoprism Euler check', expression: 'V-E+F-C = 32-64+44-12 = 0' },
  { id: 'formula-72', topic: 'duoprisms', label: '8-6 duoprism Euler check', expression: 'V-E+F-C = 48-96+62-14 = 0' },
  { id: 'formula-73', topic: 'duoprisms', label: '8-8 duoprism Euler check', expression: 'V-E+F-C = 64-128+80-16 = 0' },
  { id: 'formula-74', topic: 'duoprisms', label: '8-10 duoprism Euler check', expression: 'V-E+F-C = 80-160+98-18 = 0' },
  { id: 'formula-75', topic: 'duoprisms', label: '8-12 duoprism Euler check', expression: 'V-E+F-C = 96-192+116-20 = 0' },
  { id: 'formula-76', topic: 'duoprisms', label: '8-14 duoprism Euler check', expression: 'V-E+F-C = 112-224+134-22 = 0' },
  { id: 'formula-77', topic: 'duoprisms', label: '8-16 duoprism Euler check', expression: 'V-E+F-C = 128-256+152-24 = 0' },
  { id: 'formula-78', topic: 'duoprisms', label: '8-18 duoprism Euler check', expression: 'V-E+F-C = 144-288+170-26 = 0' },
  { id: 'formula-79', topic: 'duoprisms', label: '8-20 duoprism Euler check', expression: 'V-E+F-C = 160-320+188-28 = 0' },
  { id: 'formula-80', topic: 'duoprisms', label: '8-22 duoprism Euler check', expression: 'V-E+F-C = 176-352+206-30 = 0' },
  { id: 'formula-81', topic: 'duoprisms', label: '8-24 duoprism Euler check', expression: 'V-E+F-C = 192-384+224-32 = 0' },
  { id: 'formula-82', topic: 'duoprisms', label: '8-26 duoprism Euler check', expression: 'V-E+F-C = 208-416+242-34 = 0' },
  { id: 'formula-83', topic: 'duoprisms', label: '8-28 duoprism Euler check', expression: 'V-E+F-C = 224-448+260-36 = 0' },
  { id: 'formula-84', topic: 'duoprisms', label: '8-30 duoprism Euler check', expression: 'V-E+F-C = 240-480+278-38 = 0' },
  { id: 'formula-85', topic: 'duoprisms', label: '9-3 duoprism Euler check', expression: 'V-E+F-C = 27-54+39-12 = 0' },
  { id: 'formula-86', topic: 'duoprisms', label: '9-5 duoprism Euler check', expression: 'V-E+F-C = 45-90+59-14 = 0' },
  { id: 'formula-87', topic: 'duoprisms', label: '9-7 duoprism Euler check', expression: 'V-E+F-C = 63-126+79-16 = 0' },
  { id: 'formula-88', topic: 'duoprisms', label: '9-9 duoprism Euler check', expression: 'V-E+F-C = 81-162+99-18 = 0' },
  { id: 'formula-89', topic: 'duoprisms', label: '9-11 duoprism Euler check', expression: 'V-E+F-C = 99-198+119-20 = 0' },
  { id: 'formula-90', topic: 'duoprisms', label: '9-13 duoprism Euler check', expression: 'V-E+F-C = 117-234+139-22 = 0' },
  { id: 'formula-91', topic: 'duoprisms', label: '9-15 duoprism Euler check', expression: 'V-E+F-C = 135-270+159-24 = 0' },
  { id: 'formula-92', topic: 'duoprisms', label: '9-17 duoprism Euler check', expression: 'V-E+F-C = 153-306+179-26 = 0' },
  { id: 'formula-93', topic: 'duoprisms', label: '9-19 duoprism Euler check', expression: 'V-E+F-C = 171-342+199-28 = 0' },
  { id: 'formula-94', topic: 'duoprisms', label: '9-21 duoprism Euler check', expression: 'V-E+F-C = 189-378+219-30 = 0' },
  { id: 'formula-95', topic: 'duoprisms', label: '9-23 duoprism Euler check', expression: 'V-E+F-C = 207-414+239-32 = 0' },
  { id: 'formula-96', topic: 'duoprisms', label: '9-25 duoprism Euler check', expression: 'V-E+F-C = 225-450+259-34 = 0' },
  { id: 'formula-97', topic: 'duoprisms', label: '9-27 duoprism Euler check', expression: 'V-E+F-C = 243-486+279-36 = 0' },
  { id: 'formula-98', topic: 'duoprisms', label: '9-29 duoprism Euler check', expression: 'V-E+F-C = 261-522+299-38 = 0' },
  { id: 'formula-99', topic: 'duoprisms', label: '10-4 duoprism Euler check', expression: 'V-E+F-C = 40-80+54-14 = 0' },
  { id: 'formula-100', topic: 'duoprisms', label: '10-6 duoprism Euler check', expression: 'V-E+F-C = 60-120+76-16 = 0' },
  { id: 'formula-101', topic: 'duoprisms', label: '10-8 duoprism Euler check', expression: 'V-E+F-C = 80-160+98-18 = 0' },
  { id: 'formula-102', topic: 'duoprisms', label: '10-10 duoprism Euler check', expression: 'V-E+F-C = 100-200+120-20 = 0' },
  { id: 'formula-103', topic: 'duoprisms', label: '10-12 duoprism Euler check', expression: 'V-E+F-C = 120-240+142-22 = 0' },
  { id: 'formula-104', topic: 'duoprisms', label: '10-14 duoprism Euler check', expression: 'V-E+F-C = 140-280+164-24 = 0' },
  { id: 'formula-105', topic: 'duoprisms', label: '10-16 duoprism Euler check', expression: 'V-E+F-C = 160-320+186-26 = 0' },
  { id: 'formula-106', topic: 'duoprisms', label: '10-18 duoprism Euler check', expression: 'V-E+F-C = 180-360+208-28 = 0' },
  { id: 'formula-107', topic: 'duoprisms', label: '10-20 duoprism Euler check', expression: 'V-E+F-C = 200-400+230-30 = 0' },
  { id: 'formula-108', topic: 'duoprisms', label: '10-22 duoprism Euler check', expression: 'V-E+F-C = 220-440+252-32 = 0' },
  { id: 'formula-109', topic: 'duoprisms', label: '10-24 duoprism Euler check', expression: 'V-E+F-C = 240-480+274-34 = 0' },
  { id: 'formula-110', topic: 'duoprisms', label: '10-26 duoprism Euler check', expression: 'V-E+F-C = 260-520+296-36 = 0' },
  { id: 'formula-111', topic: 'duoprisms', label: '10-28 duoprism Euler check', expression: 'V-E+F-C = 280-560+318-38 = 0' },
  { id: 'formula-112', topic: 'duoprisms', label: '10-30 duoprism Euler check', expression: 'V-E+F-C = 300-600+340-40 = 0' },
  { id: 'formula-113', topic: 'duoprisms', label: '11-3 duoprism Euler check', expression: 'V-E+F-C = 33-66+47-14 = 0' },
  { id: 'formula-114', topic: 'duoprisms', label: '11-5 duoprism Euler check', expression: 'V-E+F-C = 55-110+71-16 = 0' },
  { id: 'formula-115', topic: 'duoprisms', label: '11-7 duoprism Euler check', expression: 'V-E+F-C = 77-154+95-18 = 0' },
  { id: 'formula-116', topic: 'duoprisms', label: '11-9 duoprism Euler check', expression: 'V-E+F-C = 99-198+119-20 = 0' },
  { id: 'formula-117', topic: 'duoprisms', label: '11-11 duoprism Euler check', expression: 'V-E+F-C = 121-242+143-22 = 0' },
  { id: 'formula-118', topic: 'duoprisms', label: '11-13 duoprism Euler check', expression: 'V-E+F-C = 143-286+167-24 = 0' },
  { id: 'formula-119', topic: 'duoprisms', label: '11-15 duoprism Euler check', expression: 'V-E+F-C = 165-330+191-26 = 0' },
  { id: 'formula-120', topic: 'duoprisms', label: '11-17 duoprism Euler check', expression: 'V-E+F-C = 187-374+215-28 = 0' },
  { id: 'formula-121', topic: 'duoprisms', label: '11-19 duoprism Euler check', expression: 'V-E+F-C = 209-418+239-30 = 0' },
  { id: 'formula-122', topic: 'duoprisms', label: '11-21 duoprism Euler check', expression: 'V-E+F-C = 231-462+263-32 = 0' },
  { id: 'formula-123', topic: 'duoprisms', label: '11-23 duoprism Euler check', expression: 'V-E+F-C = 253-506+287-34 = 0' },
  { id: 'formula-124', topic: 'duoprisms', label: '11-25 duoprism Euler check', expression: 'V-E+F-C = 275-550+311-36 = 0' },
  { id: 'formula-125', topic: 'duoprisms', label: '11-27 duoprism Euler check', expression: 'V-E+F-C = 297-594+335-38 = 0' },
  { id: 'formula-126', topic: 'duoprisms', label: '11-29 duoprism Euler check', expression: 'V-E+F-C = 319-638+359-40 = 0' },
  { id: 'formula-127', topic: 'duoprisms', label: '12-4 duoprism Euler check', expression: 'V-E+F-C = 48-96+64-16 = 0' },
  { id: 'formula-128', topic: 'duoprisms', label: '12-6 duoprism Euler check', expression: 'V-E+F-C = 72-144+90-18 = 0' },
  { id: 'formula-129', topic: 'duoprisms', label: '12-8 duoprism Euler check', expression: 'V-E+F-C = 96-192+116-20 = 0' },
  { id: 'formula-130', topic: 'duoprisms', label: '12-10 duoprism Euler check', expression: 'V-E+F-C = 120-240+142-22 = 0' },
  { id: 'formula-131', topic: 'duoprisms', label: '12-12 duoprism Euler check', expression: 'V-E+F-C = 144-288+168-24 = 0' },
  { id: 'formula-132', topic: 'duoprisms', label: '12-14 duoprism Euler check', expression: 'V-E+F-C = 168-336+194-26 = 0' },
  { id: 'formula-133', topic: 'duoprisms', label: '12-16 duoprism Euler check', expression: 'V-E+F-C = 192-384+220-28 = 0' },
  { id: 'formula-134', topic: 'duoprisms', label: '12-18 duoprism Euler check', expression: 'V-E+F-C = 216-432+246-30 = 0' },
  { id: 'formula-135', topic: 'duoprisms', label: '12-20 duoprism Euler check', expression: 'V-E+F-C = 240-480+272-32 = 0' },
  { id: 'formula-136', topic: 'duoprisms', label: '12-22 duoprism Euler check', expression: 'V-E+F-C = 264-528+298-34 = 0' },
  { id: 'formula-137', topic: 'duoprisms', label: '12-24 duoprism Euler check', expression: 'V-E+F-C = 288-576+324-36 = 0' },
  { id: 'formula-138', topic: 'duoprisms', label: '12-26 duoprism Euler check', expression: 'V-E+F-C = 312-624+350-38 = 0' },
  { id: 'formula-139', topic: 'duoprisms', label: '12-28 duoprism Euler check', expression: 'V-E+F-C = 336-672+376-40 = 0' },
  { id: 'formula-140', topic: 'duoprisms', label: '12-30 duoprism Euler check', expression: 'V-E+F-C = 360-720+402-42 = 0' },
  { id: 'formula-141', topic: 'duoprisms', label: '13-3 duoprism Euler check', expression: 'V-E+F-C = 39-78+55-16 = 0' },
  { id: 'formula-142', topic: 'duoprisms', label: '13-5 duoprism Euler check', expression: 'V-E+F-C = 65-130+83-18 = 0' },
  { id: 'formula-143', topic: 'duoprisms', label: '13-7 duoprism Euler check', expression: 'V-E+F-C = 91-182+111-20 = 0' },
  { id: 'formula-144', topic: 'duoprisms', label: '13-9 duoprism Euler check', expression: 'V-E+F-C = 117-234+139-22 = 0' },
  { id: 'formula-145', topic: 'duoprisms', label: '13-11 duoprism Euler check', expression: 'V-E+F-C = 143-286+167-24 = 0' },
  { id: 'formula-146', topic: 'duoprisms', label: '13-13 duoprism Euler check', expression: 'V-E+F-C = 169-338+195-26 = 0' },
  { id: 'formula-147', topic: 'duoprisms', label: '13-15 duoprism Euler check', expression: 'V-E+F-C = 195-390+223-28 = 0' },
  { id: 'formula-148', topic: 'duoprisms', label: '13-17 duoprism Euler check', expression: 'V-E+F-C = 221-442+251-30 = 0' },
  { id: 'formula-149', topic: 'duoprisms', label: '13-19 duoprism Euler check', expression: 'V-E+F-C = 247-494+279-32 = 0' },
  { id: 'formula-150', topic: 'duoprisms', label: '13-21 duoprism Euler check', expression: 'V-E+F-C = 273-546+307-34 = 0' },
  { id: 'formula-151', topic: 'duoprisms', label: '13-23 duoprism Euler check', expression: 'V-E+F-C = 299-598+335-36 = 0' },
  { id: 'formula-152', topic: 'duoprisms', label: '13-25 duoprism Euler check', expression: 'V-E+F-C = 325-650+363-38 = 0' },
  { id: 'formula-153', topic: 'duoprisms', label: '13-27 duoprism Euler check', expression: 'V-E+F-C = 351-702+391-40 = 0' },
  { id: 'formula-154', topic: 'duoprisms', label: '13-29 duoprism Euler check', expression: 'V-E+F-C = 377-754+419-42 = 0' },
  { id: 'formula-155', topic: 'duoprisms', label: '14-4 duoprism Euler check', expression: 'V-E+F-C = 56-112+74-18 = 0' },
  { id: 'formula-156', topic: 'duoprisms', label: '14-6 duoprism Euler check', expression: 'V-E+F-C = 84-168+104-20 = 0' },
  { id: 'formula-157', topic: 'duoprisms', label: '14-8 duoprism Euler check', expression: 'V-E+F-C = 112-224+134-22 = 0' },
  { id: 'formula-158', topic: 'duoprisms', label: '14-10 duoprism Euler check', expression: 'V-E+F-C = 140-280+164-24 = 0' },
  { id: 'formula-159', topic: 'duoprisms', label: '14-12 duoprism Euler check', expression: 'V-E+F-C = 168-336+194-26 = 0' },
  { id: 'formula-160', topic: 'duoprisms', label: '14-14 duoprism Euler check', expression: 'V-E+F-C = 196-392+224-28 = 0' },
  { id: 'formula-161', topic: 'duoprisms', label: '14-16 duoprism Euler check', expression: 'V-E+F-C = 224-448+254-30 = 0' },
  { id: 'formula-162', topic: 'duoprisms', label: '14-18 duoprism Euler check', expression: 'V-E+F-C = 252-504+284-32 = 0' },
  { id: 'formula-163', topic: 'duoprisms', label: '14-20 duoprism Euler check', expression: 'V-E+F-C = 280-560+314-34 = 0' },
  { id: 'formula-164', topic: 'duoprisms', label: '14-22 duoprism Euler check', expression: 'V-E+F-C = 308-616+344-36 = 0' },
  { id: 'formula-165', topic: 'duoprisms', label: '14-24 duoprism Euler check', expression: 'V-E+F-C = 336-672+374-38 = 0' },
  { id: 'formula-166', topic: 'duoprisms', label: '14-26 duoprism Euler check', expression: 'V-E+F-C = 364-728+404-40 = 0' },
  { id: 'formula-167', topic: 'duoprisms', label: '14-28 duoprism Euler check', expression: 'V-E+F-C = 392-784+434-42 = 0' },
  { id: 'formula-168', topic: 'duoprisms', label: '14-30 duoprism Euler check', expression: 'V-E+F-C = 420-840+464-44 = 0' },
  { id: 'formula-169', topic: 'duoprisms', label: '15-3 duoprism Euler check', expression: 'V-E+F-C = 45-90+63-18 = 0' },
  { id: 'formula-170', topic: 'duoprisms', label: '15-5 duoprism Euler check', expression: 'V-E+F-C = 75-150+95-20 = 0' },
  { id: 'formula-171', topic: 'duoprisms', label: '15-7 duoprism Euler check', expression: 'V-E+F-C = 105-210+127-22 = 0' },
  { id: 'formula-172', topic: 'duoprisms', label: '15-9 duoprism Euler check', expression: 'V-E+F-C = 135-270+159-24 = 0' },
  { id: 'formula-173', topic: 'duoprisms', label: '15-11 duoprism Euler check', expression: 'V-E+F-C = 165-330+191-26 = 0' },
  { id: 'formula-174', topic: 'duoprisms', label: '15-13 duoprism Euler check', expression: 'V-E+F-C = 195-390+223-28 = 0' },
  { id: 'formula-175', topic: 'duoprisms', label: '15-15 duoprism Euler check', expression: 'V-E+F-C = 225-450+255-30 = 0' },
  { id: 'formula-176', topic: 'duoprisms', label: '15-17 duoprism Euler check', expression: 'V-E+F-C = 255-510+287-32 = 0' },
  { id: 'formula-177', topic: 'duoprisms', label: '15-19 duoprism Euler check', expression: 'V-E+F-C = 285-570+319-34 = 0' },
  { id: 'formula-178', topic: 'duoprisms', label: '15-21 duoprism Euler check', expression: 'V-E+F-C = 315-630+351-36 = 0' },
  { id: 'formula-179', topic: 'duoprisms', label: '15-23 duoprism Euler check', expression: 'V-E+F-C = 345-690+383-38 = 0' },
  { id: 'formula-180', topic: 'duoprisms', label: '15-25 duoprism Euler check', expression: 'V-E+F-C = 375-750+415-40 = 0' },
  { id: 'formula-181', topic: 'duoprisms', label: '15-27 duoprism Euler check', expression: 'V-E+F-C = 405-810+447-42 = 0' },
  { id: 'formula-182', topic: 'duoprisms', label: '15-29 duoprism Euler check', expression: 'V-E+F-C = 435-870+479-44 = 0' },
  { id: 'formula-183', topic: 'duoprisms', label: '16-4 duoprism Euler check', expression: 'V-E+F-C = 64-128+84-20 = 0' },
  { id: 'formula-184', topic: 'duoprisms', label: '16-6 duoprism Euler check', expression: 'V-E+F-C = 96-192+118-22 = 0' },
  { id: 'formula-185', topic: 'duoprisms', label: '16-8 duoprism Euler check', expression: 'V-E+F-C = 128-256+152-24 = 0' },
  { id: 'formula-186', topic: 'duoprisms', label: '16-10 duoprism Euler check', expression: 'V-E+F-C = 160-320+186-26 = 0' },
  { id: 'formula-187', topic: 'duoprisms', label: '16-12 duoprism Euler check', expression: 'V-E+F-C = 192-384+220-28 = 0' },
  { id: 'formula-188', topic: 'duoprisms', label: '16-14 duoprism Euler check', expression: 'V-E+F-C = 224-448+254-30 = 0' },
  { id: 'formula-189', topic: 'duoprisms', label: '16-16 duoprism Euler check', expression: 'V-E+F-C = 256-512+288-32 = 0' },
  { id: 'formula-190', topic: 'duoprisms', label: '16-18 duoprism Euler check', expression: 'V-E+F-C = 288-576+322-34 = 0' },
  { id: 'formula-191', topic: 'duoprisms', label: '16-20 duoprism Euler check', expression: 'V-E+F-C = 320-640+356-36 = 0' },
  { id: 'formula-192', topic: 'duoprisms', label: '16-22 duoprism Euler check', expression: 'V-E+F-C = 352-704+390-38 = 0' },
  { id: 'formula-193', topic: 'duoprisms', label: '16-24 duoprism Euler check', expression: 'V-E+F-C = 384-768+424-40 = 0' },
  { id: 'formula-194', topic: 'duoprisms', label: '16-26 duoprism Euler check', expression: 'V-E+F-C = 416-832+458-42 = 0' },
  { id: 'formula-195', topic: 'duoprisms', label: '16-28 duoprism Euler check', expression: 'V-E+F-C = 448-896+492-44 = 0' },
  { id: 'formula-196', topic: 'duoprisms', label: '16-30 duoprism Euler check', expression: 'V-E+F-C = 480-960+526-46 = 0' },
  { id: 'formula-197', topic: 'duoprisms', label: '17-3 duoprism Euler check', expression: 'V-E+F-C = 51-102+71-20 = 0' },
  { id: 'formula-198', topic: 'duoprisms', label: '17-5 duoprism Euler check', expression: 'V-E+F-C = 85-170+107-22 = 0' },
  { id: 'formula-199', topic: 'duoprisms', label: '17-7 duoprism Euler check', expression: 'V-E+F-C = 119-238+143-24 = 0' },
  { id: 'formula-200', topic: 'duoprisms', label: '17-9 duoprism Euler check', expression: 'V-E+F-C = 153-306+179-26 = 0' },
  { id: 'formula-201', topic: 'duoprisms', label: '17-11 duoprism Euler check', expression: 'V-E+F-C = 187-374+215-28 = 0' },
  { id: 'formula-202', topic: 'duoprisms', label: '17-13 duoprism Euler check', expression: 'V-E+F-C = 221-442+251-30 = 0' },
  { id: 'formula-203', topic: 'duoprisms', label: '17-15 duoprism Euler check', expression: 'V-E+F-C = 255-510+287-32 = 0' },
  { id: 'formula-204', topic: 'duoprisms', label: '17-17 duoprism Euler check', expression: 'V-E+F-C = 289-578+323-34 = 0' },
  { id: 'formula-205', topic: 'duoprisms', label: '17-19 duoprism Euler check', expression: 'V-E+F-C = 323-646+359-36 = 0' },
  { id: 'formula-206', topic: 'duoprisms', label: '17-21 duoprism Euler check', expression: 'V-E+F-C = 357-714+395-38 = 0' },
  { id: 'formula-207', topic: 'duoprisms', label: '17-23 duoprism Euler check', expression: 'V-E+F-C = 391-782+431-40 = 0' },
  { id: 'formula-208', topic: 'duoprisms', label: '17-25 duoprism Euler check', expression: 'V-E+F-C = 425-850+467-42 = 0' },
  { id: 'formula-209', topic: 'duoprisms', label: '17-27 duoprism Euler check', expression: 'V-E+F-C = 459-918+503-44 = 0' },
  { id: 'formula-210', topic: 'duoprisms', label: '17-29 duoprism Euler check', expression: 'V-E+F-C = 493-986+539-46 = 0' },
  { id: 'formula-211', topic: 'duoprisms', label: '18-4 duoprism Euler check', expression: 'V-E+F-C = 72-144+94-22 = 0' },
  { id: 'formula-212', topic: 'duoprisms', label: '18-6 duoprism Euler check', expression: 'V-E+F-C = 108-216+132-24 = 0' },
  { id: 'formula-213', topic: 'duoprisms', label: '18-8 duoprism Euler check', expression: 'V-E+F-C = 144-288+170-26 = 0' },
  { id: 'formula-214', topic: 'duoprisms', label: '18-10 duoprism Euler check', expression: 'V-E+F-C = 180-360+208-28 = 0' },
  { id: 'formula-215', topic: 'duoprisms', label: '18-12 duoprism Euler check', expression: 'V-E+F-C = 216-432+246-30 = 0' },
  { id: 'formula-216', topic: 'duoprisms', label: '18-14 duoprism Euler check', expression: 'V-E+F-C = 252-504+284-32 = 0' },
  { id: 'formula-217', topic: 'duoprisms', label: '18-16 duoprism Euler check', expression: 'V-E+F-C = 288-576+322-34 = 0' },
  { id: 'formula-218', topic: 'duoprisms', label: '18-18 duoprism Euler check', expression: 'V-E+F-C = 324-648+360-36 = 0' },
  { id: 'formula-219', topic: 'duoprisms', label: '18-20 duoprism Euler check', expression: 'V-E+F-C = 360-720+398-38 = 0' },
  { id: 'formula-220', topic: 'duoprisms', label: '18-22 duoprism Euler check', expression: 'V-E+F-C = 396-792+436-40 = 0' },
  { id: 'formula-221', topic: 'duoprisms', label: '18-24 duoprism Euler check', expression: 'V-E+F-C = 432-864+474-42 = 0' },
  { id: 'formula-222', topic: 'duoprisms', label: '18-26 duoprism Euler check', expression: 'V-E+F-C = 468-936+512-44 = 0' },
  { id: 'formula-223', topic: 'duoprisms', label: '18-28 duoprism Euler check', expression: 'V-E+F-C = 504-1008+550-46 = 0' },
  { id: 'formula-224', topic: 'duoprisms', label: '18-30 duoprism Euler check', expression: 'V-E+F-C = 540-1080+588-48 = 0' },
  { id: 'formula-225', topic: 'duoprisms', label: '19-3 duoprism Euler check', expression: 'V-E+F-C = 57-114+79-22 = 0' },
  { id: 'formula-226', topic: 'duoprisms', label: '19-5 duoprism Euler check', expression: 'V-E+F-C = 95-190+119-24 = 0' },
  { id: 'formula-227', topic: 'duoprisms', label: '19-7 duoprism Euler check', expression: 'V-E+F-C = 133-266+159-26 = 0' },
  { id: 'formula-228', topic: 'duoprisms', label: '19-9 duoprism Euler check', expression: 'V-E+F-C = 171-342+199-28 = 0' },
  { id: 'formula-229', topic: 'duoprisms', label: '19-11 duoprism Euler check', expression: 'V-E+F-C = 209-418+239-30 = 0' },
  { id: 'formula-230', topic: 'duoprisms', label: '19-13 duoprism Euler check', expression: 'V-E+F-C = 247-494+279-32 = 0' },
  { id: 'formula-231', topic: 'duoprisms', label: '19-15 duoprism Euler check', expression: 'V-E+F-C = 285-570+319-34 = 0' },
  { id: 'formula-232', topic: 'duoprisms', label: '19-17 duoprism Euler check', expression: 'V-E+F-C = 323-646+359-36 = 0' },
  { id: 'formula-233', topic: 'duoprisms', label: '19-19 duoprism Euler check', expression: 'V-E+F-C = 361-722+399-38 = 0' },
  { id: 'formula-234', topic: 'duoprisms', label: '19-21 duoprism Euler check', expression: 'V-E+F-C = 399-798+439-40 = 0' },
  { id: 'formula-235', topic: 'duoprisms', label: '19-23 duoprism Euler check', expression: 'V-E+F-C = 437-874+479-42 = 0' },
  { id: 'formula-236', topic: 'duoprisms', label: '19-25 duoprism Euler check', expression: 'V-E+F-C = 475-950+519-44 = 0' },
  { id: 'formula-237', topic: 'duoprisms', label: '19-27 duoprism Euler check', expression: 'V-E+F-C = 513-1026+559-46 = 0' },
  { id: 'formula-238', topic: 'duoprisms', label: '19-29 duoprism Euler check', expression: 'V-E+F-C = 551-1102+599-48 = 0' },
  { id: 'formula-239', topic: 'duoprisms', label: '20-4 duoprism Euler check', expression: 'V-E+F-C = 80-160+104-24 = 0' },
  { id: 'formula-240', topic: 'duoprisms', label: '20-6 duoprism Euler check', expression: 'V-E+F-C = 120-240+146-26 = 0' },
  { id: 'formula-241', topic: 'duoprisms', label: '20-8 duoprism Euler check', expression: 'V-E+F-C = 160-320+188-28 = 0' },
  { id: 'formula-242', topic: 'duoprisms', label: '20-10 duoprism Euler check', expression: 'V-E+F-C = 200-400+230-30 = 0' },
  { id: 'formula-243', topic: 'duoprisms', label: '20-12 duoprism Euler check', expression: 'V-E+F-C = 240-480+272-32 = 0' },
  { id: 'formula-244', topic: 'duoprisms', label: '20-14 duoprism Euler check', expression: 'V-E+F-C = 280-560+314-34 = 0' },
  { id: 'formula-245', topic: 'duoprisms', label: '20-16 duoprism Euler check', expression: 'V-E+F-C = 320-640+356-36 = 0' },
  { id: 'formula-246', topic: 'duoprisms', label: '20-18 duoprism Euler check', expression: 'V-E+F-C = 360-720+398-38 = 0' },
  { id: 'formula-247', topic: 'duoprisms', label: '20-20 duoprism Euler check', expression: 'V-E+F-C = 400-800+440-40 = 0' },
  { id: 'formula-248', topic: 'duoprisms', label: '20-22 duoprism Euler check', expression: 'V-E+F-C = 440-880+482-42 = 0' },
  { id: 'formula-249', topic: 'duoprisms', label: '20-24 duoprism Euler check', expression: 'V-E+F-C = 480-960+524-44 = 0' },
  { id: 'formula-250', topic: 'duoprisms', label: '20-26 duoprism Euler check', expression: 'V-E+F-C = 520-1040+566-46 = 0' },
  { id: 'formula-251', topic: 'duoprisms', label: '20-28 duoprism Euler check', expression: 'V-E+F-C = 560-1120+608-48 = 0' },
  { id: 'formula-252', topic: 'duoprisms', label: '20-30 duoprism Euler check', expression: 'V-E+F-C = 600-1200+650-50 = 0' },
  { id: 'formula-253', topic: 'duoprisms', label: '21-3 duoprism Euler check', expression: 'V-E+F-C = 63-126+87-24 = 0' },
  { id: 'formula-254', topic: 'duoprisms', label: '21-5 duoprism Euler check', expression: 'V-E+F-C = 105-210+131-26 = 0' },
  { id: 'formula-255', topic: 'duoprisms', label: '21-7 duoprism Euler check', expression: 'V-E+F-C = 147-294+175-28 = 0' },
  { id: 'formula-256', topic: 'duoprisms', label: '21-9 duoprism Euler check', expression: 'V-E+F-C = 189-378+219-30 = 0' },
  { id: 'formula-257', topic: 'duoprisms', label: '21-11 duoprism Euler check', expression: 'V-E+F-C = 231-462+263-32 = 0' },
  { id: 'formula-258', topic: 'duoprisms', label: '21-13 duoprism Euler check', expression: 'V-E+F-C = 273-546+307-34 = 0' },
  { id: 'formula-259', topic: 'duoprisms', label: '21-15 duoprism Euler check', expression: 'V-E+F-C = 315-630+351-36 = 0' },
  { id: 'formula-260', topic: 'duoprisms', label: '21-17 duoprism Euler check', expression: 'V-E+F-C = 357-714+395-38 = 0' },
  { id: 'formula-261', topic: 'duoprisms', label: '21-19 duoprism Euler check', expression: 'V-E+F-C = 399-798+439-40 = 0' },
  { id: 'formula-262', topic: 'duoprisms', label: '21-21 duoprism Euler check', expression: 'V-E+F-C = 441-882+483-42 = 0' },
  { id: 'formula-263', topic: 'duoprisms', label: '21-23 duoprism Euler check', expression: 'V-E+F-C = 483-966+527-44 = 0' },
  { id: 'formula-264', topic: 'duoprisms', label: '21-25 duoprism Euler check', expression: 'V-E+F-C = 525-1050+571-46 = 0' },
  { id: 'formula-265', topic: 'duoprisms', label: '21-27 duoprism Euler check', expression: 'V-E+F-C = 567-1134+615-48 = 0' },
  { id: 'formula-266', topic: 'duoprisms', label: '21-29 duoprism Euler check', expression: 'V-E+F-C = 609-1218+659-50 = 0' },
  { id: 'formula-267', topic: 'duoprisms', label: '22-4 duoprism Euler check', expression: 'V-E+F-C = 88-176+114-26 = 0' },
  { id: 'formula-268', topic: 'duoprisms', label: '22-6 duoprism Euler check', expression: 'V-E+F-C = 132-264+160-28 = 0' },
  { id: 'formula-269', topic: 'duoprisms', label: '22-8 duoprism Euler check', expression: 'V-E+F-C = 176-352+206-30 = 0' },
  { id: 'formula-270', topic: 'duoprisms', label: '22-10 duoprism Euler check', expression: 'V-E+F-C = 220-440+252-32 = 0' },
  { id: 'formula-271', topic: 'duoprisms', label: '22-12 duoprism Euler check', expression: 'V-E+F-C = 264-528+298-34 = 0' },
  { id: 'formula-272', topic: 'duoprisms', label: '22-14 duoprism Euler check', expression: 'V-E+F-C = 308-616+344-36 = 0' },
  { id: 'formula-273', topic: 'duoprisms', label: '22-16 duoprism Euler check', expression: 'V-E+F-C = 352-704+390-38 = 0' },
  { id: 'formula-274', topic: 'duoprisms', label: '22-18 duoprism Euler check', expression: 'V-E+F-C = 396-792+436-40 = 0' },
  { id: 'formula-275', topic: 'duoprisms', label: '22-20 duoprism Euler check', expression: 'V-E+F-C = 440-880+482-42 = 0' },
  { id: 'formula-276', topic: 'duoprisms', label: '22-22 duoprism Euler check', expression: 'V-E+F-C = 484-968+528-44 = 0' },
  { id: 'formula-277', topic: 'duoprisms', label: '22-24 duoprism Euler check', expression: 'V-E+F-C = 528-1056+574-46 = 0' },
  { id: 'formula-278', topic: 'duoprisms', label: '22-26 duoprism Euler check', expression: 'V-E+F-C = 572-1144+620-48 = 0' },
  { id: 'formula-279', topic: 'duoprisms', label: '22-28 duoprism Euler check', expression: 'V-E+F-C = 616-1232+666-50 = 0' },
  { id: 'formula-280', topic: 'duoprisms', label: '22-30 duoprism Euler check', expression: 'V-E+F-C = 660-1320+712-52 = 0' },
  { id: 'formula-281', topic: 'duoprisms', label: '23-3 duoprism Euler check', expression: 'V-E+F-C = 69-138+95-26 = 0' },
  { id: 'formula-282', topic: 'duoprisms', label: '23-5 duoprism Euler check', expression: 'V-E+F-C = 115-230+143-28 = 0' },
  { id: 'formula-283', topic: 'duoprisms', label: '23-7 duoprism Euler check', expression: 'V-E+F-C = 161-322+191-30 = 0' },
  { id: 'formula-284', topic: 'duoprisms', label: '23-9 duoprism Euler check', expression: 'V-E+F-C = 207-414+239-32 = 0' },
  { id: 'formula-285', topic: 'duoprisms', label: '23-11 duoprism Euler check', expression: 'V-E+F-C = 253-506+287-34 = 0' },
  { id: 'formula-286', topic: 'duoprisms', label: '23-13 duoprism Euler check', expression: 'V-E+F-C = 299-598+335-36 = 0' },
  { id: 'formula-287', topic: 'duoprisms', label: '23-15 duoprism Euler check', expression: 'V-E+F-C = 345-690+383-38 = 0' },
  { id: 'formula-288', topic: 'duoprisms', label: '23-17 duoprism Euler check', expression: 'V-E+F-C = 391-782+431-40 = 0' },
  { id: 'formula-289', topic: 'duoprisms', label: '23-19 duoprism Euler check', expression: 'V-E+F-C = 437-874+479-42 = 0' },
  { id: 'formula-290', topic: 'duoprisms', label: '23-21 duoprism Euler check', expression: 'V-E+F-C = 483-966+527-44 = 0' },
  { id: 'formula-291', topic: 'duoprisms', label: '23-23 duoprism Euler check', expression: 'V-E+F-C = 529-1058+575-46 = 0' },
  { id: 'formula-292', topic: 'duoprisms', label: '23-25 duoprism Euler check', expression: 'V-E+F-C = 575-1150+623-48 = 0' },
  { id: 'formula-293', topic: 'duoprisms', label: '23-27 duoprism Euler check', expression: 'V-E+F-C = 621-1242+671-50 = 0' },
  { id: 'formula-294', topic: 'duoprisms', label: '23-29 duoprism Euler check', expression: 'V-E+F-C = 667-1334+719-52 = 0' },
  { id: 'formula-295', topic: 'duoprisms', label: '24-4 duoprism Euler check', expression: 'V-E+F-C = 96-192+124-28 = 0' },
  { id: 'formula-296', topic: 'duoprisms', label: '24-6 duoprism Euler check', expression: 'V-E+F-C = 144-288+174-30 = 0' },
  { id: 'formula-297', topic: 'duoprisms', label: '24-8 duoprism Euler check', expression: 'V-E+F-C = 192-384+224-32 = 0' },
  { id: 'formula-298', topic: 'duoprisms', label: '24-10 duoprism Euler check', expression: 'V-E+F-C = 240-480+274-34 = 0' },
  { id: 'formula-299', topic: 'duoprisms', label: '24-12 duoprism Euler check', expression: 'V-E+F-C = 288-576+324-36 = 0' },
  { id: 'formula-300', topic: 'duoprisms', label: '24-14 duoprism Euler check', expression: 'V-E+F-C = 336-672+374-38 = 0' },
  { id: 'formula-301', topic: 'duoprisms', label: '24-16 duoprism Euler check', expression: 'V-E+F-C = 384-768+424-40 = 0' },
  { id: 'formula-302', topic: 'duoprisms', label: '24-18 duoprism Euler check', expression: 'V-E+F-C = 432-864+474-42 = 0' },
  { id: 'formula-303', topic: 'duoprisms', label: '24-20 duoprism Euler check', expression: 'V-E+F-C = 480-960+524-44 = 0' },
  { id: 'formula-304', topic: 'duoprisms', label: '24-22 duoprism Euler check', expression: 'V-E+F-C = 528-1056+574-46 = 0' },
  { id: 'formula-305', topic: 'duoprisms', label: '24-24 duoprism Euler check', expression: 'V-E+F-C = 576-1152+624-48 = 0' },
  { id: 'formula-306', topic: 'duoprisms', label: '24-26 duoprism Euler check', expression: 'V-E+F-C = 624-1248+674-50 = 0' },
  { id: 'formula-307', topic: 'duoprisms', label: '24-28 duoprism Euler check', expression: 'V-E+F-C = 672-1344+724-52 = 0' },
  { id: 'formula-308', topic: 'duoprisms', label: '24-30 duoprism Euler check', expression: 'V-E+F-C = 720-1440+774-54 = 0' },
  { id: 'formula-309', topic: 'duoprisms', label: '25-3 duoprism Euler check', expression: 'V-E+F-C = 75-150+103-28 = 0' },
  { id: 'formula-310', topic: 'duoprisms', label: '25-5 duoprism Euler check', expression: 'V-E+F-C = 125-250+155-30 = 0' },
  { id: 'formula-311', topic: 'duoprisms', label: '25-7 duoprism Euler check', expression: 'V-E+F-C = 175-350+207-32 = 0' },
  { id: 'formula-312', topic: 'duoprisms', label: '25-9 duoprism Euler check', expression: 'V-E+F-C = 225-450+259-34 = 0' },
  { id: 'formula-313', topic: 'duoprisms', label: '25-11 duoprism Euler check', expression: 'V-E+F-C = 275-550+311-36 = 0' },
  { id: 'formula-314', topic: 'duoprisms', label: '25-13 duoprism Euler check', expression: 'V-E+F-C = 325-650+363-38 = 0' },
  { id: 'formula-315', topic: 'duoprisms', label: '25-15 duoprism Euler check', expression: 'V-E+F-C = 375-750+415-40 = 0' },
  { id: 'formula-316', topic: 'duoprisms', label: '25-17 duoprism Euler check', expression: 'V-E+F-C = 425-850+467-42 = 0' },
  { id: 'formula-317', topic: 'duoprisms', label: '25-19 duoprism Euler check', expression: 'V-E+F-C = 475-950+519-44 = 0' },
  { id: 'formula-318', topic: 'duoprisms', label: '25-21 duoprism Euler check', expression: 'V-E+F-C = 525-1050+571-46 = 0' },
  { id: 'formula-319', topic: 'duoprisms', label: '25-23 duoprism Euler check', expression: 'V-E+F-C = 575-1150+623-48 = 0' },
  { id: 'formula-320', topic: 'duoprisms', label: '25-25 duoprism Euler check', expression: 'V-E+F-C = 625-1250+675-50 = 0' },
  { id: 'formula-321', topic: 'duoprisms', label: '25-27 duoprism Euler check', expression: 'V-E+F-C = 675-1350+727-52 = 0' },
  { id: 'formula-322', topic: 'duoprisms', label: '25-29 duoprism Euler check', expression: 'V-E+F-C = 725-1450+779-54 = 0' },
  { id: 'formula-323', topic: 'duoprisms', label: '26-4 duoprism Euler check', expression: 'V-E+F-C = 104-208+134-30 = 0' },
  { id: 'formula-324', topic: 'duoprisms', label: '26-6 duoprism Euler check', expression: 'V-E+F-C = 156-312+188-32 = 0' },
  { id: 'formula-325', topic: 'duoprisms', label: '26-8 duoprism Euler check', expression: 'V-E+F-C = 208-416+242-34 = 0' },
  { id: 'formula-326', topic: 'duoprisms', label: '26-10 duoprism Euler check', expression: 'V-E+F-C = 260-520+296-36 = 0' },
  { id: 'formula-327', topic: 'duoprisms', label: '26-12 duoprism Euler check', expression: 'V-E+F-C = 312-624+350-38 = 0' },
  { id: 'formula-328', topic: 'duoprisms', label: '26-14 duoprism Euler check', expression: 'V-E+F-C = 364-728+404-40 = 0' },
  { id: 'formula-329', topic: 'duoprisms', label: '26-16 duoprism Euler check', expression: 'V-E+F-C = 416-832+458-42 = 0' },
  { id: 'formula-330', topic: 'duoprisms', label: '26-18 duoprism Euler check', expression: 'V-E+F-C = 468-936+512-44 = 0' },
  { id: 'formula-331', topic: 'duoprisms', label: '26-20 duoprism Euler check', expression: 'V-E+F-C = 520-1040+566-46 = 0' },
  { id: 'formula-332', topic: 'duoprisms', label: '26-22 duoprism Euler check', expression: 'V-E+F-C = 572-1144+620-48 = 0' },
  { id: 'formula-333', topic: 'duoprisms', label: '26-24 duoprism Euler check', expression: 'V-E+F-C = 624-1248+674-50 = 0' },
  { id: 'formula-334', topic: 'duoprisms', label: '26-26 duoprism Euler check', expression: 'V-E+F-C = 676-1352+728-52 = 0' },
  { id: 'formula-335', topic: 'duoprisms', label: '26-28 duoprism Euler check', expression: 'V-E+F-C = 728-1456+782-54 = 0' },
  { id: 'formula-336', topic: 'duoprisms', label: '26-30 duoprism Euler check', expression: 'V-E+F-C = 780-1560+836-56 = 0' },
  { id: 'formula-337', topic: 'duoprisms', label: '27-3 duoprism Euler check', expression: 'V-E+F-C = 81-162+111-30 = 0' },
  { id: 'formula-338', topic: 'duoprisms', label: '27-5 duoprism Euler check', expression: 'V-E+F-C = 135-270+167-32 = 0' },
  { id: 'formula-339', topic: 'duoprisms', label: '27-7 duoprism Euler check', expression: 'V-E+F-C = 189-378+223-34 = 0' },
  { id: 'formula-340', topic: 'duoprisms', label: '27-9 duoprism Euler check', expression: 'V-E+F-C = 243-486+279-36 = 0' },
  { id: 'formula-341', topic: 'duoprisms', label: '27-11 duoprism Euler check', expression: 'V-E+F-C = 297-594+335-38 = 0' },
  { id: 'formula-342', topic: 'duoprisms', label: '27-13 duoprism Euler check', expression: 'V-E+F-C = 351-702+391-40 = 0' },
  { id: 'formula-343', topic: 'duoprisms', label: '27-15 duoprism Euler check', expression: 'V-E+F-C = 405-810+447-42 = 0' },
  { id: 'formula-344', topic: 'duoprisms', label: '27-17 duoprism Euler check', expression: 'V-E+F-C = 459-918+503-44 = 0' },
  { id: 'formula-345', topic: 'duoprisms', label: '27-19 duoprism Euler check', expression: 'V-E+F-C = 513-1026+559-46 = 0' },
  { id: 'formula-346', topic: 'duoprisms', label: '27-21 duoprism Euler check', expression: 'V-E+F-C = 567-1134+615-48 = 0' },
  { id: 'formula-347', topic: 'duoprisms', label: '27-23 duoprism Euler check', expression: 'V-E+F-C = 621-1242+671-50 = 0' },
  { id: 'formula-348', topic: 'duoprisms', label: '27-25 duoprism Euler check', expression: 'V-E+F-C = 675-1350+727-52 = 0' },
  { id: 'formula-349', topic: 'duoprisms', label: '27-27 duoprism Euler check', expression: 'V-E+F-C = 729-1458+783-54 = 0' },
  { id: 'formula-350', topic: 'duoprisms', label: '27-29 duoprism Euler check', expression: 'V-E+F-C = 783-1566+839-56 = 0' },
  { id: 'formula-351', topic: 'duoprisms', label: '28-4 duoprism Euler check', expression: 'V-E+F-C = 112-224+144-32 = 0' },
  { id: 'formula-352', topic: 'duoprisms', label: '28-6 duoprism Euler check', expression: 'V-E+F-C = 168-336+202-34 = 0' },
  { id: 'formula-353', topic: 'duoprisms', label: '28-8 duoprism Euler check', expression: 'V-E+F-C = 224-448+260-36 = 0' },
  { id: 'formula-354', topic: 'duoprisms', label: '28-10 duoprism Euler check', expression: 'V-E+F-C = 280-560+318-38 = 0' },
  { id: 'formula-355', topic: 'duoprisms', label: '28-12 duoprism Euler check', expression: 'V-E+F-C = 336-672+376-40 = 0' },
  { id: 'formula-356', topic: 'duoprisms', label: '28-14 duoprism Euler check', expression: 'V-E+F-C = 392-784+434-42 = 0' },
  { id: 'formula-357', topic: 'duoprisms', label: '28-16 duoprism Euler check', expression: 'V-E+F-C = 448-896+492-44 = 0' },
  { id: 'formula-358', topic: 'duoprisms', label: '28-18 duoprism Euler check', expression: 'V-E+F-C = 504-1008+550-46 = 0' },
  { id: 'formula-359', topic: 'duoprisms', label: '28-20 duoprism Euler check', expression: 'V-E+F-C = 560-1120+608-48 = 0' },
  { id: 'formula-360', topic: 'duoprisms', label: '28-22 duoprism Euler check', expression: 'V-E+F-C = 616-1232+666-50 = 0' },
  { id: 'formula-361', topic: 'duoprisms', label: '28-24 duoprism Euler check', expression: 'V-E+F-C = 672-1344+724-52 = 0' },
  { id: 'formula-362', topic: 'duoprisms', label: '28-26 duoprism Euler check', expression: 'V-E+F-C = 728-1456+782-54 = 0' },
  { id: 'formula-363', topic: 'duoprisms', label: '28-28 duoprism Euler check', expression: 'V-E+F-C = 784-1568+840-56 = 0' },
  { id: 'formula-364', topic: 'duoprisms', label: '28-30 duoprism Euler check', expression: 'V-E+F-C = 840-1680+898-58 = 0' },
  { id: 'formula-365', topic: 'duoprisms', label: '29-3 duoprism Euler check', expression: 'V-E+F-C = 87-174+119-32 = 0' },
  { id: 'formula-366', topic: 'duoprisms', label: '29-5 duoprism Euler check', expression: 'V-E+F-C = 145-290+179-34 = 0' },
  { id: 'formula-367', topic: 'duoprisms', label: '29-7 duoprism Euler check', expression: 'V-E+F-C = 203-406+239-36 = 0' },
  { id: 'formula-368', topic: 'duoprisms', label: '29-9 duoprism Euler check', expression: 'V-E+F-C = 261-522+299-38 = 0' },
  { id: 'formula-369', topic: 'duoprisms', label: '29-11 duoprism Euler check', expression: 'V-E+F-C = 319-638+359-40 = 0' },
  { id: 'formula-370', topic: 'duoprisms', label: '29-13 duoprism Euler check', expression: 'V-E+F-C = 377-754+419-42 = 0' },
  { id: 'formula-371', topic: 'duoprisms', label: '29-15 duoprism Euler check', expression: 'V-E+F-C = 435-870+479-44 = 0' },
  { id: 'formula-372', topic: 'duoprisms', label: '29-17 duoprism Euler check', expression: 'V-E+F-C = 493-986+539-46 = 0' },
  { id: 'formula-373', topic: 'duoprisms', label: '29-19 duoprism Euler check', expression: 'V-E+F-C = 551-1102+599-48 = 0' },
  { id: 'formula-374', topic: 'duoprisms', label: '29-21 duoprism Euler check', expression: 'V-E+F-C = 609-1218+659-50 = 0' },
  { id: 'formula-375', topic: 'duoprisms', label: '29-23 duoprism Euler check', expression: 'V-E+F-C = 667-1334+719-52 = 0' },
  { id: 'formula-376', topic: 'duoprisms', label: '29-25 duoprism Euler check', expression: 'V-E+F-C = 725-1450+779-54 = 0' },
  { id: 'formula-377', topic: 'duoprisms', label: '29-27 duoprism Euler check', expression: 'V-E+F-C = 783-1566+839-56 = 0' },
  { id: 'formula-378', topic: 'duoprisms', label: '29-29 duoprism Euler check', expression: 'V-E+F-C = 841-1682+899-58 = 0' },
  { id: 'formula-379', topic: 'duoprisms', label: '30-4 duoprism Euler check', expression: 'V-E+F-C = 120-240+154-34 = 0' },
  { id: 'formula-380', topic: 'duoprisms', label: '30-6 duoprism Euler check', expression: 'V-E+F-C = 180-360+216-36 = 0' },
  { id: 'formula-381', topic: 'duoprisms', label: '30-8 duoprism Euler check', expression: 'V-E+F-C = 240-480+278-38 = 0' },
  { id: 'formula-382', topic: 'duoprisms', label: '30-10 duoprism Euler check', expression: 'V-E+F-C = 300-600+340-40 = 0' },
  { id: 'formula-383', topic: 'duoprisms', label: '30-12 duoprism Euler check', expression: 'V-E+F-C = 360-720+402-42 = 0' },
  { id: 'formula-384', topic: 'duoprisms', label: '30-14 duoprism Euler check', expression: 'V-E+F-C = 420-840+464-44 = 0' },
  { id: 'formula-385', topic: 'duoprisms', label: '30-16 duoprism Euler check', expression: 'V-E+F-C = 480-960+526-46 = 0' },
  { id: 'formula-386', topic: 'duoprisms', label: '30-18 duoprism Euler check', expression: 'V-E+F-C = 540-1080+588-48 = 0' },
  { id: 'formula-387', topic: 'duoprisms', label: '30-20 duoprism Euler check', expression: 'V-E+F-C = 600-1200+650-50 = 0' },
  { id: 'formula-388', topic: 'duoprisms', label: '30-22 duoprism Euler check', expression: 'V-E+F-C = 660-1320+712-52 = 0' },
  { id: 'formula-389', topic: 'duoprisms', label: '30-24 duoprism Euler check', expression: 'V-E+F-C = 720-1440+774-54 = 0' },
  { id: 'formula-390', topic: 'duoprisms', label: '30-26 duoprism Euler check', expression: 'V-E+F-C = 780-1560+836-56 = 0' },
  { id: 'formula-391', topic: 'duoprisms', label: '30-28 duoprism Euler check', expression: 'V-E+F-C = 840-1680+898-58 = 0' },
  { id: 'formula-392', topic: 'duoprisms', label: '30-30 duoprism Euler check', expression: 'V-E+F-C = 900-1800+960-60 = 0' },
  { id: 'formula-393', topic: 'projection', label: 'scale d=2, w=-1.5', expression: 'd/(d-w) = 2/(2--1.5) = 0.571' },
  { id: 'formula-394', topic: 'projection', label: 'scale d=2, w=-1.2', expression: 'd/(d-w) = 2/(2--1.2) = 0.625' },
  { id: 'formula-395', topic: 'projection', label: 'scale d=2, w=-0.9', expression: 'd/(d-w) = 2/(2--0.9) = 0.690' },
  { id: 'formula-396', topic: 'projection', label: 'scale d=2, w=-0.6', expression: 'd/(d-w) = 2/(2--0.6) = 0.769' },
  { id: 'formula-397', topic: 'projection', label: 'scale d=2, w=-0.3', expression: 'd/(d-w) = 2/(2--0.3) = 0.870' },
  { id: 'formula-398', topic: 'projection', label: 'scale d=2, w=0.0', expression: 'd/(d-w) = 2/(2-0.0) = 1.000' },
  { id: 'formula-399', topic: 'projection', label: 'scale d=2, w=0.3', expression: 'd/(d-w) = 2/(2-0.3) = 1.176' },
  { id: 'formula-400', topic: 'projection', label: 'scale d=2, w=0.6', expression: 'd/(d-w) = 2/(2-0.6) = 1.429' },
  { id: 'formula-401', topic: 'projection', label: 'scale d=2, w=0.9', expression: 'd/(d-w) = 2/(2-0.9) = 1.818' },
  { id: 'formula-402', topic: 'projection', label: 'scale d=2, w=1.2', expression: 'd/(d-w) = 2/(2-1.2) = 2.500' },
  { id: 'formula-403', topic: 'projection', label: 'scale d=2, w=1.5', expression: 'd/(d-w) = 2/(2-1.5) = 4.000' },
  { id: 'formula-404', topic: 'projection', label: 'scale d=2.5, w=-1.5', expression: 'd/(d-w) = 2.5/(2.5--1.5) = 0.625' },
  { id: 'formula-405', topic: 'projection', label: 'scale d=2.5, w=-1.2', expression: 'd/(d-w) = 2.5/(2.5--1.2) = 0.676' },
  { id: 'formula-406', topic: 'projection', label: 'scale d=2.5, w=-0.9', expression: 'd/(d-w) = 2.5/(2.5--0.9) = 0.735' },
  { id: 'formula-407', topic: 'projection', label: 'scale d=2.5, w=-0.6', expression: 'd/(d-w) = 2.5/(2.5--0.6) = 0.806' },
  { id: 'formula-408', topic: 'projection', label: 'scale d=2.5, w=-0.3', expression: 'd/(d-w) = 2.5/(2.5--0.3) = 0.893' },
  { id: 'formula-409', topic: 'projection', label: 'scale d=2.5, w=0.0', expression: 'd/(d-w) = 2.5/(2.5-0.0) = 1.000' },
  { id: 'formula-410', topic: 'projection', label: 'scale d=2.5, w=0.3', expression: 'd/(d-w) = 2.5/(2.5-0.3) = 1.136' },
  { id: 'formula-411', topic: 'projection', label: 'scale d=2.5, w=0.6', expression: 'd/(d-w) = 2.5/(2.5-0.6) = 1.316' },
  { id: 'formula-412', topic: 'projection', label: 'scale d=2.5, w=0.9', expression: 'd/(d-w) = 2.5/(2.5-0.9) = 1.562' },
  { id: 'formula-413', topic: 'projection', label: 'scale d=2.5, w=1.2', expression: 'd/(d-w) = 2.5/(2.5-1.2) = 1.923' },
  { id: 'formula-414', topic: 'projection', label: 'scale d=2.5, w=1.5', expression: 'd/(d-w) = 2.5/(2.5-1.5) = 2.500' },
  { id: 'formula-415', topic: 'projection', label: 'scale d=3, w=-1.5', expression: 'd/(d-w) = 3/(3--1.5) = 0.667' },
  { id: 'formula-416', topic: 'projection', label: 'scale d=3, w=-1.2', expression: 'd/(d-w) = 3/(3--1.2) = 0.714' },
  { id: 'formula-417', topic: 'projection', label: 'scale d=3, w=-0.9', expression: 'd/(d-w) = 3/(3--0.9) = 0.769' },
  { id: 'formula-418', topic: 'projection', label: 'scale d=3, w=-0.6', expression: 'd/(d-w) = 3/(3--0.6) = 0.833' },
  { id: 'formula-419', topic: 'projection', label: 'scale d=3, w=-0.3', expression: 'd/(d-w) = 3/(3--0.3) = 0.909' },
  { id: 'formula-420', topic: 'projection', label: 'scale d=3, w=0.0', expression: 'd/(d-w) = 3/(3-0.0) = 1.000' },
  { id: 'formula-421', topic: 'projection', label: 'scale d=3, w=0.3', expression: 'd/(d-w) = 3/(3-0.3) = 1.111' },
  { id: 'formula-422', topic: 'projection', label: 'scale d=3, w=0.6', expression: 'd/(d-w) = 3/(3-0.6) = 1.250' },
  { id: 'formula-423', topic: 'projection', label: 'scale d=3, w=0.9', expression: 'd/(d-w) = 3/(3-0.9) = 1.429' },
  { id: 'formula-424', topic: 'projection', label: 'scale d=3, w=1.2', expression: 'd/(d-w) = 3/(3-1.2) = 1.667' },
  { id: 'formula-425', topic: 'projection', label: 'scale d=3, w=1.5', expression: 'd/(d-w) = 3/(3-1.5) = 2.000' },
  { id: 'formula-426', topic: 'projection', label: 'scale d=3.5, w=-1.5', expression: 'd/(d-w) = 3.5/(3.5--1.5) = 0.700' },
  { id: 'formula-427', topic: 'projection', label: 'scale d=3.5, w=-1.2', expression: 'd/(d-w) = 3.5/(3.5--1.2) = 0.745' },
  { id: 'formula-428', topic: 'projection', label: 'scale d=3.5, w=-0.9', expression: 'd/(d-w) = 3.5/(3.5--0.9) = 0.795' },
  { id: 'formula-429', topic: 'projection', label: 'scale d=3.5, w=-0.6', expression: 'd/(d-w) = 3.5/(3.5--0.6) = 0.854' },
  { id: 'formula-430', topic: 'projection', label: 'scale d=3.5, w=-0.3', expression: 'd/(d-w) = 3.5/(3.5--0.3) = 0.921' },
  { id: 'formula-431', topic: 'projection', label: 'scale d=3.5, w=0.0', expression: 'd/(d-w) = 3.5/(3.5-0.0) = 1.000' },
  { id: 'formula-432', topic: 'projection', label: 'scale d=3.5, w=0.3', expression: 'd/(d-w) = 3.5/(3.5-0.3) = 1.094' },
  { id: 'formula-433', topic: 'projection', label: 'scale d=3.5, w=0.6', expression: 'd/(d-w) = 3.5/(3.5-0.6) = 1.207' },
  { id: 'formula-434', topic: 'projection', label: 'scale d=3.5, w=0.9', expression: 'd/(d-w) = 3.5/(3.5-0.9) = 1.346' },
  { id: 'formula-435', topic: 'projection', label: 'scale d=3.5, w=1.2', expression: 'd/(d-w) = 3.5/(3.5-1.2) = 1.522' },
  { id: 'formula-436', topic: 'projection', label: 'scale d=3.5, w=1.5', expression: 'd/(d-w) = 3.5/(3.5-1.5) = 1.750' },
  { id: 'formula-437', topic: 'projection', label: 'scale d=4, w=-1.5', expression: 'd/(d-w) = 4/(4--1.5) = 0.727' },
  { id: 'formula-438', topic: 'projection', label: 'scale d=4, w=-1.2', expression: 'd/(d-w) = 4/(4--1.2) = 0.769' },
  { id: 'formula-439', topic: 'projection', label: 'scale d=4, w=-0.9', expression: 'd/(d-w) = 4/(4--0.9) = 0.816' },
  { id: 'formula-440', topic: 'projection', label: 'scale d=4, w=-0.6', expression: 'd/(d-w) = 4/(4--0.6) = 0.870' },
  { id: 'formula-441', topic: 'projection', label: 'scale d=4, w=-0.3', expression: 'd/(d-w) = 4/(4--0.3) = 0.930' },
  { id: 'formula-442', topic: 'projection', label: 'scale d=4, w=0.0', expression: 'd/(d-w) = 4/(4-0.0) = 1.000' },
  { id: 'formula-443', topic: 'projection', label: 'scale d=4, w=0.3', expression: 'd/(d-w) = 4/(4-0.3) = 1.081' },
  { id: 'formula-444', topic: 'projection', label: 'scale d=4, w=0.6', expression: 'd/(d-w) = 4/(4-0.6) = 1.176' },
  { id: 'formula-445', topic: 'projection', label: 'scale d=4, w=0.9', expression: 'd/(d-w) = 4/(4-0.9) = 1.290' },
  { id: 'formula-446', topic: 'projection', label: 'scale d=4, w=1.2', expression: 'd/(d-w) = 4/(4-1.2) = 1.429' },
  { id: 'formula-447', topic: 'projection', label: 'scale d=4, w=1.5', expression: 'd/(d-w) = 4/(4-1.5) = 1.600' },
  { id: 'formula-448', topic: 'projection', label: 'scale d=5, w=-1.5', expression: 'd/(d-w) = 5/(5--1.5) = 0.769' },
  { id: 'formula-449', topic: 'projection', label: 'scale d=5, w=-1.2', expression: 'd/(d-w) = 5/(5--1.2) = 0.806' },
  { id: 'formula-450', topic: 'projection', label: 'scale d=5, w=-0.9', expression: 'd/(d-w) = 5/(5--0.9) = 0.847' },
  { id: 'formula-451', topic: 'projection', label: 'scale d=5, w=-0.6', expression: 'd/(d-w) = 5/(5--0.6) = 0.893' },
  { id: 'formula-452', topic: 'projection', label: 'scale d=5, w=-0.3', expression: 'd/(d-w) = 5/(5--0.3) = 0.943' },
  { id: 'formula-453', topic: 'projection', label: 'scale d=5, w=0.0', expression: 'd/(d-w) = 5/(5-0.0) = 1.000' },
  { id: 'formula-454', topic: 'projection', label: 'scale d=5, w=0.3', expression: 'd/(d-w) = 5/(5-0.3) = 1.064' },
  { id: 'formula-455', topic: 'projection', label: 'scale d=5, w=0.6', expression: 'd/(d-w) = 5/(5-0.6) = 1.136' },
  { id: 'formula-456', topic: 'projection', label: 'scale d=5, w=0.9', expression: 'd/(d-w) = 5/(5-0.9) = 1.220' },
  { id: 'formula-457', topic: 'projection', label: 'scale d=5, w=1.2', expression: 'd/(d-w) = 5/(5-1.2) = 1.316' },
  { id: 'formula-458', topic: 'projection', label: 'scale d=5, w=1.5', expression: 'd/(d-w) = 5/(5-1.5) = 1.429' },
  { id: 'formula-459', topic: 'slicing', label: 'hypersphere R=1 at w=-0.8', expression: 'r = sqrt(1-0.64) = 0.600' },
  { id: 'formula-460', topic: 'slicing', label: 'hypersphere R=1 at w=-0.4', expression: 'r = sqrt(1-0.16) = 0.917' },
  { id: 'formula-461', topic: 'slicing', label: 'hypersphere R=1 at w=0.0', expression: 'r = sqrt(1-0.00) = 1.000' },
  { id: 'formula-462', topic: 'slicing', label: 'hypersphere R=1 at w=0.4', expression: 'r = sqrt(1-0.16) = 0.917' },
  { id: 'formula-463', topic: 'slicing', label: 'hypersphere R=1 at w=0.8', expression: 'r = sqrt(1-0.64) = 0.600' },
  { id: 'formula-464', topic: 'slicing', label: 'hypersphere R=2 at w=-1.6', expression: 'r = sqrt(4-2.56) = 1.200' },
  { id: 'formula-465', topic: 'slicing', label: 'hypersphere R=2 at w=-1.2', expression: 'r = sqrt(4-1.44) = 1.600' },
  { id: 'formula-466', topic: 'slicing', label: 'hypersphere R=2 at w=-0.8', expression: 'r = sqrt(4-0.64) = 1.833' },
  { id: 'formula-467', topic: 'slicing', label: 'hypersphere R=2 at w=-0.4', expression: 'r = sqrt(4-0.16) = 1.960' },
  { id: 'formula-468', topic: 'slicing', label: 'hypersphere R=2 at w=0.0', expression: 'r = sqrt(4-0.00) = 2.000' },
  { id: 'formula-469', topic: 'slicing', label: 'hypersphere R=2 at w=0.4', expression: 'r = sqrt(4-0.16) = 1.960' },
  { id: 'formula-470', topic: 'slicing', label: 'hypersphere R=2 at w=0.8', expression: 'r = sqrt(4-0.64) = 1.833' },
  { id: 'formula-471', topic: 'slicing', label: 'hypersphere R=2 at w=1.2', expression: 'r = sqrt(4-1.44) = 1.600' },
  { id: 'formula-472', topic: 'slicing', label: 'hypersphere R=2 at w=1.6', expression: 'r = sqrt(4-2.56) = 1.200' },
  { id: 'formula-473', topic: 'slicing', label: 'hypersphere R=3 at w=-2.0', expression: 'r = sqrt(9-4.00) = 2.236' },
  { id: 'formula-474', topic: 'slicing', label: 'hypersphere R=3 at w=-1.6', expression: 'r = sqrt(9-2.56) = 2.538' },
  { id: 'formula-475', topic: 'slicing', label: 'hypersphere R=3 at w=-1.2', expression: 'r = sqrt(9-1.44) = 2.750' },
  { id: 'formula-476', topic: 'slicing', label: 'hypersphere R=3 at w=-0.8', expression: 'r = sqrt(9-0.64) = 2.891' },
  { id: 'formula-477', topic: 'slicing', label: 'hypersphere R=3 at w=-0.4', expression: 'r = sqrt(9-0.16) = 2.973' },
  { id: 'formula-478', topic: 'slicing', label: 'hypersphere R=3 at w=0.0', expression: 'r = sqrt(9-0.00) = 3.000' },
  { id: 'formula-479', topic: 'slicing', label: 'hypersphere R=3 at w=0.4', expression: 'r = sqrt(9-0.16) = 2.973' },
  { id: 'formula-480', topic: 'slicing', label: 'hypersphere R=3 at w=0.8', expression: 'r = sqrt(9-0.64) = 2.891' },
  { id: 'formula-481', topic: 'slicing', label: 'hypersphere R=3 at w=1.2', expression: 'r = sqrt(9-1.44) = 2.750' },
  { id: 'formula-482', topic: 'slicing', label: 'hypersphere R=3 at w=1.6', expression: 'r = sqrt(9-2.56) = 2.538' },
  { id: 'formula-483', topic: 'slicing', label: 'hypersphere R=3 at w=2.0', expression: 'r = sqrt(9-4.00) = 2.236' },
];
WB.fourdData.lessons = LESSONS;
WB.fourdData.glossary = GLOSSARY;
WB.fourdData.history = HISTORY;
WB.fourdData.formulas = FORMULAS;
})();
