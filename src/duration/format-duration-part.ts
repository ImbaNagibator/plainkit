import { COMPACT_UNITS, VERBOSE_UNITS } from "./constants.ts"
import type { DurationPart, DurationStyle } from "./types.ts"

/**
 * Renders one duration component in the compact or verbose style.
 *
 * Compact components join the value and suffix directly (`"1h"`, `"500ms"`). Verbose components
 * insert a space and use the singular label for 1 and the plural label otherwise (`"1 hour"`,
 * `"30 minutes"`).
 *
 * @param part - Component with a canonical unit and non-negative integer value.
 * @param style - Output style, `"compact"` or `"verbose"`.
 * @returns The formatted component.
 * @throws {TypeError} When `part` is not an object or `style` is not supported.
 * @throws {RangeError} When the value is not a non-negative integer or the unit is unsupported.
 * @example
 * formatDurationPart({ unit: "h", value: 1 }, "compact") // "1h"
 * formatDurationPart({ unit: "m", value: 30 }, "verbose") // "30 minutes"
 */
export function formatDurationPart(part: DurationPart, style: DurationStyle): string {
  if (typeof part !== "object" || part === null) {
    throw new TypeError("formatDurationPart: part must be an object")
  }
  if (typeof part.value !== "number" || !Number.isInteger(part.value) || part.value < 0) {
    throw new RangeError("formatDurationPart: value must be a non-negative integer")
  }
  if (style !== "compact" && style !== "verbose") {
    throw new TypeError('formatDurationPart: style must be "compact" or "verbose"')
  }
  if (!Object.hasOwn(COMPACT_UNITS, part.unit)) {
    throw new RangeError(`duration: unknown unit "${String(part.unit)}"`)
  }
  if (style === "compact") {
    return `${part.value}${COMPACT_UNITS[part.unit]}`
  }
  const labels = VERBOSE_UNITS[part.unit]
  return `${part.value} ${part.value === 1 ? labels.one : labels.many}`
}
