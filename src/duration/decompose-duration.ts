import { DURATION_UNITS } from "./constants.ts"
import type { DurationPart } from "./types.ts"
import { unitMilliseconds } from "./unit-milliseconds.ts"

/**
 * Splits a non-negative integer number of milliseconds into non-zero unit components.
 *
 * Components are ordered from the largest unit (weeks) to the smallest (milliseconds), and
 * zero-valued components are omitted. A zero total returns an empty list.
 *
 * @param milliseconds - Total duration in milliseconds; must be a non-negative safe integer.
 * @returns Non-zero components ordered from weeks down to milliseconds.
 * @throws {RangeError} When `milliseconds` is not a non-negative safe integer.
 * @example
 * decomposeDuration(5_400_000) // [{ unit: "h", value: 1 }, { unit: "m", value: 30 }]
 * decomposeDuration(0) // []
 */
export function decomposeDuration(milliseconds: number): DurationPart[] {
  if (typeof milliseconds !== "number" || !Number.isSafeInteger(milliseconds) || milliseconds < 0) {
    throw new RangeError("decomposeDuration: milliseconds must be a non-negative safe integer")
  }
  const parts: DurationPart[] = []
  let remaining = milliseconds
  for (const unit of DURATION_UNITS) {
    const size = unitMilliseconds(unit)
    const value = Math.floor(remaining / size)
    if (value > 0) {
      parts.push({ unit, value })
      remaining -= value * size
    }
  }
  return parts
}
