/**
 * Cookie/storage consent store. Browser-only; safe to import from client components.
 *
 * Bump CONSENT_VERSION whenever you add a new optional service (for example
 * analytics). Visitors' old choices are then treated as missing and the banner
 * asks again.
 */

export const CONSENT_STORAGE_KEY = "cc_consent";
export const CONSENT_VERSION = 1;

export type OptionalCategory = "analytics" | "marketing";

export interface ConsentPreferences {
  version: number;
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
}

/** Returned during server rendering, before the browser has been read. */
export const SERVER_SNAPSHOT = "__server__";

const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

export function subscribeConsent(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === CONSENT_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Raw stored string ("" when nothing is stored). Strings are stable snapshots for useSyncExternalStore. */
export function getConsentSnapshot(): string {
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function getConsentServerSnapshot(): string {
  return SERVER_SNAPSHOT;
}

/** Parse a stored value. Returns null if missing, malformed, or from an older version. */
export function parseConsent(raw: string): ConsentPreferences | null {
  if (!raw || raw === SERVER_SNAPSHOT) return null;
  try {
    const data = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (data.version !== CONSENT_VERSION) return null;
    if (typeof data.analytics !== "boolean" || typeof data.marketing !== "boolean") return null;
    return {
      version: CONSENT_VERSION,
      necessary: true,
      analytics: data.analytics,
      marketing: data.marketing,
      updatedAt: typeof data.updatedAt === "string" ? data.updatedAt : "",
    };
  } catch {
    return null;
  }
}

export function saveConsent(choice: { analytics: boolean; marketing: boolean }): void {
  const prefs: ConsentPreferences = {
    version: CONSENT_VERSION,
    necessary: true,
    analytics: choice.analytics,
    marketing: choice.marketing,
    updatedAt: new Date().toISOString(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage blocked (e.g. strict privacy mode). The choice applies until the page is closed.
    memoryFallback = JSON.stringify(prefs);
  }
  emit();
}

let memoryFallback = "";

export function getConsentSnapshotWithFallback(): string {
  return getConsentSnapshot() || memoryFallback;
}

// ---- Settings panel open/close state ----
let settingsOpen = false;
const settingsListeners = new Set<() => void>();

export function openCookieSettings(): void {
  settingsOpen = true;
  for (const l of settingsListeners) l();
}

export function closeCookieSettings(): void {
  settingsOpen = false;
  for (const l of settingsListeners) l();
}

export function subscribeSettings(listener: () => void): () => void {
  settingsListeners.add(listener);
  return () => settingsListeners.delete(listener);
}

export function getSettingsSnapshot(): boolean {
  return settingsOpen;
}

export function getSettingsServerSnapshot(): boolean {
  return false;
}
