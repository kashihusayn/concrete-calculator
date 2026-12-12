# Concrete Calculator

A static, SEO-focused website with a browser-based concrete calculator for slabs, footings, round columns,
walls, steps and circular slabs. Built with Next.js (App Router), TypeScript and Tailwind CSS.

- No backend, database, accounts, API keys or environment variables.
- Every page is prerendered at build time. The calculator runs entirely in the browser.
- No analytics, advertising or tracking. The only browser storage is the cookie-consent choice.

---

## Before launch: required owner actions

| Item | Where | Status |
| --- | --- | --- |
| Production domain | `lib/site-config.ts` → `url` | Set to `https://useconcretecalculator.com`. Add it (and `www`) under Vercel → Project → Domains. |
| Add a real contact email | `lib/site-config.ts` → `contactEmail` | **Empty.** The contact page says no address is published yet. |
| Review legal pages for your jurisdiction | `app/privacy-policy`, `app/terms-and-conditions`, `app/cookie-policy`, `app/disclaimer` | The governing-law clause in the Terms is deliberately generic. Name your jurisdiction, and add your hosting provider's name to the Privacy Policy if you wish. Have a lawyer review if needed. |
| Re-check bag yields | `lib/concrete-constants.ts` | Verified against QUIKRETE data sheets on 2026-12-12 (see Sources). |
| Update "last updated" dates when you edit legal pages | `lib/site-config.ts` → `legalLastUpdated` / `legalLastUpdatedIso` | 2026-12-12 |

---

## Requirements

- Node.js 20.9 or newer (developed and tested with Node 26 LTS)
- npm

## Install and run

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build (prerenders every page) |
| `npm start` | Serve the production build |
| `npm test` | Unit and component tests (Vitest) |
| `npm run typecheck` | Generate Next.js route types, then run TypeScript |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |

## Deploy

Any host that runs Next.js works (for example Vercel, Netlify, or a Node server running `npm run build && npm start`).
No environment variables or secrets are required. After deploying:

1. Check `https://your-domain/robots.txt` and `https://your-domain/sitemap.xml`.
2. Submit the sitemap in Google Search Console.
3. Spot-check a page's canonical URL, which comes from `siteConfig.url`.

---

## Project structure

```
app/                     Routes, layouts, metadata, sitemap.ts, robots.ts, opengraph-image.tsx
  calculators/[slug]/    The five project calculator pages (content from data/projects.ts)
  guides/                Three educational guides
components/
  calculator/            Calculator (client), NumberField, ResultPanel, ShapeDiagram
  cookie/                Cookie banner + settings dialog, ConsentGate, useConsent
  layout/                Header, MobileNav, Footer, Logo
data/                    Project page content (with worked examples) and FAQs
lib/                     Pure logic: volume, units, bags, validation, calculate, consent store, SEO helpers
  concrete-constants.ts  Conversion factors, default waste %, bag yields and their sources
  site-config.ts         Site name, domain, contact email, navigation
types/                   Shared TypeScript types
```

One `Calculator` component serves the homepage (all shapes) and every project page (`initialShape` +
`lockShape`). All maths lives in `lib/` as pure functions that are unit-tested separately from the UI.

---

## Maintaining the constants

### Bag yields — `lib/concrete-constants.ts`

Each entry in `BAG_SIZES` has a `yieldCuFt`, the text printed by the manufacturer (`publishedYield`) and a
`sourceId` pointing to an entry in `SOURCES`.

To change or add a bag size:

1. Find the manufacturer's data sheet or packaging that states the yield.
2. Add the document to `SOURCES` (title, publisher, URL, what it supports) if it is not there.
3. Add or edit the `BAG_SIZES` entry, using the published figure.
4. Run `npm test`. A test fails if any bag size points to a missing source.

**Never estimate a yield.** If no reliable published figure exists, leave that size out. (No verifiable
20 kg yield was found, so 20 kg is not listed.)

The bag table on the homepage, the methodology page and the calculator results all read from this one list.

