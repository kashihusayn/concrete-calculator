"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  closeCookieSettings,
  getSettingsServerSnapshot,
  getSettingsSnapshot,
  openCookieSettings,
  saveConsent,
  subscribeSettings,
} from "@/lib/consent";
import { siteConfig } from "@/lib/site-config";
import { useConsent } from "./useConsent";

const usesOptionalTracking = siteConfig.analytics.enabled || siteConfig.marketing.enabled;

/** Banner + settings dialog. Rendered once in the root layout. */
export function CookieConsent() {
  const { ready, prefs } = useConsent();
  const settingsOpen = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, getSettingsServerSnapshot);

  const showBanner = ready && prefs === null && !settingsOpen;

  return (
    <>
      {showBanner && (
        <section
          aria-label="Cookie consent"
          className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
        >
          <div className="container-page flex flex-col gap-4 py-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-3xl text-sm text-stone-700">
              {usesOptionalTracking
                ? "We use necessary browser storage to run this site and remember your choice. With your permission we also use optional analytics or marketing tools. "
                : "This site uses only necessary browser storage, to remember this choice. It does not currently use analytics or advertising cookies, and your calculator entries are never stored. "}
              Read our{" "}
              <Link href="/privacy-policy" className="font-medium text-accent-strong underline underline-offset-2">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/cookie-policy" className="font-medium text-accent-strong underline underline-offset-2">
                Cookie Policy
              </Link>
              .
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-secondary" onClick={openCookieSettings}>
                Cookie Settings
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => saveConsent({ analytics: false, marketing: false })}
              >
                Reject Optional
              </button>
              <button
                type="button"
                className="btn-primary"
                onClick={() => saveConsent({ analytics: true, marketing: true })}
              >
                Accept All
              </button>
            </div>
          </div>
        </section>
      )}
      {settingsOpen && (
        <CookieSettingsDialog
          initialAnalytics={prefs?.analytics ?? false}
          initialMarketing={prefs?.marketing ?? false}
        />
      )}
    </>
  );
}

function CookieSettingsDialog({
  initialAnalytics,
  initialMarketing,
}: {
  initialAnalytics: boolean;
  initialMarketing: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [analytics, setAnalytics] = useState(initialAnalytics);
  const [marketing, setMarketing] = useState(initialMarketing);

  // Native modal dialog: traps focus, closes on Escape, restores focus on close.
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const save = (choice: { analytics: boolean; marketing: boolean }) => {
    saveConsent(choice);
    ref.current?.close();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="cookie-settings-title"
      onClose={closeCookieSettings}
      className="m-auto w-[min(36rem,calc(100vw-2rem))] rounded-2xl border border-line bg-white p-0 text-ink shadow-xl backdrop:bg-stone-900/40"
    >
      <div className="max-h-[85vh] overflow-y-auto p-6">
        <h2 id="cookie-settings-title" className="text-xl font-semibold">
          Cookie settings
        </h2>
        <p className="mt-2 text-sm text-stone-600">
          Choose which optional categories you allow. You can change this at any time from the
          “Cookie Settings” link in the footer.
        </p>

        <ul className="mt-5 grid gap-3">
          <li className="rounded-xl border border-line p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold">Necessary</h3>
                <p className="mt-1 text-sm text-stone-600">
                  Remembers your cookie choice in your browser&apos;s local storage. Always on, because
                  without it we could not respect your choice.
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700">
                Always on
              </span>
            </div>
          </li>
          <ConsentToggle
            id="consent-analytics"
            title="Analytics"
            description={
              siteConfig.analytics.enabled
                ? "Helps us understand how the site is used so we can improve it."
                : "Optional. This site does not currently use any analytics tools, so nothing is loaded either way. Your choice will apply if analytics is added later."
            }
            checked={analytics}
            onChange={setAnalytics}
          />
          <ConsentToggle
            id="consent-marketing"
            title="Marketing"
            description={
              siteConfig.marketing.enabled
                ? "Used to show and measure advertising."
                : "Optional. This site does not currently use any advertising or marketing tools, so nothing is loaded either way."
            }
            checked={marketing}
            onChange={setMarketing}
          />
        </ul>

        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button type="button" className="btn-secondary" onClick={() => save({ analytics: false, marketing: false })}>
            Reject Optional
          </button>
          <button type="button" className="btn-secondary" onClick={() => save({ analytics: true, marketing: true })}>
            Accept All
          </button>
          <button type="button" className="btn-primary" onClick={() => save({ analytics, marketing })}>
            Save Preferences
          </button>
        </div>
        <p className="mt-4 text-xs text-stone-500">
          See the{" "}
          <Link href="/cookie-policy" className="underline" onClick={() => ref.current?.close()}>
            Cookie Policy
          </Link>{" "}
          for details.
        </p>
      </div>
    </dialog>
  );
}

function ConsentToggle({
  id,
  title,
  description,
  checked,
  onChange,
}: {
  id: string;
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <li className="rounded-xl border border-line p-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <label htmlFor={id} className="font-semibold">
            {title}
          </label>
          <p id={`${id}-desc`} className="mt-1 text-sm text-stone-600">
            {description}
          </p>
        </div>
        <input
          id={id}
          type="checkbox"
          role="switch"
          aria-describedby={`${id}-desc`}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="mt-1 size-5 shrink-0 cursor-pointer accent-[#b45309]"
        />
      </div>
    </li>
  );
}

/** Footer button that reopens the settings panel. */
export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie Settings
    </button>
  );
}
