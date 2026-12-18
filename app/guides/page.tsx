import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { FeatureStrip } from "@/components/sections/FeatureStrip";
import { CubicYardIllustration, MeasureIllustration, TruckIllustration } from "@/components/illustrations/scenes";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SHAPES, SHAPE_ORDER } from "@/lib/shapes";

const DESCRIPTION =
  "Practical guides for estimating concrete: how to measure a project, what a cubic yard is, and when to use bagged mix or ready-mix delivery.";

export const metadata = pageMetadata({
  title: "Concrete Estimating Guides",
  description: DESCRIPTION,
  path: "/guides",
});

const GUIDES = [
  {
    href: "/guides/how-to-measure-for-concrete",
    title: "How to measure for concrete",
    summary: "Measuring slabs, footings, tubes, walls and steps, converting fractions, and checking for square.",
  },
  {
    href: "/guides/cubic-yards-explained",
    title: "Cubic yards explained",
    summary: "What a cubic yard is, how to convert to and from it, and how much area one yard covers.",
  },
  {
    href: "/guides/concrete-bags-vs-ready-mix",
    title: "Concrete bags vs. ready-mix",
    summary: "Bag counts by volume, when each option makes sense, and what to ask a supplier.",
  },
];

function GuideArt({ href, cls = "mx-auto h-36 w-auto" }: { href: string; cls?: string }) {
  if (href.includes("measure")) return <MeasureIllustration className={cls} />;
  if (href.includes("cubic")) return <CubicYardIllustration className={cls} />;
  return <TruckIllustration className={cls} />;
}

export default function GuidesIndexPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Concrete estimating guides",
          description: DESCRIPTION,
          path: "/guides",
          type: "CollectionPage",
          items: GUIDES.map((g) => ({ name: g.title, path: g.href })),
        })}
      />
      <PageHeader
        title="Concrete estimating guides"
        lead="Short, practical guides to help you measure correctly and order the right amount of concrete."
        crumbs={[{ name: "Guides", path: "/guides" }]}
        eyebrow="Guides"
      />
      <FeatureStrip />
      <div className="container-page py-12 sm:py-16">
        {/* Featured guide: the one to read first */}
        <Link
          href={GUIDES[0].href}
          className="card card-hover group grid overflow-hidden md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"
        >
          <span className="flex items-center justify-center border-b border-line bg-cream px-8 py-6 md:border-b-0 md:border-r">
            <GuideArt href={GUIDES[0].href} cls="h-52 w-auto" />
          </span>
          <span className="flex flex-col justify-center p-6 sm:p-8">
            <span className="w-fit rounded-full bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-accent-strong">
              Featured guide · start here
            </span>
            <span className="mt-4 text-2xl font-extrabold tracking-tight text-ink group-hover:text-accent-strong">
              {GUIDES[0].title}
            </span>
            <span className="mt-2 text-muted">{GUIDES[0].summary}</span>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent" aria-hidden="true">
              Read the guide
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </span>
        </Link>

        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {GUIDES.slice(1).map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="card block h-full overflow-hidden card-hover"
              >
                <span className="block border-b border-line bg-cream px-6 py-3">
                  <GuideArt href={g.href} />
                </span>
                <span className="block p-5">
                <span className="font-semibold text-ink">{g.title}</span>
                <span className="mt-2 block text-sm text-muted">{g.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <section aria-labelledby="formulas-title" className="mt-16">
          <p className="eyebrow">Quick reference</p>
          <h2 id="formulas-title" className="mt-3 text-[1.75rem] font-extrabold leading-tight tracking-tight text-ink sm:text-[2.25rem]">
            Concrete formulas at a glance
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            Every concrete volume calculation comes down to one of these formulas. Convert all measurements to the same
            unit first — feet for US orders, meters for metric — then multiply.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SHAPE_ORDER.map((shape) => (
              <li key={shape} className="card p-5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent">{SHAPES[shape].name}</p>
                <p className="mt-3 rounded-xl bg-cream px-4 py-3 font-mono text-sm text-ink">{SHAPES[shape].formula}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 rounded-2xl bg-navy p-6 text-slate-200">
            <p className="font-bold text-white">Unit conversions</p>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <li>Cubic feet ÷ 27 = cubic yards</li>
              <li>Inches ÷ 12 = feet</li>
              <li>Cubic feet ÷ 35.3147 = cubic meters</li>
              <li>Cubic yards × 0.7646 = cubic meters</li>
            </ul>
            <p className="mt-4 text-sm text-slate-300">
              The derivation and sources for each factor are on the{" "}
              <Link href="/methodology#formulas" className="font-semibold text-white underline underline-offset-2">
                methodology page
              </Link>
              .
            </p>
          </div>
        </section>

        <div className="prose-content mt-16">
          <h2>Where to start</h2>
          <p>
            Most concrete ordering mistakes come from one of three places: a measurement taken in the wrong spot, a
            unit mix-up between inches and feet, or buying in the wrong form for the size of the job. The guides follow
            that order:
          </p>
          <ol>
            <li>
              <Link href="/guides/how-to-measure-for-concrete">Measure</Link> the inside of your forms or the dug area,
              and check the depth in several places.
            </li>
            <li>
              <Link href="/guides/cubic-yards-explained">Convert</Link> your measurements to cubic feet and cubic
              yards, the units bags and ready-mix are sold in.
            </li>
            <li>
              <Link href="/guides/concrete-bags-vs-ready-mix">Decide how to buy</Link>: premix bags for small pours, or a
              ready-mix delivery for larger ones.
            </li>
          </ol>
          <p>
            When you have your numbers, the <Link href="/">concrete calculator</Link> does the arithmetic for every
            common shape. For quick answers to specific questions, see the <Link href="/faq">FAQ</Link> or the
            worked examples on our <Link href="/blog">blog</Link>.
          </p>
        </div>
      </div>
    </>
  );
}
