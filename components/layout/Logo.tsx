import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Brand mark: a poured slab in its form, seen in isometric, on a navy tile. */
export function LogoMark({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={`shrink-0 ${className}`}>
      <rect width="40" height="40" rx="10" fill="#0f1c3a" />
      <path d="M8 23 L20 29.5 L32 23 L32 26.5 L20 33 L8 26.5 Z" fill="#f05a00" />
      <path d="M8 17 L20 23.5 L32 17 L32 23 L20 29.5 L8 23 Z" fill="#a6a6a1" />
      <path d="M8 17 L20 10.5 L32 17 L20 23.5 Z" fill="#fff8f3" />
      <path d="M14 17 L20 13.8 L26 17" fill="none" stroke="#f05a00" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Stacked wordmark: the first word large in orange, the rest small and letter-spaced underneath.
 * The orange is large bold text (over 18.66px), so it meets WCAG contrast for large text.
 */
/** Inside the header, shrinkOnScroll lets the logo scale down with the compact bar. */
const SHRINK_MARK = "size-[42px] transition-all duration-300 group-data-[scrolled=true]/header:size-9";
const SHRINK_WORD = "transition-all duration-300 group-data-[scrolled=true]/header:text-[1.15rem]";

export function Logo({ inverted = false, shrinkOnScroll = false }: { inverted?: boolean; shrinkOnScroll?: boolean }) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <Link href="/" aria-label={`${siteConfig.name} home`} className="flex items-center gap-3">
      <LogoMark size={42} className={shrinkOnScroll ? SHRINK_MARK : ""} />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.35rem] font-extrabold uppercase tracking-tight ${shrinkOnScroll ? SHRINK_WORD : ""} ${
            inverted ? "text-brand" : "bg-gradient-to-r from-accent to-brand bg-clip-text text-transparent"
          }`}
        >
          {first}
        </span>
        <span
          className={`mt-1 text-[0.68rem] font-bold uppercase tracking-[0.34em] ${inverted ? "text-slate-300" : "text-muted"}`}
        >
          {rest.join(" ")}
        </span>
      </span>
    </Link>
  );
}
