import { Mail } from "lucide-react";
import Link from "next/link";
import { ContentPage } from "@/components/ContentPage";
import { MailtoForm } from "@/components/MailtoForm";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

const DESCRIPTION =
  "How to contact Concrete Calculator with corrections, feedback or questions about the site. We do not provide quotes, contractor referrals or engineering advice.";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: DESCRIPTION,
  path: "/contact",
});

export default function ContactPage() {
  const email = siteConfig.contactEmail;
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Contact Concrete Calculator",
          description: DESCRIPTION,
          path: "/contact",
          type: "ContactPage",
        })}
      />
      <ContentPage title="Contact us" crumbs={[{ name: "Contact", path: "/contact" }]}>
        <p>
          We welcome corrections, feedback on the calculator, and suggestions for new guides. If you think a number,
          formula or source on this site is wrong, please tell us — accuracy matters more to us than anything else
          here.
        </p>

        {email ? (
          <>
            <h2>Email</h2>
            <p className="flex items-center gap-2">
              <Mail className="size-5 text-muted" aria-hidden="true" />
              <a href={`mailto:${email}`}>{email}</a>
            </p>
            <p>Or write your message below and we&apos;ll open it in your email app for you to send:</p>
            <div className="not-prose">
              <MailtoForm email={email} />
            </div>
          </>
        ) : (
          <div className="not-prose rounded-xl border border-line bg-cream p-5 text-muted">
            <h2 className="mt-0 text-lg font-semibold text-ink">Email</h2>
            <p className="mt-2">
              A contact email address has not been published yet. Please check back soon.
            </p>
          </div>
        )}

        <h2>What we can and cannot help with</h2>
        <ul>
          <li>
            <strong>We can:</strong> fix errors, explain how the calculator works, and consider feature requests.
          </li>
          <li>
            <strong>We cannot:</strong> provide price quotes, sell concrete, refer contractors, or give engineering,
            structural or building-code advice for a specific project. For that, contact your local building
            department, a supplier, or a qualified professional.
          </li>
        </ul>
        <p>
          Before writing, you may find your answer in the <Link href="/faq">FAQ</Link> or on the{" "}
          <Link href="/methodology">methodology page</Link>. Please do not send personal information you do not need
          to share. See our <Link href="/privacy-policy">Privacy Policy</Link> for how we handle emails.
        </p>
      </ContentPage>
    </>
  );
}
