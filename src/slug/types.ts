/** Options controlling how `slugify` builds a slug. */
export interface SlugifyOptions {
  /** One of `"-"`, `"_"`, `"."` or `"~"` placed between words. Defaults to `"-"`. */
  readonly separator?: string
  /** Positive integer maximum length; longer slugs are cut at a word boundary when possible. */
  readonly maxLength?: number
  /** Throw a `RangeError` instead of returning an empty string when nothing remains. */
  readonly strict?: boolean
}

/** Validated options with defaults applied, used internally by the slug module. */
export interface ResolvedSlugifyOptions {
  readonly separator: string
  readonly maxLength: number
  readonly strict: boolean
}
