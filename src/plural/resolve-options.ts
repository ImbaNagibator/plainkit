import { DEFAULT_LOCALE } from "./constants.ts"
import type { PluralLocale, PluralOptions, ResolvedPluralOptions } from "./types.ts"

function isLocale(value: unknown): value is PluralLocale {
  return value === "en" || value === "ru"
}

/**
 * Validates plural options and applies defaults.
 *
 * @param options - Options supplied by the caller; omitted means defaults.
 * @returns Options with a validated locale.
 * @throws {TypeError} When `options` is not an object or `locale` is not `"en"` or `"ru"`.
 * @example
 * resolveOptions() // { locale: "en" }
 */
export function resolveOptions(options?: PluralOptions): ResolvedPluralOptions {
  const resolved = options === undefined ? {} : options
  if (typeof resolved !== "object" || resolved === null || Array.isArray(resolved)) {
    throw new TypeError("plural: options must be an object")
  }
  const locale = resolved.locale === undefined ? DEFAULT_LOCALE : resolved.locale
  if (!isLocale(locale)) {
    throw new TypeError('plural: locale must be "en" or "ru"')
  }
  return { locale }
}
