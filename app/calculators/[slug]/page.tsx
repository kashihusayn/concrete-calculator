import { TriangleAlert } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calculator } from "@/components/calculator/Calculator";
import { CalculatorCards } from "@/components/CalculatorCards";
import { FaqList } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Byline } from "@/components/Byline";
import { PROJECT_ILLUSTRATIONS, SonotubesIllustration } from "@/components/illustrations/scenes";
import { RelatedLinks } from "@/components/RelatedLinks";
import { Section } from "@/components/Section";
import { FeatureStrip } from "@/components/sections/FeatureStrip";
import { MaterialEstimates } from "@/components/sections/MaterialEstimates";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { SourceLink } from "@/components/SourceLink";
import { TocLayout } from "@/components/TocLayout";
import { pick, type LinkKey } from "@/data/links";
import { PROJECTS, getProject } from "@/data/projects";
import { pageMetadata, webApplicationJsonLd } from "@/lib/seo";
import { SHAPES } from "@/lib/shapes";

export const dynamicParams = false;

/** Guides linked from every project page (contextual internal links). */
const PROJECT_GUIDES: LinkKey[] = ["cost", "measure", "bagsVsReadyMix", "cubicYards", "methodology"];

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/calculators/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.metaTitle,
    description: project.metaDescription,
    path: `/calculators/${project.slug}`,
    absoluteTitle: true,
  });
}

export default async function ProjectPage({ params }: PageProps<"/calculators/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const path = `/calculators/${project.slug}`;
  const Art = PROJECT_ILLUSTRATIONS[project.slug];

  return (
    <>
      <JsonLd data={webApplicationJsonLd({ name: project.h1, description: project.metaDescription, path })} />
      <PageHeader
        title={project.h1}
        lead={project.lead}
        crumbs={[
          { name: "Calculators", path: "/calculators" },
          { name: project.breadcrumb, path },
        ]}
        meta={<Byline />}
        eyebrow="Project calculator"
        illustration={Art ? <Art /> : undefined}
      />

      <div className="container-page py-8">
        <Calculator initialShape={project.shape} lockShape currentSlug={project.slug} />
        <p className="mt-3 text-sm text-muted">
          Need a different shape?{" "}
          <Link href="/" className="font-medium text-accent-strong underline underline-offset-2">
            Use the main concrete calculator
          </Link>
          .
        </p>
      </div>

      <FeatureStrip className="mt-6 border-t border-line bg-white" />

      <Section
        id="how-it-works"
        tone="paper"
        eyebrow="How it works"
        title={`How to use the ${project.h1.toLowerCase()}`}
      >
        <div className="mt-10">
          <ProcessSteps />
        </div>
      </Section>

      <TocLayout className="container-page pb-4 pt-12 sm:pt-16">
        <h2>About this project type</h2>
        {project.about.map((p) => (
          <p key={p}>{p}</p>
        ))}

        {project.professionalNote && (
          <div className="not-prose flex gap-3 rounded-xl border border-amber-200 bg-accent-soft p-4 text-[0.98rem] text-muted">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-accent-strong" aria-hidden="true" />
            <p>{project.professionalNote}</p>
          </div>
        )}

        <h2>Measurements you need</h2>
        <dl className="not-prose grid gap-3">
          {project.measurements.map((m) => (
            <div key={m.name} className="rounded-xl border border-line p-4">
              <dt className="font-semibold text-ink">{m.name}</dt>
              <dd className="mt-1 text-[0.98rem] text-muted">{m.how}</dd>
            </div>
          ))}
        </dl>

        <p>
          New to measuring a pour? Our guide on{" "}
          <Link href="/guides/how-to-measure-for-concrete">how to measure for concrete</Link> covers tools, converting
          fractions of an inch, and checking forms for square.
        </p>

        <h2>The formula</h2>
        <p>
          <code>{project.formula}</code>
        </p>
        <ul>
          {project.formulaNotes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>

        <h2>Worked examples</h2>
        <p>
          These examples use the same yields and rounding as the calculator above, so you can enter the same
          numbers and check the result.
        </p>
        {project.examples.map((ex) => (
          <section key={ex.title} className="not-prose mt-4 rounded-xl border border-line bg-cream p-5">
            <h3 className="font-semibold text-ink">{ex.title}</h3>
            <p className="mt-1 text-sm text-muted">{ex.description}</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 font-mono text-sm text-muted">
              {ex.lines.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ol>
          </section>
        ))}

        <h2>Things to consider</h2>
        <ul>
          {project.considerations.map((c) => (
            <li key={c.text}>
              {c.text} {c.sourceId && <SourceLink id={c.sourceId} />}
            </li>
          ))}
        </ul>

        <h2>Common estimating mistakes</h2>
        <ul>
          {project.mistakes.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>

        <h2>Frequently asked questions</h2>
        <FaqList faqs={project.faqs} />
        <p>
          More questions are answered on our <Link href="/faq">concrete estimating FAQ</Link>.
        </p>

        {project.shape === "column" && (
          <figure className="not-prose my-8 rounded-2xl border border-line bg-white p-5 text-center">
            <SonotubesIllustration
              href="/blog/how-many-bags-of-concrete-for-a-sonotube"
              className="mx-auto h-auto w-full max-w-md"
            />
            <figcaption className="mt-3 text-sm text-muted">
              Bag counts for 6, 8, 10 and 12 inch tubes:{" "}
              <Link href="/blog/how-many-bags-of-concrete-for-a-sonotube" className="font-semibold text-accent-strong underline underline-offset-2">
                how many bags of concrete for a Sonotube
              </Link>
            </figcaption>
          </figure>
        )}

        <h2>Next step</h2>
        <p>
          Measure your forms or excavation, run the numbers above, and confirm the quantity and bag yield with your
          supplier before you order. If you are deciding how to buy the concrete, read{" "}
          <Link href="/guides/concrete-bags-vs-ready-mix">bags versus ready-mix</Link>, and price the job with the{" "}
          <Link href="/calculators/concrete-cost">concrete cost calculator</Link>. For how the numbers are
          produced, see our <Link href="/methodology">methodology and sources</Link>.
        </p>
        <RelatedLinks title="Guides for this project" links={pick(...(project.shape === "column" ? (["sonotubeBags", "fencePost"] as const) : []), ...PROJECT_GUIDES)} />
      </TocLayout>

      <Section
        id="material-estimates"
        eyebrow="Concrete material estimates"
        title={`Premix bags per cubic yard for ${SHAPES[project.shape].pluralName}`}
        intro={`Once the ${project.h1.toLowerCase()} gives you the volume, these bag counts per cubic yard, from published manufacturer yields, help you sense-check the order.`}
      >
        <div className="mt-10">
          <MaterialEstimates />
        </div>
      </Section>

      <section aria-labelledby="related-calculators" className="border-t border-line bg-cream">
        <div className="container-page py-14">
          <h2 id="related-calculators" className="text-2xl font-semibold tracking-tight text-ink">
            Related calculators
          </h2>
          <div className="mt-6">
            <CalculatorCards slugs={project.related} />
          </div>
        </div>
      </section>
    </>
  );
}
