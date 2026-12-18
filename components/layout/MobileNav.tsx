"use client";

import { Calculator, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { calculatorLinks, guideLinks, mainNav } from "@/lib/site-config";

export function MobileNav() {
  const pathname = usePathname();
  // The menu is "open for" a path; navigating to another page closes it automatically.
  const [openFor, setOpenFor] = useState<string | null>(null);
  const open = openFor === pathname;
  const close = () => setOpenFor(null);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-xl border border-line text-ink hover:bg-cream"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenFor(open ? null : pathname)}
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-line bg-white shadow-xl shadow-navy/10 group-data-[scrolled=true]/header:mt-2 group-data-[scrolled=true]/header:rounded-2xl group-data-[scrolled=true]/header:border"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <div className="container-page grid gap-6 py-5 text-[0.95rem]">
            <Link href="/#calculator" onClick={close} className="btn-primary w-full text-base">
              <Calculator className="size-4" aria-hidden="true" />
              Calculate Now
            </Link>
            <ul className="grid gap-1">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} aria-current={pathname === l.href ? "page" : undefined} className="block rounded-xl px-3 py-2.5 font-semibold text-ink hover:bg-cream aria-[current=page]:bg-accent-soft">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <p className="px-3 text-xs font-bold uppercase tracking-[0.14em] text-accent">Calculators</p>
              <ul className="mt-2 grid gap-1">
                <li>
                  <Link href="/calculators" onClick={close} className="block rounded-xl px-3 py-2.5 text-muted hover:bg-cream hover:text-ink">
                    All calculators
                  </Link>
                </li>
                {calculatorLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className="block rounded-xl px-3 py-2.5 text-muted hover:bg-cream hover:text-ink">
                      Concrete {l.label.toLowerCase()} calculator
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="px-3 text-xs font-bold uppercase tracking-[0.14em] text-accent">Guides</p>
              <ul className="mt-2 grid gap-1">
                {guideLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className="block rounded-xl px-3 py-2.5 text-muted hover:bg-cream hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      )}
    </div>
  );
}
