import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { formatAmount } from "../../src/relative-time/format-amount.ts"
import type { RelativeTimeLocale, RelativeTimeUnit } from "../../src/relative-time/types.ts"

describe("formatAmount", () => {
  test("formats English singular and plural labels", () => {
    assert.equal(formatAmount(0, "second", "en"), "0 seconds")
    assert.equal(formatAmount(1, "second", "en"), "1 second")
    assert.equal(formatAmount(2, "second", "en"), "2 seconds")
    assert.equal(formatAmount(5, "second", "en"), "5 seconds")
  })

  test("formats every English unit", () => {
    assert.equal(formatAmount(1, "minute", "en"), "1 minute")
    assert.equal(formatAmount(2, "minute", "en"), "2 minutes")
    assert.equal(formatAmount(1, "hour", "en"), "1 hour")
    assert.equal(formatAmount(2, "hour", "en"), "2 hours")
    assert.equal(formatAmount(1, "day", "en"), "1 day")
    assert.equal(formatAmount(2, "day", "en"), "2 days")
    assert.equal(formatAmount(1, "month", "en"), "1 month")
    assert.equal(formatAmount(2, "month", "en"), "2 months")
    assert.equal(formatAmount(1, "year", "en"), "1 year")
    assert.equal(formatAmount(2, "year", "en"), "2 years")
  })

  test("formats Russian one, few and many forms for every unit", () => {
    assert.equal(formatAmount(1, "second", "ru"), "1 секунду")
    assert.equal(formatAmount(2, "second", "ru"), "2 секунды")
    assert.equal(formatAmount(5, "second", "ru"), "5 секунд")
    assert.equal(formatAmount(1, "minute", "ru"), "1 минуту")
    assert.equal(formatAmount(2, "minute", "ru"), "2 минуты")
    assert.equal(formatAmount(5, "minute", "ru"), "5 минут")
    assert.equal(formatAmount(1, "hour", "ru"), "1 час")
    assert.equal(formatAmount(2, "hour", "ru"), "2 часа")
    assert.equal(formatAmount(5, "hour", "ru"), "5 часов")
    assert.equal(formatAmount(1, "day", "ru"), "1 день")
    assert.equal(formatAmount(2, "day", "ru"), "2 дня")
    assert.equal(formatAmount(5, "day", "ru"), "5 дней")
    assert.equal(formatAmount(1, "month", "ru"), "1 месяц")
    assert.equal(formatAmount(2, "month", "ru"), "2 месяца")
    assert.equal(formatAmount(5, "month", "ru"), "5 месяцев")
    assert.equal(formatAmount(1, "year", "ru"), "1 год")
    assert.equal(formatAmount(2, "year", "ru"), "2 года")
    assert.equal(formatAmount(5, "year", "ru"), "5 лет")
  })

  test("applies Russian plural rules for teens and larger numbers", () => {
    const cases: readonly [number, string][] = [
      [0, "0 секунд"],
      [11, "11 секунд"],
      [12, "12 секунд"],
      [14, "14 секунд"],
      [21, "21 секунду"],
      [22, "22 секунды"],
      [25, "25 секунд"],
      [101, "101 секунду"],
      [111, "111 секунд"],
      [112, "112 секунд"],
      [121, "121 секунду"],
    ]
    for (const [value, expected] of cases) {
      assert.equal(formatAmount(value, "second", "ru"), expected, `value ${value}`)
    }
  })

  test("rejects invalid amounts", () => {
    for (const invalid of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, "2"]) {
      assert.throws(() => formatAmount(invalid as unknown as number, "second", "en"), /non-negative safe integer/)
    }
    assert.throws(() => formatAmount(Number.MAX_SAFE_INTEGER + 1, "second", "en"), RangeError)
  })

  test("rejects unknown units and unsupported locales", () => {
    assert.throws(() => formatAmount(1, "week" as unknown as RelativeTimeUnit, "en"), /unknown unit "week"/)
    assert.throws(() => formatAmount(1, "second", "de" as unknown as RelativeTimeLocale), /locale/)
    assert.throws(() => formatAmount(1, "second", null as unknown as RelativeTimeLocale), TypeError)
  })
})
