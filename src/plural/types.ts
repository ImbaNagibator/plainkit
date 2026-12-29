/** Locales with built-in pluralization rules. */
export type PluralLocale = "en" | "ru"

/** Grammatical number categories used to select a word form. */
export type PluralCategory = "one" | "few" | "many" | "other"

/** Word forms supplied by the caller; `other` is required and the rest fall back to it. */
export interface PluralForms {
  /** Form for the `one` category (English `1`, Russian `1, 21, 101, ...`). */
  readonly one?: string
  /** Form for the `few` category (Russian `2-4, 22-24, ...`). */
  readonly few?: string
  /** Form for the `many` category (Russian `0, 5-20, ...`). */
  readonly many?: string
  /** Fallback form for the `other` category and any omitted category. */
  readonly other: string
}

/** Word forms with every category filled in, used internally by the plural module. */
export interface ResolvedPluralForms {
  readonly one: string
  readonly few: string
  readonly many: string
  readonly other: string
}

/** Options controlling how `plural` selects a word form. */
export interface PluralOptions {
  /** Locale rules to apply. Defaults to `"en"`. */
  readonly locale?: PluralLocale
}

/** Validated plural options with defaults applied. */
export interface ResolvedPluralOptions {
  readonly locale: PluralLocale
}
