import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_ELLIPSIS } from "../../src/truncate/constants.ts"
import { resolveOptions } from "../../src/truncate/resolve-options.ts"
import type { TruncateOptions } from "../../src/truncate/types.ts"

describe("resolveOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_ELLIPSIS, "...")
    assert.deepEqual(resolveOptions({ maxLength: 10 }), {
      maxLength: 10,
      ellipsis: DEFAULT_ELLIPSIS,
      wordBoundary: true,
    })
  })

  test("keeps valid custom options", () => {
    assert.deepEqual(resolveOptions({ maxLength: 0, ellipsis: "…", wordBoundary: false }), {
      maxLength: 0,
      ellipsis: "…",
      wordBoundary: false,
    })
  })

  test("accepts a positive integer maxLength and an empty ellipsis", () => {
    assert.equal(resolveOptions({ maxLength: 1 }).maxLength, 1)
    assert.equal(resolveOptions({ maxLength: 12, ellipsis: "" }).ellipsis, "")
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveOptions(null as unknown as TruncateOptions), /options must be an object/)
    assert.throws(() => resolveOptions(undefined as unknown as TruncateOptions), TypeError)
    assert.throws(() => resolveOptions("nope" as unknown as TruncateOptions), TypeError)
    assert.throws(() => resolveOptions([] as unknown as TruncateOptions), TypeError)
  })

  test("rejects invalid maxLength values", () => {
    assert.throws(() => resolveOptions({} as unknown as TruncateOptions), /maxLength/)
    for (const maxLength of [-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.throws(() => resolveOptions({ maxLength }), RangeError)
    }
    assert.throws(() => resolveOptions({ maxLength: "3" as unknown as number }), RangeError)
  })

  test("rejects non-string ellipsis", () => {
    assert.throws(() => resolveOptions({ maxLength: 5, ellipsis: 1 as unknown as string }), /ellipsis/)
    assert.throws(() => resolveOptions({ maxLength: 5, ellipsis: null as unknown as string }), TypeError)
  })

  test("rejects non-boolean wordBoundary", () => {
    assert.throws(() => resolveOptions({ maxLength: 5, wordBoundary: "yes" as unknown as boolean }), /wordBoundary/)
    assert.throws(() => resolveOptions({ maxLength: 5, wordBoundary: 1 as unknown as boolean }), TypeError)
  })
})
