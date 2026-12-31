import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_PRECISION, DEFAULT_SYSTEM } from "../../src/bytes/constants.ts"
import { resolveFormatOptions } from "../../src/bytes/resolve-format-options.ts"
import type { FormatBytesOptions } from "../../src/bytes/types.ts"

describe("resolveFormatOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_SYSTEM, "si")
    assert.equal(DEFAULT_PRECISION, 2)
    assert.deepEqual(resolveFormatOptions(), { system: "si", precision: 2 })
    assert.deepEqual(resolveFormatOptions(undefined), { system: "si", precision: 2 })
  })

  test("keeps valid custom options", () => {
    assert.deepEqual(resolveFormatOptions({ system: "binary", precision: 0 }), {
      system: "binary",
      precision: 0,
    })
    assert.deepEqual(resolveFormatOptions({ system: "si", precision: 20 }), {
      system: "si",
      precision: 20,
    })
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveFormatOptions(null as unknown as FormatBytesOptions), /options must be an object/)
    assert.throws(() => resolveFormatOptions("nope" as unknown as FormatBytesOptions), TypeError)
    assert.throws(() => resolveFormatOptions([] as unknown as FormatBytesOptions), TypeError)
  })

  test("rejects unsupported systems", () => {
    assert.throws(() => resolveFormatOptions({ system: "iec" as unknown as "si" }), /system/)
    assert.throws(() => resolveFormatOptions({ system: 1 as unknown as "si" }), TypeError)
  })

  test("rejects invalid precision values", () => {
    for (const precision of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, 21]) {
      assert.throws(() => resolveFormatOptions({ precision }), RangeError)
    }
    assert.throws(() => resolveFormatOptions({ precision: "2" as unknown as number }), /precision/)
  })
})
