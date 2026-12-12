import Link from "next/link";
import { formatDate } from "@/lib/format";
import { siteConfig } from "@/lib/site-config";

/**
 * Author byline with a date and a link to how figures are checked (E-E-A-T transparency).
 * Pages without their own dates show the site-wide review date; blog posts pass theirs.
 */
export function Byline({
  label = "Written by",
  published,
  updated,
}: {
  label?: string;
  /** ISO date the post was first published. */
  published?: string;
  /** ISO date of the last substantive update, if later than published. */
  updated?: string;
}) {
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
      {published ? (
        <>
          <span>
            Published <time dateTime={published}>{formatDate(published)}</time>
          </span>
          {updated && updated !== published && (
            <>
              <span aria-hidden="true">·</span>
              <span>
                Updated <time dateTime={updated}>{formatDate(updated)}</time>
              </span>
            </>
          )}
        </>
      ) : (
        <span>
          Last reviewed <time dateTime={legalLastUpdatedIso}>{legalLastUpdated}</time>
        </span>
      )}
      <span aria-hidden="true">·</span>
      <Link href="/methodology" className="underline-offset-2 hover:text-ink hover:underline">
        How we check our figures
      </Link>
    </p>
  );
}
