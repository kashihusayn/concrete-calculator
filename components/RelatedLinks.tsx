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
    <nav aria-label={title} className="not-prose mt-12 rounded-xl border border-line bg-paper p-5">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <ul className="mt-3 grid gap-3 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="group block rounded-lg p-2 -m-2 hover:bg-white">
              <span className="flex items-center gap-1.5 font-medium text-accent-strong group-hover:text-accent">
                {l.title}
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </span>
              <span className="mt-0.5 block text-sm text-stone-600">{l.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
