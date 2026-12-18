import { ArrowRight, Calculator, ChevronDown } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { mainNav } from "@/lib/site-config";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";
import { ScrollHeader } from "./ScrollHeader";

/* Pill-shaped links; the current page gets a soft orange pill (via aria-current). */
const linkClass =
  "rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-muted transition-colors hover:bg-cream hover:text-ink aria-[current=page]:bg-accent-soft aria-[current=page]:font-semibold aria-[current=page]:text-accent-strong";

export function Header() {
  const [home, ...rest] = mainNav;
  return (
    <ScrollHeader>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 transition-[height] duration-300 ease-out motion-reduce:transition-none lg:h-20 group-data-[scrolled=true]/header:h-14 lg:group-data-[scrolled=true]/header:h-[3.75rem]">
        <Logo shrinkOnScroll />
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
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
              <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <ul className="rounded-2xl border border-line bg-white p-2 shadow-xl shadow-navy/10">
                  {PROJECTS.map((p) => (
                    <li key={p.slug}>
                      <NavLink
                        href={`/calculators/${p.slug}`}
                        className="block rounded-xl px-3 py-2.5 hover:bg-cream aria-[current=page]:bg-accent-soft"
                      >
                        <span className="block text-sm font-semibold text-ink">{p.breadcrumb} Calculator</span>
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
          <Link
            href="/#calculator"
            className="hidden min-h-11 items-center transition-all duration-300 group-data-[scrolled=true]/header:min-h-10 gap-2 rounded-lg bg-gradient-to-r from-accent to-accent-strong px-5 text-sm font-bold text-white shadow-md shadow-accent/25 transition hover:shadow-lg hover:shadow-accent/30 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
          >
            <Calculator className="size-4" aria-hidden="true" />
            Calculate Now
          </Link>
          <MobileNav />
        </div>
      </div>
    </ScrollHeader>
  );
}
