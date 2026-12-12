import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Author byline with review date and a link to how figures are checked (E-E-A-T transparency). */
export function Byline({ label = "Written by" }: { label?: string }) {
  const { author, legalLastUpdated, legalLastUpdatedIso } = siteConfig;
  return (
    <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-stone-500">
      <span>
        {label}{" "}
        <Link href={author.path} rel="author" className="font-medium text-stone-700 underline-offset-2 hover:underline">
          {author.name}
        </Link>
      </span>
      <span aria-hidden="true">·</span>
      <span>
        Last reviewed <time dateTime={legalLastUpdatedIso}>{legalLastUpdated}</time>
      </span>
      <span aria-hidden="true">·</span>
      <Link href="/methodology" className="underline-offset-2 hover:text-ink hover:underline">
        How we check our figures
      </Link>
    </p>
  );
}
