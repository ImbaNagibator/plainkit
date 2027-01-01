import { decomposeDuration } from "./decompose-duration.ts"
import { formatDurationPart } from "./format-duration-part.ts"
import { resolveFormatOptions } from "./resolve-format-options.ts"
import type { FormatDurationOptions } from "./types.ts"

/**
 * Formats a duration in milliseconds as compact (`1h 30m`) or verbose (`1 hour 30 minutes`) text.
 *
 * The value is rounded to the nearest whole millisecond, split into weeks, days, hours, minutes,
 * seconds and milliseconds, and zero components are omitted. Zero renders as `0ms` (compact) or
 * `0 milliseconds` (verbose); negative values keep a leading `-`.
 *
 * @param milliseconds - Duration in milliseconds; must be finite.
 * @param options - Output style: `"compact"` by default or `"verbose"`.
 * @returns The formatted duration such as `"1h 30m"` or `"1 hour 30 minutes"`.
 * @throws {RangeError} When `milliseconds` is not finite or exceeds the safe integer range.
 * @throws {TypeError} When `options` or `style` has the wrong type.
 * @example
 * formatDuration(5_400_000) // "1h 30m"
 * formatDuration(5_400_000, { style: "verbose" }) // "1 hour 30 minutes"
 */
export function formatDuration(milliseconds: number, options?: FormatDurationOptions): string {
  if (typeof milliseconds !== "number" || !Number.isFinite(milliseconds)) {
    throw new RangeError("formatDuration: value must be a finite number")
  }
  const { style } = resolveFormatOptions(options)
  const total = Math.round(Math.abs(milliseconds))
  if (!Number.isSafeInteger(total)) {
    throw new RangeError("formatDuration: value is out of range")
  }
  const sign = milliseconds < 0 && total !== 0 ? "-" : ""
  const parts = decomposeDuration(total)
  const rendered =
    parts.length === 0
      ? formatDurationPart({ unit: "ms", value: 0 }, style)
      : parts.map((part) => formatDurationPart(part, style)).join(" ")
  return sign + rendered
}
