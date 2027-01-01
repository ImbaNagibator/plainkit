/** Locales supported by `formatRelativeTime`. */
export type RelativeTimeLocale = "en" | "ru"

/** Units used to describe a relative time difference, from seconds up to years. */
export type RelativeTimeUnit = "second" | "minute" | "hour" | "day" | "month" | "year"

/** Accepted timestamp inputs: epoch milliseconds or a `Date`. */
export type RelativeTimeInput = number | Date

/** Singular and plural English labels for one unit. */
export interface EnglishUnitForms {
  readonly one: string
  readonly many: string
}

/** Russian forms for one unit, following the one/few/many plural rules. */
export interface RussianUnitForms {
  readonly one: string
  readonly few: string
  readonly many: string
}

/** Rounded amount and the unit selected for an absolute time difference. */
export interface RelativeTimeQuantity {
  readonly unit: RelativeTimeUnit
  readonly value: number
}

/** One rung of the unit selection ladder with the rounded value that promotes to the next unit. */
export interface RelativeTimeUnitStep {
  readonly unit: RelativeTimeUnit
  readonly milliseconds: number
  readonly limit: number
}

/** Options accepted by `formatRelativeTime`; `now` is required so results stay deterministic. */
export interface RelativeTimeOptions {
  /** Reference point the timestamp is compared against: epoch milliseconds or a `Date`. */
  readonly now: RelativeTimeInput
  /** Output language. Defaults to `"en"`. */
  readonly locale?: RelativeTimeLocale
}

/** Validated options with defaults applied, used internally by the relative-time module. */
export interface ResolvedRelativeTimeOptions {
  readonly now: number
  readonly locale: RelativeTimeLocale
}
