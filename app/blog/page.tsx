import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BagsIllustration } from "@/components/illustrations/scenes";
import { BLOG_POSTS } from "@/content/blog";
import { formatDate } from "@/lib/format";
import { blogJsonLd, pageMetadata } from "@/lib/seo";

const TITLE = "Concrete Calculator Blog";
const DESCRIPTION =
  "Practical answers to common concrete questions, such as bags for a slab or concrete per fence post, worked out with the math shown.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/blog", absoluteTitle: true });

export default function BlogIndexPage() {
  const crumbs = [{ name: "Blog", path: "/blog" }];
  return (
    <>
      <JsonLd
        data={[
          blogJsonLd({
            description: DESCRIPTION,
            posts: BLOG_POSTS.map((p) => ({ title: p.title, path: `/blog/${p.slug}`, datePublished: p.published })),
          }),
        ]}
      />
      <PageHeader
        title={TITLE}
        eyebrow="Blog"
        lead="Straight answers to the questions people ask before a pour, worked out with the same sourced figures the calculator uses."
        crumbs={crumbs}
        illustration={<BagsIllustration className="mx-auto h-52 w-auto" />}
      />
      <div className="container-page py-12 sm:py-16">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => {
            const Art = post.illustration;
            return (
              <li key={post.slug}>
                <article className="card group relative flex h-full flex-col overflow-hidden transition hover:-translate-y-0.5 hover:border-stone-300 hover:shadow-md">
                  <div className="border-b border-line bg-accent-soft/60 px-6 py-3">
                    <Art className="mx-auto h-40 w-auto" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="rounded-full bg-stone-100 px-2 py-0.5 font-medium text-stone-700">
                        {post.category}
                      </span>
                      <time dateTime={post.published}>{formatDate(post.published)}</time>
                    </p>
                    <h2 className="mt-3 text-lg font-semibold leading-snug text-ink">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-stone-600">{post.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent-strong" aria-hidden="true">
                      Read the post
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
