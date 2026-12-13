import { ArrowRight } from "lucide-react";
import { ProcessCalcArt, ProcessMaterialsArt, ProcessMeasureArt } from "@/components/illustrations/scenes";

const PROCESS = [
  {
    Art: ProcessMeasureArt,
    title: "Enter Project Details",
    text: "Measure the inside of your forms or the dug area, pick the shape, and type in your measurements.",
  },
  {
    Art: ProcessCalcArt,
    title: "Get Instant Calculation",
    text: "The calculator works out the volume, adds your extra margin and shows the step-by-step math.",
  },
  {
    Art: ProcessMaterialsArt,
    title: "See Material Estimates",
    text: "Get cubic yards, cubic meters and how many 40, 60 or 80 lb premix bags to buy, rounded up to whole bags.",
  },
];

/** Three illustrated steps with arrows between them on wider screens. Renders a list only; the caller supplies any heading. */
export function ProcessSteps() {
  return (
    <ol className="grid gap-5 md:grid-cols-3 md:gap-10">
      {PROCESS.map(({ Art, title, text }, i) => (
        <li key={title} className="relative">
          <div className="card h-full overflow-hidden shadow-[0_1px_2px_rgb(15_28_58/0.04),0_12px_32px_-16px_rgb(15_28_58/0.18)]">
            <div className="relative border-b border-line bg-white px-6 pb-2 pt-4">
              <span className="absolute left-4 top-4 rounded-lg bg-navy px-2 py-1 text-xs font-extrabold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <Art className="mx-auto h-36 w-auto" />
            </div>
            <div className="p-5">
              <h3 className="text-lg font-bold text-ink">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </div>
          {i < PROCESS.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute -right-8 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-brand text-white shadow-md md:flex"
            >
              <ArrowRight className="size-4" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
