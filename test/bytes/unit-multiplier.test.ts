import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { BINARY_UNITS, SI_UNITS } from "../../src/bytes/constants.ts"
import type { ByteUnit } from "../../src/bytes/types.ts"
import { unitMultiplier } from "../../src/bytes/unit-multiplier.ts"

describe("unitMultiplier", () => {
  test("returns 1 for bytes", () => {
    assert.equal(unitMultiplier("B"), 1)
  })

  test("uses powers of 1000 for SI units", () => {
    assert.equal(unitMultiplier("kB"), 1000)
    assert.equal(unitMultiplier("MB"), 1_000_000)
    assert.equal(unitMultiplier("GB"), 1_000_000_000)
    assert.equal(unitMultiplier("TB"), 1_000_000_000_000)
    assert.equal(unitMultiplier("PB"), 1_000_000_000_000_000)
    assert.equal(unitMultiplier("EB"), 1_000_000_000_000_000_000)
  })

  test("uses powers of 1024 for binary units", () => {
    assert.equal(unitMultiplier("KiB"), 1024)
    assert.equal(unitMultiplier("MiB"), 1_048_576)
    assert.equal(unitMultiplier("GiB"), 1_073_741_824)
    assert.equal(unitMultiplier("TiB"), 1_099_511_627_776)
    assert.equal(unitMultiplier("PiB"), 1_125_899_906_842_624)
    assert.equal(unitMultiplier("EiB"), 1_152_921_504_606_846_976)
  })

  test("covers every unit in the SI and binary unit tables", () => {
    assert.deepEqual([...SI_UNITS], ["B", "kB", "MB", "GB", "TB", "PB", "EB"])
    assert.deepEqual([...BINARY_UNITS], ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"])
    assert.equal(unitMultiplier("EB"), 1000 ** 6)
    assert.equal(unitMultiplier("EiB"), 1024 ** 6)
  })

  test("rejects unsupported units", () => {
    assert.throws(() => unitMultiplier("XB" as unknown as ByteUnit), /unknown unit "XB"/)
    assert.throws(() => unitMultiplier("kb" as unknown as ByteUnit), RangeError)
  })
})
