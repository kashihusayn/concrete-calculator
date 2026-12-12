import Link from "next/link";
import { CalculatorCards } from "@/components/CalculatorCards";
import { PageHeader } from "@/components/PageHeader";
import { SlabIllustration } from "@/components/illustrations/scenes";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Concrete Project Calculators",
  description:
    "Choose a concrete calculator for your project: slabs, footings, round columns and Sonotubes, walls, or steps. Each includes measuring tips and worked examples.",
  path: "/calculators",
});

export default function CalculatorsIndexPage() {
  return (
    <>
      <PageHeader
        title="Concrete project calculators"
        lead="Pick the project type that matches your pour. Each page has the calculator set to that shape, plus measuring tips, worked examples and common mistakes."
        crumbs={[{ name: "Calculators", path: "/calculators" }]}
        eyebrow="Calculators"
        illustration={<SlabIllustration />}
      />
      <div className="container-page py-12 sm:py-16">
        <CalculatorCards />
        <p className="mt-8 max-w-2xl text-stone-700">
          Pouring a circle, or want to switch between shapes?{" "}
          <Link href="/" className="font-medium text-accent-strong underline underline-offset-2">
            The main concrete calculator
          </Link>{" "}
          includes every shape, including circular slabs.
        </p>
      </div>
    </>
  );
}
