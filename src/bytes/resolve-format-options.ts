import { DEFAULT_PRECISION, DEFAULT_SYSTEM } from "./constants.ts"
import type { FormatBytesOptions, ResolvedFormatBytesOptions } from "./types.ts"

/**
 * Validates `formatBytes` options and applies defaults.
 *
 * @param options - Options supplied by the caller; omitted means defaults.
 * @returns Options with a validated unit system and precision.
 * @throws {TypeError} When `options` is not an object or `system` is not `"si"` or `"binary"`.
 * @throws {RangeError} When `precision` is not an integer from 0 to 20.
 * @example
 * resolveFormatOptions() // { system: "si", precision: 2 }
 */
export function resolveFormatOptions(options?: FormatBytesOptions): ResolvedFormatBytesOptions {
  if (options === undefined) return { system: DEFAULT_SYSTEM, precision: DEFAULT_PRECISION }
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("formatBytes: options must be an object")
  }
  const system = options.system === undefined ? DEFAULT_SYSTEM : options.system
  if (system !== "si" && system !== "binary") {
    throw new TypeError('formatBytes: system must be "si" or "binary"')
  }
  const precision = options.precision === undefined ? DEFAULT_PRECISION : options.precision
  if (typeof precision !== "number" || !Number.isInteger(precision) || precision < 0 || precision > 20) {
    throw new RangeError("formatBytes: precision must be an integer from 0 to 20")
  }
  return { system, precision }
}
