"use client";

import type { OptionalCategory } from "@/lib/consent";
import { siteConfig } from "@/lib/site-config";
import { useConsent } from "./useConsent";

/**
 * Renders its children (for example a third-party <Script>) only after the
 * visitor has opted in to the category AND the owner has enabled that service
 * in lib/site-config.ts. Not used anywhere yet: the site loads no optional
 * scripts. Use it if you add analytics or marketing tools later.
 */
export function ConsentGate({ category, children }: { category: OptionalCategory; children: React.ReactNode }) {
  const { ready, prefs } = useConsent();
  if (!siteConfig[category].enabled) return null;
  if (!ready || !prefs || !prefs[category]) return null;
  return <>{children}</>;
}
