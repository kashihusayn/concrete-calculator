import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

/** Brand mark: a poured slab in its form, seen in isometric, on a navy tile. */
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="shrink-0">
      <rect width="40" height="40" rx="10" fill="#0f1c3a" />
      <path d="M8 23 L20 29.5 L32 23 L32 26.5 L20 33 L8 26.5 Z" fill="#f05a00" />
      <path d="M8 17 L20 23.5 L32 17 L32 23 L20 29.5 L8 23 Z" fill="#a6a6a1" />
      <path d="M8 17 L20 10.5 L32 17 L20 23.5 Z" fill="#fff8f3" />
      <path d="M14 17 L20 13.8 L26 17" fill="none" stroke="#f05a00" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ inverted = false }: { inverted?: boolean }) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <Link
      href="/"
      className={`flex items-center gap-2.5 text-[1.05rem] font-bold tracking-tight ${inverted ? "text-white" : "text-ink"}`}
    >
      <LogoMark />
      <span>
        {first} <span className={inverted ? "text-brand" : "text-accent"}>{rest.join(" ")}</span>
      </span>
    </Link>
  );
}
