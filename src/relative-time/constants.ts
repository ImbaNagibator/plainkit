import type {
  EnglishUnitForms,
  RelativeTimeLocale,
  RelativeTimeUnit,
  RelativeTimeUnitStep,
  RussianUnitForms,
} from "./types.ts"

/** Locale used when no `locale` option is provided. */
export const DEFAULT_LOCALE: RelativeTimeLocale = "en"

/** Text rendered when the difference rounds to zero. */
export const NOW_TEXT: Readonly<Record<RelativeTimeLocale, string>> = {
  en: "just now",
  ru: "только что",
}

/** Unit selection ladder: a rounded value at `limit` promotes the difference to the next unit. */
export const UNIT_STEPS: readonly RelativeTimeUnitStep[] = [
  { unit: "second", milliseconds: 1_000, limit: 60 },
  { unit: "minute", milliseconds: 60_000, limit: 60 },
  { unit: "hour", milliseconds: 3_600_000, limit: 24 },
  { unit: "day", milliseconds: 86_400_000, limit: 30 },
  { unit: "month", milliseconds: 2_592_000_000, limit: 12 },
  { unit: "year", milliseconds: 31_536_000_000, limit: Number.POSITIVE_INFINITY },
]

/** Singular and plural English labels for each unit. */
export const ENGLISH_UNITS: Readonly<Record<RelativeTimeUnit, EnglishUnitForms>> = {
  second: { one: "second", many: "seconds" },
  minute: { one: "minute", many: "minutes" },
  hour: { one: "hour", many: "hours" },
  day: { one: "day", many: "days" },
  month: { one: "month", many: "months" },
  year: { one: "year", many: "years" },
}

/** Russian forms in the accusative case used by both "назад" and "через". */
export const RUSSIAN_UNITS: Readonly<Record<RelativeTimeUnit, RussianUnitForms>> = {
  second: { one: "секунду", few: "секунды", many: "секунд" },
  minute: { one: "минуту", few: "минуты", many: "минут" },
  hour: { one: "час", few: "часа", many: "часов" },
  day: { one: "день", few: "дня", many: "дней" },
  month: { one: "месяц", few: "месяца", many: "месяцев" },
  year: { one: "год", few: "года", many: "лет" },
}
