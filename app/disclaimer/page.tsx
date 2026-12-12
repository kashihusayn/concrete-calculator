import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { SourceLink } from "@/components/SourceLink";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "Concrete Calculator gives approximate material estimates for general information only — not engineering or building-code advice. Verify quantities before ordering.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <ContentPage
      title="Disclaimer"
      crumbs={[{ name: "Disclaimer", path: "/disclaimer" }]}
      meta={<>Last updated {siteConfig.legalLastUpdated}</>}
    >
      <h2>Estimates only</h2>
      <p>
        The calculators on {siteConfig.name} provide approximate material estimates for general informational
        purposes. Results depend entirely on the measurements and settings you enter and on the assumptions
        described on our <Link href="/methodology">methodology page</Link>. Real projects often need a different
        amount because of uneven ground, form movement, excavation, spillage and product differences.
      </p>

      <h2>Not professional advice</h2>
      <p>
        Nothing on this site is engineering, structural, architectural or building-code advice. The calculator does
        not determine slab or footing thickness, concrete strength (PSI), reinforcement, base preparation, frost
        depth, drainage or code compliance. It does not replace a qualified contractor, engineer, supplier or your
        local building department. For footings, foundations, retaining walls, load-bearing columns, stairs and any
        other structural or regulated work, consult the appropriate professional or authority.
      </p>

      <h2>Verify before ordering</h2>
      <ul>
        <li>Confirm quantities with your concrete supplier before placing an order.</li>
        <li>Check the yield printed on the specific bag you buy — yields vary by brand and product.</li>
        <li>Prices are never provided by this site; any cost shown is based only on prices you entered.</li>
      </ul>

      <h2>Safety</h2>
      <p>
        Wet concrete and cement-based mixes can be hazardous. Manufacturer data sheets warn that they can cause
        severe skin burns and serious eye damage, and that prolonged or repeated inhalation of dust may cause lung
        damage, and they recommend impervious gloves (such as nitrile), a mask and eye protection.{" "}
        <SourceLink id="quikrete-1101" /> Always read the safety information on the product you use.
      </p>

      <h2>No affiliation</h2>
      <p>
        References to manufacturers and products are for citation only. We are not affiliated with or endorsed by
        them.
      </p>

      <p>
        See also our <Link href="/terms-and-conditions">Terms and Conditions</Link>.
      </p>
    </ContentPage>
  );
}
