import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { selectQuantity } from "../../src/relative-time/select-quantity.ts"

const second = 1_000
const minute = 60 * second
const hour = 60 * minute
const day = 24 * hour
const month = 30 * day
const year = 365 * day

describe("selectQuantity", () => {
  test("selects rounded seconds below one minute", () => {
    assert.deepEqual(selectQuantity(0), { unit: "second", value: 0 })
    assert.deepEqual(selectQuantity(499), { unit: "second", value: 0 })
    assert.deepEqual(selectQuantity(500), { unit: "second", value: 1 })
    assert.deepEqual(selectQuantity(1_499), { unit: "second", value: 1 })
    assert.deepEqual(selectQuantity(1_500), { unit: "second", value: 2 })
    assert.deepEqual(selectQuantity(59_499), { unit: "second", value: 59 })
  })

  test("promotes rounded values at the next unit limit", () => {
    assert.deepEqual(selectQuantity(59_500), { unit: "minute", value: 1 })
    assert.deepEqual(selectQuantity(minute), { unit: "minute", value: 1 })
    assert.deepEqual(selectQuantity(59.5 * minute), { unit: "hour", value: 1 })
    assert.deepEqual(selectQuantity(23.5 * hour), { unit: "day", value: 1 })
    assert.deepEqual(selectQuantity(29.5 * day), { unit: "month", value: 1 })
    assert.deepEqual(selectQuantity(11.5 * month), { unit: "year", value: 1 })
  })

  test("selects minutes, hours, days, months and years", () => {
    assert.deepEqual(selectQuantity(5 * minute), { unit: "minute", value: 5 })
    assert.deepEqual(selectQuantity(59 * minute), { unit: "minute", value: 59 })
    assert.deepEqual(selectQuantity(2 * hour), { unit: "hour", value: 2 })
    assert.deepEqual(selectQuantity(23 * hour), { unit: "hour", value: 23 })
    assert.deepEqual(selectQuantity(2 * day), { unit: "day", value: 2 })
    assert.deepEqual(selectQuantity(29 * day), { unit: "day", value: 29 })
    assert.deepEqual(selectQuantity(3 * month), { unit: "month", value: 3 })
    assert.deepEqual(selectQuantity(11 * month), { unit: "month", value: 11 })
    assert.deepEqual(selectQuantity(year), { unit: "year", value: 1 })
    assert.deepEqual(selectQuantity(5 * year), { unit: "year", value: 5 })
  })

  test("uses 30-day months and 365-day years", () => {
    assert.deepEqual(selectQuantity(30 * day), { unit: "month", value: 1 })
    assert.deepEqual(selectQuantity(344 * day), { unit: "month", value: 11 })
    assert.deepEqual(selectQuantity(345 * day), { unit: "year", value: 1 })
    assert.deepEqual(selectQuantity(730 * day), { unit: "year", value: 2 })
  })

  test("rejects negative, non-finite and non-numeric input", () => {
    assert.throws(() => selectQuantity(-1), /non-negative finite number/)
    assert.throws(() => selectQuantity(Number.NaN), RangeError)
    assert.throws(() => selectQuantity(Number.POSITIVE_INFINITY), RangeError)
    assert.throws(() => selectQuantity("1000" as unknown as number), RangeError)
    assert.throws(() => selectQuantity(null as unknown as number), RangeError)
  })

  test("rejects values outside the safe integer range", () => {
    assert.throws(() => selectQuantity(Number.MAX_SAFE_INTEGER + 1), /out of range/)
    assert.throws(() => selectQuantity(1e300), RangeError)
  })
})
