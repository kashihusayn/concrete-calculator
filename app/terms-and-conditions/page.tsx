import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms for using Concrete Calculator: estimates only, no warranty of accuracy, limits on liability for ordering decisions, acceptable use and intellectual property.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms and Conditions"
      crumbs={[{ name: "Terms and Conditions", path: "/terms-and-conditions" }]}
      meta={<>Last updated {siteConfig.legalLastUpdated}</>}
    >
      <p>
        These terms apply to your use of {siteConfig.name} at {siteConfig.url.replace("https://", "")} (the
        “site”). By using the site, you agree to them. If you do not agree, please do not use the site.
      </p>

      <h2>1. What the site provides</h2>
      <p>
        The site offers free calculators and general information for estimating concrete quantities. Results are
        approximate estimates for planning purposes only.
      </p>

      <h2>2. Accuracy and estimates</h2>
      <p>
        Calculator results depend on the measurements you enter and on assumptions such as published bag yields
        and the waste percentage you choose. Actual material needs can differ because of site conditions,
        measuring errors, product differences and other factors. Bag yields vary by brand and product. You are
        responsible for checking quantities with your supplier and on the product you buy before ordering.
      </p>
      <p>
        The site does not provide engineering, structural, architectural or building-code advice, and nothing on it
        determines whether a design is safe or compliant. See our <Link href="/disclaimer">Disclaimer</Link>.
      </p>

      <h2>3. No warranty</h2>
      <p>
        The site and its content are provided “as is” and “as available”, without warranties of any kind, whether
        express or implied, including warranties of accuracy, completeness, fitness for a particular purpose and
        non-infringement, to the fullest extent permitted by law.
      </p>

      <h2>4. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, we are not liable for any loss or damage arising from your use of,
        or reliance on, the site — including the cost of ordering too much or too little material, delays, wasted
        materials, rework, or property damage. Some jurisdictions do not allow certain limitations, so some of
        these may not apply to you.
      </p>

      <h2>5. Acceptable use</h2>
      <p>You agree not to:</p>
      <ul>
        <li>use the site for any unlawful purpose;</li>
        <li>attempt to disrupt, overload or gain unauthorized access to the site or its hosting;</li>
        <li>scrape or copy the site&apos;s content in bulk for republication;</li>
        <li>present the site&apos;s content as your own professional advice to others.</li>
      </ul>

      <h2>6. Intellectual property</h2>
      <p>
        The site&apos;s text, design, diagrams and code are owned by the site operator unless stated otherwise. You
        may use the calculators and share links to pages. Product names and trademarks mentioned belong to their
        owners and are used only to identify cited sources.
      </p>

      <h2>7. Links to other sites</h2>
      <p>
        The site links to third-party resources such as manufacturer data sheets. We do not control those sites and
        are not responsible for their content or availability.
      </p>

      <h2>8. Availability and changes</h2>
      <p>
        We may change, suspend or discontinue any part of the site at any time without notice. We may update these
        terms; the “last updated” date shows when they last changed. Continuing to use the site after a change
        means you accept the updated terms.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These terms are governed by the laws of the jurisdiction in which the site operator is established,
        without regard to conflict-of-law rules, except where the law of your place of residence requires
        otherwise.
      </p>

      <h2>10. Contact</h2>
      <p>
        Questions about these terms can be sent through our <Link href="/contact">contact page</Link>.
      </p>
    </ContentPage>
  );
}
