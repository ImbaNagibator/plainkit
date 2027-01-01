import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { toTimestamp } from "../../src/relative-time/to-timestamp.ts"
import type { RelativeTimeInput } from "../../src/relative-time/types.ts"

describe("toTimestamp", () => {
  test("returns finite numbers unchanged", () => {
    assert.equal(toTimestamp(0, "timestamp"), 0)
    assert.equal(toTimestamp(1_700_000_000_000, "timestamp"), 1_700_000_000_000)
    assert.equal(toTimestamp(-1_000, "timestamp"), -1_000)
    assert.equal(toTimestamp(1.5, "timestamp"), 1.5)
    assert.equal(toTimestamp(Number.MAX_SAFE_INTEGER, "timestamp"), Number.MAX_SAFE_INTEGER)
  })

  test("converts Date objects to epoch milliseconds", () => {
    assert.equal(toTimestamp(new Date(0), "timestamp"), 0)
    assert.equal(toTimestamp(new Date(1_000), "timestamp"), 1_000)
    assert.equal(toTimestamp(new Date(-1_000), "timestamp"), -1_000)
  })

  test("rejects invalid Dates and non-finite numbers with a RangeError", () => {
    assert.throws(() => toTimestamp(new Date(Number.NaN), "now"), RangeError)
    assert.throws(() => toTimestamp(new Date(Number.NaN), "now"), /now must be a valid Date/)
    assert.throws(() => toTimestamp(Number.NaN, "timestamp"), /timestamp must be a finite number/)
    assert.throws(() => toTimestamp(Number.POSITIVE_INFINITY, "timestamp"), RangeError)
    assert.throws(() => toTimestamp(Number.NEGATIVE_INFINITY, "timestamp"), RangeError)
  })

  test("rejects values that are neither a number nor a Date", () => {
    for (const invalid of ["1000", null, undefined, {}, true, 1000n]) {
      assert.throws(
        () => toTimestamp(invalid as unknown as RelativeTimeInput, "timestamp"),
        /timestamp must be a finite number or a valid Date/,
      )
    }
    for (const invalid of ["1000", null, undefined]) {
      assert.throws(() => toTimestamp(invalid as unknown as RelativeTimeInput, "timestamp"), TypeError)
    }
  })
})
