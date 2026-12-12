import type { UnitSystem } from "@/types/concrete";

/** Format a number for display with up to `maxDecimals` decimals (en-US grouping). */
export function formatNumber(value: number, maxDecimals = 2, minDecimals = 0): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: minDecimals,
  }).format(value);
}

/**
 * Format a cost. US mode shows dollars; metric mode shows a plain number in
 * whatever currency the user typed their price in.
 */
export function formatMoney(value: number, system: UnitSystem): string {
  const amount = formatNumber(value, 2, 2);
  return system === "us" ? `$${amount}` : amount;
}

export function plural(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}
