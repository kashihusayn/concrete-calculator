"use client";

import { ArrowDown, Calculator as CalculatorIcon } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";
import { calculate } from "@/lib/calculate";
import { DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { convertInputsToSystem } from "@/lib/convert-inputs";
import { formatNumber } from "@/lib/format";
import { SHAPES } from "@/lib/shapes";
import { UNIT_LABELS, unitFor } from "@/lib/units";
import { validateInputs, type CalculatorInputs } from "@/lib/validation";
import type { CalculationResult, Shape, UnitSystem } from "@/types/concrete";
import { NumberField } from "./NumberField";

/** Shapes measured as three straight dimensions, which fit the compact hero form. */
const QUICK_SHAPES: Shape[] = ["slab", "footing", "wall"];
const SHOWN_BAGS = ["80lb", "60lb", "40lb"];

const PLACEHOLDERS: Record<"long" | "short", Record<UnitSystem, string>> = {
  long: { us: "e.g. 10", metric: "e.g. 3" },
  short: { us: "e.g. 4", metric: "e.g. 10" },
};

function blankValues(shape: Shape): Record<string, string> {
  return Object.fromEntries(SHAPES[shape].fields.map((f) => [f.key, ""]));
}

/**
 * Compact estimator for the homepage hero. It runs the exact same validation and
 * calculate() as the full calculator, with quantity 1 and the default extra.
 */
export function QuickEstimate() {
  const uid = useId();
  const [shape, setShape] = useState<Shape>("slab");
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("us");
  const [values, setValues] = useState<Record<string, string>>(() => blankValues("slab"));
  const [submitted, setSubmitted] = useState(false);

  const inputs: CalculatorInputs = {
    shape,
    unitSystem,
    values,
    quantity: "1",
    waste: String(DEFAULT_WASTE_PERCENT),
    pricePerVolume: "",
    pricePerBag: "",
    priceBagId: "80lb",
  };
  const validation = validateInputs(inputs);
  let result: CalculationResult | null = null;
  if (submitted && validation.valid) {
    const dimensions: Record<string, number> = {};
    for (const f of SHAPES[shape].fields) dimensions[f.key] = validation.values[f.key] ?? 0;
    result = calculate({ shape, unitSystem, dimensions, quantity: 1, wastePercent: DEFAULT_WASTE_PERCENT });
  }

  const changeShape = (next: Shape) => {
    setShape(next);
    setValues(blankValues(next));
    setSubmitted(false);
  };
  const changeUnits = (next: UnitSystem) => {
    setValues(convertInputsToSystem(inputs, next).values);
    setUnitSystem(next);
  };

  const def = SHAPES[shape];
  const bags = result?.bags.filter((b) => SHOWN_BAGS.includes(b.bag.id)) ?? [];

  return (
    <div className="card overflow-hidden shadow-2xl shadow-navy/10">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-white px-5 py-4 sm:px-6">
        <h2 className="flex items-center gap-2.5 text-lg font-bold text-ink">
          <span className="icon-tile size-9 rounded-lg">
            <CalculatorIcon className="size-[1.1rem]" aria-hidden="true" />
          </span>
          Quick Concrete Estimate
        </h2>
        <fieldset className="shrink-0">
          <legend className="sr-only">Units</legend>
          <div className="inline-grid grid-cols-2 rounded-lg bg-cream p-0.5 ring-1 ring-line">
            {(["us", "metric"] as const).map((system) => (
              <label
                key={system}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                  unitSystem === system ? "bg-white text-ink shadow-sm ring-1 ring-line" : "text-muted hover:text-ink"
                }`}
              >
                <input
                  type="radio"
                  name={`${uid}-units`}
                  value={system}
                  checked={unitSystem === system}
                  onChange={() => changeUnits(system)}
                  className="sr-only"
                />
                {system === "us" ? "US" : "Metric"}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <form
        noValidate
        aria-label="Quick concrete estimate"
        className="grid gap-5 p-5 sm:p-6"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Project type</legend>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {QUICK_SHAPES.map((s) => (
              <label
                key={s}
                className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-2 text-center text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                  shape === s
                    ? "border-brand bg-accent-soft text-ink ring-1 ring-brand"
                    : "border-line bg-white text-muted hover:border-concrete hover:text-ink"
                }`}
              >
                <input
                  type="radio"
                  name={`${uid}-shape`}
                  value={s}
                  checked={shape === s}
                  onChange={() => changeShape(s)}
                  className="sr-only"
                />
                {SHAPES[s].name.replace(" / pad", "")}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-3">
          {def.fields.map((field) => {
            const unit = unitFor(field.kind, unitSystem);
            const message = submitted ? validation.messages[field.key] : undefined;
            return (
              <NumberField
                key={`${shape}-${field.key}`}
                id={`${uid}-${field.key}`}
                label={field.label}
                unit={unit ? UNIT_LABELS[unit].short : undefined}
                unitLong={unit ? UNIT_LABELS[unit].long : undefined}
                value={values[field.key] ?? ""}
                onChange={(v) => setValues((prev) => ({ ...prev, [field.key]: v }))}
                message={message?.type === "error" ? message : undefined}
                placeholder={field.kind === "count" ? "" : PLACEHOLDERS[field.kind][unitSystem]}
              />
            );
          })}
        </div>

        <button type="submit" className="btn-primary h-12 w-full text-base">
          <CalculatorIcon className="size-4" aria-hidden="true" />
          Calculate
        </button>

        <div role="status" aria-live="polite" aria-atomic="true">
          {result ? (
            <div className="grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-navy p-4 text-white">
                  <p className="text-xs text-slate-300">Cubic yards</p>
                  <p className="mt-0.5 text-2xl font-bold tabular-nums">{formatNumber(result.totalCuYd, 2)}</p>
                </div>
                <div className="rounded-xl bg-navy p-4 text-white">
                  <p className="text-xs text-slate-300">Cubic meters</p>
                  <p className="mt-0.5 text-2xl font-bold tabular-nums">{formatNumber(result.totalCuM, 2)}</p>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {bags.map(({ bag, bags: count }) => (
                  <div key={bag.id} className="rounded-xl border border-line bg-cream px-3 py-2.5 text-center">
                    <p className="text-lg font-bold tabular-nums text-ink">{count.toLocaleString("en-US")}</p>
                    <p className="text-xs text-muted">{bag.label} bags</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted">
                Includes {DEFAULT_WASTE_PERCENT}% extra. Bags are rounded up using{" "}
                <Link href="/methodology#bag-yields" className="underline underline-offset-2">
                  published yields
                </Link>
                .
              </p>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-line bg-cream/60 px-4 py-3 text-sm text-muted">
              {submitted
                ? "Check the highlighted fields to see your estimate."
                : "Your estimate in cubic yards, cubic meters and premix bags will appear here."}
            </p>
          )}
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-cream/60 px-5 py-3 text-sm sm:px-6">
        <span className="text-muted">
          Columns, steps or quantities? Need prices? Try the{" "}
          <Link href="/calculators/concrete-cost" className="font-semibold text-accent-strong underline underline-offset-2">
            concrete cost calculator
          </Link>
          .
        </span>
        <a href="#calculator" className="inline-flex items-center gap-1 font-semibold text-accent hover:text-accent-strong">
          Full calculator
          <ArrowDown className="size-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
