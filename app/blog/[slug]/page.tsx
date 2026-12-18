import { ArrowRight, Calculator as CalculatorIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Byline } from "@/components/Byline";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { RelatedLinks } from "@/components/RelatedLinks";
import { TableOfContents } from "@/components/TableOfContents";
import { BLOG_POSTS, getPost } from "@/content/blog";
import { LINKS, pick } from "@/data/links";
import { formatDate } from "@/lib/format";
import { blogPostingJsonLd, pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.metaTitle,
    description: post.description,
    path: `/blog/${post.slug}`,
    absoluteTitle: true,
    ogType: "article",
    publishedTime: post.published,
    modifiedTime: post.updated ?? post.published,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const path = `/blog/${post.slug}`;
  const crumbs = [
    { name: "Blog", path: "/blog" },
    { name: post.title, path },
  ];
  const Art = post.illustration;
  const Body = post.Body;
  const others = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  return (
    <>
      <JsonLd
        data={[
          blogPostingJsonLd({
            headline: post.title,
            description: post.description,
            path,
            datePublished: post.published,
            dateModified: post.updated ?? post.published,
            section: post.category,
          }),
        ]}
      />
      <PageHeader
        title={post.title}
        eyebrow={post.category}
        lead={post.excerpt}
        crumbs={crumbs}
        meta={<Byline published={post.published} updated={post.updated} />}
        illustration={<Art href={LINKS[post.related[0]].href} priority />}
      />

      <div className="container-page grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="prose-content min-w-0">
          <div className="not-prose mb-8 lg:hidden">
            <TableOfContents items={post.toc} variant="inline" />
          </div>
          <Body />
          <p className="text-sm text-muted">
            Figures are estimates for planning. Confirm quantities and bag yields with your supplier before ordering. See
            the <Link href="/disclaimer">disclaimer</Link>.
          </p>
          <RelatedLinks title="Keep reading" links={pick(...post.related)} />
        </article>

        <aside className="lg:pt-2">
          <div className="sticky top-24 grid gap-6">
            <div className="hidden lg:block">
              <TableOfContents items={post.toc} />
            </div>
            <div className="rounded-2xl bg-navy p-6 text-slate-200">
              <p className="text-lg font-semibold text-white">Run your own numbers</p>
              <p className="mt-2 text-sm text-slate-300">
                Enter your measurements and get cubic yards, cubic meters and bag counts in seconds.
              </p>
              <Link href="/#calculator" className="btn-primary mt-4 w-full bg-accent hover:bg-accent-strong">
                <CalculatorIcon className="size-4" aria-hidden="true" />
                Open the calculator
              </Link>
            </div>
            <div className="card p-5">
              <p className="text-sm font-semibold text-ink">About the author</p>
              <p className="mt-2 text-sm text-muted">
                <Link href={siteConfig.author.path} rel="author" className="font-medium text-ink hover:underline">
                  {siteConfig.author.name}
                </Link>{" "}
                created and edits {siteConfig.name}. Every figure on this site comes from a published source listed
                on our{" "}
                <Link href="/methodology" className="font-medium text-accent-strong underline underline-offset-2">
                  methodology page
                </Link>
                .
              </p>
            </div>
          </div>
        </aside>
      </div>

      {others.length > 0 && (
        <section aria-labelledby="more-posts" className="border-t border-line bg-cream">
          <div className="container-page py-14">
            <div className="flex items-end justify-between gap-4">
              <h2 id="more-posts" className="text-2xl font-semibold tracking-tight text-ink">
                More from the blog
              </h2>
              <Link href="/blog" className="text-sm font-semibold text-accent-strong hover:underline">
                All posts
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="card group flex h-full flex-col p-5 card-hover"
                  >
                    <span className="text-xs text-muted">
                      {p.category} · <time dateTime={p.published}>{formatDate(p.published)}</time>
                    </span>
                    <span className="mt-2 flex items-center justify-between gap-2 font-semibold text-ink">
                      {p.title}
                      <ArrowRight className="size-4 shrink-0 text-concrete transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                    <span className="mt-2 text-sm text-muted">{p.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
