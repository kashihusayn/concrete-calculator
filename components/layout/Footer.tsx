import Link from "next/link";
import { CookieSettingsButton } from "@/components/cookie/CookieConsent";
import { PROJECTS } from "@/data/projects";
import { siteConfig } from "@/lib/site-config";
import { Logo } from "./Logo";

/*
 * Site-wide footer: a call-to-action band, four link columns and a bottom bar.
 * Server component; only the cookie-settings button is a small client island.
 */

interface FooterLink {
  href: string;
  label: string;
}

const calcLabel: Record<string, string> = {
  "concrete-slab": "Slab Calculator",
  "concrete-footing": "Footing Calculator",
  "concrete-column": "Round Column Calculator",
  "concrete-wall": "Wall Calculator",
  "concrete-steps": "Concrete Steps Calculator",
};

const CALCULATORS: FooterLink[] = [
  { href: "/", label: "Concrete Calculator" },
  { href: "/calculators/concrete-cost", label: "Concrete Cost Calculator" },
  ...PROJECTS.map((p) => ({ href: `/calculators/${p.slug}`, label: calcLabel[p.slug] ?? p.h1 })),
];

const RESOURCES: FooterLink[] = [
  { href: "/guides", label: "Concrete Guides" },
  { href: "/methodology#formulas", label: "Concrete Calculation Formulas" },
  { href: "/guides/how-to-measure-for-concrete", label: "Project Planning Guide" },
  { href: "/#how-to-use", label: "Concrete Calculator Help" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
];

const COMPANY: FooterLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQ" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

const TOOLS: FooterLink[] = [
  { href: "/#quick-estimate", label: "Quick concrete estimate" },
  { href: "/#calculator", label: "Full calculator, every shape" },
  { href: "/methodology#bag-yields", label: "Bag yield reference" },
  { href: "/guides/cubic-yards-explained", label: "Cubic yard conversions" },
];

const linkClass =
  "inline-flex items-center gap-1.5 text-[0.94rem] text-muted transition-colors duration-150 hover:text-accent focus-visible:text-accent";

function LinkColumn({ title, links }: { title: string; links: FooterLink[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-bold uppercase tracking-[0.12em] text-ink">{title}</h2>
      <ul className="mt-5 grid gap-3">
        {links.map((l) => (
          <li key={`${l.href}-${l.label}`}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Simplified brand glyphs (24×24), drawn inline so no icon library or image is loaded. */
const SOCIAL_ICONS: Record<(typeof siteConfig.social)[number]["network"], React.ReactNode> = {
  x: <path d="M4 4l6.6 8.6L4.3 20h2.2l5.2-6 4.6 6H20l-6.9-9 5.9-7h-2.2l-4.8 5.6L7.7 4H4z" />,
  facebook: <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21h3z" />,
  linkedin: (
    <path d="M6.5 8.8H3.6V20h2.9V8.8zM5 4a1.7 1.7 0 100 3.4A1.7 1.7 0 005 4zm15 9.6c0-3-1.6-4.9-4.2-4.9-1.4 0-2.4.8-2.8 1.5V8.8H10.2V20h2.9v-5.6c0-1.5.6-2.5 1.9-2.5 1.2 0 1.9.9 1.9 2.5V20H20v-6.4z" />
  ),
  youtube: (
    <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15V9l5.2 3L10 15z" />
  ),
  instagram: (
    <path d="M12 7.3a4.7 4.7 0 100 9.4 4.7 4.7 0 000-9.4zm0 7.7a3 3 0 110-6 3 3 0 010 6zm4.9-7.9a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0zM17 3H7a4 4 0 00-4 4v10a4 4 0 004 4h10a4 4 0 004-4V7a4 4 0 00-4-4zm2.3 14A2.3 2.3 0 0117 19.3H7A2.3 2.3 0 014.7 17V7A2.3 2.3 0 017 4.7h10A2.3 2.3 0 0119.3 7v10z" />
  ),
  pinterest: (
    <path d="M12 3a9 9 0 00-3.3 17.4c-.1-.7-.1-1.8 0-2.6l1.1-4.6s-.3-.6-.3-1.4c0-1.3.8-2.3 1.7-2.3.8 0 1.2.6 1.2 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 3-1.8 3-4.4 0-2.3-1.7-3.9-4-3.9a4.2 4.2 0 00-4.4 4.2c0 .8.3 1.7.7 2.2l.1.3-.3 1.1c0 .2-.2.2-.4.1-1.2-.6-2-2.4-2-3.8 0-3.1 2.3-6 6.5-6 3.4 0 6.1 2.4 6.1 5.7 0 3.4-2.1 6.1-5.1 6.1-1 0-1.9-.5-2.2-1.1l-.6 2.3c-.2.9-.8 1.9-1.2 2.6A9 9 0 1012 3z" />
  ),
};

const SOCIAL_ICON_CLASS =
  "grid size-10 place-items-center rounded-full border border-line bg-white text-ink transition-colors";

function SocialLinks() {
  if (siteConfig.social.length === 0) return null;
  return (
    <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Social media">
      {siteConfig.social.map((s) => {
        const icon = (
          <svg viewBox="0 0 24 24" className="size-[1.1rem]" fill="currentColor" aria-hidden="true">
            {SOCIAL_ICONS[s.network]}
          </svg>
        );
        // No profile URL yet: show the icon only, without a link, and hide it from screen readers.
        if (!s.href) {
          return (
            <li key={s.network} aria-hidden="true">
              <span className={SOCIAL_ICON_CLASS} title={s.label}>
                {icon}
              </span>
            </li>
          );
        }
        return (
          <li key={s.network}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer me"
              className={`${SOCIAL_ICON_CLASS} hover:border-brand hover:bg-brand hover:text-white`}
            >
              {icon}
              <span className="sr-only">
                {siteConfig.name} on {s.label} (opens in a new tab)
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto">
      {/* ---------- Call to action ---------- */}
      <section aria-labelledby="footer-cta-title" className="border-t border-line bg-white">
        <div className="container-page py-12 sm:py-16">
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-10 sm:px-10 sm:py-12">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-brand" />
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <h2 id="footer-cta-title" className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Calculate Concrete with Confidence
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-300 sm:text-lg">
                  Use our free concrete calculators to estimate concrete quantities for your next construction project.
                </p>
              </div>
              <Link
                href="/#calculator"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 self-start rounded-full bg-accent px-7 text-base font-semibold text-white transition-colors hover:bg-brand md:self-auto"
              >
                Calculate Now
                <ArrowIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Main footer ---------- */}
      <div className="cv-auto border-t border-line bg-mist">
        <div className="container-page grid gap-x-12 gap-y-12 py-14 sm:grid-cols-2 sm:py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-[0.94rem] leading-relaxed text-muted">
              Free concrete estimation tools for construction projects. Calculate concrete quantities, materials and
              bag requirements directly in your browser.
            </p>
            <SocialLinks />
            <div className="mt-8 rounded-2xl border border-line bg-white p-5">
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-accent">Concrete Calculator Tools</h2>
              <ul className="mt-3 grid gap-2">
                {TOOLS.map((t) => (
                  <li key={t.href}>
                    <Link href={t.href} className={`${linkClass} text-sm`}>
                      <span className="size-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                      {t.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <LinkColumn title="Calculators" links={CALCULATORS} />
          <LinkColumn title="Resources" links={RESOURCES} />
          <div>
            <LinkColumn title="Company" links={COMPANY} />
            <CookieSettingsButton className={`${linkClass} mt-3 cursor-pointer text-left`} />
          </div>
        </div>

        {/* ---------- Bottom bar ---------- */}
        <div className="border-t border-line">
          <div className="container-page grid gap-4 py-6 text-sm text-muted md:grid-cols-3 md:items-center">
            <p>
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <p className="flex items-center gap-3 md:justify-center">
              <Link href="/privacy-policy" className="transition-colors hover:text-accent">
                Privacy Policy
              </Link>
              <span aria-hidden="true" className="text-concrete">
                |
              </span>
              <Link href="/terms-and-conditions" className="transition-colors hover:text-accent">
                Terms and Conditions
              </Link>
            </p>
            <p className="md:text-right">
              <Link href="/contact" className="font-semibold text-ink transition-colors hover:text-accent">
                Contact us or report an issue
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
