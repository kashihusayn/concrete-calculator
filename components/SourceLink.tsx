import { getSource } from "@/lib/concrete-constants";

/** Inline citation that links to a source listed in lib/concrete-constants.ts. */
export function SourceLink({ id, label = "Source" }: { id: string; label?: string }) {
  const source = getSource(id);
  return (
    <a
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      className="whitespace-nowrap text-sm font-medium text-accent-strong underline underline-offset-2 hover:text-accent"
      title={source.title}
    >
      {label}: {source.publisher.replace(", LLC", "")}
      <span className="sr-only"> — {source.title} (opens in a new tab)</span>
    </a>
  );
}
