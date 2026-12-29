import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { DEFAULT_LOCALE } from "../../src/plural/constants.ts"
import { resolveOptions } from "../../src/plural/resolve-options.ts"
import type { PluralOptions } from "../../src/plural/types.ts"

describe("resolveOptions", () => {
  test("defaults the locale to English", () => {
    assert.equal(DEFAULT_LOCALE, "en")
    assert.deepEqual(resolveOptions(), { locale: "en" })
    assert.deepEqual(resolveOptions(undefined), { locale: "en" })
    assert.deepEqual(resolveOptions({}), { locale: "en" })
  })

  test("keeps supported locales", () => {
    assert.deepEqual(resolveOptions({ locale: "en" }), { locale: "en" })
    assert.deepEqual(resolveOptions({ locale: "ru" }), { locale: "ru" })
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveOptions(null as unknown as PluralOptions), /options must be an object/)
    assert.throws(() => resolveOptions("ru" as unknown as PluralOptions), TypeError)
    assert.throws(() => resolveOptions([] as unknown as PluralOptions), TypeError)
  })

  test("rejects unsupported or non-string locales", () => {
    assert.throws(() => resolveOptions({ locale: "de" as unknown as "en" }), /locale must be "en" or "ru"/)
    assert.throws(() => resolveOptions({ locale: "" as unknown as "en" }), TypeError)
    assert.throws(() => resolveOptions({ locale: 1 as unknown as "en" }), TypeError)
    assert.throws(() => resolveOptions({ locale: null as unknown as "en" }), TypeError)
  })
})
