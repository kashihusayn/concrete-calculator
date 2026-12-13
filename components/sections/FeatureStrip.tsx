import { LayoutGrid, ShieldCheck, Smartphone, Target } from "lucide-react";

/** Short feature strip. Every claim here is true of the tool. */
const STRIP = [
  { icon: Target, title: "Accurate Results", text: "Standard geometry and sourced bag yields" },
  { icon: LayoutGrid, title: "Multiple Calculators", text: "Slabs, footings, columns, walls and steps" },
  { icon: Smartphone, title: "Mobile Friendly", text: "Built for phones, tablets and desktops" },
  { icon: ShieldCheck, title: "Privacy First", text: "Runs in your browser, nothing is stored" },
];

export function FeatureStrip({ className = "border-b border-line bg-white" }: { className?: string }) {
  return (
    <section aria-label="Why use this calculator" className={className}>
      <ul className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {STRIP.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3.5">
            <span className="icon-tile size-11 shrink-0">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-bold text-ink">{title}</span>
              <span className="mt-0.5 block text-sm text-muted">{text}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
