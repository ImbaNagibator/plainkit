import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { UNIT_ALIASES } from "../../src/duration/constants.ts"
import { resolveDurationUnit } from "../../src/duration/resolve-duration-unit.ts"

describe("resolveDurationUnit", () => {
  test("resolves compact suffixes in any letter case", () => {
    assert.equal(resolveDurationUnit("ms"), "ms")
    assert.equal(resolveDurationUnit("MS"), "ms")
    assert.equal(resolveDurationUnit("s"), "s")
    assert.equal(resolveDurationUnit("S"), "s")
    assert.equal(resolveDurationUnit("m"), "m")
    assert.equal(resolveDurationUnit("M"), "m")
    assert.equal(resolveDurationUnit("h"), "h")
    assert.equal(resolveDurationUnit("H"), "h")
    assert.equal(resolveDurationUnit("d"), "d")
    assert.equal(resolveDurationUnit("D"), "d")
    assert.equal(resolveDurationUnit("w"), "w")
    assert.equal(resolveDurationUnit("W"), "w")
  })

  test("resolves verbose spellings and common abbreviations", () => {
    assert.equal(resolveDurationUnit("millisecond"), "ms")
    assert.equal(resolveDurationUnit("Milliseconds"), "ms")
    assert.equal(resolveDurationUnit("msec"), "ms")
    assert.equal(resolveDurationUnit("msecs"), "ms")
    assert.equal(resolveDurationUnit("second"), "s")
    assert.equal(resolveDurationUnit("Seconds"), "s")
    assert.equal(resolveDurationUnit("sec"), "s")
    assert.equal(resolveDurationUnit("secs"), "s")
    assert.equal(resolveDurationUnit("minute"), "m")
    assert.equal(resolveDurationUnit("Minutes"), "m")
    assert.equal(resolveDurationUnit("min"), "m")
    assert.equal(resolveDurationUnit("mins"), "m")
    assert.equal(resolveDurationUnit("hour"), "h")
    assert.equal(resolveDurationUnit("HOURS"), "h")
    assert.equal(resolveDurationUnit("hr"), "h")
    assert.equal(resolveDurationUnit("hrs"), "h")
    assert.equal(resolveDurationUnit("day"), "d")
    assert.equal(resolveDurationUnit("Days"), "d")
    assert.equal(resolveDurationUnit("week"), "w")
    assert.equal(resolveDurationUnit("WEEKS"), "w")
    assert.equal(resolveDurationUnit("wk"), "w")
    assert.equal(resolveDurationUnit("wks"), "w")
  })

  test("exposes a lowercase alias table for every canonical unit", () => {
    assert.equal(UNIT_ALIASES["ms"], "ms")
    assert.equal(UNIT_ALIASES["s"], "s")
    assert.equal(UNIT_ALIASES["hour"], "h")
    assert.equal(UNIT_ALIASES["weeks"], "w")
    assert.equal(Object.keys(UNIT_ALIASES).length, 28)
  })

  test("rejects unknown units with an actionable RangeError", () => {
    assert.throws(() => resolveDurationUnit("y"), /unknown unit "y"/)
    assert.throws(() => resolveDurationUnit(""), RangeError)
    assert.throws(() => resolveDurationUnit("ч"), RangeError)
    assert.throws(() => resolveDurationUnit("ms "), RangeError)
  })

  test("rejects prototype property names", () => {
    assert.throws(() => resolveDurationUnit("constructor"), RangeError)
    assert.throws(() => resolveDurationUnit("toString"), RangeError)
  })

  test("rejects non-string units with a TypeError", () => {
    assert.throws(() => resolveDurationUnit(42 as unknown as string), /unit must be a string/)
    assert.throws(() => resolveDurationUnit(null as unknown as string), TypeError)
  })
})
