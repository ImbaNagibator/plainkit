import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { formatDuration } from "../../src/index.ts"
import type { FormatDurationOptions } from "../../src/index.ts"

describe("formatDuration", () => {
  test("formats compact durations by default", () => {
    assert.equal(formatDuration(0), "0ms")
    assert.equal(formatDuration(1), "1ms")
    assert.equal(formatDuration(500), "500ms")
    assert.equal(formatDuration(999), "999ms")
    assert.equal(formatDuration(1_000), "1s")
    assert.equal(formatDuration(1_500), "1s 500ms")
    assert.equal(formatDuration(60_000), "1m")
    assert.equal(formatDuration(90_000), "1m 30s")
    assert.equal(formatDuration(3_600_000), "1h")
    assert.equal(formatDuration(5_400_000), "1h 30m")
    assert.equal(formatDuration(86_400_000), "1d")
    assert.equal(formatDuration(604_800_000), "1w")
  })

  test("formats a full mixed duration compactly", () => {
    assert.equal(formatDuration(788_645_006), "1w 2d 3h 4m 5s 6ms")
  })

  test("formats verbose durations with singular and plural labels", () => {
    assert.equal(formatDuration(0, { style: "verbose" }), "0 milliseconds")
    assert.equal(formatDuration(1, { style: "verbose" }), "1 millisecond")
    assert.equal(formatDuration(500, { style: "verbose" }), "500 milliseconds")
    assert.equal(formatDuration(1_000, { style: "verbose" }), "1 second")
    assert.equal(formatDuration(1_500, { style: "verbose" }), "1 second 500 milliseconds")
    assert.equal(formatDuration(60_000, { style: "verbose" }), "1 minute")
    assert.equal(formatDuration(90_000, { style: "verbose" }), "1 minute 30 seconds")
    assert.equal(formatDuration(3_600_000, { style: "verbose" }), "1 hour")
    assert.equal(formatDuration(5_400_000, { style: "verbose" }), "1 hour 30 minutes")
    assert.equal(formatDuration(172_800_000, { style: "verbose" }), "2 days")
    assert.equal(formatDuration(604_800_000, { style: "verbose" }), "1 week")
    assert.equal(formatDuration(1_209_600_000, { style: "verbose" }), "2 weeks")
  })

  test("formats a full mixed duration verbosely", () => {
    assert.equal(
      formatDuration(788_645_006, { style: "verbose" }),
      "1 week 2 days 3 hours 4 minutes 5 seconds 6 milliseconds",
    )
  })

  test("keeps explicit compact style identical to the default", () => {
    assert.equal(formatDuration(5_400_000, { style: "compact" }), "1h 30m")
  })

  test("formats negative values with a leading minus sign", () => {
    assert.equal(formatDuration(-500), "-500ms")
    assert.equal(formatDuration(-5_400_000), "-1h 30m")
    assert.equal(formatDuration(-5_400_000, { style: "verbose" }), "-1 hour 30 minutes")
    assert.equal(formatDuration(-0), "0ms")
    assert.equal(formatDuration(-0.4), "0ms")
  })

  test("rounds to the nearest millisecond before splitting", () => {
    assert.equal(formatDuration(0.4), "0ms")
    assert.equal(formatDuration(0.5), "1ms")
    assert.equal(formatDuration(1.5), "2ms")
    assert.equal(formatDuration(-1.5), "-2ms")
    assert.equal(formatDuration(999.5), "1s")
    assert.equal(formatDuration(1_500.4), "1s 500ms")
    assert.equal(formatDuration(1_500.6), "1s 501ms")
  })

  test("handles the largest safe integer", () => {
    assert.match(formatDuration(Number.MAX_SAFE_INTEGER), /^\d+w( \d+[dhms]+)*$/)
  })

  test("rejects non-finite and non-number values", () => {
    assert.throws(() => formatDuration(Number.NaN), /finite number/)
    assert.throws(() => formatDuration(Number.POSITIVE_INFINITY), RangeError)
    assert.throws(() => formatDuration("1000" as unknown as number), RangeError)
    assert.throws(() => formatDuration(null as unknown as number), RangeError)
  })

  test("rejects values outside the safe integer range", () => {
    assert.throws(() => formatDuration(1e300), /out of range/)
    assert.throws(() => formatDuration(-1e300), RangeError)
  })

  test("rejects invalid options", () => {
    assert.throws(() => formatDuration(10, null as unknown as FormatDurationOptions), /options must be an object/)
    assert.throws(() => formatDuration(10, { style: "short" as unknown as "compact" }), /style/)
    assert.throws(() => formatDuration(10, { style: 1 as unknown as "compact" }), TypeError)
  })
})