### Other constants

- `DEFAULT_WASTE_PERCENT`: the default extra material (10%). Presented to users as common practice, not a requirement.
- `MAX_DIMENSION_FT`, `MAX_QUANTITY`, `MAX_STEPS`, `MAX_WASTE_PERCENT`: hard input limits (errors).
- Per-field warning thresholds (soft limits that never block a calculation) are in `lib/shapes.ts`.

### Worked examples — `data/projects.ts`

Each example stores its inputs and the figures quoted in its text. `data/projects.test.ts` runs every
example through the real calculator and fails if the text and the tool disagree. If you edit an example
or a bag yield, run `npm test` and update any figures it flags.

### Author and E-E-A-T

The author (Kashif Hussain) is configured once in `lib/site-config.ts` → `author`. It drives:

- the byline on the homepage, project pages, guides, FAQ and methodology (`components/Byline.tsx`),
- the author page at `/authors/kashif-hussain` (`ProfilePage` + `Person` structured data),
- `<meta name="author">` and the `author` field in Article, WebPage and WebApplication structured data.

Only add facts that are true. To strengthen the profile, add real public profile URLs to `author.sameAs`
(e.g. LinkedIn) and any genuine, relevant experience to the author page. Never invent credentials.

Related-link blocks use the descriptive anchors in `data/links.ts`; reuse them when linking new pages.

### Adding a page

1. Create the route under `app/` and give it `export const metadata = pageMetadata({...})`.
2. Add its path to `INDEXABLE_ROUTES` in `lib/routes.ts`, which feeds the sitemap. A test checks that every
   static page appears there and every listed route exists.
3. Link to it from somewhere (navigation, footer or related content) so it is not orphaned.

---

## Writing blog posts

Posts live in `content/blog/`. To add one:

1. Create `content/blog/my-post.tsx` exporting a default `Body` component (plain JSX; use `<h2>` for sections).
2. Add an entry at the **top** of `BLOG_POSTS` in `content/blog/index.ts` (slug, title, metaTitle ≤ 60 chars,
   description 70–160 chars, excerpt, category, `published` ISO date, related link keys, illustration, Body).
3. Run `npm test`. The post page, blog index, homepage teaser, sitemap entry and BlogPosting structured data are
   generated automatically.

Compute any figure you quote with the helpers in `content/blog/math.ts` (which use the calculator's sourced
constants) rather than typing numbers by hand, and only set `updated` after a real revision.

## Cookies and optional tracking

The site loads no optional scripts. The consent banner stores the visitor's choice in `localStorage`
(`cc_consent`). If you ever add analytics or marketing tools:

1. Set `analytics.enabled` / `marketing.enabled` in `lib/site-config.ts`.
2. Render the script only inside `<ConsentGate category="analytics">…</ConsentGate>`.
3. Increase `CONSENT_VERSION` in `lib/consent.ts` so existing visitors are asked again.
4. Update the Privacy Policy and Cookie Policy to name the service.

---

## Sources

- QUIKRETE® Concrete Mix No. 1101 data sheet (rev. Oct 2022): 40/50/60/80/90 lb yields; 2 in minimum
  thickness; safety warnings. <https://www.quikrete.com/PDFs/DATA_SHEET-Concrete%20Mix%201101.pdf>
- QUIKRETE® Fast-Setting Concrete Mix No. 1004 data sheet (rev. Nov 2025): 25 kg and 30 kg yields.
  <https://www.quikrete.com/PDFs/DATA_SHEET-Fast%20Setting%20Concrete%20Mix%201004-50.pdf>
- NIST Guide to the SI, Appendix B.8: 1 in = 2.54 cm and 1 ft = 0.3048 m (exact).
  <https://www.nist.gov/pml/special-publication-811/nist-guide-si-appendix-b-conversion-factors/nist-guide-si-appendix-b8>
- NIST, SI Units – Length: the inch is exactly 25.4 mm. <https://www.nist.gov/pml/owm/si-units-length>
