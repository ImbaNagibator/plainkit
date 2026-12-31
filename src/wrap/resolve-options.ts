import { DEFAULT_BREAK_LONG_WORDS, DEFAULT_BREAK_WORDS } from "./constants.ts"
import type { ResolvedWrapOptions, WrapOptions } from "./types.ts"

/**
 * Validates wrap options and applies defaults.
 *
 * @param options - Options supplied by the caller.
 * @returns Options with a validated width and wrapping flags.
 * @throws {TypeError} When `options` or a flag has the wrong type.
 * @throws {RangeError} When `width` is missing or not a positive integer.
 * @example
 * resolveOptions({ width: 20 })
 * // { width: 20, breakWords: true, breakLongWords: true }
 */
export function resolveOptions(options: WrapOptions): ResolvedWrapOptions {
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("wrap: options must be an object")
  }
  const { width } = options
  if (typeof width !== "number" || !Number.isInteger(width) || width < 1) {
    throw new RangeError("wrap: width must be a positive integer")
  }
  const breakWords = options.breakWords === undefined ? DEFAULT_BREAK_WORDS : options.breakWords
  if (typeof breakWords !== "boolean") {
    throw new TypeError("wrap: breakWords must be a boolean")
  }
  const breakLongWords = options.breakLongWords === undefined ? DEFAULT_BREAK_LONG_WORDS : options.breakLongWords
  if (typeof breakLongWords !== "boolean") {
    throw new TypeError("wrap: breakLongWords must be a boolean")
  }
  return { width, breakWords, breakLongWords }
}
