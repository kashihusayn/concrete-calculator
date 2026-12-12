import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { JsonLd } from "@/components/JsonLd";
import { LINKS } from "@/data/links";
import { pageMetadata, profilePageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const { author } = siteConfig;

const DESCRIPTION = `${author.name} is the creator and editor of Concrete Calculator. Learn what he does on the site, how pages are researched and checked, and how to report an error.`;

export const metadata = pageMetadata({
  title: `${author.name} — Creator and Editor`,
  description: DESCRIPTION,
  path: author.path,
});

const PAGES = [
  LINKS.home,
  LINKS.slab,
  LINKS.footing,
  LINKS.column,
  LINKS.wall,
  LINKS.steps,
  LINKS.measure,
  LINKS.cubicYards,
  LINKS.bagsVsReadyMix,
  LINKS.methodology,
];

export default function AuthorPage() {
  return (
    <ContentPage
      title={author.name}
      lead={`${author.role}.`}
      crumbs={[
        { name: "About", path: "/about" },
        { name: author.name, path: author.path },
      ]}
    >
      <JsonLd data={profilePageJsonLd({ description: DESCRIPTION })} />

      <h2>About Kashif</h2>
      <p>
        {author.name} created {siteConfig.name} and is responsible for everything on it: the calculator itself, the
        project pages, the guides, and the methodology behind the numbers. The site&apos;s aim is to give
        homeowners, DIYers and small contractors a concrete estimate they can check for themselves, with the
        formulas, sources and arithmetic shown instead of a single unexplained number.
      </p>

      <h2>What Kashif does on this site</h2>
      <ul>
        <li>
          <strong>Builds and maintains the calculator</strong>, including the volume formulas for each shape, unit
          conversions, input checks and bag-count rounding.
        </li>
        <li>
          <strong>Sources the figures.</strong> Bag yields come from manufacturer data sheets and unit definitions
          from NIST. Every figure links to its source on the{" "}
          <Link href="/methodology">methodology and sources</Link> page.
        </li>
        <li>
          <strong>Writes and checks the worked examples.</strong> Each example on a project page is run through the
          real calculator by automated tests, so the text and the tool cannot quietly disagree.
        </li>
        <li>
          <strong>Reviews pages</strong> when sources change, and fixes errors that readers report.
        </li>
      </ul>

      <h2>Editorial standards</h2>
      <ul>
        <li>
          <strong>Primary sources first.</strong> Product figures come from the manufacturer&apos;s own documents;
          if no reliable source exists for a figure, it is left out rather than estimated.
        </li>
        <li>
          <strong>Estimates, not advice.</strong> The site explains how to estimate material volume. It does not
          give engineering, structural or building-code advice, and structural topics point readers to their
          building department or a qualified professional.
        </li>
        <li>
          <strong>No invented data.</strong> No made-up prices, reviews, ratings or testimonials. Cost estimates use
          only prices the reader types in.
        </li>
        <li>
          <strong>Independence.</strong> The site is not sponsored by or affiliated with any manufacturer or supplier
          it mentions.
        </li>
        <li>
          <strong>Corrections.</strong> Reported errors are checked against the source and fixed, and the page&apos;s
          “last reviewed” date is updated.
        </li>
      </ul>

      <h2>Pages by Kashif Hussain</h2>
      <ul>
        {PAGES.map((p) => (
          <li key={p.href}>
            <Link href={p.href}>{p.title}</Link> — {p.description}
          </li>
        ))}
      </ul>

      <h2>Get in touch</h2>
      <p>
        Found a mistake or have a suggestion? Use the <Link href="/contact">contact page</Link>. Read more about the
        site on the <Link href="/about">About page</Link>.
      </p>
    </ContentPage>
  );
}
