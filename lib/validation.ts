import {
  MAX_DIMENSION_FT,
  MAX_QUANTITY,
  MAX_STEPS,
  MAX_WASTE_PERCENT,
  WARN_WASTE_PERCENT,
} from "@/lib/concrete-constants";
import { SHAPES } from "@/lib/shapes";
import { toFeet, unitFor } from "@/lib/units";
import type { FieldMessage, Shape, UnitSystem, ValidationResult } from "@/types/concrete";

/** Raw text the user typed, exactly as held in form state. */
export interface CalculatorInputs {
  shape: Shape;
  unitSystem: UnitSystem;
  values: Record<string, string>;
  quantity: string;
  waste: string;
  pricePerVolume: string;
  pricePerBag: string;
  priceBagId: string;
}

const NUMBER_PATTERN = /^\+?(\d+(\.\d*)?|\.\d+)$/;

export type ParseResult =
  | { ok: true; value: number }
  | { ok: false; reason: "empty" | "invalid" | "negative" };

/** Parse user-typed text into a number. Accepts digits and one decimal point only. */
export function parseNumber(raw: string): ParseResult {
  const text = raw.trim();
  if (text === "") return { ok: false, reason: "empty" };
  if (/^-\s*(\d|\.)/.test(text)) return { ok: false, reason: "negative" };
  if (!NUMBER_PATTERN.test(text)) return { ok: false, reason: "invalid" };
  const value = Number(text);
  if (!Number.isFinite(value)) return { ok: false, reason: "invalid" };
  return { ok: true, value };
}

const err = (text: string): FieldMessage => ({ type: "error", text });
const warn = (text: string): FieldMessage => ({ type: "warning", text });

const INVALID_TEXT = "Enter a number using digits and a decimal point, for example 4.5.";

function validatePositive(
  raw: string,
  label: string,
  { optional = false, integer = false, max }: { optional?: boolean; integer?: boolean; max?: number } = {},
): { value?: number; message?: FieldMessage } {
  const parsed = parseNumber(raw);
  if (!parsed.ok) {
    if (parsed.reason === "empty") {
      return optional ? { value: 0 } : { message: err(`Enter the ${label.toLowerCase()}.`) };
    }
    if (parsed.reason === "negative") return { message: err(`${label} cannot be negative.`) };
    return { message: err(INVALID_TEXT) };
  }
  const { value } = parsed;
  if (value === 0) {
    return optional ? { value: 0 } : { message: err(`${label} must be greater than zero.`) };
  }
  if (integer && !Number.isInteger(value)) return { message: err(`${label} must be a whole number.`) };
  if (max !== undefined && value > max) return { message: err(`${label} cannot be more than ${max}.`) };
  return { value };
}

/**
 * Validate every input. Errors block the calculation; warnings are shown but
 * the result is still calculated.
 */
export function validateInputs(inputs: CalculatorInputs): ValidationResult {
  const def = SHAPES[inputs.shape];
  const values: Record<string, number> = {};
  const messages: ValidationResult["messages"] = {};

  for (const field of def.fields) {
    const raw = inputs.values[field.key] ?? "";
    const isCount = field.kind === "count";
    const { value, message } = validatePositive(raw, field.label, {
      optional: field.optional,
      integer: isCount,
      max: isCount ? MAX_STEPS : undefined,
    });
    if (message) {
      messages[field.key] = message;
      continue;
    }
    if (value === undefined) continue;
    values[field.key] = value;

    // Compare against limits in feet (or the raw count).
    const unit = unitFor(field.kind, inputs.unitSystem);
    const comparable = unit ? toFeet(value, unit) : value;
    if (unit && comparable > MAX_DIMENSION_FT) {
      messages[field.key] = err(
        `${field.label} is far larger than any realistic concrete pour. Check the value and unit.`,
      );
      delete values[field.key];
      continue;
    }
    if (value === 0) continue; // optional field left at zero
    if (field.warnBelow !== undefined && comparable < field.warnBelow && field.warnBelowText) {
      messages[field.key] = warn(field.warnBelowText);
    } else if (field.warnAbove !== undefined && comparable > field.warnAbove && field.warnAboveText) {
      messages[field.key] = warn(field.warnAboveText);
    }
  }

  const quantity = validatePositive(inputs.quantity, "Quantity", { integer: true, max: MAX_QUANTITY });
  if (quantity.message) messages.quantity = quantity.message;
  else if (quantity.value !== undefined) values.quantity = quantity.value;

  const wasteParsed = parseNumber(inputs.waste);
  if (!wasteParsed.ok) {
    if (wasteParsed.reason === "empty") values.waste = 0;
    else if (wasteParsed.reason === "negative") messages.waste = err("Extra material cannot be negative.");
    else messages.waste = err(INVALID_TEXT);
  } else if (wasteParsed.value > MAX_WASTE_PERCENT) {
    messages.waste = err(`Extra material cannot be more than ${MAX_WASTE_PERCENT}%.`);
  } else {
    values.waste = wasteParsed.value;
    if (wasteParsed.value > WARN_WASTE_PERCENT) {
      messages.waste = warn(`${wasteParsed.value}% is much more extra than most estimates use (often 5–10%).`);
    }
  }

  for (const key of ["pricePerVolume", "pricePerBag"] as const) {
    const label = key === "pricePerVolume" ? "Price" : "Price per bag";
    const result = validatePositive(inputs[key], label, { optional: true });
    if (result.message) messages[key] = result.message;
    else if (result.value) values[key] = result.value;
  }

  const valid = !Object.values(messages).some((m) => m?.type === "error");
  return { valid, values, messages };
}
