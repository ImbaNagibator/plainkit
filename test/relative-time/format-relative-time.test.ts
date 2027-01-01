import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { formatRelativeTime } from "../../src/index.ts"
import type { RelativeTimeOptions } from "../../src/index.ts"

const now = 1_700_000_000_000
const second = 1_000
const minute = 60 * second
const hour = 60 * minute
const day = 24 * hour
const year = 365 * day

describe("formatRelativeTime", () => {
  test("formats English past and future differences", () => {
    assert.equal(formatRelativeTime(now - 5 * minute, { now }), "5 minutes ago")
    assert.equal(formatRelativeTime(now - second, { now }), "1 second ago")
    assert.equal(formatRelativeTime(now - 2 * hour, { now }), "2 hours ago")
    assert.equal(formatRelativeTime(now - year, { now }), "1 year ago")
    assert.equal(formatRelativeTime(now + minute, { now }), "in 1 minute")
    assert.equal(formatRelativeTime(now + 2 * day, { now }), "in 2 days")
    assert.equal(formatRelativeTime(now + 3 * 30 * day, { now }), "in 3 months")
  })

  test("formats Russian past and future differences", () => {
    const ru: RelativeTimeOptions = { now, locale: "ru" }
    assert.equal(formatRelativeTime(now - 5 * minute, ru), "5 минут назад")
    assert.equal(formatRelativeTime(now - second, ru), "1 секунду назад")
    assert.equal(formatRelativeTime(now - 2 * day, ru), "2 дня назад")
    assert.equal(formatRelativeTime(now + 2 * day, ru), "через 2 дня")
    assert.equal(formatRelativeTime(now + 5 * hour, ru), "через 5 часов")
    assert.equal(formatRelativeTime(now + 1 * hour, ru), "через 1 час")
    assert.equal(formatRelativeTime(now + 5 * year, ru), "через 5 лет")
    assert.equal(formatRelativeTime(now + 21 * second, ru), "через 21 секунду")
  })

  test("renders differences that round to zero as just now", () => {
    assert.equal(formatRelativeTime(now, { now }), "just now")
    assert.equal(formatRelativeTime(now + 499, { now }), "just now")
    assert.equal(formatRelativeTime(now - 499, { now }), "just now")
    assert.equal(formatRelativeTime(now + 500, { now }), "in 1 second")
    assert.equal(formatRelativeTime(now, { now, locale: "ru" }), "только что")
    assert.equal(formatRelativeTime(now - 499, { now, locale: "ru" }), "только что")
  })

  test("accepts Date objects for timestamp and now", () => {
    assert.equal(formatRelativeTime(new Date(now - 5 * minute), { now: new Date(now) }), "5 minutes ago")
    assert.equal(formatRelativeTime(new Date(now + minute), { now: new Date(now), locale: "ru" }), "через 1 минуту")
  })

  test("defaults to English and accepts an explicit locale", () => {
    assert.equal(formatRelativeTime(now + 2 * day, { now }), "in 2 days")
    assert.equal(formatRelativeTime(now + 2 * day, { now, locale: "en" }), "in 2 days")
  })

  test("rejects invalid timestamps", () => {
    assert.throws(() => formatRelativeTime(Number.NaN, { now }), /timestamp must be a finite number/)
    assert.throws(() => formatRelativeTime(new Date(Number.NaN), { now }), /timestamp must be a valid Date/)
    assert.throws(() => formatRelativeTime("1000" as unknown as number, { now }), /timestamp/)
    assert.throws(() => formatRelativeTime(1e308, { now: -1e308 }), /too far apart/)
    assert.throws(() => formatRelativeTime(1e16, { now: 0 }), /too far apart/)
    assert.throws(() => formatRelativeTime(new Date(8.64e15), { now: new Date(-8.64e15) }), /too far apart/)
  })

  test("accepts differences up to the maximum safe integer", () => {
    assert.equal(formatRelativeTime(Number.MAX_SAFE_INTEGER, { now: 0 }), "in 285616 years")
  })

  test("rejects invalid options", () => {
    assert.throws(() => formatRelativeTime(now, null as unknown as RelativeTimeOptions), /options must be an object/)
    assert.throws(() => formatRelativeTime(now, {} as unknown as RelativeTimeOptions), /now/)
    assert.throws(() => formatRelativeTime(now, { now: new Date(Number.NaN) }), /now must be a valid Date/)
    assert.throws(() => formatRelativeTime(now, { now, locale: "de" as unknown as "en" }), /locale/)
  })
})
