import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Brand mark: a layered concrete slab on a navy tile (same artwork as the favicon). */
export function LogoMark({ size = 34, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny pre-sized PNG; decorative next to the visible name
    <img src="/images/logo-mark.png" width={size} height={size} alt="" className={`shrink-0 ${className}`} />
  );
}

/** Inside the header, shrinkOnScroll lets the logo scale down with the compact bar. */
const SHRINK_MARK = "size-[42px] transition-all duration-300 group-data-[scrolled=true]/header:size-9";
const SHRINK_WORD = "transition-all duration-300 group-data-[scrolled=true]/header:text-[1.15rem]";

export function Logo({ inverted = false, shrinkOnScroll = false }: { inverted?: boolean; shrinkOnScroll?: boolean }) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <Link href="/" className="flex items-center gap-3">
      <LogoMark size={42} className={shrinkOnScroll ? SHRINK_MARK : ""} />
      <span className="flex flex-col leading-none">
        <span
          className={`text-[1.35rem] font-extrabold uppercase tracking-tight ${shrinkOnScroll ? SHRINK_WORD : ""} ${
            inverted ? "text-brand" : "bg-gradient-to-r from-accent to-brand bg-clip-text text-transparent"
          }`}
        >
          {first}
          {/* Space so the accessible name reads "Concrete Calculator", matching the visible text. */}{" "}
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
