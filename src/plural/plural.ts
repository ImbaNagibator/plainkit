import { resolveForms } from "./resolve-forms.ts"
import { resolveOptions } from "./resolve-options.ts"
import { selectCategory } from "./select-category.ts"
import type { PluralForms, PluralOptions } from "./types.ts"

/**
 * Selects the word form that agrees with a count.
 *
 * English uses `one` for `1` and `other` otherwise. Russian uses `one`, `few` and `many`
 * for integers and `other` for fractions. Any category not supplied falls back to `other`.
 *
 * @param count - Finite number to pluralize by; negatives use their absolute value.
 * @param forms - Word forms keyed by plural category; `other` is required.
 * @param options - Locale rules to apply; defaults to English.
 * @returns The word form for the count.
 * @throws {RangeError} When `count` is not a finite number.
 * @throws {TypeError} When `forms` or `options` is invalid.
 * @example
 * plural(2, { one: "item", other: "items" }) // "items"
 * plural(21, { one: "яблоко", few: "яблока", many: "яблок", other: "яблока" }, { locale: "ru" }) // "яблоко"
 */
export function plural(count: number, forms: PluralForms, options?: PluralOptions): string {
  const { locale } = resolveOptions(options)
  const resolvedForms = resolveForms(forms)
  return resolvedForms[selectCategory(count, locale)]
}
