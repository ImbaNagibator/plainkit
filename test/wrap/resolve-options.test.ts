import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_BREAK_LONG_WORDS, DEFAULT_BREAK_WORDS } from "../../src/wrap/constants.ts"
import { resolveOptions } from "../../src/wrap/resolve-options.ts"
import type { WrapOptions } from "../../src/wrap/types.ts"

describe("resolveOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_BREAK_WORDS, true)
    assert.equal(DEFAULT_BREAK_LONG_WORDS, true)
    assert.deepEqual(resolveOptions({ width: 20 }), {
      width: 20,
      breakWords: true,
      breakLongWords: true,
    })
  })

  test("keeps valid custom options", () => {
    assert.deepEqual(resolveOptions({ width: 1, breakWords: false, breakLongWords: false }), {
      width: 1,
      breakWords: false,
      breakLongWords: false,
    })
  })

  test("accepts width one and large widths", () => {
    assert.equal(resolveOptions({ width: 1 }).width, 1)
    assert.equal(resolveOptions({ width: 1000 }).width, 1000)
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveOptions(null as unknown as WrapOptions), /options must be an object/)
    assert.throws(() => resolveOptions(undefined as unknown as WrapOptions), TypeError)
    assert.throws(() => resolveOptions("nope" as unknown as WrapOptions), TypeError)
    assert.throws(() => resolveOptions([] as unknown as WrapOptions), TypeError)
  })

  test("rejects invalid width values", () => {
    assert.throws(() => resolveOptions({} as unknown as WrapOptions), /width/)
    for (const width of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.throws(() => resolveOptions({ width }), RangeError)
    }
    assert.throws(() => resolveOptions({ width: "3" as unknown as number }), RangeError)
  })

  test("rejects non-boolean breakWords", () => {
    assert.throws(() => resolveOptions({ width: 5, breakWords: "yes" as unknown as boolean }), /breakWords/)
    assert.throws(() => resolveOptions({ width: 5, breakWords: 1 as unknown as boolean }), TypeError)
  })

  test("rejects non-boolean breakLongWords", () => {
    assert.throws(() => resolveOptions({ width: 5, breakLongWords: "yes" as unknown as boolean }), /breakLongWords/)
    assert.throws(() => resolveOptions({ width: 5, breakLongWords: null as unknown as boolean }), TypeError)
  })
})
