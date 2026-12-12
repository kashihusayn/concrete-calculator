import Link from "next/link";
import { CookieSettingsButton } from "@/components/cookie/CookieConsent";
import { Logo } from "./Logo";
import { calculatorLinks, footerLegalLinks, guideLinks, siteConfig } from "@/lib/site-config";

const linkClass = "text-stone-600 hover:text-ink hover:underline underline-offset-2";

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-stone-600">
            Free concrete volume and bag estimates that run entirely in your browser. Estimates only — confirm
            quantities with your supplier before ordering.
          </p>
          <p className="mt-3 text-sm text-stone-600">
            Created by{" "}
            <Link href={siteConfig.author.path} rel="author" className="font-medium text-ink hover:underline">
              {siteConfig.author.name}
            </Link>
          </p>
        </div>
        <nav aria-label="Calculators">
          <p className="text-sm font-semibold text-ink">Calculators</p>
          <ul className="mt-3 grid gap-2 text-sm">
            <li>
              <Link href="/" className={linkClass}>
                Concrete calculator
              </Link>
            </li>
            {calculatorLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label} calculator
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Guides">
          <p className="text-sm font-semibold text-ink">Guides</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {guideLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className={linkClass}>
                Blog
              </Link>
            </li>
            <li>
              <Link href="/faq" className={linkClass}>
                FAQ
              </Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Site information">
          <p className="text-sm font-semibold text-ink">Site</p>
          <ul className="mt-3 grid gap-2 text-sm">
            {footerLegalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={`${linkClass} cursor-pointer text-left`} />
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-xs text-stone-500">
          © {new Date().getFullYear()} {siteConfig.name}. Results are estimates for planning purposes and are not
          engineering advice.
        </p>
      </div>
    </footer>
  );
}
