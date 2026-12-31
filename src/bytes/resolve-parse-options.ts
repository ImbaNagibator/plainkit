import { DEFAULT_UNIT, UNIT_ALIASES } from "./constants.ts"
import type { ParseBytesOptions, ResolvedParseBytesOptions } from "./types.ts"

/**
 * Validates `parseBytes` options and applies defaults.
 *
 * @param options - Options supplied by the caller; omitted means defaults.
 * @returns Options with a canonical default unit.
 * @throws {TypeError} When `options` is not an object or `defaultUnit` is not a supported unit.
 * @example
 * resolveParseOptions() // { defaultUnit: "B" }
 */
export function resolveParseOptions(options?: ParseBytesOptions): ResolvedParseBytesOptions {
  if (options === undefined) return { defaultUnit: DEFAULT_UNIT }
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("parseBytes: options must be an object")
  }
  const candidate = options.defaultUnit === undefined ? DEFAULT_UNIT : options.defaultUnit
  if (typeof candidate !== "string") {
    throw new TypeError("parseBytes: defaultUnit must be a supported byte unit")
  }
  const key = candidate.toLowerCase()
  if (!Object.hasOwn(UNIT_ALIASES, key)) {
    throw new TypeError(`parseBytes: unsupported defaultUnit "${candidate}"`)
  }
  return { defaultUnit: UNIT_ALIASES[key] ?? DEFAULT_UNIT }
}
