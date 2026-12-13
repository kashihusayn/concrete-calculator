import Link from "next/link";
import { Byline } from "@/components/Byline";
import { FaqList } from "@/components/FaqList";
import { PageHeader } from "@/components/PageHeader";
import { FeatureStrip } from "@/components/sections/FeatureStrip";
import { TableOfContents } from "@/components/TableOfContents";
import { HOME_FAQS, MORE_FAQS } from "@/data/faqs";
import { PROJECTS } from "@/data/projects";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { SHAPES } from "@/lib/shapes";

const DESCRIPTION =
  "Concrete calculator FAQ: cubic yards, bags per yard, waste factor, metric units, bag yields and project-specific questions about estimating concrete.";

export const metadata = pageMetadata({
  title: "Concrete Calculator FAQ",
  description: DESCRIPTION,
  path: "/faq",
});

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function FaqPage() {
  const categories = [
    { id: "general", label: "General" },
    ...PROJECTS.map((p) => ({ id: `faq-${p.slug}`, label: capitalize(SHAPES[p.shape].pluralName) })),
  ];
  return (
    <>
      <JsonLd data={webPageJsonLd({ name: "Concrete calculator FAQ", description: DESCRIPTION, path: "/faq" })} />
      <PageHeader
        title="Concrete Calculator FAQ"
        eyebrow="Frequently asked questions"
        lead="Common questions about estimating concrete and using the concrete calculator, with links to the calculator for each project type."
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        meta={<Byline />}
      />
      <div className="container-page grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14">
        <div className="lg:hidden">
          <TableOfContents items={categories} variant="inline" />
        </div>
        <div className="grid min-w-0 max-w-3xl gap-12">
          <section aria-labelledby="general">
            <h2 id="general" className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-ink">
              General
            </h2>
            <div className="mt-4">
              <FaqList faqs={[...HOME_FAQS, ...MORE_FAQS]} />
            </div>
          </section>
          {PROJECTS.map((p) => (
            <section key={p.slug} aria-labelledby={`faq-${p.slug}`}>
              <h2 id={`faq-${p.slug}`} className="scroll-mt-24 text-2xl font-extrabold tracking-tight text-ink">
                {capitalize(SHAPES[p.shape].pluralName)}
              </h2>
              <div className="mt-4">
                <FaqList faqs={p.faqs} />
              </div>
              <p className="mt-3 text-sm">
                <Link
                  href={`/calculators/${p.slug}`}
                  className="font-medium text-accent-strong underline underline-offset-2"
                >
                  Open the {p.breadcrumb.toLowerCase()} calculator
                </Link>
              </p>
            </section>
          ))}
        </div>
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <TableOfContents items={categories} />
          </div>
        </aside>
      </div>
      <FeatureStrip className="border-t border-line bg-white" />
    </>
  );
}
