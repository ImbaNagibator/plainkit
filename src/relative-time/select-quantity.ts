import { UNIT_STEPS } from "./constants.ts"
import type { RelativeTimeQuantity } from "./types.ts"

/**
 * Picks the unit for an absolute time difference and rounds the amount to the nearest integer.
 *
 * Differences are measured in seconds, hours, 24-hour days, 30-day months and 365-day years. When
 * rounding reaches the limit of a unit (60 seconds, 60 minutes, 24 hours, 30 days or 12 months)
 * the next larger unit is used, so `59_500` milliseconds becomes one minute.
 *
 * @param milliseconds - Absolute time difference in milliseconds; must be non-negative and finite.
 * @returns The rounded amount and its unit; differences below half a second give value `0`.
 * @throws {RangeError} When `milliseconds` is negative, non-finite, not a number or out of range.
 * @example
 * selectQuantity(300_000) // { unit: "minute", value: 5 }
 * selectQuantity(86_400_000) // { unit: "day", value: 1 }
 */
export function selectQuantity(milliseconds: number): RelativeTimeQuantity {
  if (typeof milliseconds !== "number" || !Number.isFinite(milliseconds) || milliseconds < 0) {
    throw new RangeError("selectQuantity: milliseconds must be a non-negative finite number")
  }
  if (milliseconds > Number.MAX_SAFE_INTEGER) {
    throw new RangeError("selectQuantity: milliseconds is out of range")
  }
  for (const step of UNIT_STEPS) {
    const value = Math.round(milliseconds / step.milliseconds)
    if (value < step.limit) return { unit: step.unit, value }
  }
  throw new RangeError("selectQuantity: milliseconds is out of range")
}
