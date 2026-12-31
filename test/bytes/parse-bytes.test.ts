import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { parseBytes } from "../../src/index.ts"
import type { ParseBytesOptions } from "../../src/index.ts"

describe("parseBytes", () => {
  test("parses plain numbers as bytes", () => {
    assert.equal(parseBytes("0"), 0)
    assert.equal(parseBytes("1024"), 1024)
    assert.equal(parseBytes("  42  "), 42)
    assert.equal(parseBytes("1.5"), 1.5)
    assert.equal(parseBytes(".5"), 0.5)
    assert.equal(parseBytes("+7"), 7)
  })

  test("parses SI units", () => {
    assert.equal(parseBytes("1 kB"), 1000)
    assert.equal(parseBytes("1.5 kB"), 1500)
    assert.equal(parseBytes("2MB"), 2_000_000)
    assert.equal(parseBytes("3 gb"), 3_000_000_000)
    assert.equal(parseBytes("1TB"), 1_000_000_000_000)
    assert.equal(parseBytes("1 PB"), 1_000_000_000_000_000)
    assert.equal(parseBytes("1 EB"), 1_000_000_000_000_000_000)
  })

  test("parses binary IEC units", () => {
    assert.equal(parseBytes("1 KiB"), 1024)
    assert.equal(parseBytes("1.5KiB"), 1536)
    assert.equal(parseBytes("2 MiB"), 2_097_152)
    assert.equal(parseBytes("1 GiB"), 1_073_741_824)
    assert.equal(parseBytes("1 TiB"), 1_099_511_627_776)
    assert.equal(parseBytes("1 PiB"), 1_125_899_906_842_624)
    assert.equal(parseBytes("1 EiB"), 1_152_921_504_606_846_976)
  })

  test("accepts units in any letter case and the B suffix", () => {
    assert.equal(parseBytes("2 KB"), 2000)
    assert.equal(parseBytes("2 kb"), 2000)
    assert.equal(parseBytes("1 kib"), 1024)
    assert.equal(parseBytes("1KIB"), 1024)
    assert.equal(parseBytes("10 b"), 10)
    assert.equal(parseBytes("10 B"), 10)
  })

  test("uses defaultUnit when the unit is omitted", () => {
    assert.equal(parseBytes("2", { defaultUnit: "kB" }), 2000)
    assert.equal(parseBytes("2", { defaultUnit: "KiB" }), 2048)
    assert.equal(parseBytes("2", { defaultUnit: "b" as unknown as "B" }), 2)
  })

  test("parses negative values and normalizes negative zero", () => {
    assert.equal(parseBytes("-1.5 kB"), -1500)
    assert.equal(parseBytes("-2 KiB"), -2048)
    assert.equal(Object.is(parseBytes("-0"), 0), true)
    assert.equal(Object.is(parseBytes("0 kB"), 0), true)
  })

  test("is locale-independent and rejects comma decimals", () => {
    assert.equal(parseBytes("1.5 kB"), 1500)
    assert.throws(() => parseBytes("1,5 kB"), /cannot parse/)
    assert.throws(() => parseBytes("1 000 B"), /cannot parse/)
  })

  test("rejects malformed input with an actionable RangeError", () => {
    for (const input of ["", "   ", "abc", "kB", "1.", "1.2.3 B", "1e3 B", "--1 B", "1 XB", "1 kB extra"]) {
      assert.throws(() => parseBytes(input), RangeError, input)
    }
    assert.throws(() => parseBytes("1 XB"), /unknown unit "XB"/)
  })

  test("rejects overflowing sizes", () => {
    assert.throws(() => parseBytes(`${"9".repeat(400)} B`), /out of range/)
    assert.throws(() => parseBytes(`${"9".repeat(300)} EB`), RangeError)
  })

  test("rejects non-string input and invalid options", () => {
    assert.throws(() => parseBytes(1024 as unknown as string), /text must be a string/)
    assert.throws(() => parseBytes(null as unknown as string), TypeError)
    assert.throws(() => parseBytes("1 kB", null as unknown as ParseBytesOptions), /options must be an object/)
    assert.throws(() => parseBytes("1 kB", { defaultUnit: "XB" as unknown as "B" }), /defaultUnit/)
  })
})
