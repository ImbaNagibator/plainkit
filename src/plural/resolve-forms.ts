import type { PluralForms, ResolvedPluralForms } from "./types.ts"

function resolveForm(value: string | undefined, name: string, fallback: string): string {
  if (value === undefined) return fallback
  if (typeof value !== "string") {
    throw new TypeError(`plural: forms.${name} must be a string when provided`)
  }
  return value
}

/**
 * Validates word forms and fills omitted categories from the `other` form.
 *
 * @param forms - Word forms; `other` is required, `one`, `few` and `many` are optional.
 * @returns Word forms with every category resolved to a string.
 * @throws {TypeError} When `forms` is not an object, `other` is missing or any provided form is not a string.
 * @example
 * resolveForms({ one: "item", other: "items" })
 * // { one: "item", few: "items", many: "items", other: "items" }
 */
export function resolveForms(forms: PluralForms): ResolvedPluralForms {
  if (typeof forms !== "object" || forms === null || Array.isArray(forms)) {
    throw new TypeError("plural: forms must be an object")
  }
  const { other } = forms
  if (typeof other !== "string") {
    throw new TypeError("plural: forms.other must be a string")
  }
  return {
    one: resolveForm(forms.one, "one", other),
    few: resolveForm(forms.few, "few", other),
    many: resolveForm(forms.many, "many", other),
    other,
  }
}
