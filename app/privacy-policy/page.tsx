import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { CONSENT_STORAGE_KEY } from "@/lib/consent";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Concrete Calculator handles information: calculator inputs stay in your browser, only your cookie choice is stored, and no analytics or ad tools are used.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <ContentPage
      title="Privacy Policy"
      crumbs={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
      meta={<>Last updated {siteConfig.legalLastUpdated}</>}
    >
      <p>
        This policy explains what information {siteConfig.name} (“we”, “us”) handles when you use{" "}
        {siteConfig.url.replace("https://", "")} (the “site”), and the choices you have. We have written it to
        match how the site actually works.
      </p>

      <h2>Summary</h2>
      <ul>
        <li>The calculator runs in your browser. Your measurements and prices are not sent to us or stored.</li>
        <li>The site does not use analytics, advertising or social media tracking tools.</li>
        <li>The only thing the site stores on your device is your cookie preference.</li>
        <li>No account is needed, and we do not ask for your name or contact details.</li>
      </ul>

      <h2>Calculator inputs</h2>
      <p>
        Dimensions, quantities, waste percentages and any prices you enter are processed by code running in your
        own browser. They are not transmitted to our servers or to any third party, and they are not saved in
        cookies or browser storage. When you reload or leave the page, they are gone.
      </p>

      <h2>Browser storage</h2>
      <p>
        When you make a choice in our cookie banner or settings panel, we save it in your browser&apos;s local
        storage under the key <code>{CONSENT_STORAGE_KEY}</code>. It contains your choices for the optional
        categories (analytics and marketing, true or false), a version number, and the date and time you made the
        choice. It stays until you clear your browser storage or change your choice. It is not sent to us. Details
        are in our <Link href="/cookie-policy">Cookie Policy</Link>.
      </p>
      <p>The site does not set any cookies of its own.</p>

      <h2>Analytics and advertising</h2>
      <p>
        We do not currently use any analytics, advertising, marketing or tracking services. If that changes, we
        will update this policy, and optional tools will load only after you consent.
      </p>

      <h2>Information collected by our hosting provider</h2>
      <p>
        Like any website, the site is delivered by a web server. When your browser requests a page, the hosting
        provider&apos;s systems may automatically process technical information such as your IP address, browser
        type, the page requested and the time of the request, typically for security, troubleshooting and
        delivering the site. We do not use this information to identify you or build profiles.
      </p>

      <h2>If you email us</h2>
      <p>
        If you contact us by email, we receive your email address and whatever you write. We use it only to reply
        and to improve the site, and we delete correspondence when it is no longer needed. The contact form on our
        contact page does not send anything itself — it opens your own email app.
      </p>

      <h2>Links to other websites</h2>
      <p>
        We link to sources such as manufacturer data sheets and government pages. When you follow a link, the
        other site&apos;s privacy practices apply.
      </p>

      <h2>Children</h2>
      <p>The site is intended for adults planning construction projects and is not directed to children under 13.</p>

      <h2>Your rights and choices</h2>
      <p>
        Depending on where you live, you may have rights to access, correct or delete personal information, or to
        object to or restrict its use. Because the site does not collect calculator data or use tracking, the only
        personal information we might hold is an email you sent us. To make a request, use the{" "}
        <Link href="/contact">contact page</Link>. You can change or withdraw your cookie choice at any time using
        “Cookie Settings” in the footer, or by clearing your browser storage.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change how the site handles information, we will update this page and the “last updated” date above.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy can be sent through our <Link href="/contact">contact page</Link>.
      </p>
    </ContentPage>
  );
}
