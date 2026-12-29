import type { PluralCategory, PluralLocale } from "./types.ts"

function selectEnglishCategory(value: number): PluralCategory {
  return value === 1 ? "one" : "other"
}

function selectRussianCategory(value: number): PluralCategory {
  if (!Number.isInteger(value)) return "other"
  const lastDigit = value % 10
  const lastTwoDigits = value % 100
  if (lastDigit === 1 && lastTwoDigits !== 11) return "one"
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) return "few"
  return "many"
}

/**
 * Picks the plural category for a count according to a locale.
 *
 * Negative counts use their absolute value; English treats only `1` as `one` and everything
 * else (including `0` and fractions) as `other`. Russian follows the one/few/many rules for
 * integers and uses `other` for fractions.
 *
 * @param count - Finite number to pluralize by.
 * @param locale - Locale rules to apply: `"en"` or `"ru"`.
 * @returns The plural category for the count.
 * @throws {RangeError} When `count` is not a finite number.
 * @throws {TypeError} When `locale` is not supported.
 * @example
 * selectCategory(21, "ru") // "one"
 */
export function selectCategory(count: number, locale: PluralLocale): PluralCategory {
  if (typeof count !== "number" || !Number.isFinite(count)) {
    throw new RangeError("plural: count must be a finite number")
  }
  const value = Math.abs(count)
  if (locale === "en") return selectEnglishCategory(value)
  if (locale === "ru") return selectRussianCategory(value)
  throw new TypeError(`plural: unsupported locale "${String(locale)}"`)
}
