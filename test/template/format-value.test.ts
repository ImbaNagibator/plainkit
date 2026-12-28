import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { formatValue } from "../../src/template/format-value.ts"
import type { TemplateValue } from "../../src/template/types.ts"

describe("formatValue", () => {
  test("returns strings as-is", () => {
    assert.equal(formatValue("name", "Ann"), "Ann")
    assert.equal(formatValue("name", ""), "")
    assert.equal(formatValue("name", "Привет 😀"), "Привет 😀")
  })

  test("formats numbers, booleans and bigints", () => {
    assert.equal(formatValue("n", 0), "0")
    assert.equal(formatValue("n", -12.5), "-12.5")
    assert.equal(formatValue("n", Number.NaN), "NaN")
    assert.equal(formatValue("n", Number.POSITIVE_INFINITY), "Infinity")
    assert.equal(formatValue("b", true), "true")
    assert.equal(formatValue("b", false), "false")
    assert.equal(formatValue("big", 9007199254740993n), "9007199254740993")
  })

  test("rejects null, undefined and non-primitive values with the key name", () => {
    const message = /value for "user" must be a string, number, boolean or bigint/
    for (const invalid of [null, undefined, {}, [], Symbol("x"), () => "x"]) {
      assert.throws(
        () => formatValue("user", invalid as unknown as TemplateValue),
        (error: unknown) => error instanceof TypeError && message.test(error.message),
      )
    }
  })
})
