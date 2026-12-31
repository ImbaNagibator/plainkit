/** Options controlling how `wrap` breaks text into lines. */
export interface WrapOptions {
  /** Maximum number of Unicode code points per line; must be a positive integer. */
  readonly width: number
  /** Wrap at word boundaries instead of cutting mid-word. Defaults to `true`. */
  readonly breakWords?: boolean
  /** Hard-break words longer than `width` in word mode. Defaults to `true`. */
  readonly breakLongWords?: boolean
}

/** Validated options with defaults applied, used internally by the wrap module. */
export interface ResolvedWrapOptions {
  readonly width: number
  readonly breakWords: boolean
  readonly breakLongWords: boolean
}
