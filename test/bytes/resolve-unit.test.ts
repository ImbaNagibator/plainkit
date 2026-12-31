import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { UNIT_ALIASES } from "../../src/bytes/constants.ts"
import { resolveUnit } from "../../src/bytes/resolve-unit.ts"

describe("resolveUnit", () => {
  test("resolves SI units in any letter case", () => {
    assert.equal(resolveUnit("B"), "B")
    assert.equal(resolveUnit("b"), "B")
    assert.equal(resolveUnit("kb"), "kB")
    assert.equal(resolveUnit("KB"), "kB")
    assert.equal(resolveUnit("mb"), "MB")
    assert.equal(resolveUnit("gb"), "GB")
    assert.equal(resolveUnit("tb"), "TB")
    assert.equal(resolveUnit("pb"), "PB")
    assert.equal(resolveUnit("eb"), "EB")
  })

  test("resolves binary IEC units in any letter case", () => {
    assert.equal(resolveUnit("KiB"), "KiB")
    assert.equal(resolveUnit("kib"), "KiB")
    assert.equal(resolveUnit("mib"), "MiB")
    assert.equal(resolveUnit("giB"), "GiB")
    assert.equal(resolveUnit("tib"), "TiB")
    assert.equal(resolveUnit("pib"), "PiB")
    assert.equal(resolveUnit("eib"), "EiB")
  })

  test("lists every canonical unit in UNIT_ALIASES", () => {
    assert.equal(Object.keys(UNIT_ALIASES).length, 13)
    assert.equal(UNIT_ALIASES["kib"], "KiB")
  })

  test("rejects unknown units with an actionable RangeError", () => {
    assert.throws(() => resolveUnit("XB"), /unknown unit "XB"/)
    assert.throws(() => resolveUnit(""), RangeError)
    assert.throws(() => resolveUnit("k"), RangeError)
    assert.throws(() => resolveUnit("kb "), RangeError)
  })

  test("rejects non-string units with a TypeError", () => {
    assert.throws(() => resolveUnit(42 as unknown as string), /unit must be a string/)
    assert.throws(() => resolveUnit(null as unknown as string), TypeError)
  })

  test("rejects prototype property names", () => {
    assert.throws(() => resolveUnit("constructor"), RangeError)
    assert.throws(() => resolveUnit("toString"), RangeError)
  })
})
