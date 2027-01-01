import { DEFAULT_LOCALE } from "./constants.ts"
import { toTimestamp } from "./to-timestamp.ts"
import type { RelativeTimeLocale, RelativeTimeOptions, ResolvedRelativeTimeOptions } from "./types.ts"

function isLocale(value: unknown): value is RelativeTimeLocale {
  return value === "en" || value === "ru"
}

/**
 * Validates `formatRelativeTime` options and applies defaults.
 *
 * `now` is required so results never depend on the system clock.
 *
 * @param options - Options supplied by the caller.
 * @returns Options with `now` as epoch milliseconds and a validated locale.
 * @throws {TypeError} When `options` is not an object, `now` is missing or `locale` is unsupported.
 * @throws {RangeError} When `now` is not finite or is an invalid `Date`.
 * @example
 * resolveOptions({ now: 0 }) // { now: 0, locale: "en" }
 */
export function resolveOptions(options: RelativeTimeOptions): ResolvedRelativeTimeOptions {
  if (typeof options !== "object" || options === null || Array.isArray(options)) {
    throw new TypeError("formatRelativeTime: options must be an object with a now timestamp")
  }
  const locale = options.locale === undefined ? DEFAULT_LOCALE : options.locale
  if (!isLocale(locale)) {
    throw new TypeError('formatRelativeTime: locale must be "en" or "ru"')
  }
  const now = toTimestamp(options.now, "formatRelativeTime: now")
  return { now, locale }
}
