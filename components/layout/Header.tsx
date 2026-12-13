import { ArrowRight, Calculator, ChevronDown } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { mainNav } from "@/lib/site-config";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";

/* Active page gets navy text and a short orange bar under the label (via aria-current). */
const linkClass =
  "relative rounded-lg px-3 py-2 text-[0.9rem] font-semibold text-muted transition-colors hover:text-ink after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-brand after:opacity-0 after:transition-opacity aria-[current=page]:text-ink aria-[current=page]:after:opacity-100";

export function Header() {
  const [home, ...rest] = mainNav;
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Logo />
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-0.5">
            <li>
              <NavLink href={home.href} className={linkClass}>
                {home.label}
              </NavLink>
            </li>
            <li className="group relative">
              {/* Opens on hover and on keyboard focus (focus-within) without JavaScript. */}
              <NavLink href="/calculators" className={`${linkClass} inline-flex items-center gap-1`}>
                Calculators
                <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
              </NavLink>
              <div className="invisible absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="rounded-2xl border border-line bg-white p-2 shadow-xl shadow-navy/10">
                  {PROJECTS.map((p) => (
                    <li key={p.slug}>
                      <NavLink
                        href={`/calculators/${p.slug}`}
                        className="block rounded-xl px-3 py-2.5 hover:bg-cream aria-[current=page]:bg-accent-soft"
                      >
                        <span className="block text-sm font-semibold text-ink">{p.breadcrumb} calculator</span>
                        <span className="mt-0.5 line-clamp-1 block text-xs text-muted">{p.lead}</span>
                      </NavLink>
                    </li>
                  ))}
                  <li className="mt-1 border-t border-line pt-1">
                    <Link
                      href="/calculators"
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-accent hover:bg-cream"
                    >
                      All calculators
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            {rest.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className={linkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#calculator" className="btn-primary hidden sm:inline-flex">
            <Calculator className="size-4" aria-hidden="true" />
            Calculate Now
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
