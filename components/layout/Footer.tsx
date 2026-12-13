import Link from "next/link";
import { CookieSettingsButton } from "@/components/cookie/CookieConsent";
import { calculatorLinks, siteConfig } from "@/lib/site-config";
import { Logo } from "./Logo";

const linkClass = "text-slate-300 transition-colors hover:text-white";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/authors/kashif-hussain", label: "Author" },
];

const RESOURCES = [
  { href: "/guides", label: "Guides" },
  { href: "/blog", label: "Blog" },
  { href: "/guides/how-to-measure-for-concrete", label: "How to measure for concrete" },
  { href: "/guides/cubic-yards-explained", label: "Cubic yards explained" },
  { href: "/methodology", label: "Concrete calculation help" },
];

const LEGAL = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <p className="text-sm font-bold text-white">{title}</p>
      <ul className="mt-4 grid gap-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-navy text-slate-300">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand" />
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12">
        <div>
          <Logo inverted />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Free concrete volume and premix bag estimates for slabs, footings, columns, walls and steps. Runs
            entirely in your browser, with every figure sourced.
          </p>
          <p className="mt-4 text-sm">
            Created by{" "}
            <Link href={siteConfig.author.path} rel="author" className="font-semibold text-white hover:underline">
              {siteConfig.author.name}
            </Link>
          </p>
        </div>
        <Column title="Quick Links" links={QUICK_LINKS} />
        <Column
          title="Popular Calculators"
          links={[
            { href: "/", label: "Concrete calculator" },
            ...calculatorLinks.map((l) => ({ href: l.href, label: `${l.label} calculator` })),
          ]}
        />
        <Column title="Resources" links={RESOURCES} />
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Estimates for planning only, not engineering advice.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={`${linkClass} cursor-pointer`} />
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
