import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DURATION_UNITS, UNIT_MILLISECONDS } from "../../src/duration/constants.ts"
import type { DurationUnit } from "../../src/duration/types.ts"
import { unitMilliseconds } from "../../src/duration/unit-milliseconds.ts"

describe("unitMilliseconds", () => {
  test("returns milliseconds for every supported unit", () => {
    assert.equal(unitMilliseconds("ms"), 1)
    assert.equal(unitMilliseconds("s"), 1_000)
    assert.equal(unitMilliseconds("m"), 60_000)
    assert.equal(unitMilliseconds("h"), 3_600_000)
    assert.equal(unitMilliseconds("d"), 86_400_000)
    assert.equal(unitMilliseconds("w"), 604_800_000)
  })

  test("lists units from largest to smallest with matching scale entries", () => {
    assert.deepEqual([...DURATION_UNITS], ["w", "d", "h", "m", "s", "ms"])
    assert.equal(Object.keys(UNIT_MILLISECONDS).length, 6)
    assert.equal(UNIT_MILLISECONDS.h, 3_600_000)
  })

  test("rejects unsupported units", () => {
    assert.throws(() => unitMilliseconds("y" as unknown as DurationUnit), /unknown unit "y"/)
    assert.throws(() => unitMilliseconds("S" as unknown as DurationUnit), RangeError)
    assert.throws(() => unitMilliseconds(null as unknown as DurationUnit), /unknown unit/)
  })
})
