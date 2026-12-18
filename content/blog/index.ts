import {
  BagsIllustration,
  ColumnIllustration,
  SlabIllustration,
  SonotubesIllustration,
} from "@/components/illustrations/scenes";
import type { BlogPost } from "@/types/content";
import BagsFor10x10, { toc as bagsFor10x10Toc } from "./bags-for-10x10-slab";
import CubicFeetPerBag, { toc as cubicFeetPerBagToc } from "./cubic-feet-per-bag";
import FencePost, { toc as fencePostToc } from "./fence-post";
import SonotubeBags, { toc as sonotubeBagsToc } from "./sonotube-bags";

/**
 * Blog posts, newest first. To add a post: write a Body component in this folder,
 * add an entry here, and every route, sitemap entry and link updates automatically.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-many-bags-of-concrete-for-a-sonotube",
    title: "How Many Bags of Concrete for a Sonotube? 8, 10 and 12 Inch Tubes",
    metaTitle: "How Many Bags of Concrete for a Sonotube? 8, 10 & 12 in",
    description:
      "A 4 ft Sonotube takes 3 bags of 80 lb concrete at 8 in, 4 bags at 10 in and 6 at 12 in, with 10% extra. Bag tables for every tube size, with the math.",
    excerpt: "Bag counts for 6, 8, 10 and 12 inch tube forms at 2, 3 and 4 feet long, in 40, 60 and 80 lb bags, with the math shown.",
    category: "Posts & piers",
    published: "2026-12-18",
    related: ["column", "fencePost", "bagsVsReadyMix"],
    illustration: SonotubesIllustration,
    Body: SonotubeBags,
    toc: sonotubeBagsToc,
  },
  {
    slug: "how-many-bags-of-concrete-for-a-10x10-slab",
    title: "How Many Bags of Concrete for a 10×10 Slab?",
    metaTitle: "How Many Bags of Concrete for a 10x10 Slab? (4, 5 & 6 in)",
    description:
      "A 10x10 slab 4 inches thick needs 33.33 cu ft of concrete: 62 bags of 80 lb mix with 10% extra. Bag counts for 4, 5 and 6 inch slabs, with the math.",
    excerpt: "Exact bag counts for a 10x10 slab (10 × 10 ft) at 4, 5 and 6 inches thick, in 40, 60 and 80 lb bags, with the math shown.",
    category: "Slabs",
    published: "2026-12-13",
    related: ["slab", "measure", "bagsVsReadyMix"],
    illustration: SlabIllustration,
    Body: BagsFor10x10,
    toc: bagsFor10x10Toc,
  },
  {
    slug: "how-much-concrete-for-a-fence-post",
    title: "How Much Concrete Do You Need for a Fence Post?",
    metaTitle: "How Much Concrete for a Fence Post? Bags per Hole",
    description:
      "Work out the concrete for fence post and deck post holes: the formula, a worked 4x4 example, a quick table by hole size, and how to round for a whole fence.",
    excerpt: "The formula for post holes, a worked 4×4 example, a quick per-hole table, and why you should round for the whole fence at once.",
    category: "Posts & piers",
    published: "2026-12-13",
    related: ["column", "sonotubeBags", "measure"],
    illustration: ColumnIllustration,
    Body: FencePost,
    toc: fencePostToc,
  },
  {
    slug: "how-many-cubic-feet-in-a-bag-of-concrete",
    title: "How Many Cubic Feet Are in a Bag of Concrete?",
    metaTitle: "How Many Cubic Feet in a Bag of Concrete? 40, 60 & 80 lb",
    description:
      "An 80 lb bag of concrete makes about 0.6 cubic feet, a 60 lb bag 0.45 and a 40 lb bag 0.3. Yields and bags per yard for every common size, with sources.",
    excerpt: "Sourced yields for 40, 60, 80 and 90 lb bags (and 25 and 30 kg), plus how many bags make a cubic yard or a cubic meter.",
    category: "Bags & yields",
    published: "2026-12-13",
    related: ["cubicYards", "bagsVsReadyMix", "methodology"],
    illustration: BagsIllustration,
    Body: CubicFeetPerBag,
    toc: cubicFeetPerBagToc,
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
