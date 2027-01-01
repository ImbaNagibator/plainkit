import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_STYLE } from "../../src/duration/constants.ts"
import { resolveFormatOptions } from "../../src/duration/resolve-format-options.ts"
import type { FormatDurationOptions } from "../../src/duration/types.ts"

describe("resolveFormatOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_STYLE, "compact")
    assert.deepEqual(resolveFormatOptions(), { style: "compact" })
    assert.deepEqual(resolveFormatOptions(undefined), { style: "compact" })
  })

  test("keeps valid styles", () => {
    assert.deepEqual(resolveFormatOptions({ style: "compact" }), { style: "compact" })
    assert.deepEqual(resolveFormatOptions({ style: "verbose" }), { style: "verbose" })
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveFormatOptions(null as unknown as FormatDurationOptions), /options must be an object/)
    assert.throws(() => resolveFormatOptions([] as unknown as FormatDurationOptions), TypeError)
    assert.throws(() => resolveFormatOptions("compact" as unknown as FormatDurationOptions), TypeError)
  })

  test("rejects unsupported styles", () => {
    assert.throws(() => resolveFormatOptions({ style: "short" as unknown as "compact" }), /style/)
    assert.throws(() => resolveFormatOptions({ style: 1 as unknown as "compact" }), TypeError)
  })
})
