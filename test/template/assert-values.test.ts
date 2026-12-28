import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { assertValues } from "../../src/template/assert-values.ts"
import type { TemplateValues } from "../../src/template/types.ts"

describe("assertValues", () => {
  test("accepts plain and null-prototype objects", () => {
    assert.doesNotThrow(() => assertValues({}))
    assert.doesNotThrow(() => assertValues({ name: "Ann", count: 2 }))
    assert.doesNotThrow(() => assertValues(Object.create(null) as TemplateValues))
  })

  test("rejects non-object values", () => {
    for (const invalid of [null, undefined, [], "text", 42, true]) {
      assert.throws(
        () => assertValues(invalid as unknown as TemplateValues),
        /values must be an object/,
      )
    }
    assert.throws(() => assertValues(null as unknown as TemplateValues), TypeError)
  })
})
