import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { formatBytes } from "../../src/index.ts"
import type { FormatBytesOptions } from "../../src/index.ts"

describe("formatBytes", () => {
  test("formats bytes in SI units by default", () => {
    assert.equal(formatBytes(0), "0 B")
    assert.equal(formatBytes(1), "1 B")
    assert.equal(formatBytes(999), "999 B")
    assert.equal(formatBytes(1000), "1 kB")
    assert.equal(formatBytes(1500), "1.5 kB")
    assert.equal(formatBytes(1_000_000), "1 MB")
    assert.equal(formatBytes(2_500_000), "2.5 MB")
    assert.equal(formatBytes(3_200_000_000), "3.2 GB")
    assert.equal(formatBytes(1_000_000_000_000), "1 TB")
    assert.equal(formatBytes(1_000_000_000_000_000), "1 PB")
    assert.equal(formatBytes(1_000_000_000_000_000_000), "1 EB")
  })

  test("formats bytes in binary units", () => {
    assert.equal(formatBytes(1023, { system: "binary" }), "1023 B")
    assert.equal(formatBytes(1024, { system: "binary" }), "1 KiB")
    assert.equal(formatBytes(1536, { system: "binary" }), "1.5 KiB")
    assert.equal(formatBytes(1024 ** 2, { system: "binary" }), "1 MiB")
    assert.equal(formatBytes(1024 ** 3, { system: "binary" }), "1 GiB")
    assert.equal(formatBytes(1024 ** 4, { system: "binary" }), "1 TiB")
    assert.equal(formatBytes(1024 ** 5, { system: "binary" }), "1 PiB")
    assert.equal(formatBytes(1024 ** 6, { system: "binary" }), "1 EiB")
  })

  test("keeps SI and binary scales independent", () => {
    assert.equal(formatBytes(1000, { system: "binary" }), "1000 B")
    assert.equal(formatBytes(1024), "1.02 kB")
    assert.equal(formatBytes(1_048_576), "1.05 MB")
  })

  test("respects configurable precision and strips trailing zeros", () => {
    assert.equal(formatBytes(1500, { precision: 0 }), "2 kB")
    assert.equal(formatBytes(1250, { precision: 0 }), "1 kB")
    assert.equal(formatBytes(1234, { precision: 1 }), "1.2 kB")
    assert.equal(formatBytes(1234, { precision: 3 }), "1.234 kB")
    assert.equal(formatBytes(1500, { precision: 4 }), "1.5 kB")
    assert.equal(formatBytes(1536, { system: "binary", precision: 3 }), "1.5 KiB")
  })

  test("keeps large values in the largest unit", () => {
    assert.equal(formatBytes(2_000_000_000_000_000_000), "2 EB")
    assert.equal(formatBytes(2_000_000_000_000_000_000, { precision: 1 }), "2 EB")
  })

  test("formats negative values with a leading minus sign", () => {
    assert.equal(formatBytes(-1500), "-1.5 kB")
    assert.equal(formatBytes(-1024, { system: "binary" }), "-1 KiB")
    assert.equal(formatBytes(-0), "0 B")
    assert.equal(formatBytes(-0.004), "0 B")
  })

  test("rounds at the requested precision", () => {
    assert.equal(formatBytes(1999), "2 kB")
    assert.equal(formatBytes(1999, { precision: 0 }), "2 kB")
    assert.equal(formatBytes(1049, { system: "binary" }), "1.02 KiB")
  })

  test("rejects non-finite and non-number values", () => {
    assert.throws(() => formatBytes(Number.NaN), /finite number/)
    assert.throws(() => formatBytes(Number.POSITIVE_INFINITY), RangeError)
    assert.throws(() => formatBytes("1000" as unknown as number), RangeError)
  })

  test("rejects invalid options", () => {
    assert.throws(() => formatBytes(10, null as unknown as FormatBytesOptions), /options must be an object/)
    assert.throws(() => formatBytes(10, { system: "iec" as unknown as "si" }), /system/)
    assert.throws(() => formatBytes(10, { precision: -1 }), RangeError)
    assert.throws(() => formatBytes(10, { precision: 2.5 }), /precision/)
  })
})
