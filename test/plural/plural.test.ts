import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { plural } from "../../src/index.ts"
import type { PluralForms, PluralOptions } from "../../src/index.ts"

const apple: PluralForms = { one: "яблоко", few: "яблока", many: "яблок", other: "яблока" }
const item: PluralForms = { one: "item", other: "items" }

describe("plural", () => {
  test("selects English word forms by count", () => {
    assert.equal(plural(1, item), "item")
    assert.equal(plural(0, item), "items")
    assert.equal(plural(2, item), "items")
    assert.equal(plural(21, item), "items")
    assert.equal(plural(1.5, item), "items")
    assert.equal(plural(-1, item), "item")
  })

  test("selects Russian word forms by count", () => {
    const options: PluralOptions = { locale: "ru" }
    assert.equal(plural(1, apple, options), "яблоко")
    assert.equal(plural(2, apple, options), "яблока")
    assert.equal(plural(3, apple, options), "яблока")
    assert.equal(plural(4, apple, options), "яблока")
    assert.equal(plural(5, apple, options), "яблок")
    assert.equal(plural(0, apple, options), "яблок")
    assert.equal(plural(11, apple, options), "яблок")
    assert.equal(plural(21, apple, options), "яблоко")
    assert.equal(plural(22, apple, options), "яблока")
    assert.equal(plural(25, apple, options), "яблок")
    assert.equal(plural(1.5, apple, options), "яблока")
  })

  test("accepts the locale option and defaults to English", () => {
    const forms: PluralForms = { one: "one", few: "few", many: "many", other: "other" }
    const options: PluralOptions = { locale: "ru" }
    assert.equal(plural(2, forms, options), "few")
    assert.equal(plural(2, forms), "other")
    assert.equal(plural(2, forms, { locale: "en" }), "other")
    assert.equal(plural(1, forms), "one")
  })

  test("falls back to the other form for missing categories", () => {
    assert.equal(plural(1, { other: "things" }), "things")
    assert.equal(plural(2, { other: "things" }), "things")
    assert.equal(plural(2, { one: "штука", other: "штук" }, { locale: "ru" }), "штук")
    assert.equal(plural(1, { one: "штука", other: "штук" }, { locale: "ru" }), "штука")
  })

  test("supports unicode and empty word forms", () => {
    assert.equal(plural(1, { one: "кот", other: "котов" }), "кот")
    assert.equal(plural(5, { one: "кот", other: "котов" }), "котов")
    assert.equal(plural(2, { one: "", other: "" }), "")
    assert.equal(plural(1, Object.freeze({ one: "день", other: "дней" }) as PluralForms), "день")
  })

  test("rejects invalid counts with a RangeError", () => {
    assert.throws(() => plural(Number.NaN, item), /count must be a finite number/)
    assert.throws(() => plural(Number.POSITIVE_INFINITY, item), RangeError)
    assert.throws(() => plural("2" as unknown as number, item), RangeError)
  })

  test("rejects invalid forms and options", () => {
    assert.throws(() => plural(1, null as unknown as PluralForms), /forms must be an object/)
    assert.throws(() => plural(1, { one: "item" } as unknown as PluralForms), /forms\.other/)
    assert.throws(() => plural(1, item, null as unknown as PluralOptions), /options must be an object/)
    assert.throws(() => plural(1, item, { locale: "de" } as unknown as PluralOptions), /locale/)
  })
})
