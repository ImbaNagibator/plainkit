import { DEFAULT_ELLIPSIS } from "./constants.ts"
import type { ResolvedTruncateOptions, TruncateOptions } from "./types.ts"

/**
 * Validates truncate options and applies defaults.
 *
 * @param options - Options supplied by the caller.
 * @returns Options with a validated length, ellipsis and word-boundary flag.
 * @throws {TypeError} When `options`, `ellipsis` or `wordBoundary` has the wrong type.
 * @throws {RangeError} When `maxLength` is missing or not a non-negative integer.
 * @example
 * resolveOptions({ maxLength: 10 })
 * // { maxLength: 10, ellipsis: "...", wordBoundary: true }
 */
export function resolveOptions(options: TruncateOptions): ResolvedTruncateOptions {
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("truncate: options must be an object")
  }
  const { maxLength } = options
  if (typeof maxLength !== "number" || !Number.isInteger(maxLength) || maxLength < 0) {
    throw new RangeError("truncate: maxLength must be a non-negative integer")
  }
  const ellipsis = options.ellipsis === undefined ? DEFAULT_ELLIPSIS : options.ellipsis
  if (typeof ellipsis !== "string") {
    throw new TypeError("truncate: ellipsis must be a string")
  }
  const wordBoundary = options.wordBoundary === undefined ? true : options.wordBoundary
  if (typeof wordBoundary !== "boolean") {
    throw new TypeError("truncate: wordBoundary must be a boolean")
  }
  return { maxLength, ellipsis, wordBoundary }
}
