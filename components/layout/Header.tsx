import { ArrowRight, BrickWall, Calculator, ChevronDown, CircleDollarSign, Cylinder, Layers, Warehouse, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { mainNav } from "@/lib/site-config";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavLink } from "./NavLink";
import { ScrollHeader } from "./ScrollHeader";

/** Simple stairs icon in lucide's style (lucide has no plain stairs glyph). */
function StairsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 20h5v-5h5v-5h5V5h3" />
      <path d="M3 20h18V5" />
    </svg>
  );
}

const PROJECT_ICONS: Record<string, LucideIcon | typeof StairsIcon> = {
  "concrete-slab": Layers,
  "concrete-footing": Warehouse,
  "concrete-column": Cylinder,
  "concrete-wall": BrickWall,
  "concrete-steps": StairsIcon,
};

type MenuItem = { href: string; label: string; Icon: LucideIcon | typeof StairsIcon };
const MENU_ITEMS: MenuItem[] = [
  { href: "/", label: "Concrete Calculator", Icon: Calculator },
  { href: "/calculators/concrete-cost", label: "Concrete Cost Calculator", Icon: CircleDollarSign },
  ...PROJECTS.map((p) => ({ href: `/calculators/${p.slug}`, label: p.h1, Icon: PROJECT_ICONS[p.slug] ?? Calculator })),
];
/** Three columns in reading order: general tools, flat and foundation pours, vertical pours. */
const MENU_COLUMNS: MenuItem[][] = [MENU_ITEMS.slice(0, 2), MENU_ITEMS.slice(2, 5), MENU_ITEMS.slice(5)];

/* Pill-shaped links; the current page gets a soft orange pill (via aria-current). */
const linkClass =
  "rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-muted transition-colors hover:bg-cream hover:text-ink aria-[current=page]:bg-accent-soft aria-[current=page]:font-semibold aria-[current=page]:text-accent-strong";

export function Header() {
  const [home, ...rest] = mainNav;
  return (
    <ScrollHeader>
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-4 transition-[height] duration-300 ease-out motion-reduce:transition-none lg:h-20 group-data-[scrolled=true]/header:h-14 lg:group-data-[scrolled=true]/header:h-[3.75rem]">
        <Logo shrinkOnScroll />
        <nav aria-label="Main" className="relative hidden lg:block">
          <ul className="flex items-center gap-1">
            <li>
              <NavLink href={home.href} className={linkClass}>
                {home.label}
              </NavLink>
            </li>
            <li className="group">
              {/* Opens on hover and on keyboard focus (focus-within) without JavaScript. */}
              <NavLink href="/calculators" className={`${linkClass} inline-flex items-center gap-1`}>
                Calculators
                <ChevronDown className="size-4 transition-transform group-focus-within:rotate-180 group-hover:rotate-180" aria-hidden="true" />
              </NavLink>
              {/* Positioned against the whole nav so the wide panel stays centred on screen. */}
              <div className="invisible absolute left-1/2 top-full z-50 w-[46rem] -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="rounded-2xl border border-line bg-white p-3 shadow-xl shadow-navy/10">
                  <ul className="grid grid-cols-3 divide-x divide-line">
                    {MENU_COLUMNS.map((column, i) => (
                      <li key={i} className="grid content-start gap-1 px-2">
                        {column.map(({ href, label, Icon }) => (
                          <NavLink
                            key={href}
                            href={href}
                            className="group/item flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-cream aria-[current=page]:bg-accent-soft"
                          >
                            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover/item:bg-brand group-hover/item:text-white">
                              <Icon className="size-5" aria-hidden="true" />
                            </span>
                            <span className="text-[0.92rem] font-semibold leading-snug text-ink">{label}</span>
                          </NavLink>
                        ))}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/calculators"
                    className="mt-3 flex items-center justify-between rounded-xl border-t border-line px-4 pb-1.5 pt-4 text-[0.95rem] font-bold text-accent hover:text-accent-strong"
                  >
                    View All Calculators
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </Link>
                </div>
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
