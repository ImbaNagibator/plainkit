import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_UNIT } from "../../src/duration/constants.ts"
import { resolveParseOptions } from "../../src/duration/resolve-parse-options.ts"
import type { ParseDurationOptions } from "../../src/duration/types.ts"

describe("resolveParseOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_UNIT, "ms")
    assert.deepEqual(resolveParseOptions(), { defaultUnit: "ms" })
    assert.deepEqual(resolveParseOptions(undefined), { defaultUnit: "ms" })
  })

  test("keeps valid default units and normalizes aliases and case", () => {
    assert.deepEqual(resolveParseOptions({ defaultUnit: "s" }), { defaultUnit: "s" })
    assert.deepEqual(resolveParseOptions({ defaultUnit: "SECONDS" as unknown as "s" }), {
      defaultUnit: "s",
    })
    assert.deepEqual(resolveParseOptions({ defaultUnit: "hour" as unknown as "h" }), {
      defaultUnit: "h",
    })
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveParseOptions(null as unknown as ParseDurationOptions), /options must be an object/)
    assert.throws(() => resolveParseOptions([] as unknown as ParseDurationOptions), TypeError)
    assert.throws(() => resolveParseOptions("s" as unknown as ParseDurationOptions), TypeError)
  })

  test("rejects unsupported default units", () => {
    assert.throws(() => resolveParseOptions({ defaultUnit: "y" as unknown as "ms" }), /defaultUnit/)
    assert.throws(() => resolveParseOptions({ defaultUnit: 5 as unknown as "ms" }), TypeError)
    assert.throws(() => resolveParseOptions({ defaultUnit: "constructor" as unknown as "ms" }), TypeError)
  })
})
