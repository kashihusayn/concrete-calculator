import { FlaskConical, ListChecks, Lock, ScrollText } from "lucide-react";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { HeroIllustration } from "@/components/illustrations/scenes";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const DESCRIPTION =
  "About Concrete Calculator: what the site is for, how the calculator works, where its numbers come from, and what it does not do.";

export const metadata = pageMetadata({
  title: "About Us",
  description: DESCRIPTION,
  path: "/about",
});

/** How the site earns trust. Each point describes something the site actually does. */
const PRINCIPLES = [
  {
    icon: ScrollText,
    title: "Sourced numbers",
    text: "Bag yields come from manufacturer data sheets and unit conversions from NIST. Each one links to its source.",
  },
  {
    icon: ListChecks,
    title: "Math you can check",
    text: "Every result shows the step-by-step working, so you can verify each number yourself.",
  },
  {
    icon: FlaskConical,
    title: "Tested against the tool",
    text: "Worked examples in our guides and posts are checked against the calculator by automated tests.",
  },
  {
    icon: Lock,
    title: "Private by design",
    text: "Calculations run in your browser. Your measurements and prices are never sent anywhere.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "About Concrete Calculator",
          description: DESCRIPTION,
          path: "/about",
          type: "AboutPage",
        })}
      />
      <ContentPage
        title="About Concrete Calculator"
        eyebrow="About us"
        lead="A free, transparent concrete calculator for homeowners, DIYers and small contractors, built on published sources."
        crumbs={[{ name: "About", path: "/about" }]}
        illustration={<HeroIllustration />}
      >
        <h2>What this site is</h2>
        <p>
          {siteConfig.name} is a free, browser-based tool for estimating how much concrete a project needs. It is
          built for homeowners, DIYers and small contractors in the United States who want a quick, transparent
          answer before talking to a supplier — with metric units available for anyone who prefers them.
        </p>

        <h2>Our mission</h2>
        <p>
          Ordering too little concrete stops a pour halfway; ordering too much wastes money and leaves a heavy mess.
          Our goal is to help you order the right amount the first time, with numbers you can check rather than take
          on trust.
        </p>
        <div className="not-prose mt-6">
        <ul className="grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="card p-5">
              <span className="icon-tile">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </li>
          ))}
        </ul>
        </div>

        <h2>Who runs it</h2>
        <p>
          The site is created and edited by{" "}
          <Link href={siteConfig.author.path} rel="author">
            {siteConfig.author.name}
          </Link>
          , who builds the calculator, writes the guides and project pages, and keeps the sources up to date. The{" "}
          <Link href={siteConfig.author.path}>author page</Link> explains the editorial standards every page follows.
        </p>

        <h2>How it works</h2>
        <p>
          The calculator uses standard geometry and exact unit conversions, and converts volume into bag counts using
          yields published on manufacturer data sheets. Every result shows its working, and every bag yield links to
          its source. The full method is on our <Link href="/methodology">methodology and sources</Link> page. The
          worked examples on our project pages are checked against the calculator by automated tests, so the text and
          the tool agree.
        </p>

        <h2>What we do not do</h2>
        <ul>
          <li>We do not provide engineering, structural or building-code advice.</li>
          <li>We do not sell concrete, provide quotes or refer contractors.</li>
          <li>We do not have price data; cost estimates use only prices you type in.</li>
          <li>We do not collect your measurements: calculations run in your browser.</li>
        </ul>
        <p>
          For anything structural — footings, foundations, retaining walls, load-bearing columns — please work with
          your local building department or a qualified professional.
        </p>

        <h2>Independence</h2>
        <p>
          We cite manufacturer data sheets because they are the primary source for bag yields. We are not affiliated
          with, sponsored by or endorsed by any manufacturer, supplier or industry organization mentioned on this
          site.
        </p>

        <h2>Corrections and feedback</h2>
        <p>
          If you find an error or have a suggestion, please get in touch through the{" "}
          <Link href="/contact">contact page</Link>. We review the content when sources change; the date each page
          was last reviewed is shown where relevant.
        </p>
      </ContentPage>
    </>
  );
}
