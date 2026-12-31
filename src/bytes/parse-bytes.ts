import { resolveParseOptions } from "./resolve-parse-options.ts"
import { resolveUnit } from "./resolve-unit.ts"
import type { ParseBytesOptions } from "./types.ts"
import { unitMultiplier } from "./unit-multiplier.ts"

const SIZE_PATTERN = /^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*([a-zA-Z]*)\s*$/

/**
 * Parses a human-readable byte size into a number of bytes.
 *
 * Accepts an optional sign, decimal notation with a dot, optional whitespace and an optional
 * case-insensitive SI or binary IEC unit. When the unit is omitted, `defaultUnit` is used.
 * Parsing is locale-independent: only `.` is accepted as the decimal separator.
 *
 * @param text - Size text such as `"1.5 kB"`, `"10KiB"` or `"1024"`.
 * @param options - Optional fallback unit for inputs without a unit suffix.
 * @returns The size in bytes, always a finite number.
 * @throws {TypeError} When `text` or an option has the wrong type.
 * @throws {RangeError} When the text is malformed, the unit is unknown or the size overflows.
 * @example
 * parseBytes("1.5 kB") // 1500
 * parseBytes("10 KiB") // 10240
 */
export function parseBytes(text: string, options?: ParseBytesOptions): number {
  if (typeof text !== "string") {
    throw new TypeError("parseBytes: text must be a string")
  }
  const { defaultUnit } = resolveParseOptions(options)
  const match = SIZE_PATTERN.exec(text)
  if (match === null) {
    throw new RangeError(`parseBytes: cannot parse size "${text}"`)
  }
  const amountText = match[1] ?? "0"
  const unitText = match[2] ?? ""
  const unit = unitText === "" ? defaultUnit : resolveUnit(unitText)
  const result = Number(amountText) * unitMultiplier(unit)
  if (!Number.isFinite(result)) {
    throw new RangeError(`parseBytes: size "${text}" is out of range`)
  }
  return result === 0 ? 0 : result
}
