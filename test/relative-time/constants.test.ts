import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_LOCALE, ENGLISH_UNITS, NOW_TEXT, RUSSIAN_UNITS, UNIT_STEPS } from "../../src/relative-time/constants.ts"

describe("relative-time constants", () => {
  test("exposes the default locale and zero-difference text", () => {
    assert.equal(DEFAULT_LOCALE, "en")
    assert.deepEqual(NOW_TEXT, { en: "just now", ru: "только что" })
  })

  test("defines the unit ladder from seconds to years", () => {
    assert.deepEqual(
      UNIT_STEPS.map((step) => step.unit),
      ["second", "minute", "hour", "day", "month", "year"],
    )
    assert.deepEqual(
      UNIT_STEPS.map((step) => step.milliseconds),
      [1_000, 60_000, 3_600_000, 86_400_000, 2_592_000_000, 31_536_000_000],
    )
    assert.deepEqual(
      UNIT_STEPS.map((step) => step.limit),
      [60, 60, 24, 30, 12, Number.POSITIVE_INFINITY],
    )
  })

  test("defines English singular and plural labels for every unit", () => {
    assert.deepEqual(Object.keys(ENGLISH_UNITS), ["second", "minute", "hour", "day", "month", "year"])
    assert.deepEqual(ENGLISH_UNITS.second, { one: "second", many: "seconds" })
    assert.deepEqual(ENGLISH_UNITS.year, { one: "year", many: "years" })
  })

  test("defines Russian one, few and many forms for every unit", () => {
    assert.deepEqual(Object.keys(RUSSIAN_UNITS), ["second", "minute", "hour", "day", "month", "year"])
    assert.deepEqual(RUSSIAN_UNITS.second, { one: "секунду", few: "секунды", many: "секунд" })
    assert.deepEqual(RUSSIAN_UNITS.year, { one: "год", few: "года", many: "лет" })
  })
})
