import { ArrowRight } from "lucide-react";
import Link from "next/link";

export interface RelatedLink {
  href: string;
  title: string;
  description: string;
}

/** "Keep reading" block of descriptive internal links, used at the end of guides and project pages. */
export function RelatedLinks({ title = "Related calculators and guides", links }: { title?: string; links: RelatedLink[] }) {
  return (
    <nav aria-label={title} className="not-prose mt-12 rounded-2xl border border-line bg-cream p-6">
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group block h-full rounded-xl border border-line bg-white p-4 transition-colors hover:border-orange-200">
              <span className="flex items-center gap-1.5 font-semibold text-ink group-hover:text-accent">
                {l.title}
                <ArrowRight className="size-3.5 text-brand transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="mt-1 block text-sm text-muted">{l.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
