import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight text-ink">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <rect width="32" height="32" rx="7" fill="#1c1917" />
        <path d="M7 21 L16 16 L25 21 L16 26 Z" fill="#b45309" />
        <path d="M7 16 L16 11 L25 16 L16 21 Z" fill="#d6d3d1" />
        <path d="M7 11 L16 6 L25 11 L16 16 Z" fill="#fafaf9" />
      </svg>
      <span>{siteConfig.name}</span>
    </Link>
  );
}
