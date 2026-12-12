import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { CookieSettingsButton } from "@/components/cookie/CookieConsent";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Cookie Policy",
  description:
    "What cookies and browser storage Concrete Calculator uses: one local storage entry to remember your consent choice, and no analytics or advertising cookies.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <ContentPage
      title="Cookie Policy"
      crumbs={[{ name: "Cookie Policy", path: "/cookie-policy" }]}
      meta={<>Last updated {siteConfig.legalLastUpdated}</>}
    >
      <p>
        Cookies are small files a website saves in your browser. Local storage is a similar browser feature. This
        page explains how {siteConfig.name} uses them — which is very little.
      </p>

      <h2>What we use</h2>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Type</th>
              <th scope="col">Category</th>
              <th scope="col">Purpose</th>
              <th scope="col">Duration</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <code>{CONSENT_STORAGE_KEY}</code>
              </td>
              <td>Local storage</td>
              <td>Necessary</td>
              <td>Remembers your choices in the cookie banner so we do not ask on every page.</td>
              <td>Until you clear it or change your choice</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        That is the only item. The site sets no cookies of its own, and your calculator entries are never stored.
        Storage used to remember consent may itself be covered by privacy laws in some places; we treat it as
        strictly necessary because it is needed to respect your choice.
      </p>

      <h2>Optional categories</h2>
      <ul>
        <li>
          <strong>Analytics</strong> — off by default. The site does not currently use any analytics service.
        </li>
        <li>
          <strong>Marketing</strong> — off by default. The site does not currently use any advertising or marketing
          service.
        </li>
      </ul>
      <p>
        The banner lets you accept or reject these categories in advance. If we ever add such a service, it will
        load only for visitors who have allowed that category, and we will ask everyone again and update this page.
      </p>

      <h2>Changing your choice</h2>
      <p>
        You can review or change your choice at any time: <CookieSettingsButton className="font-medium text-accent-strong underline underline-offset-2" />.
        You can also delete the stored choice by clearing site data in your browser settings; the banner will
        then appear again.
      </p>

      <h2>More information</h2>
      <p>
        See our <Link href="/privacy-policy">Privacy Policy</Link>, or <Link href="/contact">contact us</Link> with
        questions.
      </p>
    </ContentPage>
  );
}
