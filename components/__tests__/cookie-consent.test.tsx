// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { ConsentGate } from "@/components/cookie/ConsentGate";
import { CookieConsent, CookieSettingsButton } from "@/components/cookie/CookieConsent";
import { CONSENT_STORAGE_KEY, CONSENT_VERSION } from "@/lib/consent";

const stored = () => JSON.parse(window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? "null");
const banner = () => screen.queryByRole("region", { name: /cookie consent/i });

function App() {
  return (
    <>
      <CookieSettingsButton />
      <ConsentGate category="analytics">
        <span>analytics-script</span>
      </ConsentGate>
      <CookieConsent />
    </>
  );
}

describe("Cookie consent", () => {
  it("shows the banner when no choice is saved", () => {
    render(<App />);
    expect(banner()).toBeTruthy();
    expect(screen.getByRole("button", { name: "Accept All" })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Reject Optional" })).toBeTruthy();
    expect(screen.getByRole("link", { name: /privacy policy/i })).toBeTruthy();
  });

  it("Accept All saves consent and hides the banner", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Accept All" }));
    expect(banner()).toBeNull();
    expect(stored()).toMatchObject({ version: CONSENT_VERSION, necessary: true, analytics: true, marketing: true });
  });

  it("Reject Optional saves a rejection", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Reject Optional" }));
    expect(banner()).toBeNull();
    expect(stored()).toMatchObject({ analytics: false, marketing: false });
  });

  it("does not show the banner again once a valid choice exists (persistence)", () => {
    window.localStorage.setItem(
      CONSENT_STORAGE_KEY,
      JSON.stringify({ version: CONSENT_VERSION, necessary: true, analytics: false, marketing: false, updatedAt: "x" }),
    );
    render(<App />);
    expect(banner()).toBeNull();
  });

  it("asks again when the stored choice is from an older version or corrupt", () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify({ version: 0, analytics: true, marketing: true }));
    const { unmount } = render(<App />);
    expect(banner()).toBeTruthy();
    unmount();
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "{not json");
    render(<App />);
    expect(banner()).toBeTruthy();
  });

  it("settings panel: optional categories off by default, necessary always on, save and change later", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getAllByRole("button", { name: "Cookie Settings" })[0]);

    const dialog = screen.getByRole("dialog", { name: /cookie settings/i });
    expect(dialog).toBeTruthy();
    const analytics = screen.getByRole("switch", { name: /analytics/i }) as HTMLInputElement;
    const marketing = screen.getByRole("switch", { name: /marketing/i }) as HTMLInputElement;
    expect(analytics.checked).toBe(false);
    expect(marketing.checked).toBe(false);
    expect(screen.getByText("Always on")).toBeTruthy();
    expect(screen.queryByRole("switch", { name: /necessary/i })).toBeNull();

    await user.click(analytics);
    await user.click(screen.getByRole("button", { name: "Save Preferences" }));
    expect(stored()).toMatchObject({ analytics: true, marketing: false });
    expect(screen.queryByRole("dialog")).toBeNull();

    // Reopen from the footer button and withdraw consent.
    await user.click(screen.getByRole("button", { name: "Cookie Settings" }));
    expect((screen.getByRole("switch", { name: /analytics/i }) as HTMLInputElement).checked).toBe(true);
    await user.click(screen.getByRole("button", { name: "Reject Optional" }));
    expect(stored()).toMatchObject({ analytics: false, marketing: false });
  });

  it("never renders optional scripts while no analytics service is configured, even with consent", async () => {
    const user = userEvent.setup();
    render(<App />);
    expect(screen.queryByText("analytics-script")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Accept All" }));
    expect(screen.queryByText("analytics-script")).toBeNull();
  });

  it("states honestly that no tracking is used", () => {
    render(<App />);
    expect(banner()?.textContent).toMatch(/does not currently use analytics or advertising cookies/i);
  });
});
