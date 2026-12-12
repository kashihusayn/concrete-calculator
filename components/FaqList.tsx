import type { Faq } from "@/types/content";

/** Accessible FAQ accordion using native <details>, so it works without JavaScript. */
export function FaqList({ faqs, headingLevel = 3 }: { faqs: Faq[]; headingLevel?: 2 | 3 }) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className="not-prose divide-y divide-line rounded-xl border border-line bg-white">
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
            <Heading className="text-base font-semibold text-ink">{faq.question}</Heading>
            <span
              aria-hidden="true"
              className="mt-0.5 text-xl leading-none text-stone-400 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-[0.98rem] leading-relaxed text-stone-700">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
