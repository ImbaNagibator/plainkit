import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { UNIT_MILLISECONDS } from "../../src/duration/constants.ts"
import { decomposeDuration } from "../../src/duration/decompose-duration.ts"

describe("decomposeDuration", () => {
  test("returns an empty list for zero", () => {
    assert.deepEqual(decomposeDuration(0), [])
  })

  test("splits single-unit durations", () => {
    assert.deepEqual(decomposeDuration(1), [{ unit: "ms", value: 1 }])
    assert.deepEqual(decomposeDuration(999), [{ unit: "ms", value: 999 }])
    assert.deepEqual(decomposeDuration(1_000), [{ unit: "s", value: 1 }])
    assert.deepEqual(decomposeDuration(60_000), [{ unit: "m", value: 1 }])
    assert.deepEqual(decomposeDuration(3_600_000), [{ unit: "h", value: 1 }])
    assert.deepEqual(decomposeDuration(86_400_000), [{ unit: "d", value: 1 }])
    assert.deepEqual(decomposeDuration(604_800_000), [{ unit: "w", value: 1 }])
  })

  test("orders components from weeks down to milliseconds and omits zeros", () => {
    assert.deepEqual(decomposeDuration(90_000), [
      { unit: "m", value: 1 },
      { unit: "s", value: 30 },
    ])
    assert.deepEqual(decomposeDuration(5_400_000), [
      { unit: "h", value: 1 },
      { unit: "m", value: 30 },
    ])
    assert.deepEqual(decomposeDuration(3_600_500), [
      { unit: "h", value: 1 },
      { unit: "ms", value: 500 },
    ])
  })

  test("splits a full mixed duration", () => {
    assert.deepEqual(decomposeDuration(788_645_006), [
      { unit: "w", value: 1 },
      { unit: "d", value: 2 },
      { unit: "h", value: 3 },
      { unit: "m", value: 4 },
      { unit: "s", value: 5 },
      { unit: "ms", value: 6 },
    ])
  })

  test("handles the largest safe integer without losing milliseconds", () => {
    const parts = decomposeDuration(Number.MAX_SAFE_INTEGER)
    const total = parts.reduce((sum, part) => sum + part.value * UNIT_MILLISECONDS[part.unit], 0)
    assert.equal(parts[0]?.unit, "w")
    assert.ok(parts.every((part) => Number.isInteger(part.value) && part.value > 0))
    assert.equal(total, Number.MAX_SAFE_INTEGER)
  })

  test("rejects negative, fractional, unsafe and non-numeric input", () => {
    for (const value of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, Number.MAX_SAFE_INTEGER + 1]) {
      assert.throws(() => decomposeDuration(value), RangeError, String(value))
    }
    assert.throws(() => decomposeDuration("1000" as unknown as number), /non-negative safe integer/)
  })
})
