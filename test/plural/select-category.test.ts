import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { selectCategory } from "../../src/plural/select-category.ts"
import type { PluralLocale } from "../../src/plural/types.ts"

describe("selectCategory", () => {
  test("selects English categories", () => {
    assert.equal(selectCategory(1, "en"), "one")
    assert.equal(selectCategory(0, "en"), "other")
    assert.equal(selectCategory(2, "en"), "other")
    assert.equal(selectCategory(11, "en"), "other")
    assert.equal(selectCategory(1.5, "en"), "other")
  })

  test("uses the absolute value for English categories", () => {
    assert.equal(selectCategory(-1, "en"), "one")
    assert.equal(selectCategory(-2, "en"), "other")
    assert.equal(selectCategory(-0, "en"), "other")
  })

  test("selects Russian one for numbers ending in 1 except 11", () => {
    for (const count of [1, 21, 31, 101, 1001]) {
      assert.equal(selectCategory(count, "ru"), "one", `count ${count}`)
    }
  })

  test("selects Russian few for 2-4 except 12-14", () => {
    for (const count of [2, 3, 4, 22, 23, 24, 102, 1002]) {
      assert.equal(selectCategory(count, "ru"), "few", `count ${count}`)
    }
  })

  test("selects Russian many for 0, 5-9 and 11-14", () => {
    for (const count of [0, 5, 9, 10, 11, 12, 13, 14, 15, 20, 25, 100, 111, 112, 113, 114]) {
      assert.equal(selectCategory(count, "ru"), "many", `count ${count}`)
    }
  })

  test("selects Russian other for fractions and uses absolute values", () => {
    assert.equal(selectCategory(1.5, "ru"), "other")
    assert.equal(selectCategory(0.5, "ru"), "other")
    assert.equal(selectCategory(-1, "ru"), "one")
    assert.equal(selectCategory(-2, "ru"), "few")
    assert.equal(selectCategory(-5, "ru"), "many")
  })

  test("rejects non-finite or non-numeric counts", () => {
    for (const invalid of [Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      assert.throws(() => selectCategory(invalid, "en"), RangeError)
    }
    assert.throws(() => selectCategory("2" as unknown as number, "ru"), /count must be a finite number/)
  })

  test("rejects unsupported locales", () => {
    assert.throws(() => selectCategory(1, "de" as unknown as PluralLocale), /locale/)
    assert.throws(() => selectCategory(1, "" as unknown as PluralLocale), TypeError)
  })
})
