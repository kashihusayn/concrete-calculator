import type { Faq } from "@/types/content";

/** Shown on the homepage. */
export const HOME_FAQS: Faq[] = [
  {
    question: "How much concrete do I need?",
    answer:
      "Multiply length × width × thickness (all in feet) to get cubic feet, then divide by 27 for cubic yards. Add a margin for waste — 5–10% is a common practice. The calculator above does this for slabs, footings, columns, walls and steps, and converts the result to premix bags.",
  },
  {
    question: "Is this concrete calculator free?",
    answer:
      "Yes. The concrete calculator is free to use, needs no account or sign-up, and works in any modern browser on a phone, tablet or computer.",
  },
  {
    question: "How accurate is a concrete calculator?",
    answer:
      "The arithmetic is exact, so accuracy depends on your measurements and on the bag yield of the product you buy. Real pours usually take a little more than the measured volume because of uneven ground, form movement and spillage, which is why the calculator adds a waste margin you can adjust.",
  },
  {
    question: "How many cubic feet are in a cubic yard?",
    answer: "Exactly 27. A cubic yard is 3 ft × 3 ft × 3 ft. One cubic yard is also about 0.7646 cubic meters.",
  },
  {
    question: "How many 80 lb bags of concrete make a yard?",
    answer:
      "Using a published yield of about 0.60 cu ft per 80 lb bag, one cubic yard (27 cu ft) takes 45 bags. Yields vary by product, so check the bag you buy.",
  },
  {
    question: "How many 60 lb bags make a yard?",
    answer:
      "At about 0.45 cu ft per 60 lb bag, one cubic yard takes 60 bags. For 40 lb bags at about 0.30 cu ft each, it takes 90 bags.",
  },
  {
    question: "Should I buy bags or order ready-mix?",
    answer:
      "Bags suit small jobs you can mix and place in one session. Ready-mix delivery suits larger pours where mixing dozens of bags would be slow and risk cold joints. Ask local suppliers about minimum orders and delivery fees.",
  },
  {
    question: "Is my data saved or sent anywhere?",
    answer:
      "No. Calculations run in your browser. Your measurements and prices are not sent to a server or stored. Reloading the page clears them.",
  },
];

/** Additional questions for the FAQ page. */
export const MORE_FAQS: Faq[] = [
  {
    question: "Why does the calculator round bags up?",
    answer:
      "You cannot buy part of a bag, and running short in the middle of a pour is worse than having a partial bag left. Every bag count is rounded up to the next whole bag.",
  },
  {
    question: "Where do the bag yields come from?",
    answer:
      "From manufacturer data sheets, listed on our Methodology & Sources page. Yields are approximate and differ between brands and products, so check the yield printed on the bag you actually buy.",
  },
  {
    question: "What waste factor should I use?",
    answer:
      "The calculator defaults to 10%. Many people use 5–10% as a rule of thumb; uneven ground, dug trenches and flexible forms argue for more, while a small, carefully formed pour may need less. It is a judgment call, not a requirement.",
  },
  {
    question: "Can I use the calculator in metric?",
    answer:
      "Yes. Switch to metric to enter meters and centimeters. Your values are converted when you switch, so the physical size of the project stays the same.",
  },
  {
    question: "Does the calculator tell me how thick my slab should be or what strength to use?",
    answer:
      "No. It estimates volume only. Thickness, concrete strength, reinforcement, base preparation and frost depth are design decisions that depend on your project, soil, climate and local code.",
  },
  {
    question: "How do I calculate an irregular shape?",
    answer:
      "Break it into rectangles, circles and other simple shapes, calculate each one, and add the volumes together. For a curved edge, a slightly generous rectangle gives a safe estimate.",
  },
  {
    question: "Why is my supplier's number different from the calculator's?",
    answer:
      "Suppliers may round to their own increments, add their own margin, or account for site conditions they know about. The calculator is an estimate; your supplier's figure for the order is the one to follow.",
  },
  {
    question: "Are the cost estimates current prices?",
    answer:
      "No. The site has no price data. Cost appears only if you type in a price yourself, and it is simply your price multiplied by the quantity.",
  },
  {
    question: "Is wet concrete dangerous?",
    answer:
      "It can be. Manufacturer data sheets warn that cement-based mixes can cause severe skin burns and serious eye damage, and recommend impervious gloves (such as nitrile), a mask and eye protection. Read the safety information on the product you use.",
  },
];
