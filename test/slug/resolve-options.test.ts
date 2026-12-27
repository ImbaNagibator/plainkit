import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_SEPARATOR } from "../../src/slug/constants.ts"
import { resolveOptions } from "../../src/slug/resolve-options.ts"
import type { SlugifyOptions } from "../../src/slug/types.ts"

describe("resolveOptions", () => {
  test("applies defaults", () => {
    assert.equal(DEFAULT_SEPARATOR, "-")
    assert.deepEqual(resolveOptions({}), {
      separator: DEFAULT_SEPARATOR,
      maxLength: Number.POSITIVE_INFINITY,
      strict: false,
    })
  })

  test("keeps valid custom options", () => {
    assert.deepEqual(resolveOptions({ separator: "_", maxLength: 20, strict: true }), {
      separator: "_",
      maxLength: 20,
      strict: true,
    })
  })

  test("accepts every supported separator", () => {
    for (const separator of ["-", "_", ".", "~"]) {
      assert.equal(resolveOptions({ separator }).separator, separator)
    }
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveOptions(null as unknown as SlugifyOptions), TypeError)
    assert.throws(() => resolveOptions("nope" as unknown as SlugifyOptions), TypeError)
    assert.throws(() => resolveOptions(undefined as unknown as SlugifyOptions), TypeError)
  })

  test("rejects invalid separators", () => {
    for (const separator of ["", "--", " ", "@", "A", "a", "0", "é"]) {
      assert.throws(() => resolveOptions({ separator }), /separator/)
    }
  })

  test("rejects non-string separators", () => {
    assert.throws(() => resolveOptions({ separator: 1 as unknown as string }), TypeError)
  })

  test("rejects invalid maxLength values", () => {
    for (const maxLength of [0, -1, 1.5, Number.NaN, Number.POSITIVE_INFINITY]) {
      assert.throws(() => resolveOptions({ maxLength }), RangeError)
    }
    assert.throws(() => resolveOptions({ maxLength: "3" as unknown as number }), RangeError)
  })

  test("rejects non-boolean strict", () => {
    assert.throws(() => resolveOptions({ strict: "yes" as unknown as boolean }), TypeError)
  })
})
