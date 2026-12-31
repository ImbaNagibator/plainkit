import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_UNIT } from "../../src/bytes/constants.ts"
import { resolveParseOptions } from "../../src/bytes/resolve-parse-options.ts"
import type { ParseBytesOptions } from "../../src/bytes/types.ts"

describe("resolveParseOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_UNIT, "B")
    assert.deepEqual(resolveParseOptions(), { defaultUnit: "B" })
    assert.deepEqual(resolveParseOptions(undefined), { defaultUnit: "B" })
  })

  test("keeps valid default units and normalizes letter case", () => {
    assert.deepEqual(resolveParseOptions({ defaultUnit: "kB" }), { defaultUnit: "kB" })
    assert.deepEqual(resolveParseOptions({ defaultUnit: "kib" as unknown as "KiB" }), { defaultUnit: "KiB" })
    assert.deepEqual(resolveParseOptions({ defaultUnit: "mb" as unknown as "MB" }), { defaultUnit: "MB" })
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveParseOptions(null as unknown as ParseBytesOptions), /options must be an object/)
    assert.throws(() => resolveParseOptions([] as unknown as ParseBytesOptions), TypeError)
  })

  test("rejects unsupported default units", () => {
    assert.throws(() => resolveParseOptions({ defaultUnit: "XB" as unknown as "B" }), /defaultUnit/)
    assert.throws(() => resolveParseOptions({ defaultUnit: 5 as unknown as "B" }), TypeError)
    assert.throws(() => resolveParseOptions({ defaultUnit: "constructor" as unknown as "B" }), TypeError)
  })
})
