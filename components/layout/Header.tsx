import { Calculator, ChevronDown } from "lucide-react";
import Link from "next/link";
import { calculatorLinks, mainNav } from "@/lib/site-config";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-stone-600 transition-colors hover:bg-stone-100 hover:text-ink";

export function Header() {
  const [home, ...rest] = mainNav;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            <li>
              <NavLink href={home.href} className={linkClass} activeClassName="text-ink">
                {home.label}
              </NavLink>
            </li>
            <li className="group relative">
              {/* Opens on hover and on keyboard focus (focus-within) without JavaScript. */}
              <NavLink
                href="/calculators"
                className={`${linkClass} inline-flex items-center gap-1`}
                activeClassName="text-ink"
              >
                Calculators <ChevronDown className="size-4" aria-hidden="true" />
              </NavLink>
              <ul className="invisible absolute left-0 top-full z-50 w-56 rounded-xl border border-line bg-white p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {calculatorLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink
                      href={link.href}
                      className="block rounded-md px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 hover:text-ink"
                      activeClassName="font-semibold text-ink"
                    >
                      Concrete {link.label.toLowerCase()} calculator
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
            {rest.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className={linkClass} activeClassName="text-ink">
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/#calculator"
            className="hidden items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-strong sm:inline-flex"
          >
            <Calculator className="size-4" aria-hidden="true" />
            Calculate now
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
