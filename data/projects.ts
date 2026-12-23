import type { ProjectPage } from "@/types/content";

/**
 * Content for the dedicated project calculator pages.
 * Worked-example figures are verified against the calculator in
 * data/projects.test.ts — if you edit an example, run `npm test`.
 */
export const PROJECTS: ProjectPage[] = [
  // ------------------------------------------------------------------ SLAB
  {
    slug: "concrete-slab",
    shape: "slab",
    keyword: "concrete slab calculator",
    metaTitle: "Concrete Slab Calculator: Cubic Yards & Bags for Patios",
    metaDescription:
      "Free concrete slab calculator for patios, shed pads and walkways. Enter length, width and thickness to get cubic yards, cubic meters and 40–80 lb bags.",
    h1: "Concrete Slab Calculator",
    breadcrumb: "Concrete Slab",
    lead:
      "Use this concrete slab calculator to work out how much concrete a rectangular slab needs — a patio, shed base, walkway or equipment pad — in cubic yards, cubic meters and premix bags.",
    about: [
      "A slab is a flat, rectangular pour whose thickness is small compared to its length and width. Patios, shed pads, sidewalks, garage floors and air-conditioner pads are all slabs as far as volume is concerned.",
      "Because slabs are wide and thin, the thickness has the biggest effect on accuracy. Half an inch of extra depth across a large patio adds up quickly, so it is worth measuring thickness at several points inside the forms rather than relying on the nominal size of the form boards.",
      "If your slab is not a rectangle, split it into rectangles, calculate each one, and add the results. For a round pad, use the circular slab option on the main calculator.",
    ],
    measurements: [
      {
        name: "Length",
        how: "Measure the inside of the forms along the longest side, in feet (or meters). Measure both long sides and use the larger figure if they differ.",
      },
      {
        name: "Width",
        how: "Measure the inside of the forms across the short side. Check both ends — forms are often slightly out of square.",
      },
      {
        name: "Thickness",
        how: "Measure from the compacted base to the top of the forms, in inches (or centimeters), at several spots. Use the average, or the deepest reading if the base is uneven.",
      },
    ],
    formula: "Volume (cu ft) = length (ft) × width (ft) × thickness (in) ÷ 12",
    formulaNotes: [
      "Convert thickness from inches to feet by dividing by 12 before multiplying.",
      "Divide cubic feet by 27 to get cubic yards, the unit ready-mix suppliers use in the US.",
      "In metric, multiply meters × meters × (centimeters ÷ 100) to get cubic meters.",
    ],
    examples: [
      {
        title: "10 ft × 10 ft shed pad, 4 in thick",
        description: "A small square pad with 10% extra added.",
        input: { unitSystem: "us", dimensions: { length: 10, width: 10, thickness: 4 }, quantity: 1, wastePercent: 10 },
        lines: [
          "Thickness: 4 in ÷ 12 = 0.333 ft",
          "Volume: 10 ft × 10 ft × 0.333 ft = 33.33 cu ft",
          "Cubic yards: 33.33 ÷ 27 = 1.23 cu yd",
          "With 10% extra: 33.33 × 1.10 = 36.67 cu ft (1.36 cu yd)",
          "80 lb bags (≈0.60 cu ft each): 36.67 ÷ 0.60 = 61.1 → 62 bags",
        ],
        expected: { cuFt: 33.33, cuYd: 1.23, cuFtWithWaste: 36.67, bags80: 62 },
      },
      {
        title: "12 ft × 16 ft patio, 4 in thick",
        description: "A typical backyard patio size, showing how fast bag counts grow.",
        input: { unitSystem: "us", dimensions: { length: 16, width: 12, thickness: 4 }, quantity: 1, wastePercent: 10 },
        lines: [
          "Volume: 16 ft × 12 ft × 0.333 ft = 64 cu ft",
          "Cubic yards: 64 ÷ 27 = 2.37 cu yd",
          "With 10% extra: 64 × 1.10 = 70.4 cu ft (2.61 cu yd)",
          "80 lb bags: 70.4 ÷ 0.60 = 117.3 → 118 bags",
        ],
        expected: { cuFt: 64, cuYd: 2.37, cuFtWithWaste: 70.4, bags80: 118 },
      },
      {
        title: "Metric: 3 m × 4 m slab, 10 cm thick",
        description: "The same method in metric units.",
        input: { unitSystem: "metric", dimensions: { length: 4, width: 3, thickness: 10 }, quantity: 1, wastePercent: 10 },
        lines: [
          "Thickness: 10 cm ÷ 100 = 0.10 m",
          "Volume: 4 m × 3 m × 0.10 m = 1.20 m³ (42.38 cu ft, 1.57 cu yd)",
          "With 10% extra: 1.20 × 1.10 = 1.32 m³ (46.62 cu ft)",
          "80 lb bags: 46.62 ÷ 0.60 = 77.7 → 78 bags",
        ],
        expected: { cuFt: 42.38, cuYd: 1.57, cuFtWithWaste: 46.62, bags80: 78 },
      },
    ],
    considerations: [
      {
        text: "Packaged concrete mix data sheets list 2 in (50 mm) as the minimum thickness for pouring. Your actual slab thickness should come from your plans, local requirements or a qualified professional, not from this calculator.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Manufacturer pouring instructions call for control joints about 1 in (25 mm) deep every 6 ft to 8 ft (1.8 m to 2.4 m) in a slab. This affects finishing, not the volume you order.",
        sourceId: "quikrete-1101",
      },
      {
        text: "The same instructions recommend a compacted sub-base and dampening the sub-grade before placing concrete. A soft or low spot in the base fills with concrete and raises the amount you need.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Large slabs often reach the point where ready-mix delivery is more practical than mixing bags by hand. See our guide to bags versus ready-mix for the trade-offs.",
      },
    ],
    mistakes: [
      "Entering thickness in feet instead of inches (4 instead of 0.33) — the result will be 12 times too large. The calculator flags thicknesses over 24 in.",
      "Using the nominal size of form lumber. A “2×4” board is about 3.5 in tall, not 4 in.",
      "Forgetting that the base is rarely perfectly flat. Low spots and over-excavation can add several percent.",
      "Calculating an L-shaped slab as one big rectangle instead of two smaller ones.",
      "Ordering exactly the calculated amount with no extra. Running short mid-pour can leave a cold joint.",
    ],
    faqs: [
      {
        question: "How many 80 lb bags of concrete do I need for a 10×10 slab?",
        answer:
          "At 4 in thick, a 10 ft × 10 ft slab is about 33.33 cu ft. Using a published yield of about 0.60 cu ft per 80 lb bag, that is 56 bags with no extra, or 62 bags with 10% extra. At 6 in thick it is 50 cu ft: 84 bags, or 92 with 10% extra.",
      },
      {
        question: "How thick should a concrete slab be?",
        answer:
          "That depends on what the slab will carry, your soil, climate and local code — it is a design decision this calculator does not make. Premix data sheets list 2 in as a minimum pour thickness. Check your plans, your building department or a qualified contractor.",
      },
      {
        question: "Does the calculator include the gravel base?",
        answer:
          "No. It calculates concrete only. If you need gravel for a base, calculate it separately using the base area and base depth.",
      },
      {
        question: "Should I round up to the nearest half or full yard?",
        answer:
          "Many people do, because running short is worse than having a little left over. Ask your supplier how they sell partial yards and whether small loads carry extra charges.",
      },
    ],
    related: ["concrete-footing", "concrete-steps", "concrete-wall"],
  },

  // --------------------------------------------------------------- FOOTING
  {
    slug: "concrete-footing",
    shape: "footing",
    keyword: "concrete footing calculator",
    metaTitle: "Concrete Footing Calculator: Continuous and Pad Footings",
    metaDescription:
      "Free concrete footing calculator for continuous (strip) and square pad footings. Enter length, width and depth to get cubic yards and premix bag counts.",
    h1: "Concrete Footing Calculator",
    breadcrumb: "Concrete Footing",
    lead:
      "Use this concrete footing calculator to estimate the concrete for continuous strip footings under walls, or for individual square pad footings under posts and piers.",
    about: [
      "A footing spreads a load into the soil. For estimating, footings come in two common forms: continuous (strip) footings that run under a wall, and isolated pad footings that sit under a post, pier or column.",
      "Both are rectangular blocks, so the volume formula is the same as a slab. The difference is in how you measure: continuous footings are long and narrow, with width and depth usually given in inches, while pad footings are often repeated many times, so the quantity field does most of the work.",
      "Footing trenches are dug in soil, not built with smooth forms, so they are often wider or deeper than planned in places. That is the main reason footings tend to need more extra than a formed slab.",
    ],
    measurements: [
      {
        name: "Length",
        how: "For a continuous footing, add up the total length of every run, measured along the centerline. For pad footings, enter the length of one pad and use the quantity field.",
      },
      {
        name: "Width",
        how: "Measure the actual trench or form width in inches (or centimeters) at several points. Trenches dug by machine are often wider than the bucket.",
      },
      {
        name: "Depth",
        how: "Measure the thickness of concrete that will be placed — from the bottom of the trench to the top of the footing — not the depth below grade.",
      },
    ],
    formula: "Volume (cu ft) = length (ft) × [width (in) ÷ 12] × [depth (in) ÷ 12]",
    formulaNotes: [
      "Convert both width and depth from inches to feet before multiplying.",
      "For several identical pad footings, calculate one and multiply by the number of pads.",
      "At corners of a continuous footing, measuring along the centerline avoids counting the corner block twice.",
    ],
    examples: [
      {
        title: "Continuous footing: 40 ft long, 16 in wide, 8 in deep",
        description: "A strip footing under a garden wall, with 10% extra.",
        input: { unitSystem: "us", dimensions: { length: 40, width: 16, depth: 8 }, quantity: 1, wastePercent: 10 },
        lines: [
          "Width: 16 in ÷ 12 = 1.333 ft; depth: 8 in ÷ 12 = 0.667 ft",
          "Volume: 40 ft × 1.333 ft × 0.667 ft = 35.56 cu ft",
          "Cubic yards: 35.56 ÷ 27 = 1.32 cu yd",
          "With 10% extra: 35.56 × 1.10 = 39.11 cu ft (1.45 cu yd)",
          "80 lb bags: 39.11 ÷ 0.60 = 65.2 → 66 bags",
        ],
        expected: { cuFt: 35.56, cuYd: 1.32, cuFtWithWaste: 39.11, bags80: 66 },
      },
      {
        title: "Four pad footings: 24 in × 24 in × 12 in each",
        description: "Square pads under deck posts. Length 2 ft, width 24 in, depth 12 in, quantity 4.",
        input: { unitSystem: "us", dimensions: { length: 2, width: 24, depth: 12 }, quantity: 4, wastePercent: 10 },
        lines: [
          "One pad: 2 ft × 2 ft × 1 ft = 4 cu ft",
          "Four pads: 4 × 4 = 16 cu ft (0.59 cu yd)",
          "With 10% extra: 16 × 1.10 = 17.6 cu ft",
          "80 lb bags: 17.6 ÷ 0.60 = 29.3 → 30 bags",
        ],
        expected: { cuFt: 16, cuYd: 0.59, cuFtWithWaste: 17.6, bags80: 30 },
      },
    ],
    considerations: [
      {
        text: "Footing size, depth and reinforcement are set by the loads, soil and local code, including frost depth where you live. The manufacturer's own instructions say to follow local building codes for footing specifications in load-bearing applications.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Packaged concrete mix is marketed for foundation walls and footings, but many footing pours are large enough that ready-mix is the more practical choice.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Trenches with crumbling sides or soft spots take more concrete than their nominal size. Measure the trench you actually dug.",
      },
    ],
    mistakes: [
      "Using depth below grade instead of the thickness of the footing itself.",
      "Adding up the outside dimensions of a rectangular footing layout, which double-counts the four corners.",
      "Forgetting the quantity field when pouring several identical pads.",
      "Measuring width at the top of a trench whose sides slope outward.",
    ],
    professionalNote:
      "Footings are structural. This page estimates volume only. Footing size, depth, reinforcement and frost protection must come from your plans, your local building department, or a qualified engineer or contractor.",
    faqs: [
      {
        question: "How do I calculate concrete for a footing around a building?",
        answer:
          "Add up the length of every footing run along its centerline, enter that as the length, then enter the footing width and depth. Measuring on the centerline prevents the corners from being counted twice.",
      },
      {
        question: "How much concrete is in a 2 ft × 2 ft × 1 ft footing?",
        answer:
          "Exactly 4 cu ft, or about 0.15 cu yd. With 10% extra that is 4.4 cu ft — eight 80 lb bags at about 0.60 cu ft per bag.",
      },
      {
        question: "Can I pour a footing and a wall at the same time?",
        answer:
          "Whether that is appropriate depends on your design and local practice. For volume, calculate the footing here and the wall on the wall calculator, then add the two totals.",
      },
      {
        question: "Why do footings need more extra than slabs?",
        answer:
          "Footings are often poured directly against soil, and dug trenches are rarely perfectly straight or uniform. Any over-dig fills with concrete.",
      },
    ],
    related: ["concrete-wall", "concrete-column", "concrete-slab"],
  },

  // ---------------------------------------------------------------- COLUMN
  {
    slug: "concrete-column",
    shape: "column",
    keyword: "concrete column calculator",
    metaTitle: "Concrete Column & Sonotube Calculator: Round Forms and Piers",
    metaDescription:
      "Free concrete column calculator for round columns, Sonotube tube forms and post holes. Enter diameter and height for cubic feet, cubic yards and bags.",
    h1: "Concrete Column and Sonotube Calculator",
    breadcrumb: "Concrete Column",
    lead:
      "Use this concrete column calculator to find the concrete volume for round columns, cardboard tube forms, piers and cylindrical post holes, for one piece or many.",
    about: [
      "Round columns are cylinders, so their volume depends on the square of the radius. That makes diameter the measurement to get right: going from a 10 in tube to a 12 in tube increases the volume by about 44%, not 20%.",
      "Cardboard tube forms (often called by the brand name Sonotube) are sold by inside diameter, which is the figure to use. For a plain drilled hole, measure the actual hole — augers and post-hole diggers often cut wider than their nominal size, and the hole may flare at the top.",
      "Deck and porch projects often use many identical piers. Calculate one and enter the count in the quantity field.",
    ],
    measurements: [
      {
        name: "Diameter",
        how: "Use the inside diameter of the tube form, in inches (or centimeters). For a hole, measure across the top and near the bottom and use the larger figure.",
      },
      {
        name: "Height",
        how: "Measure the full length that will be filled, in feet (or meters), including the part below grade and any part above grade.",
      },
    ],
    formula: "Volume (cu ft) = π × [diameter (in) ÷ 24]² × height (ft)",
    formulaNotes: [
      "Dividing the diameter in inches by 24 gives the radius in feet (÷ 2 for radius, ÷ 12 for feet).",
      "π (pi) is about 3.1416.",
      "If a pier has a flared or spread footing at the bottom, calculate that part separately with the footing calculator.",
    ],
    examples: [
      {
        title: "One 12 in tube, 4 ft tall",
        description: "A single column form with 10% extra.",
        input: { unitSystem: "us", dimensions: { diameter: 12, height: 4 }, quantity: 1, wastePercent: 10 },
        lines: [
          "Radius: 12 in ÷ 24 = 0.5 ft",
          "Volume: 3.1416 × 0.5² × 4 = 3.14 cu ft (0.12 cu yd)",
          "With 10% extra: 3.14 × 1.10 = 3.46 cu ft",
          "80 lb bags: 3.46 ÷ 0.60 = 5.8 → 6 bags",
        ],
        expected: { cuFt: 3.14, cuYd: 0.12, cuFtWithWaste: 3.46, bags80: 6 },
      },
      {
        title: "Eight 10 in tubes, 3 ft each",
        description: "Deck piers using the quantity field.",
        input: { unitSystem: "us", dimensions: { diameter: 10, height: 3 }, quantity: 8, wastePercent: 10 },
        lines: [
          "Radius: 10 in ÷ 24 = 0.417 ft",
          "One tube: 3.1416 × 0.417² × 3 = 1.64 cu ft",
          "Eight tubes: 1.64 × 8 = 13.09 cu ft (0.48 cu yd)",
          "With 10% extra: 13.09 × 1.10 = 14.40 cu ft",
          "80 lb bags: 14.40 ÷ 0.60 = 24.0 → 24 bags",
        ],
        expected: { cuFt: 13.09, cuYd: 0.48, cuFtWithWaste: 14.4, bags80: 24 },
      },
    ],
    considerations: [
      {
        text: "Manufacturer instructions for setting posts suggest a hole about three times the post's diameter, with hole depth about one-third of the post height, and say to follow local building codes for load-bearing footings.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Tall tube forms need bracing so they stay plumb while full of wet concrete. Bracing does not change the volume, but a form that bulges or splits does.",
      },
      {
        text: "Piers that support a deck or structure are structural elements; their size and depth are set by design and local code.",
      },
    ],
    mistakes: [
      "Entering the radius instead of the diameter — the result will be a quarter of the real volume.",
      "Using the nominal auger size for a hole that was dug wider.",
      "Measuring only the above-grade part of a column.",
      "Forgetting the bell or footing at the base of a pier.",
    ],
    professionalNote:
      "Columns and piers that carry structural loads must be designed to local code. Use this page for volume only, and confirm sizes with your plans, building department or a qualified professional.",
    faqs: [
      {
        question: "How many bags of concrete for a 12 inch Sonotube?",
        answer:
          "A 12 in tube holds about 0.785 cu ft per foot of height. A 4 ft tube is about 3.14 cu ft: six 80 lb bags with 10% extra, using a published yield of about 0.60 cu ft per bag.",
      },
      {
        question: "How many bags of concrete for a post hole?",
        answer:
          "Treat the hole as a column: enter its diameter and depth. Subtract the post's own volume if you want a tighter figure — the calculator includes the whole hole, which builds in a small margin.",
      },
      {
        question: "Why does a slightly bigger tube need so much more concrete?",
        answer:
          "Volume depends on the radius squared. A 12 in tube holds (12 ÷ 10)² = 1.44 times as much as a 10 in tube of the same height.",
      },
    ],
    related: ["concrete-footing", "concrete-slab", "concrete-wall"],
  },

  // ------------------------------------------------------------------ WALL
  {
    slug: "concrete-wall",
    shape: "wall",
    keyword: "concrete wall calculator",
    metaTitle: "Concrete Wall Calculator: Volume for Poured Walls",
    metaDescription:
      "Free concrete wall calculator: enter a poured wall's length, height and thickness to get cubic yards, cubic meters and bag counts, with worked examples.",
    h1: "Concrete Wall Calculator",
    breadcrumb: "Concrete Wall",
    lead:
      "Use this concrete wall calculator to estimate the concrete for a poured wall — a garden wall, a short knee wall or a foundation wall section — from its length, height and thickness.",
    about: [
      "A poured wall is a tall, thin rectangular block. The arithmetic is the same as a slab turned on its side, but the measurements are taken differently: height in feet, thickness in inches.",
      "Wall forms are under significant pressure from wet concrete. Forms that bow outward — even slightly over a long run — hold more concrete than the drawing suggests, which is why measuring the actual form spacing matters.",
      "Subtract large openings such as window or door blockouts if you want a tighter estimate. Small penetrations for pipes are usually not worth subtracting.",
    ],
    measurements: [
      {
        name: "Length",
        how: "Measure the total run of the wall in feet (or meters). For walls that turn corners, measure along the centerline.",
      },
      {
        name: "Height",
        how: "Measure from the top of the footing (or base) to the top of the finished wall, in feet (or meters).",
      },
      {
        name: "Thickness",
        how: "Measure the inside distance between the form faces, in inches (or centimeters), at several heights.",
      },
    ],
    formula: "Volume (cu ft) = length (ft) × height (ft) × [thickness (in) ÷ 12]",
    formulaNotes: [
      "Convert wall thickness from inches to feet before multiplying.",
      "Calculate any footing below the wall separately on the footing calculator.",
      "For openings, calculate each opening's volume (width × height × thickness) and subtract it.",
    ],
    examples: [
      {
        title: "20 ft garden wall, 4 ft tall, 8 in thick",
        description: "A freestanding wall with 10% extra.",
        input: { unitSystem: "us", dimensions: { length: 20, height: 4, thickness: 8 }, quantity: 1, wastePercent: 10 },
        lines: [
          "Thickness: 8 in ÷ 12 = 0.667 ft",
          "Volume: 20 ft × 4 ft × 0.667 ft = 53.33 cu ft",
          "Cubic yards: 53.33 ÷ 27 = 1.98 cu yd",
          "With 10% extra: 53.33 × 1.10 = 58.67 cu ft (2.17 cu yd)",
          "80 lb bags: 58.67 ÷ 0.60 = 97.8 → 98 bags",
        ],
        expected: { cuFt: 53.33, cuYd: 1.98, cuFtWithWaste: 58.67, bags80: 98 },
      },
      {
        title: "Metric: 6 m wall, 1.2 m tall, 20 cm thick",
        description: "With 5% extra, for a straight formed wall.",
        input: { unitSystem: "metric", dimensions: { length: 6, height: 1.2, thickness: 20 }, quantity: 1, wastePercent: 5 },
        lines: [
          "Thickness: 20 cm ÷ 100 = 0.20 m",
          "Volume: 6 m × 1.2 m × 0.20 m = 1.44 m³ (50.85 cu ft, 1.88 cu yd)",
          "With 5% extra: 1.44 × 1.05 = 1.512 m³ (53.40 cu ft)",
          "80 lb bags: 53.40 ÷ 0.60 = 89.0 → 89 bags",
        ],
        expected: { cuFt: 50.85, cuYd: 1.88, cuFtWithWaste: 53.4, bags80: 89 },
      },
    ],
    considerations: [
      {
        text: "Concrete in a wall should be placed continuously where possible. Manufacturer instructions warn that partial-depth fills can lead to cold joints — another reason not to run short.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Walls more than a couple of bags in volume are usually easier to pour with ready-mix, because each lift of hand-mixed concrete needs to bond with the last.",
      },
      {
        text: "Retaining walls hold back soil and water and are structural. Their design depends on height, soil, drainage and code.",
      },
    ],
    mistakes: [
      "Entering wall thickness in feet when the field is in inches.",
      "Including the footing height in the wall height and then also calculating the footing.",
      "Ignoring form bulge on long, tall walls.",
      "Forgetting to subtract large window or door blockouts.",
    ],
    professionalNote:
      "Retaining walls and foundation walls are structural. Their thickness, reinforcement, drainage and footing must come from plans, local code, or a qualified engineer or contractor. This page estimates volume only.",
    faqs: [
      {
        question: "How many yards of concrete for a wall?",
        answer:
          "Multiply length × height in feet, multiply by thickness in inches ÷ 12, then divide by 27. A 20 ft × 4 ft wall 8 in thick is 53.33 cu ft, or about 1.98 cu yd before any extra.",
      },
      {
        question: "Does this calculator work for block walls?",
        answer:
          "Not directly. Concrete block walls use grout or concrete only in filled cores and bond beams, which depends on the block type and fill pattern. This calculator is for solid poured walls.",
      },
      {
        question: "How much extra should I add for a wall?",
        answer:
          "Many estimators add 5–10% as a common practice. Long, tall walls with flexible forms may warrant more. It is a judgment call, not a requirement.",
      },
    ],
    related: ["concrete-footing", "concrete-column", "concrete-slab"],
  },

  // ----------------------------------------------------------------- STEPS
  {
    slug: "concrete-steps",
    shape: "steps",
    keyword: "concrete steps calculator",
    metaTitle: "Concrete Steps Calculator: Volume for Stairs and Landings",
    metaDescription:
      "Free concrete steps calculator: enter the number of steps, rise, run and width, plus an optional top platform, to get cubic yards and premix bag counts.",
    h1: "Concrete Steps Calculator",
    breadcrumb: "Concrete Steps",
    lead:
      "Use this concrete steps calculator to estimate concrete for a set of solid steps, with or without a top platform or landing, from the rise, run, width and number of steps.",
    about: [
      "Concrete steps look complicated, but they are a stack of rectangular blocks. This calculator treats each step as a solid block that runs all the way down to the ground: the bottom step is one rise tall, the next is two rises tall, and so on.",
      "That is the usual way to estimate solid steps that sit on grade. If your steps are built over a fill core, against an existing foundation, or as a sloped stair slab spanning between supports, the real volume will be lower and you should measure the actual shape instead.",
      "Many entry steps end at a platform or landing in front of a door. Enter its depth and the calculator adds it as a block at the full height of the stairs.",
    ],
    measurements: [
      {
        name: "Number of steps",
        how: "Count the risers (vertical faces) from the ground up, not counting the top platform.",
      },
      {
        name: "Rise",
        how: "Measure the height of one step, in inches (or centimeters). Total height ÷ number of steps gives the average rise.",
      },
      {
        name: "Run",
        how: "Measure the depth of one tread, front to back, in inches (or centimeters).",
      },
      {
        name: "Width",
        how: "Measure the width of the steps side to side, in feet (or meters).",
      },
      {
        name: "Platform depth",
        how: "Optional. The front-to-back depth of the landing at the top, in inches (or centimeters). Leave blank if there is none.",
      },
    ],
    formula: "Steps (cu ft) = width × run × rise × n(n + 1) ÷ 2   •   Platform (cu ft) = width × platform depth × (n × rise)",
    formulaNotes: [
      "n is the number of steps. n(n + 1) ÷ 2 adds the heights of each block: 1 + 2 + … + n rises.",
      "Convert rise, run and platform depth from inches to feet (÷ 12) before multiplying.",
      "This method assumes solid steps sitting on grade. Hollow or fill-core steps use less concrete.",
    ],
    examples: [
      {
        title: "3 steps, 7 in rise, 11 in run, 4 ft wide",
        description: "A small set of entry steps with no landing.",
        input: {
          unitSystem: "us",
          dimensions: { count: 3, rise: 7, run: 11, width: 4, platform: 0 },
          quantity: 1,
          wastePercent: 10,
        },
        lines: [
          "Rise: 7 in ÷ 12 = 0.583 ft; run: 11 in ÷ 12 = 0.917 ft",
          "Steps: 4 ft × 0.917 ft × 0.583 ft × (3 × 4 ÷ 2) = 12.83 cu ft",
          "Cubic yards: 12.83 ÷ 27 = 0.48 cu yd",
          "With 10% extra: 12.83 × 1.10 = 14.12 cu ft",
          "80 lb bags: 14.12 ÷ 0.60 = 23.5 → 24 bags",
        ],
        expected: { cuFt: 12.83, cuYd: 0.48, cuFtWithWaste: 14.12, bags80: 24 },
      },
      {
        title: "Same steps with a 36 in deep top platform",
        description: "Adding a landing in front of the door.",
        input: {
          unitSystem: "us",
          dimensions: { count: 3, rise: 7, run: 11, width: 4, platform: 36 },
          quantity: 1,
          wastePercent: 10,
        },
        lines: [
          "Platform height: 3 × 0.583 ft = 1.75 ft",
          "Platform: 4 ft × 3 ft × 1.75 ft = 21 cu ft",
          "Total: 12.83 + 21 = 33.83 cu ft (1.25 cu yd)",
          "With 10% extra: 33.83 × 1.10 = 37.22 cu ft",
          "80 lb bags: 37.22 ÷ 0.60 = 62.0 → 63 bags",
        ],
        expected: { cuFt: 33.83, cuYd: 1.25, cuFtWithWaste: 37.22, bags80: 63 },
      },
    ],
    considerations: [
      {
        text: "Packaged concrete mix is listed by its manufacturer for steps, sidewalks and ramps, with a 2 in minimum pour thickness.",
        sourceId: "quikrete-1101",
      },
      {
        text: "Step dimensions for stairs that people use every day are governed by local building codes. Check rise, run and landing requirements with your building department before you build forms.",
      },
      {
        text: "A platform often holds more concrete than the steps themselves, as the second example shows. Some builders reduce it with compacted fill — measure what you will actually fill.",
      },
    ],
    mistakes: [
      "Counting the top platform as a step and also entering a platform depth.",
      "Using total height as the rise. Rise is the height of one step.",
      "Assuming hollow or fill-core steps need the full solid volume.",
      "Forgetting that the bottom of the forms must reach a firm base, which may be below grade.",
    ],
    professionalNote:
      "Stair dimensions, handrails and landings are regulated by local building codes. This calculator only estimates volume; check code requirements with your building department.",
    faqs: [
      {
        question: "How much concrete do I need for 3 steps?",
        answer:
          "For 3 solid steps 4 ft wide with a 7 in rise and 11 in run, about 12.83 cu ft (0.48 cu yd) before extra. With 10% extra, that is twenty-four 80 lb bags.",
      },
      {
        question: "How do I calculate concrete steps with a landing?",
        answer:
          "Enter the landing's front-to-back depth in the platform field. The calculator adds a block as wide as the steps and as tall as all the steps combined.",
      },
      {
        question: "Why does the calculator assume the steps are solid?",
        answer:
          "Solid steps on grade are the most common small-project case and the safest assumption for ordering. If your steps are partly filled with gravel or built as a sloped slab, measure that shape instead.",
      },
    ],
    related: ["concrete-slab", "concrete-footing", "concrete-wall"],
  },
];

export function getProject(slug: string): ProjectPage | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getProjectByShape(shape: string): ProjectPage | undefined {
  return PROJECTS.find((p) => p.shape === shape);
}
