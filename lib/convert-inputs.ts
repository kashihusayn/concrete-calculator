import { SHAPES } from "@/lib/shapes";
import { convertLength, pricePerCuMToPerCuYd, pricePerCuYdToPerCuM, roundTo, unitFor } from "@/lib/units";
import { parseNumber, type CalculatorInputs } from "@/lib/validation";
import type { UnitSystem } from "@/types/concrete";

/**
 * Switch unit systems while keeping the same physical measurements.
 * Valid numbers are converted (10 ft → 3.048 m). Text that is not a valid
 * positive number is left untouched so the user can still see and fix it.
 */
export function convertInputsToSystem(inputs: CalculatorInputs, target: UnitSystem): CalculatorInputs {
  if (inputs.unitSystem === target) return inputs;
  const values: Record<string, string> = { ...inputs.values };

  for (const field of SHAPES[inputs.shape].fields) {
    const from = unitFor(field.kind, inputs.unitSystem);
    const to = unitFor(field.kind, target);
    const raw = values[field.key];
    if (!from || !to || raw === undefined) continue;
    const parsed = parseNumber(raw);
    if (!parsed.ok) continue;
    const decimals = to === "m" || to === "ft" ? 3 : 2;
    values[field.key] = String(roundTo(convertLength(parsed.value, from, to), decimals));
  }

  let pricePerVolume = inputs.pricePerVolume;
  const price = parseNumber(pricePerVolume);
  if (price.ok && price.value > 0) {
    const converted =
      target === "metric" ? pricePerCuYdToPerCuM(price.value) : pricePerCuMToPerCuYd(price.value);
    pricePerVolume = String(roundTo(converted, 2));
  }

  return { ...inputs, unitSystem: target, values, pricePerVolume };
}
