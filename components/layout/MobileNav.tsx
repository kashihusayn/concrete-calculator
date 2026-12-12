"use client";

import { Menu, X } from "lucide-react";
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
    <div className="md:hidden">
      <button
        type="button"
        className="inline-flex size-10 items-center justify-center rounded-md text-ink hover:bg-stone-100"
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
          className="absolute inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto border-b border-line bg-white shadow-lg"
          onKeyDown={(e) => e.key === "Escape" && close()}
        >
          <div className="container-page grid gap-6 py-5 text-sm">
            <ul className="grid gap-1">
              {mainNav.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={close} className="block rounded-md px-2 py-2 font-medium hover:bg-stone-100">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div>
              <p className="px-2 text-xs font-semibold uppercase tracking-wide text-muted">Calculators</p>
              <ul className="mt-2 grid gap-1">
                <li>
                  <Link href="/calculators" onClick={close} className="block rounded-md px-2 py-2 hover:bg-stone-100">
                    All calculators
                  </Link>
                </li>
                {calculatorLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className="block rounded-md px-2 py-2 hover:bg-stone-100">
                      Concrete {l.label.toLowerCase()} calculator
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="px-2 text-xs font-semibold uppercase tracking-wide text-muted">Guides</p>
              <ul className="mt-2 grid gap-1">
                {guideLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={close} className="block rounded-md px-2 py-2 hover:bg-stone-100">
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
