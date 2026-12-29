import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { resolveForms } from "../../src/plural/resolve-forms.ts"
import type { PluralForms } from "../../src/plural/types.ts"

describe("resolveForms", () => {
  test("fills missing categories from the other form", () => {
    assert.deepEqual(resolveForms({ one: "item", other: "items" }), {
      one: "item",
      few: "items",
      many: "items",
      other: "items",
    })
    assert.deepEqual(resolveForms({ other: "штук" }), {
      one: "штук",
      few: "штук",
      many: "штук",
      other: "штук",
    })
  })

  test("keeps all provided forms unchanged", () => {
    const forms: PluralForms = {
      one: "яблоко",
      few: "яблока",
      many: "яблок",
      other: "яблока",
    }
    assert.deepEqual(resolveForms(forms), forms)
    assert.deepEqual(resolveForms(Object.freeze(forms)), forms)
  })

  test("accepts empty strings as forms", () => {
    assert.deepEqual(resolveForms({ one: "", other: "x" }), {
      one: "",
      few: "x",
      many: "x",
      other: "x",
    })
  })

  test("rejects non-object forms", () => {
    for (const invalid of [null, undefined, [], "item", 42]) {
      assert.throws(() => resolveForms(invalid as unknown as PluralForms), /forms must be an object/)
    }
  })

  test("requires a string other form", () => {
    assert.throws(() => resolveForms({} as unknown as PluralForms), /forms\.other must be a string/)
    assert.throws(() => resolveForms({ one: "item" } as unknown as PluralForms), TypeError)
    assert.throws(() => resolveForms({ other: 1 } as unknown as PluralForms), TypeError)
    assert.throws(() => resolveForms({ other: null } as unknown as PluralForms), TypeError)
  })

  test("rejects non-string optional forms when provided", () => {
    assert.throws(() => resolveForms({ one: 1, other: "items" } as unknown as PluralForms), /forms\.one/)
    assert.throws(() => resolveForms({ few: null, other: "items" } as unknown as PluralForms), /forms\.few/)
    assert.throws(() => resolveForms({ many: true, other: "items" } as unknown as PluralForms), /forms\.many/)
  })
})
