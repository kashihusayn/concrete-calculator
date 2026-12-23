"use client";

import { Calculator as CalculatorIcon, RotateCcw, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { calculate } from "@/lib/calculate";
import { BAG_SIZES, DEFAULT_WASTE_PERCENT } from "@/lib/concrete-constants";
import { convertInputsToSystem } from "@/lib/convert-inputs";
import { formatNumber } from "@/lib/format";
import { SHAPES, SHAPE_ORDER } from "@/lib/shapes";
import { UNIT_LABELS, unitFor } from "@/lib/units";
import { validateInputs, type CalculatorInputs } from "@/lib/validation";
import type { Shape, UnitSystem } from "@/types/concrete";
import { NumberField } from "./NumberField";
import { ResultPanel } from "./ResultPanel";
import { ShapeDiagram } from "./ShapeDiagram";

type ValuesByShape = Record<Shape, Record<string, string>>;

interface FormState {
  shape: Shape;
  unitSystem: UnitSystem;
  valuesByShape: ValuesByShape;
  quantity: string;
  waste: string;
  pricePerVolume: string;
  pricePerBag: string;
  priceBagId: string;
}

function emptyValues(): ValuesByShape {
  const out = {} as ValuesByShape;
  for (const shape of SHAPE_ORDER) {
    out[shape] = Object.fromEntries(SHAPES[shape].fields.map((f) => [f.key, ""]));
  }
  return out;
}

function initialState(shape: Shape): FormState {
  return {
    shape,
    unitSystem: "us",
    valuesByShape: emptyValues(),
    quantity: "1",
    waste: String(DEFAULT_WASTE_PERCENT),
    pricePerVolume: "",
    pricePerBag: "",
    priceBagId: "80lb",
  };
}

function toInputs(state: FormState): CalculatorInputs {
  return {
    shape: state.shape,
    unitSystem: state.unitSystem,
    values: state.valuesByShape[state.shape],
    quantity: state.quantity,
    waste: state.waste,
    pricePerVolume: state.pricePerVolume,
    pricePerBag: state.pricePerBag,
    priceBagId: state.priceBagId,
  };
}

const PLACEHOLDERS: Record<string, Record<UnitSystem, string>> = {
  long: { us: "e.g. 10", metric: "e.g. 3" },
  short: { us: "e.g. 4", metric: "e.g. 10" },
  count: { us: "e.g. 3", metric: "e.g. 3" },
};

interface CalculatorProps {
  /** Shape selected when the page loads. */
  initialShape?: Shape;
  /** Hide the shape selector (used on dedicated project pages). */
  lockShape?: boolean;
  /** Slug of the page the calculator is on, so the result does not link to itself. */
  currentSlug?: string;
  /** Start with the optional prices section open (used on the cost calculator page). */
  showPrices?: boolean;
}

export function Calculator({ initialShape = "slab", lockShape = false, currentSlug, showPrices = false }: CalculatorProps) {
  const uid = useId();
  const [state, setState] = useState<FormState>(() => initialState(initialShape));
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const resultRef = useRef<HTMLDivElement>(null);

  const inputs = toInputs(state);
  const def = SHAPES[state.shape];
  const validation = validateInputs(inputs);

  // After the first submit, results update live as the user edits.
  const result =
    submitted && validation.valid
      ? calculate({
          shape: state.shape,
          unitSystem: state.unitSystem,
          dimensions: validation.values,
          quantity: validation.values.quantity,
          wastePercent: validation.values.waste,
          pricePerVolume: validation.values.pricePerVolume,
          pricePerBag: validation.values.pricePerBag,
          priceBagId: state.priceBagId,
        })
      : null;

  const fieldId = (key: string) => `${uid}-${key}`;
  const messageFor = (key: string) => (submitted ? validation.messages[key] : undefined);

  const setValue = (key: string, value: string) =>
    setState((s) => ({
      ...s,
      valuesByShape: { ...s.valuesByShape, [s.shape]: { ...s.valuesByShape[s.shape], [key]: value } },
    }));

  const setShape = (shape: Shape) => {
    setState((s) => ({ ...s, shape }));
    setSubmitted(false);
    setAnnouncement("");
  };

  const setUnitSystem = (target: UnitSystem) => {
    setState((s) => {
      if (s.unitSystem === target) return s;
      const valuesByShape = {} as ValuesByShape;
      let pricePerVolume = s.pricePerVolume;
      for (const shape of SHAPE_ORDER) {
        const converted = convertInputsToSystem({ ...toInputs(s), shape, values: s.valuesByShape[shape] }, target);
        valuesByShape[shape] = converted.values;
        pricePerVolume = converted.pricePerVolume;
      }
      return { ...s, unitSystem: target, valuesByShape, pricePerVolume };
    });
    setAnnouncement(
      target === "metric"
        ? "Switched to metric. Entered values were converted to meters and centimeters."
        : "Switched to US units. Entered values were converted to feet and inches.",
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (!validation.valid) {
      const errorKeys = Object.entries(validation.messages)
        .filter(([, m]) => m?.type === "error")
        .map(([k]) => k);
      setAnnouncement(
        `Please fix ${errorKeys.length} ${errorKeys.length === 1 ? "field" : "fields"} before calculating.`,
      );
      const first = errorKeys[0];
      if (first) document.getElementById(fieldId(first))?.focus();
      return;
    }
    const r = calculate({
      shape: state.shape,
      unitSystem: state.unitSystem,
      dimensions: validation.values,
      quantity: validation.values.quantity,
      wastePercent: validation.values.waste,
    });
    const bags80 = r.bags.find((b) => b.bag.id === "80lb")?.bags;
    setAnnouncement(
      `Result: ${formatNumber(r.totalCuYd, 2)} cubic yards, or ${formatNumber(r.totalCuM, 2)} cubic meters` +
        (r.wastePercent > 0 ? `, including ${formatNumber(r.wastePercent, 2)} percent extra` : "") +
        (bags80 ? `. About ${bags80} 80-pound bags.` : "."),
    );
    // On small screens the result is below the form; bring it into view.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => resultRef.current?.scrollIntoView({ block: "start" }));
    }
  };

  const handleReset = () => {
    setState(initialState(lockShape ? initialShape : state.shape));
    setSubmitted(false);
    setAnnouncement("Calculator reset. All entries cleared.");
  };

  const volumeUnitLabel = state.unitSystem === "us" ? "cubic yard" : "cubic meter";

  return (
    <div className="card overflow-hidden shadow-xl shadow-navy/5">
      <form onSubmit={handleSubmit} noValidate aria-label="Concrete calculator" className="grid lg:grid-cols-2">
        {/* ---------- Inputs ---------- */}
        <div className="grid content-start gap-6 border-b border-line p-5 sm:p-7 lg:border-b-0 lg:border-r">
          {!lockShape && (
            <fieldset>
              <legend className="text-sm font-semibold text-ink">Project shape</legend>
              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {SHAPE_ORDER.map((shape) => {
                  const checked = state.shape === shape;
                  return (
                    <label
                      key={shape}
                      className={`flex min-h-11 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                        checked
                          ? "border-brand bg-accent-soft text-ink ring-1 ring-brand"
                          : "border-line bg-white text-muted hover:border-concrete hover:text-ink"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${uid}-shape`}
                        value={shape}
                        checked={checked}
                        onChange={() => setShape(shape)}
                        className="sr-only"
                      />
                      {SHAPES[shape].name}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}

          <fieldset>
            <legend className="text-sm font-semibold text-ink">Units</legend>
            <div className="mt-2 inline-grid grid-cols-2 rounded-xl bg-cream p-1 ring-1 ring-line">
              {(["us", "metric"] as const).map((system) => {
                const checked = state.unitSystem === system;
                return (
                  <label
                    key={system}
                    className={`min-h-9 cursor-pointer rounded-lg px-3.5 py-1.5 text-center text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand ${
                      checked ? "bg-white text-ink shadow-sm ring-1 ring-line" : "text-muted hover:text-ink"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`${uid}-units`}
                      value={system}
                      checked={checked}
                      onChange={() => setUnitSystem(system)}
                      className="sr-only"
                    />
                    {system === "us" ? "US (ft, in)" : "Metric (m, cm)"}
                  </label>
                );
              })}
            </div>
            <p className="mt-1.5 text-xs text-muted">Switching converts any values you have entered.</p>
          </fieldset>

          <div className="flex justify-center rounded-xl bg-cream p-3 lg:hidden">
            <ShapeDiagram shape={state.shape} unitSystem={state.unitSystem} />
          </div>

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 text-sm font-semibold text-ink">{def.name} dimensions</legend>
            {def.fields.map((field) => {
              const unit = unitFor(field.kind, state.unitSystem);
              return (
                <NumberField
                  key={`${state.shape}-${field.key}`}
                  id={fieldId(field.key)}
                  label={field.label}
                  unit={unit ? UNIT_LABELS[unit].short : undefined}
                  unitLong={unit ? UNIT_LABELS[unit].long : undefined}
                  value={inputs.values[field.key] ?? ""}
                  onChange={(v) => setValue(field.key, v)}
                  hint={field.hint}
                  message={messageFor(field.key)}
                  integer={field.kind === "count"}
                  optional={field.optional}
                  placeholder={PLACEHOLDERS[field.kind][state.unitSystem]}
                />
              );
            })}
          </fieldset>

          <fieldset className="grid gap-4 sm:grid-cols-2">
            <legend className="mb-3 text-sm font-semibold text-ink">Quantity and extra</legend>
            <NumberField
              id={fieldId("quantity")}
              label="Number of identical pieces"
              value={state.quantity}
              onChange={(v) => setState((s) => ({ ...s, quantity: v }))}
              message={messageFor("quantity")}
              integer
            />
            <NumberField
              id={fieldId("waste")}
              label="Extra for waste"
              unit="%"
              unitLong="percent"
              value={state.waste}
              onChange={(v) => setState((s) => ({ ...s, waste: v }))}
              message={messageFor("waste")}
              hint={`Default ${DEFAULT_WASTE_PERCENT}%. Adding 5–10% is common practice, not a requirement.`}
            />
          </fieldset>

          <details open={showPrices || undefined} className="group rounded-xl border border-line p-4 open:bg-cream">
            <summary className="cursor-pointer text-sm font-semibold text-ink">
              Add your prices for a cost estimate <span className="font-normal text-muted">(optional)</span>
            </summary>
            <p className="mt-2 text-xs text-muted">
              This site has no price data. Enter prices from your own supplier; nothing is prefilled or saved.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <NumberField
                id={fieldId("pricePerVolume")}
                label={`Ready-mix price per ${volumeUnitLabel}`}
                unit={state.unitSystem === "us" ? "$" : undefined}
                unitLong="dollars"
                value={state.pricePerVolume}
                onChange={(v) => setState((s) => ({ ...s, pricePerVolume: v }))}
                message={messageFor("pricePerVolume")}
                optional
              />
              <div className="grid gap-4">
                <div>
                  <label htmlFor={fieldId("priceBagId")} className="block text-sm font-medium text-ink">
                    Bag size for cost
                  </label>
                  <select
                    id={fieldId("priceBagId")}
                    value={state.priceBagId}
                    onChange={(e) => setState((s) => ({ ...s, priceBagId: e.target.value }))}
                    className="mt-1.5 block h-12 w-full rounded-xl border border-line bg-white px-3.5 text-base hover:border-concrete focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
                  >
                    {BAG_SIZES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.label}
                      </option>
                    ))}
                  </select>
                </div>
                <NumberField
                  id={fieldId("pricePerBag")}
                  label="Price per bag"
                  unit={state.unitSystem === "us" ? "$" : undefined}
                  unitLong="dollars"
                  value={state.pricePerBag}
                  onChange={(v) => setState((s) => ({ ...s, pricePerBag: v }))}
                  message={messageFor("pricePerBag")}
                  optional
                />
              </div>
            </div>
          </details>

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-primary h-12 flex-1 px-7 text-base sm:flex-none">
              <CalculatorIcon className="size-4" aria-hidden="true" />
              Calculate
            </button>
            <button type="button" className="btn-secondary h-12" onClick={handleReset}>
              <RotateCcw className="size-4" aria-hidden="true" />
              Reset
            </button>
          </div>

          <p className="flex items-start gap-2 text-xs text-muted">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-concrete" aria-hidden="true" />
            Calculated in your browser. Your measurements and prices are not sent anywhere or saved, and no account
            is needed.
          </p>
        </div>

        {/* ---------- Results ---------- */}
        <div ref={resultRef} className="scroll-mt-20 bg-cream/60 p-5 sm:p-7">
          <h2 className="flex items-center gap-2 text-lg font-bold text-ink">
            <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
            Your estimate
          </h2>
          <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
            {announcement}
          </div>
          <div className="mt-4 min-h-[18rem]">
            {result ? (
              <ResultPanel result={result} currentSlug={currentSlug} />
            ) : (
              <div className="grid gap-5">
                <div className="hidden justify-center rounded-xl border border-dashed border-line bg-white p-4 lg:flex">
                  <ShapeDiagram shape={state.shape} unitSystem={state.unitSystem} />
                </div>
                <p className="text-sm text-muted">
                  {submitted
                    ? "Fix the highlighted fields and your estimate will appear here."
                    : `Enter the ${def.name.toLowerCase()} measurements and press Calculate. You will get cubic yards, cubic feet, cubic meters and the number of premix bags for each common bag size.`}
                </p>
                <p className="text-xs text-muted">
                  Estimates material volume only. It does not determine thickness, strength, reinforcement or code
                  compliance. <Link href="/disclaimer" className="underline underline-offset-2">Disclaimer</Link>.
                </p>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}
