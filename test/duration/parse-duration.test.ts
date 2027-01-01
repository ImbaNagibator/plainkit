import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { parseDuration } from "../../src/index.ts"
import type { ParseDurationOptions } from "../../src/index.ts"

describe("parseDuration", () => {
  test("parses plain numbers as milliseconds by default", () => {
    assert.equal(parseDuration("0"), 0)
    assert.equal(parseDuration("500"), 500)
    assert.equal(parseDuration("1.5"), 1.5)
    assert.equal(parseDuration(".5"), 0.5)
    assert.equal(parseDuration("+7"), 7)
    assert.equal(parseDuration("  42  "), 42)
  })

  test("parses compact durations with and without spaces", () => {
    assert.equal(parseDuration("500ms"), 500)
    assert.equal(parseDuration("2s"), 2_000)
    assert.equal(parseDuration("2d"), 172_800_000)
    assert.equal(parseDuration("1h 30m"), 5_400_000)
    assert.equal(parseDuration("1h30m"), 5_400_000)
    assert.equal(parseDuration("1w 2d 3h 4m 5s 6ms"), 788_645_006)
  })

  test("parses verbose unit names and aliases in any letter case", () => {
    assert.equal(parseDuration("500 milliseconds"), 500)
    assert.equal(parseDuration("1 second"), 1_000)
    assert.equal(parseDuration("1 hour 30 minutes"), 5_400_000)
    assert.equal(parseDuration("2 DAYS"), 172_800_000)
    assert.equal(parseDuration("1 week"), 604_800_000)
    assert.equal(parseDuration("2 hrs"), 7_200_000)
    assert.equal(parseDuration("3 min"), 180_000)
    assert.equal(parseDuration("1 sec"), 1_000)
    assert.equal(parseDuration("1 wk"), 604_800_000)
    assert.equal(parseDuration("1h 30 minutes"), 5_400_000)
  })

  test("parses decimal components and leading-dot numbers", () => {
    assert.equal(parseDuration("1.5h"), 5_400_000)
    assert.equal(parseDuration("0.5d"), 43_200_000)
    assert.equal(parseDuration(".25h"), 900_000)
    assert.equal(parseDuration("1.5h 30m"), 7_200_000)
  })

  test("applies a leading sign to the whole duration", () => {
    assert.equal(parseDuration("-1h 30m"), -5_400_000)
    assert.equal(parseDuration("+1h 30m"), 5_400_000)
    assert.equal(parseDuration("-500ms"), -500)
    assert.equal(Object.is(parseDuration("-0"), 0), true)
    assert.equal(Object.is(parseDuration("-0h"), 0), true)
  })

  test("accepts whitespace around and between components", () => {
    assert.equal(parseDuration("  1h   30m  "), 5_400_000)
    assert.equal(parseDuration("1 h 30 m"), 5_400_000)
    assert.equal(parseDuration("1h\t30m"), 5_400_000)
  })

  test("sums components in any order and duplicate units", () => {
    assert.equal(parseDuration("30m 1h"), 5_400_000)
    assert.equal(parseDuration("1h 1h"), 7_200_000)
    assert.equal(parseDuration("1w 0d 2d"), 777_600_000)
  })

  test("uses defaultUnit only for bare numbers", () => {
    assert.equal(parseDuration("2", { defaultUnit: "s" }), 2_000)
    assert.equal(parseDuration("1.5", { defaultUnit: "h" }), 5_400_000)
    assert.equal(parseDuration("1", { defaultUnit: "hour" as unknown as "h" }), 3_600_000)
    assert.equal(parseDuration("2m", { defaultUnit: "s" }), 120_000)
    assert.equal(parseDuration("0", { defaultUnit: "w" }), 0)
  })

  test("is locale-independent and rejects comma decimals and exponents", () => {
    assert.throws(() => parseDuration("1,5h"), RangeError)
    assert.throws(() => parseDuration("1e3ms"), RangeError)
  })

  test("rejects malformed input with a RangeError", () => {
    const inputs = [
      "",
      "   ",
      "h",
      "ms",
      "1.",
      ".h",
      "1.2.3h",
      "1h 30",
      "1h extra",
      "1 hh",
      "1,5h",
      "1h, 30m",
      "1e3ms",
      "--1h",
      "1h -30m",
      "1ч",
    ]
    for (const input of inputs) {
      assert.throws(() => parseDuration(input), RangeError, JSON.stringify(input))
    }
  })

  test("rejects unknown units with the unit name in the error", () => {
    assert.throws(() => parseDuration("1y"), /unknown unit "y"/)
    assert.throws(() => parseDuration("5 fortnights"), /unknown unit "fortnights"/)
  })

  test("rejects overflowing durations", () => {
    assert.throws(() => parseDuration(`${"9".repeat(400)}h`), /out of range/)
    assert.throws(() => parseDuration("9".repeat(400)), /out of range/)
  })

  test("rejects non-string input and invalid options", () => {
    assert.throws(() => parseDuration(1000 as unknown as string), /text must be a string/)
    assert.throws(() => parseDuration(null as unknown as string), TypeError)
    assert.throws(() => parseDuration("1h", null as unknown as ParseDurationOptions), /options must be an object/)
    assert.throws(() => parseDuration("1h", { defaultUnit: "y" as unknown as "ms" }), /defaultUnit/)
  })
})
