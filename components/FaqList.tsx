import type { Faq } from "@/types/content";

/** Accessible FAQ accordion using native <details>, so it works without JavaScript. */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="not-prose grid gap-3">
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className="group rounded-2xl border border-line bg-white px-5 py-4 transition-colors open:border-orange-200 open:bg-cream [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <Heading className="text-base font-bold text-ink">{faq.question}</Heading>
            <span
              aria-hidden="true"
              className="grid size-7 shrink-0 place-items-center rounded-full bg-accent-soft text-lg leading-none text-brand transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-muted">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
