import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Concrete Estimating Guides",
  description:
    "Practical guides for estimating concrete: how to measure a project, what a cubic yard is, and when to use bagged mix or ready-mix delivery.",
  path: "/guides",
});

const GUIDES = [
  {
    href: "/guides/how-to-measure-for-concrete",
    title: "How to measure for concrete",
    summary: "Measuring slabs, footings, tubes, walls and steps, converting fractions, and checking for square.",
  },
  {
    href: "/guides/cubic-yards-explained",
    title: "Cubic yards explained",
    summary: "What a cubic yard is, how to convert to and from it, and how much area one yard covers.",
  },
  {
    href: "/guides/concrete-bags-vs-ready-mix",
    title: "Concrete bags vs. ready-mix",
    summary: "Bag counts by volume, when each option makes sense, and what to ask a supplier.",
  },
];

export default function GuidesIndexPage() {
  return (
    <>
      <PageHeader
        title="Concrete estimating guides"
        lead="Short, practical guides to help you measure correctly and order the right amount."
        crumbs={[{ name: "Guides", path: "/guides" }]}
      />
      <div className="container-page py-10">
        <ul className="grid gap-4 md:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="card block h-full p-5 hover:border-stone-300">
                <span className="font-semibold text-ink">{g.title}</span>
                <span className="mt-2 block text-sm text-stone-600">{g.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
