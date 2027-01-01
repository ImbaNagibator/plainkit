import { UNIT_ALIASES } from "./constants.ts"
import type { DurationUnit } from "./types.ts"

/**
 * Resolves a case-insensitive duration unit spelling to its canonical unit.
 *
 * Accepts compact suffixes (`ms`, `s`, `m`, `h`, `d`, `w`) and common verbose spellings
 * (`milliseconds`, `seconds`, `minutes`, `hours`, `days`, `weeks`) in any letter case.
 *
 * @param raw - Unit spelling such as `"h"`, `"Hours"` or `"min"`.
 * @returns The canonical duration unit.
 * @throws {TypeError} When `raw` is not a string.
 * @throws {RangeError} When the unit is not supported.
 * @example
 * resolveDurationUnit("Hours") // "h"
 * resolveDurationUnit("min") // "m"
 */
export function resolveDurationUnit(raw: string): DurationUnit {
  if (typeof raw !== "string") {
    throw new TypeError("duration: unit must be a string")
  }
  const key = raw.toLowerCase()
  if (!Object.hasOwn(UNIT_ALIASES, key)) {
    throw new RangeError(`duration: unknown unit "${raw}"`)
  }
  return UNIT_ALIASES[key] ?? "ms"
}
