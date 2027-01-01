import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { resolveOptions } from "../../src/relative-time/resolve-options.ts"
import type { RelativeTimeOptions } from "../../src/relative-time/types.ts"

describe("resolveOptions", () => {
  test("applies the default English locale", () => {
    assert.deepEqual(resolveOptions({ now: 0 }), { now: 0, locale: "en" })
    assert.deepEqual(resolveOptions({ now: 1_700_000_000_000 }), { now: 1_700_000_000_000, locale: "en" })
  })

  test("accepts Russian and converts a Date to milliseconds", () => {
    assert.deepEqual(resolveOptions({ now: new Date(456), locale: "ru" }), { now: 456, locale: "ru" })
    assert.deepEqual(resolveOptions({ now: 789, locale: "en" }), { now: 789, locale: "en" })
  })

  test("rejects non-object options", () => {
    for (const invalid of [null, undefined, [], "now", 1]) {
      assert.throws(() => resolveOptions(invalid as unknown as RelativeTimeOptions), /options must be an object/)
    }
  })

  test("rejects missing or invalid now values", () => {
    assert.throws(() => resolveOptions({} as unknown as RelativeTimeOptions), /now/)
    assert.throws(() => resolveOptions({ now: Number.NaN }), /now must be a finite number/)
    assert.throws(() => resolveOptions({ now: Number.POSITIVE_INFINITY }), RangeError)
    assert.throws(() => resolveOptions({ now: new Date(Number.NaN) }), /now must be a valid Date/)
    assert.throws(() => resolveOptions({ now: "100" } as unknown as RelativeTimeOptions), /now/)
  })

  test("rejects unsupported locales", () => {
    for (const locale of ["de", "", "EN", 1, null]) {
      assert.throws(
        () => resolveOptions({ now: 0, locale } as unknown as RelativeTimeOptions),
        /locale must be "en" or "ru"/,
      )
    }
  })
})
