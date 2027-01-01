/** Output style supported by `formatDuration`: terse (`1h 30m`) or words (`1 hour 30 minutes`). */
export type DurationStyle = "compact" | "verbose"

/** Duration units supported by parsing and formatting, from weeks down to milliseconds. */
export type DurationUnit = "w" | "d" | "h" | "m" | "s" | "ms"

/** One whole-unit component of a decomposed duration. */
export interface DurationPart {
  readonly unit: DurationUnit
  readonly value: number
}

/** Options controlling how `parseDuration` interprets a duration string. */
export interface ParseDurationOptions {
  /** Unit assumed for a bare number without a suffix. Defaults to `"ms"`. */
  readonly defaultUnit?: DurationUnit
}

/** Validated parse options with defaults applied, used internally by the duration module. */
export interface ResolvedParseDurationOptions {
  readonly defaultUnit: DurationUnit
}

/** Options controlling how `formatDuration` renders a duration. */
export interface FormatDurationOptions {
  /** `"compact"` renders `1h 30m`; `"verbose"` renders `1 hour 30 minutes`. Defaults to `"compact"`. */
  readonly style?: DurationStyle
}

/** Validated format options with defaults applied, used internally by the duration module. */
export interface ResolvedFormatDurationOptions {
  readonly style: DurationStyle
}
