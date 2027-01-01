import { UNIT_MILLISECONDS } from "./constants.ts"
import type { DurationUnit } from "./types.ts"

/**
 * Returns the number of milliseconds in one duration unit.
 *
 * @param unit - Canonical duration unit.
 * @returns Milliseconds per unit.
 * @throws {RangeError} When `unit` is not a supported duration unit.
 * @example
 * unitMilliseconds("s") // 1000
 * unitMilliseconds("h") // 3600000
 */
export function unitMilliseconds(unit: DurationUnit): number {
  if (!Object.hasOwn(UNIT_MILLISECONDS, unit)) {
    throw new RangeError(`duration: unknown unit "${String(unit)}"`)
  }
  return UNIT_MILLISECONDS[unit]
}
