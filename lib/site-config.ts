/**
 * Public site configuration. Edit this file (not environment variables) to
 * change the site name, domain, contact address and navigation.
 *
 * BEFORE LAUNCH:
 *  - Confirm `url` is the real production domain (no trailing slash).
 *  - Set `contactEmail` to a real inbox you monitor. While it is empty, the
 *    contact page says that no address has been published yet.
 */
export const siteConfig = {
  name: "Concrete Calculator",
  shortDescription:
    "Free concrete calculator for slabs, footings, columns, walls and steps. Get cubic yards, cubic meters and premix bag counts.",
  url: "https://useconcretecalculator.com",
  locale: "en_US",
  language: "en",
  /** Leave empty until the owner supplies a real address. */
  contactEmail: "",
  /** Date shown on legal pages. Update when you change them. */
  legalLastUpdated: "December 12, 2026",
  legalLastUpdatedIso: "2026-12-12",
  /**
   * Optional tracking. Nothing is loaded unless you add a real, configured
   * service here AND the visitor consents to that category.
   */
  /** Search-engine ownership tokens (public by design; shown in a meta tag). */
  verification: { google: "XV-vzQfX6LLQFwCxitpUFY3ZLoXiLOd3etdlPezSjnQ" },
  /**
   * The site's own social profiles, shown as icons in the footer.
   * Paste each profile URL into href when it exists. An empty href shows the icon
   * without a link (no broken "#" links), and it is left out of structured data.
   */
  social: [
    { network: "facebook", label: "Facebook", href: "" },
    { network: "instagram", label: "Instagram", href: "https://www.instagram.com/concrete_calculator/" },
    { network: "x", label: "X (Twitter)", href: "" },
    { network: "pinterest", label: "Pinterest", href: "" },
    { network: "youtube", label: "YouTube", href: "" },
    { network: "linkedin", label: "LinkedIn", href: "" },
  ] as { network: "x" | "facebook" | "linkedin" | "youtube" | "instagram" | "pinterest"; label: string; href: string }[],
  analytics: { enabled: false },
  marketing: { enabled: false },
  /**
   * Author shown in bylines, on the author page and in structured data.
   * Only add facts here that are true; never invent credentials.
   */
  author: {
    name: "Kashif Hussain",
    path: "/authors/kashif-hussain",
    role: "Creator and editor of Concrete Calculator",
    /** Public profile URLs (e.g. LinkedIn) used as schema.org sameAs. Leave empty until real ones are supplied. */
    sameAs: [] as string[],
  },
} as const;

export interface NavLink {
  href: string;
  label: string;
}

export const calculatorLinks: NavLink[] = [
  { href: "/calculators/concrete-cost", label: "Cost" },
  { href: "/calculators/concrete-slab", label: "Slab" },
  { href: "/calculators/concrete-footing", label: "Footing" },
  { href: "/calculators/concrete-column", label: "Column" },
  { href: "/calculators/concrete-wall", label: "Wall" },
  { href: "/calculators/concrete-steps", label: "Steps" },
];

export const guideLinks: NavLink[] = [
  { href: "/guides/how-to-measure-for-concrete", label: "How to measure for concrete" },
  { href: "/guides/cubic-yards-explained", label: "Cubic yards explained" },
  { href: "/guides/concrete-bags-vs-ready-mix", label: "Bags vs. ready-mix" },
];

export const mainNav: NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/guides", label: "Guides" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const footerLegalLinks: NavLink[] = [
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/methodology", label: "Methodology & Sources" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function absoluteUrl(path = "/"): string {
  // Home is written without a trailing slash, matching how Next.js renders the canonical tag.
  if (path === "/" || path === "") return siteConfig.url;
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
