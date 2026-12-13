import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { BagsIllustration } from "@/components/illustrations/scenes";
import { BLOG_POSTS } from "@/content/blog";
import { formatDate } from "@/lib/format";
import { blogJsonLd, pageMetadata } from "@/lib/seo";

const TITLE = "Concrete Calculator Blog: Estimating Tips & Worked Answers";
const H1 = "Concrete Calculator Blog";
const DESCRIPTION =
  "Practical answers to common concrete questions, such as bags for a 10x10 slab or concrete per fence post, worked out with the math shown.";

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
        title={H1}
        eyebrow="Blog"
        lead="Straight answers to the questions people ask before a concrete pour, worked out with the same sourced figures the calculator uses."
        crumbs={crumbs}
        illustration={<BagsIllustration className="mx-auto h-52 w-auto" />}
      />
      <div className="container-page py-12 sm:py-16">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BLOG_POSTS.map((post) => {
            const Art = post.illustration;
            return (
              <li key={post.slug}>
                <article className="card group relative flex h-full flex-col overflow-hidden card-hover">
                  <div className="border-b border-line bg-cream px-6 py-3">
                    <Art className="mx-auto h-40 w-auto" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="flex items-center gap-2 text-xs text-muted">
                      <span className="rounded-full bg-cream px-2 py-0.5 font-medium text-muted">
                        {post.category}
                      </span>
                      <time dateTime={post.published}>{formatDate(post.published)}</time>
                    </p>
                    <h2 className="mt-3 text-lg font-semibold leading-snug text-ink">
                      <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-muted">{post.excerpt}</p>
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

        <div className="prose-content mt-16">
          <h2>How these concrete posts are written</h2>
          <p>
            Each post answers one question people ask before a pour, such as how many bags a 10 × 10 slab takes or how
            much concrete goes around a fence post. The numbers aren&apos;t typed in by hand: they are computed from the
            same formulas and manufacturer bag yields the <Link href="/">concrete calculator</Link> uses, so a post and
            the tool always agree.
          </p>
          <p>
            Posts are written and checked by{" "}
            <Link href="/authors/kashif-hussain" rel="author">
              Kashif Hussain
            </Link>
            . Every figure&apos;s source is listed on our <Link href="/methodology">methodology page</Link>. Spot something
            wrong? <Link href="/contact">Let us know</Link> and it will be corrected.
          </p>
        </div>
      </div>
    </>
  );
}
