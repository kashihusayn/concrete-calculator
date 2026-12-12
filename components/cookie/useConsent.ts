"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  SERVER_SNAPSHOT,
  getConsentServerSnapshot,
  getConsentSnapshotWithFallback,
  parseConsent,
  subscribeConsent,
} from "@/lib/consent";

/**
 * Current consent. `ready` is false during server rendering and the first
 * client render, so nothing consent-dependent renders before storage is read.
 */
export function useConsent() {
  const raw = useSyncExternalStore(subscribeConsent, getConsentSnapshotWithFallback, getConsentServerSnapshot);
  return useMemo(() => ({ ready: raw !== SERVER_SNAPSHOT, prefs: parseConsent(raw) }), [raw]);
}
