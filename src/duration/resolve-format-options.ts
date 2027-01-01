import { DEFAULT_STYLE } from "./constants.ts"
import type { FormatDurationOptions, ResolvedFormatDurationOptions } from "./types.ts"

/**
 * Validates `formatDuration` options and applies defaults.
 *
 * @param options - Options supplied by the caller; omitted means defaults.
 * @returns Options with a validated output style.
 * @throws {TypeError} When `options` is not an object or `style` is not `"compact"` or `"verbose"`.
 * @example
 * resolveFormatOptions() // { style: "compact" }
 */
export function resolveFormatOptions(options?: FormatDurationOptions): ResolvedFormatDurationOptions {
  if (options === undefined) return { style: DEFAULT_STYLE }
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("formatDuration: options must be an object")
  }
  const style = options.style === undefined ? DEFAULT_STYLE : options.style
  if (style !== "compact" && style !== "verbose") {
    throw new TypeError('formatDuration: style must be "compact" or "verbose"')
  }
  return { style }
}
