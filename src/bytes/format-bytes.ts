import { BINARY_UNITS, SI_UNITS } from "./constants.ts"
import { resolveFormatOptions } from "./resolve-format-options.ts"
import type { FormatBytesOptions } from "./types.ts"

/**
 * Formats a byte count in SI (kB, MB, ...) or binary (KiB, MiB, ...) units.
 *
 * Picks the largest unit that keeps the value below 1000 (SI) or 1024 (binary), rounds to
 * `precision` fractional digits and strips trailing zeros. Output uses a single space between
 * the number and the unit, always a dot as the decimal separator, and never depends on locale.
 *
 * @param value - Number of bytes to format; must be finite.
 * @param options - Unit system (`"si"` by default) and maximum fractional digits.
 * @returns The formatted size such as `"1.5 kB"` or `"1.5 KiB"`.
 * @throws {RangeError} When `value` is not a finite number or `precision` is out of range.
 * @throws {TypeError} When `options` or `system` has the wrong type.
 * @example
 * formatBytes(1500) // "1.5 kB"
 * formatBytes(1536, { system: "binary" }) // "1.5 KiB"
 */
export function formatBytes(value: number, options?: FormatBytesOptions): string {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new RangeError("formatBytes: value must be a finite number")
  }
  const { system, precision } = resolveFormatOptions(options)
  const units = system === "si" ? SI_UNITS : BINARY_UNITS
  const step = system === "si" ? 1000 : 1024
  let scaled = Math.abs(value)
  let index = 0
  while (scaled >= step && index < units.length - 1) {
    scaled /= step
    index += 1
  }
  const rounded = Number(scaled.toFixed(precision))
  const sign = value < 0 && rounded !== 0 ? "-" : ""
  return `${sign}${rounded} ${units[index] ?? "B"}`
}
