import type { Metadata } from "next";
import Link from "next/link";
import { calculatorLinks } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-page py-20">
      <p className="text-sm font-semibold text-accent-strong">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">We couldn&apos;t find that page</h1>
      <p className="mt-3 max-w-xl text-stone-600">
        The page may have moved, or the link may be mistyped. These links should get you where you need to go:
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">
          Go to the concrete calculator
        </Link>
        <Link href="/faq" className="btn-secondary">
          Read the FAQ
        </Link>
      </div>
      <h2 className="mt-10 text-lg font-semibold text-ink">Project calculators</h2>
      <ul className="mt-3 grid gap-2 text-sm">
        {calculatorLinks.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="font-medium text-accent-strong underline underline-offset-2">
              Concrete {l.label.toLowerCase()} calculator
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
