import { ENGLISH_UNITS, RUSSIAN_UNITS } from "./constants.ts"
import type { RelativeTimeLocale, RelativeTimeUnit, RussianUnitForms } from "./types.ts"

function selectRussianForm(value: number, forms: RussianUnitForms): string {
  const lastDigit = value % 10
  const lastTwoDigits = value % 100
  if (lastDigit === 1 && lastTwoDigits !== 11) return forms.one
  if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) return forms.few
  return forms.many
}

/**
 * Renders an amount with the singular or plural unit label of a locale.
 *
 * English uses the singular label only for `1` and the plural otherwise. Russian picks the
 * accusative `one`, `few` or `many` form by the standard Russian plural rules (`1 секунду`,
 * `2 секунды`, `5 секунд`, `21 секунду`, `11 секунд`).
 *
 * @param value - Non-negative safe integer amount.
 * @param unit - Unit from seconds up to years.
 * @param locale - `"en"` or `"ru"`.
 * @returns The amount followed by a space and its label, such as `"5 minutes"` or `"2 дня"`.
 * @throws {RangeError} When `value` is invalid or `unit` is unknown.
 * @throws {TypeError} When `locale` is not supported.
 * @example
 * formatAmount(5, "minute", "en") // "5 minutes"
 * formatAmount(2, "day", "ru") // "2 дня"
 */
export function formatAmount(value: number, unit: RelativeTimeUnit, locale: RelativeTimeLocale): string {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    throw new RangeError("formatAmount: value must be a non-negative safe integer")
  }
  if (!Object.hasOwn(ENGLISH_UNITS, unit)) {
    throw new RangeError(`formatAmount: unknown unit "${String(unit)}"`)
  }
  if (locale === "en") {
    const labels = ENGLISH_UNITS[unit]
    return `${value} ${value === 1 ? labels.one : labels.many}`
  }
  if (locale === "ru") {
    return `${value} ${selectRussianForm(value, RUSSIAN_UNITS[unit])}`
  }
  throw new TypeError(`formatAmount: unsupported locale "${String(locale)}"`)
}
