import { DEFAULT_UNIT } from "./constants.ts"
import { resolveDurationUnit } from "./resolve-duration-unit.ts"
import type { ParseDurationOptions, ResolvedParseDurationOptions } from "./types.ts"

/**
 * Validates `parseDuration` options and applies defaults.
 *
 * @param options - Options supplied by the caller; omitted means defaults.
 * @returns Options with a canonical default unit.
 * @throws {TypeError} When `options` is not an object or `defaultUnit` is not a supported unit.
 * @example
 * resolveParseOptions() // { defaultUnit: "ms" }
 */
export function resolveParseOptions(options?: ParseDurationOptions): ResolvedParseDurationOptions {
  if (options === undefined) return { defaultUnit: DEFAULT_UNIT }
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("parseDuration: options must be an object")
  }
  const candidate = options.defaultUnit === undefined ? DEFAULT_UNIT : options.defaultUnit
  if (typeof candidate !== "string") {
    throw new TypeError("parseDuration: defaultUnit must be a supported duration unit")
  }
  try {
    return { defaultUnit: resolveDurationUnit(candidate) }
  } catch {
    throw new TypeError(`parseDuration: unsupported defaultUnit "${candidate}"`)
  }
}
