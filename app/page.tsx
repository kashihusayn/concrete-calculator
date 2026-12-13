import {
  ArrowRight,
  BookOpen,
  BrickWall,
  Calculator as CalculatorIcon,
  Circle,
  Columns3,
  Fence,
  Footprints,
  Gift,
  Globe,
  LayoutGrid,
  House,
  Layers,
  ListChecks,
  Lock,
  Package,
  Ruler,
  ShieldCheck,
  Smartphone,
  Target,
  Warehouse,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { Byline } from "@/components/Byline";
import { Calculator } from "@/components/calculator/Calculator";
import { QuickEstimate } from "@/components/calculator/QuickEstimate";
import { CalculatorCards } from "@/components/CalculatorCards";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { SourceLink } from "@/components/SourceLink";
import { Section } from "@/components/Section";
import {
  BagsIllustration,
  CubicYardIllustration,
  HeroIllustration,
  MeasureIllustration,
  ProcessCalcArt,
  ProcessMaterialsArt,
  ProcessMeasureArt,
  SubgradeIllustration,
  TruckIllustration,
} from "@/components/illustrations/scenes";
import { BLOG_POSTS } from "@/content/blog";
import { HOME_FAQS } from "@/data/faqs";
import { bagsNeeded } from "@/lib/bags";
import { BAG_SIZES, CUBIC_FEET_PER_CUBIC_YARD, DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { formatDate, formatNumber } from "@/lib/format";
import { organizationJsonLd, pageMetadata, webApplicationJsonLd, websiteJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const TITLE = "Concrete Calculator: Cubic Yards & Bags for Any Project";
const DESCRIPTION =
  "Free concrete calculator for slabs, footings, columns, walls and steps. Get cubic yards, cubic meters and 40, 60 or 80 lb bag counts, with the math shown.";

const bag80 = BAG_SIZES.find((b) => b.id === "80lb");
const BAGS_80_PER_YARD = bag80 ? bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, bag80) : 0;

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/", absoluteTitle: true });

const HERO_BADGES = [
  { icon: Zap, label: "Instant Results" },
  { icon: Gift, label: "100% Free" },
  { icon: Smartphone, label: "Works on All Devices" },
];

/** Short feature strip under the hero. Every claim here is true of the tool. */
const STRIP = [
  { icon: Target, title: "Accurate Results", text: "Standard geometry and sourced bag yields" },
  { icon: LayoutGrid, title: "Multiple Calculators", text: "Slabs, footings, columns, walls and steps" },
  { icon: Smartphone, title: "Mobile Friendly", text: "Built for phones, tablets and desktops" },
  { icon: ShieldCheck, title: "Privacy First", text: "Runs in your browser, nothing is stored" },
];

const FEATURES = [
  {
    icon: ListChecks,
    title: "The math is shown",
    text: "Every result comes with the step-by-step working, so you can check each number yourself.",
  },
  {
    icon: Package,
    title: "Bag counts you can trust",
    text: "Bag yields come from manufacturer data sheets, linked on our sources page. Nothing is guessed.",
  },
  {
    icon: Globe,
    title: "US and metric",
    text: "Work in feet and inches or meters and centimeters. Switching converts what you've already typed.",
  },
  {
    icon: Lock,
    title: "Private by design",
    text: "Calculations run in your browser. Measurements and prices are never sent anywhere or stored.",
  },
  {
    icon: Ruler,
    title: "Every common shape",
    text: "Slabs, footings, round columns, walls, steps and circular slabs, plus multiple identical pieces.",
  },
  {
    icon: BookOpen,
    title: "Help when you need it",
    text: "Measuring guides, worked examples and FAQs written to help you order the right amount the first time.",
  },
];

const PROCESS = [
  {
    Art: ProcessMeasureArt,
    title: "Enter Project Details",
    text: "Measure the inside of your forms or the dug area, pick the shape, and type in length, width and thickness.",
  },
  {
    Art: ProcessCalcArt,
    title: "Get Instant Calculation",
    text: "The calculator works out the volume, adds your extra margin and shows the step-by-step math.",
  },
  {
    Art: ProcessMaterialsArt,
    title: "See Material Estimates",
    text: "Get cubic yards, cubic meters and how many 40, 60 or 80 lb premix bags to buy, rounded up to whole bags.",
  },
];

/** Bag sizes shown in the material estimates section. Yields come from BAG_SIZES (sourced). */
const COMMON_BAGS = BAG_SIZES.filter((b) => ["80lb", "60lb", "40lb"].includes(b.id));

/** Everyday projects mapped to the calculator or article that handles them. */
const PROJECT_TYPES = [
  { icon: House, title: "Patios & shed bases", href: "/calculators/concrete-slab", text: "Flat rectangular slabs and pads" },
  { icon: Footprints, title: "Walkways & paths", href: "/calculators/concrete-slab", text: "Long, narrow slabs" },
  { icon: Warehouse, title: "Strip & pad footings", href: "/calculators/concrete-footing", text: "Under walls, posts and piers" },
  { icon: Columns3, title: "Deck piers & Sonotubes", href: "/calculators/concrete-column", text: "Round tube forms, one or many" },
  { icon: Fence, title: "Fence & deck posts", href: "/blog/how-much-concrete-for-a-fence-post", text: "Concrete per post hole" },
  { icon: BrickWall, title: "Poured walls", href: "/calculators/concrete-wall", text: "Garden, knee and foundation walls" },
  { icon: Layers, title: "Front steps", href: "/calculators/concrete-steps", text: "Solid steps with a landing" },
  { icon: Circle, title: "Round pads", href: "/#calculator", text: "Circular slabs, e.g. for a hot tub" },
];

const GUIDE_CARDS = [
  {
    href: "/guides/how-to-measure-for-concrete",
    title: "How to measure for concrete",
    text: "Measuring forms, trenches, tubes and steps before you order.",
    Art: MeasureIllustration,
  },
  {
    href: "/guides/cubic-yards-explained",
    title: "Cubic yards explained",
    text: "What a yard of concrete is and how to convert to and from it.",
    Art: CubicYardIllustration,
  },
  {
    href: "/guides/concrete-bags-vs-ready-mix",
    title: "Bags vs. ready-mix",
    text: "Bag counts by volume and when delivery makes more sense.",
    Art: TruckIllustration,
  },
];

const sections = [
  { id: "what-it-does", label: "What it does" },
  { id: "how-to-use", label: "How to use it" },
  { id: "measurements", label: "Measurements" },
  { id: "formulas", label: "Formulas" },
  { id: "conversions", label: "Unit conversions" },
  { id: "bags", label: "Bags" },
  { id: "bags-vs-ready-mix", label: "Bags vs. ready-mix" },
  { id: "waste", label: "Waste factor" },
  { id: "limitations", label: "Limitations" },
  { id: "faq", label: "FAQ" },
  { id: "who", label: "Who's behind this" },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          websiteJsonLd(),
          organizationJsonLd(),
          webApplicationJsonLd({ name: "Concrete Calculator", description: DESCRIPTION, path: "/" }),
        ]}
      />

      {/* ---------- Hero with quick estimate ---------- */}
      <section className="relative overflow-hidden border-b border-line bg-cream">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-accent-soft blur-3xl"
        />
        <div className="container-page relative grid items-center gap-12 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16 lg:pt-20">
          <div>
            <h1 className="font-extrabold tracking-tight text-ink">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-accent-strong">
                <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
                Free Concrete Calculator
              </span>
              <span className="mt-5 block text-[2.5rem] leading-[1.05] sm:text-5xl lg:text-[3.6rem]">
                Calculate Your <span className="text-brand">Concrete Needs</span>
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Use this free concrete calculator to find out how much concrete you need for slabs, footings, columns,
              walls and steps — in cubic yards, cubic meters and premix bags — quickly and accurately.
            </p>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {HERO_BADGES.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-semibold text-ink shadow-sm"
                >
                  <Icon className="size-4 text-brand" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#calculator" className="btn-primary h-12 px-6 text-base">
                <CalculatorIcon className="size-5" aria-hidden="true" />
                Start Calculating
              </a>
              <Link href="/calculators" className="btn-secondary h-12 px-6 text-base">
                Browse Calculators
              </Link>
            </div>
            <div className="mt-8">
              <Byline />
            </div>
          </div>
          <div id="quick-estimate" className="scroll-mt-24">
            <QuickEstimate />
          </div>
        </div>

        {/* Three-step process */}
        <div className="container-page relative pb-14 pt-14 sm:pb-20 lg:pt-20" id="how-it-works">
          <h2 className="sr-only">How the concrete calculator works</h2>
          <ol className="grid gap-5 md:grid-cols-3 md:gap-10">
            {PROCESS.map(({ Art, title, text }, i) => (
              <li key={title} className="relative">
                <div className="card h-full overflow-hidden shadow-[0_1px_2px_rgb(15_28_58/0.04),0_12px_32px_-16px_rgb(15_28_58/0.18)]">
                  <div className="relative border-b border-line bg-white px-6 pb-2 pt-4">
                    <span className="absolute left-4 top-4 rounded-lg bg-navy px-2 py-1 text-xs font-extrabold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Art className="mx-auto h-36 w-auto" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-ink">{title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
                  </div>
                </div>
                {i < PROCESS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="absolute -right-8 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-md md:flex"
                  >
                    <ArrowRight className="size-4" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Feature strip ---------- */}
      <section aria-label="Why it works" className="border-b border-line bg-white">
        <ul className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {STRIP.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3.5">
              <span className="icon-tile size-11 shrink-0">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-bold text-ink">{title}</span>
                <span className="mt-0.5 block text-sm text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- Full calculator ---------- */}
      <section id="calculator" aria-labelledby="calculator-title" className="scroll-mt-20 border-b border-line bg-cream">
        <div className="container-page py-14 sm:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">Full calculator</p>
            <h2 id="calculator-title" className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
              Concrete calculator for every shape
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted">
              Add multiple identical pieces, set your own extra margin and, if you like, enter your supplier&apos;s
              prices for a cost estimate.
            </p>
          </div>
          <div className="mt-10">
            <Calculator />
          </div>
        </div>
      </section>

      {/* ---------- Popular calculators ---------- */}
      <Section
        id="popular-calculators"
        eyebrow="Popular calculators"
        title="A concrete calculator for every project"
        intro="Each project page uses the same calculator, set to that shape, with measuring tips, worked examples and common mistakes."
      >
        <div className="mt-10">
          <CalculatorCards />
        </div>
        <p className="mt-8">
          <Link href="/calculators" className="inline-flex items-center gap-1.5 font-semibold text-accent hover:text-accent-strong">
            See all concrete calculators
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </p>
      </Section>

      {/* ---------- Why use it ---------- */}
      <Section
        id="why"
        tone="paper"
        eyebrow="Why use our calculator"
        title="Built to get your order right the first time"
      >
        <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <li key={title} className="card p-5">
                <span className="icon-tile">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-bold text-ink">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <HeroIllustration />
          </div>
        </div>
      </Section>

      {/* ---------- Project types ---------- */}
      <Section
        id="project-types"
        eyebrow="Concrete project types"
        title="What are you pouring?"
        intro="Pick your project and we'll take you to the right calculator or worked example."
      >
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECT_TYPES.map(({ icon: Icon, title, href, text }) => (
            <li key={title}>
              <Link href={href} className="card card-hover group flex h-full items-start gap-3.5 p-4">
                <span className="icon-tile size-10 transition-colors group-hover:bg-brand group-hover:text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-bold text-ink">{title}</span>
                  <span className="mt-0.5 block text-sm text-muted">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- Material estimates ---------- */}
      <Section
        id="material-estimates"
        eyebrow="Concrete material estimates"
        title="How many bags make a cubic yard?"
        intro="Premix bags are sold by weight, but what counts is the volume they make once mixed. These counts use published manufacturer yields and are rounded up to whole bags."
      >
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
          <ul className="grid gap-4 sm:grid-cols-3">
            {COMMON_BAGS.map((bag) => (
              <li key={bag.id} className="card relative overflow-hidden p-6">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
                <p className="text-sm font-semibold text-muted">{bag.label} bags</p>
                <p className="mt-2 text-4xl font-extrabold tracking-tight text-ink">
                  {bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, bag)}
                </p>
                <p className="text-sm text-muted">per cubic yard (27 cu ft)</p>
                <p className="mt-4 border-t border-line pt-3 text-sm text-ink">
                  Yield: <strong>{bag.publishedYield}</strong> per bag
                </p>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <BagsIllustration className="mx-auto h-auto w-full max-w-xs" />
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
          Yields from the <SourceLink id="quikrete-1101" label="manufacturer data sheet" />. Other brands can differ,
          so check your bag. This calculator estimates concrete volume and premix bags; it does not split a mix into
          cement, sand and aggregate. See <Link href="/methodology#bag-yields" className="font-semibold text-accent hover:text-accent-strong">all bag sizes and sources</Link>.
        </p>
      </Section>

      {/* ---------- Guides & blog ---------- */}
      <Section
        id="guides"
        tone="paper"
        eyebrow="Useful construction guides"
        title="Learn to measure, convert and order"
      >
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {GUIDE_CARDS.map(({ href, title, text, Art }) => (
            <li key={href}>
              <Link href={href} className="card card-hover group flex h-full flex-col overflow-hidden">
                <span className="block border-b border-line bg-white px-6 py-3">
                  <Art className="mx-auto h-36 w-auto" />
                </span>
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Guide</span>
                  <span className="mt-2 text-lg font-bold text-ink group-hover:text-accent-strong">{title}</span>
                  <span className="mt-1.5 text-sm leading-relaxed text-muted">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-xl font-extrabold text-ink">Latest from the blog</h3>
          <Link href="/blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong">
            All posts
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-5 grid gap-4 md:grid-cols-3">
          {BLOG_POSTS.slice(0, 3).map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="card card-hover group flex h-full flex-col p-5">
                <span className="text-xs text-muted">
                  <span className="font-semibold text-accent">{post.category}</span> ·{" "}
                  <time dateTime={post.published}>{formatDate(post.published)}</time>
                </span>
                <span className="mt-2 font-bold text-ink group-hover:text-accent-strong">{post.title}</span>
                <span className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------- Long-form guide, FAQ and author ---------- */}
      <div className="container-page grid gap-12 py-16 sm:py-24 lg:grid-cols-[14rem_minmax(0,1fr)]">
        {/* On-page navigation */}
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-24">
            <p className="eyebrow">On this page</p>
            <ul className="mt-4 grid gap-0.5 border-l border-line text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-muted transition-colors hover:border-brand hover:text-ink">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <article className="prose-content min-w-0">
          <h2 id="what-it-does">What this concrete calculator does</h2>
          <p>
            The calculator turns your project measurements into the amount of concrete to buy. It works out the
            volume of the shape you choose, multiplies by the number of identical pieces, adds the extra margin you
            set, and then shows the total three ways: <strong>cubic yards</strong> (how ready-mix is ordered in the
            US), <strong>cubic feet</strong> (how premix bag yields are printed) and <strong>cubic meters</strong>.
          </p>
          <p>
            It also converts the volume into a count of premix bags for each common bag size, rounded up to whole
            bags, and — only if you type in your own prices — an estimated material cost. Every result comes with
            the arithmetic, so you can check it.
          </p>

          <h2 id="how-to-use">How to use the concrete calculator</h2>
          <ol>
            <li>
              <strong>Choose a shape</strong> — slab, footing, round column, wall, steps or circular slab.
            </li>
            <li>
              <strong>Pick units.</strong> US units use feet for long dimensions and inches for thickness; metric uses
              meters and centimeters. Switching converts anything you have already typed.
            </li>
            <li>
              <strong>Enter your measurements</strong> in the units shown beside each field.
            </li>
            <li>
              <strong>Set the quantity</strong> if you are pouring several identical pieces, such as eight deck piers.
            </li>
            <li>
              <strong>Adjust the extra</strong> if you like. It starts at {DEFAULT_WASTE_PERCENT}%.
            </li>
            <li>
              <strong>Press Calculate.</strong> Change any value afterward and the estimate updates. Reset clears
              everything.
            </li>
          </ol>

          <h2 id="measurements">Measurements you need for each shape</h2>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">Shape</th>
                  <th scope="col">Measurements</th>
                  <th scope="col">Typical units (US)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-slab">Slab or pad</Link>
                  </td>
                  <td>Length, width, thickness</td>
                  <td>ft, ft, in</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-footing">Footing</Link>
                  </td>
                  <td>Length, width, depth</td>
                  <td>ft, in, in</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-column">Round column or tube</Link>
                  </td>
                  <td>Diameter, height</td>
                  <td>in, ft</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-wall">Wall</Link>
                  </td>
                  <td>Length, height, thickness</td>
                  <td>ft, ft, in</td>
                </tr>
                <tr>
                  <td>
                    <Link href="/calculators/concrete-steps">Steps</Link>
                  </td>
                  <td>Number of steps, rise, run, width, optional platform depth</td>
                  <td>count, in, in, ft, in</td>
                </tr>
                <tr>
                  <td>Circular slab</td>
                  <td>Diameter, thickness</td>
                  <td>ft, in</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Measure the inside of your forms or the actual excavation rather than the plan dimensions, and measure
            thickness in several places. Our guide on{" "}
            <Link href="/guides/how-to-measure-for-concrete">how to measure for concrete</Link> walks through each
            shape.
          </p>

          <h2 id="formulas">How concrete volume is calculated</h2>
          <p>Every shape reduces to standard geometry, with all lengths converted to the same unit first:</p>
          <ul>
            <li>
              <strong>Slab, footing, wall:</strong> <code>volume = length × width × thickness</code>
            </li>
            <li>
              <strong>Round column, circular slab:</strong> <code>volume = π × (diameter ÷ 2)² × height</code>
            </li>
            <li>
              <strong>Steps:</strong> each step is a solid block resting on the ground, so{" "}
              <code>volume = width × run × rise × n(n + 1) ÷ 2</code>, plus any top platform.
            </li>
          </ul>
          <p>
            For example, a 10 ft × 10 ft slab 4 in thick is 10 × 10 × (4 ÷ 12) = <strong>33.33 cu ft</strong>, which
            is 33.33 ÷ 27 = <strong>1.23 cu yd</strong> before any extra. The full method is on our{" "}
            <Link href="/methodology">methodology and sources</Link> page.
          </p>

          <h2 id="conversions">Converting cubic feet to cubic yards and cubic meters</h2>
          <p>
            A cubic yard is a cube 3 ft on each side, so it holds 3 × 3 × 3 = <strong>27 cubic feet</strong>. Divide
            cubic feet by 27 to get cubic yards. Because an inch is defined as exactly 2.54 cm, one foot is exactly
            0.3048 m and one cubic meter is about <strong>35.3147 cubic feet</strong> (about 1.308 cubic yards).{" "}
            <SourceLink id="nist-b8" />
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">To convert</th>
                  <th scope="col">Do this</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cubic feet → cubic yards</td>
                  <td>÷ 27</td>
                </tr>
                <tr>
                  <td>Cubic yards → cubic feet</td>
                  <td>× 27</td>
                </tr>
                <tr>
                  <td>Cubic feet → cubic meters</td>
                  <td>÷ 35.3147</td>
                </tr>
                <tr>
                  <td>Cubic yards → cubic meters</td>
                  <td>× 0.7646</td>
                </tr>
                <tr>
                  <td>Inches → feet</td>
                  <td>÷ 12</td>
                </tr>
              </tbody>
            </table>
          </div>
          <figure>
            <CubicYardIllustration className="mx-auto h-auto w-full max-w-sm" />
            <figcaption>One cubic yard is a 3 × 3 × 3 ft cube: 27 cubic feet.</figcaption>
          </figure>
          <p>
            More on this in <Link href="/guides/cubic-yards-explained">cubic yards explained</Link>.
          </p>

          <h2 id="bags">How many premix bags you need</h2>
          <p>
            Bagged concrete mix is sold by weight, but what matters is the volume it makes once mixed — its{" "}
            <strong>yield</strong>. Divide the volume you need (in cubic feet) by the yield per bag, then round up.
            The calculator uses yields published on manufacturer data sheets:
          </p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  <th scope="col">Bag size</th>
                  <th scope="col">Approx. yield</th>
                  <th scope="col">Bags per cubic yard</th>
                </tr>
              </thead>
              <tbody>
                {BAG_SIZES.map((bag) => (
                  <tr key={bag.id}>
                    <td>
                      {bag.label}
                      {bag.note && <span className="block text-xs text-muted">{bag.note}</span>}
                    </td>
                    <td>{bag.publishedYield}</td>
                    <td>{bagsNeeded(CUBIC_FEET_PER_CUBIC_YARD, bag)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Yields for 40–90 lb bags: <SourceLink id="quikrete-1101" label="Data sheet" />. 25 kg and 30 kg bags:{" "}
            <SourceLink id="quikrete-1004" label="Data sheet" />. Other brands and specialty mixes can yield
            differently, so check the bag you buy.
          </p>

          <h2 id="bags-vs-ready-mix">Bags or ready-mix delivery?</h2>
          <p>
            For a small job — setting a few posts, a landing pad, a short walkway — bags are convenient: you can buy
            exactly what you need and mix it in a wheelbarrow or a small mixer. As the volume grows, so does the
            work. One cubic yard is {BAGS_80_PER_YARD} bags of 80 lb mix — about{" "}
            {formatNumber((BAGS_80_PER_YARD * 80) / 2000, 1)} tons of material to lift, mix and place before it
            starts to set.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="card p-5">
              <BagsIllustration className="mx-auto h-32 w-auto" />
              <p className="mt-3 font-semibold text-ink">Premix bags</p>
              <p className="mt-1 text-sm text-muted">
                Buy exactly what you need and mix on site. Practical for small pours.
              </p>
            </div>
            <div className="card p-5">
              <TruckIllustration className="mx-auto h-32 w-auto" />
              <p className="mt-3 font-semibold text-ink">Ready-mix delivery</p>
              <p className="mt-1 text-sm text-muted">
                Arrives mixed and ready to place. Suits larger pours done in one go.
              </p>
            </div>
          </div>
          <p>
            Ready-mix trucks deliver concrete already mixed, which suits larger pours that need to be placed in one
            continuous operation. Suppliers often have minimum order sizes or charge extra for small loads, so ask
            locally. Our <Link href="/guides/concrete-bags-vs-ready-mix">bags versus ready-mix guide</Link> covers the
            trade-offs.
          </p>

          <h2 id="waste">Waste factor: why order a little extra</h2>
          <p>
            Real pours almost always take more concrete than the drawing. The calculator adds a margin — by default{" "}
            {DEFAULT_WASTE_PERCENT}% — on top of the measured volume. Adding 5–10% is a common estimating practice,
            not a rule or requirement; you can set it to any value from 0% to 100%.
          </p>
          <figure>
            <SubgradeIllustration className="h-auto w-full" />
            <figcaption>Low spots in the base and bowed forms both hold concrete the plan doesn&apos;t show.</figcaption>
          </figure>
          <p>Things that push the real amount up include:</p>
          <ul>
            <li>
              <strong>Uneven subgrade</strong> — low spots in the base fill with concrete.
            </li>
            <li>
              <strong>Form bowing</strong> — wet concrete pushes forms outward, especially on tall walls.
            </li>
            <li>
              <strong>Over-excavation</strong> — trenches and holes are usually dug a little wider or deeper than
              planned.
            </li>
            <li>
              <strong>Spillage</strong> and concrete left in the mixer, wheelbarrow or chute.
            </li>
          </ul>
          <p>
            Running short mid-pour can leave a cold joint where fresh concrete meets concrete that has already
            started to set, so a small surplus is usually the safer error.
          </p>

          <h2 id="limitations">Limitations of this concrete calculator</h2>
          <p>
            This tool estimates <strong>material volume only</strong>. It does not determine slab thickness,
            concrete strength (PSI), reinforcement, base preparation, frost depth or building-code compliance —
            those depend on your project, soil, climate and local rules. For footings, retaining walls, foundations
            and other structural work, consult your building department or a qualified professional. Bag yields are
            approximate, and your supplier&apos;s figure for an order is the one to rely on. See the full{" "}
            <Link href="/disclaimer">disclaimer</Link>.
          </p>
          <p>
            Working with concrete is also hazardous: manufacturer data sheets warn that the mix can cause severe
            skin burns and serious eye damage, and recommend impervious gloves, a mask and eye protection.{" "}
            <SourceLink id="quikrete-1101" />
          </p>

          <h2 id="faq">Frequently asked questions</h2>
          <FaqList faqs={HOME_FAQS} />
          <p>
            More answers on the <Link href="/faq">FAQ page</Link>.
          </p>

          <h2 id="who">Who&apos;s behind this concrete calculator</h2>
          <p>
            {siteConfig.name} is created and maintained by{" "}
            <Link href={siteConfig.author.path} rel="author">
              {siteConfig.author.name}
            </Link>
            . Every bag yield and conversion factor is taken from a published source — manufacturer data sheets and
            NIST — and listed on the <Link href="/methodology">methodology and sources</Link> page. The worked
            examples on our project pages are checked against this calculator by automated tests, so the guides and
            the tool always agree. Found an error? <Link href="/contact">Tell us</Link> and it will be corrected.
            Read more <Link href="/about">about the site</Link>.
          </p>
        </article>
      </div>


    </>
  );
}
