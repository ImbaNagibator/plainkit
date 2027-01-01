import type { DurationStyle, DurationUnit } from "./types.ts"

/** Unit assumed by `parseDuration` for a bare number without a suffix. */
export const DEFAULT_UNIT: DurationUnit = "ms"

/** Output style used by `formatDuration` when no `style` option is given. */
export const DEFAULT_STYLE: DurationStyle = "compact"

/** Milliseconds in each supported unit. */
export const UNIT_MILLISECONDS: Readonly<Record<DurationUnit, number>> = {
  ms: 1,
  s: 1_000,
  m: 60_000,
  h: 3_600_000,
  d: 86_400_000,
  w: 604_800_000,
}

/** Supported units from largest to smallest. */
export const DURATION_UNITS: readonly DurationUnit[] = ["w", "d", "h", "m", "s", "ms"]

/** Case-insensitive unit spellings accepted by parsing and `defaultUnit`. */
export const UNIT_ALIASES: Readonly<Record<string, DurationUnit>> = {
  ms: "ms",
  msec: "ms",
  msecs: "ms",
  millisecond: "ms",
  milliseconds: "ms",
  s: "s",
  sec: "s",
  secs: "s",
  second: "s",
  seconds: "s",
  m: "m",
  min: "m",
  mins: "m",
  minute: "m",
  minutes: "m",
  h: "h",
  hr: "h",
  hrs: "h",
  hour: "h",
  hours: "h",
  d: "d",
  day: "d",
  days: "d",
  w: "w",
  wk: "w",
  wks: "w",
  week: "w",
  weeks: "w",
}

/** Compact suffixes emitted by `formatDuration` with `style: "compact"`. */
export const COMPACT_UNITS: Readonly<Record<DurationUnit, string>> = {
  w: "w",
  d: "d",
  h: "h",
  m: "m",
  s: "s",
  ms: "ms",
}

/** Verbose singular and plural labels emitted by `formatDuration` with `style: "verbose"`. */
export const VERBOSE_UNITS: Readonly<Record<DurationUnit, { readonly one: string; readonly many: string }>> = {
  w: { one: "week", many: "weeks" },
  d: { one: "day", many: "days" },
  h: { one: "hour", many: "hours" },
  m: { one: "minute", many: "minutes" },
  s: { one: "second", many: "seconds" },
  ms: { one: "millisecond", many: "milliseconds" },
}
