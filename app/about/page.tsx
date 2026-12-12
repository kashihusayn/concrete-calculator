import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "About Concrete Calculator: what the site is for, how the calculator works, where its numbers come from, and what it does not do.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage title="About Concrete Calculator" crumbs={[{ name: "About", path: "/about" }]}>
      <h2>What this site is</h2>
      <p>
        {siteConfig.name} is a free, browser-based tool for estimating how much concrete a project needs. It is
        built for homeowners, DIYers and small contractors in the United States who want a quick, transparent
        answer before talking to a supplier — with metric units available for anyone who prefers them.
      </p>

      <h2>Who runs it</h2>
      <p>
        The site is created and edited by{" "}
        <Link href={siteConfig.author.path} rel="author">
          {siteConfig.author.name}
        </Link>
        , who builds the calculator, writes the guides and project pages, and keeps the sources up to date. His{" "}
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
  );
}
