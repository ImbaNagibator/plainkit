/** Options controlling how `truncate` shortens text. */
export interface TruncateOptions {
  /** Maximum length of the result in Unicode code points; must be a non-negative integer. */
  readonly maxLength: number
  /** Text appended when truncation happens. Defaults to `"..."`. */
  readonly ellipsis?: string
  /** Prefer cutting at whitespace instead of mid-word. Defaults to `true`. */
  readonly wordBoundary?: boolean
}

/** Validated options with defaults applied, used internally by the truncate module. */
export interface ResolvedTruncateOptions {
  readonly maxLength: number
  readonly ellipsis: string
  readonly wordBoundary: boolean
}
