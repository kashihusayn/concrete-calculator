import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of applying the "| Site name" template. */
  absoluteTitle?: boolean;
  noIndex?: boolean;
  ogType?: "website" | "article";
  /** ISO dates for articles; default to the site-wide review date. */
  publishedTime?: string;
  modifiedTime?: string;
}

/** Build consistent metadata (canonical, author, Open Graph, Twitter) for a page. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  noIndex = false,
  ogType = "website",
  publishedTime,
  modifiedTime = siteConfig.legalLastUpdatedIso,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.name}`;
  // Page-level openGraph replaces the inherited one, so the default image is set explicitly.
  const image = {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${siteConfig.name} — concrete volume and bag estimates`,
  };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    authors: [{ name: siteConfig.author.name, url: absoluteUrl(siteConfig.author.path) }],
    alternates: { canonical: url },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: ogType,
      url,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [image],
      ...(ogType === "article"
        ? {
            authors: [absoluteUrl(siteConfig.author.path)],
            modifiedTime,
            ...(publishedTime ? { publishedTime } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** The site author as a schema.org Person, linked to their author page. */
export function authorPerson() {
  const { author } = siteConfig;
  return {
    "@type": "Person",
    "@id": `${absoluteUrl(author.path)}#person`,
    name: author.name,
    url: absoluteUrl(author.path),
    jobTitle: author.role,
    ...(author.sameAs.length ? { sameAs: author.sameAs } : {}),
  };
}

const socialProfiles = () => siteConfig.social.map((p) => p.href).filter(Boolean);

function publisherOrg() {
  return {
    "@type": "Organization",
    "@id": `${absoluteUrl("/")}#organization`,
    name: siteConfig.name,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png"), width: 192, height: 192 },
    founder: authorPerson(),
    // Only real profile URLs; icons without a link are not claimed here.
    ...(socialProfiles().length ? { sameAs: socialProfiles() } : {}),
  };
}

export function webPageJsonLd({
  name,
  description,
  path,
  type = "WebPage",
  items,
}: {
  name: string;
  description: string;
  path: string;
  /** A WebPage subtype that describes the page, such as CollectionPage, AboutPage or ContactPage. */
  type?: "WebPage" | "CollectionPage" | "AboutPage" | "ContactPage";
  /** Pages this page lists, published as an ItemList. */
  items?: { name: string; path: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: siteConfig.language,
    dateModified: siteConfig.legalLastUpdatedIso,
    author: authorPerson(),
    isPartOf: { "@type": "WebSite", name: siteConfig.name, url: absoluteUrl("/") },
    ...(items?.length
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.name,
              url: absoluteUrl(item.path),
            })),
          },
        }
      : {}),
  };
}

export function webApplicationJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any (runs in a web browser)",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: siteConfig.language,
    dateModified: siteConfig.legalLastUpdatedIso,
    author: authorPerson(),
    publisher: publisherOrg(),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: absoluteUrl("/"),
    description: siteConfig.shortDescription,
    inLanguage: siteConfig.language,
    publisher: publisherOrg(),
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  dateModified,
}: {
  headline: string;
  description: string;
  path: string;
  dateModified: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/opengraph-image"),
    inLanguage: siteConfig.language,
    dateModified,
    datePublished: dateModified,
    author: authorPerson(),
    publisher: publisherOrg(),
  };
}

/** Standalone Organization structured data for the site (homepage). */
export function organizationJsonLd() {
  return { "@context": "https://schema.org", ...publisherOrg() };
}

/** BlogPosting structured data for a blog post. */
export function blogPostingJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  section,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  section: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/opengraph-image"),
    inLanguage: siteConfig.language,
    articleSection: section,
    datePublished,
    dateModified,
    author: authorPerson(),
    publisher: publisherOrg(),
    isPartOf: { "@type": "Blog", "@id": `${absoluteUrl("/blog")}#blog` },
  };
}

/** Blog structured data for the blog index, listing its posts. */
export function blogJsonLd({
  description,
  posts,
}: {
  description: string;
  posts: { title: string; path: string; datePublished: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${absoluteUrl("/blog")}#blog`,
    name: `${siteConfig.name} Blog`,
    description,
    url: absoluteUrl("/blog"),
    inLanguage: siteConfig.language,
    author: authorPerson(),
    publisher: publisherOrg(),
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: absoluteUrl(p.path),
      datePublished: p.datePublished,
      author: authorPerson(),
    })),
  };
}

/** ProfilePage structured data for the author page. */
export function profilePageJsonLd({ description }: { description: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(siteConfig.author.path),
    description,
    dateModified: siteConfig.legalLastUpdatedIso,
    mainEntity: authorPerson(),
  };
}
