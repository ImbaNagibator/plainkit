import { DEFAULT_SEPARATOR } from "./constants.ts"
import type { ResolvedSlugifyOptions, SlugifyOptions } from "./types.ts"

/**
 * Validates slugify options and applies defaults.
 *
 * @param options - Options supplied by the caller.
 * @returns Options with a separator, numeric `maxLength` (`Infinity` when omitted) and strict flag.
 * @throws {TypeError} When `options`, `separator` or `strict` has the wrong type.
 * @throws {RangeError} When `separator` is not one of `-`, `_`, `.`, `~`, or `maxLength` is not a positive integer.
 * @example
 * resolveOptions({ separator: "_" })
 * // { separator: "_", maxLength: Infinity, strict: false }
 */
export function resolveOptions(options: SlugifyOptions): ResolvedSlugifyOptions {
  if (typeof options !== "object" || options === null) {
    throw new TypeError("slugify: options must be an object")
  }
  const separator = options.separator ?? DEFAULT_SEPARATOR
  if (typeof separator !== "string") {
    throw new TypeError("slugify: separator must be a string")
  }
  if (!/^[-_.~]$/.test(separator)) {
    throw new RangeError('slugify: separator must be one of "-", "_", "." or "~"')
  }
  const { maxLength } = options
  if (maxLength !== undefined && (!Number.isInteger(maxLength) || maxLength < 1)) {
    throw new RangeError("slugify: maxLength must be a positive integer")
  }
  if (options.strict !== undefined && typeof options.strict !== "boolean") {
    throw new TypeError("slugify: strict must be a boolean")
  }
  const strict = options.strict ?? false
  return { separator, maxLength: maxLength ?? Number.POSITIVE_INFINITY, strict }
}
