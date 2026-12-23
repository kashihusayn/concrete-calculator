import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { SceneImage } from "@/components/illustrations/scenes";
import type { GalleryItem, KeywordPoint, KeywordStep, ReferenceTable } from "@/data/project-guides";

/** Four short, page-specific highlights under the calculator. */
export function KeywordStrip({ items, label }: { items: KeywordPoint[]; label: string }) {
  return (
    <section aria-label={label} className="border-y border-line bg-white">
      <ul className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ title, text }) => (
          <li key={title} className="flex items-start gap-3.5">
            <span className="icon-tile size-11 shrink-0">
              <CheckCircle2 className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-bold text-ink">{title}</span>
              <span className="mt-0.5 block text-sm text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Three numbered, page-specific steps, each with a contextual link. */
export function KeywordSteps({ steps }: { steps: KeywordStep[] }) {
  return (
    <ol className="grid gap-5 md:grid-cols-3">
      {steps.map(({ title, text, href, linkText }, i) => (
        <li key={title} className="card flex h-full flex-col p-6">
          <span className="grid size-10 place-items-center rounded-xl bg-navy text-sm font-extrabold text-white">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
          <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{text}</p>
          <Link
            href={href}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-strong"
          >
            {linkText}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ol>
  );
}

/** Reference tables computed from the calculator. Rendered inside prose content. */
export function ReferenceCharts({ charts }: { charts: ReferenceTable[] }) {
  return (
    <>
      {charts.map((c) => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <p>{c.intro}</p>
          <div className="overflow-x-auto">
            <table>
              <thead>
                <tr>
                  {c.columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) => (i === 0 ? <th key={i} scope="row">{cell}</th> : <td key={i}>{cell}</td>))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {c.note && <p className="text-sm text-muted">{c.note}</p>}
        </div>
      ))}
    </>
  );
}

/** Linked pictures with captions; each picture and caption link to a related page. */
export function ImageGallery({ items }: { items: GalleryItem[] }) {
  return (
    <div className="not-prose my-6 grid gap-5 sm:grid-cols-2">
      {items.map(({ scene, href, caption, linkText }) => (
        <figure key={scene} className="card m-0 flex h-full flex-col p-5">
          <SceneImage name={scene} href={href} className="mx-auto h-44 w-full object-contain" />
          <figcaption className="mt-4 text-sm leading-relaxed text-muted">
            {caption}{" "}
            <Link href={href} className="font-semibold text-accent-strong underline underline-offset-2">
              {linkText}
            </Link>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
