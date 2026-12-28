import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { resolveOptions } from "../../src/template/resolve-options.ts"
import type { TemplateOptions } from "../../src/template/types.ts"

describe("resolveOptions", () => {
  test("defaults strict mode to false", () => {
    assert.deepEqual(resolveOptions(), { strict: false })
    assert.deepEqual(resolveOptions(undefined), { strict: false })
    assert.deepEqual(resolveOptions({}), { strict: false })
    assert.deepEqual(resolveOptions({ strict: false }), { strict: false })
  })

  test("keeps strict mode when enabled", () => {
    assert.deepEqual(resolveOptions({ strict: true }), { strict: true })
  })

  test("rejects non-object options", () => {
    assert.throws(() => resolveOptions(null as unknown as TemplateOptions), /options must be an object/)
    assert.throws(() => resolveOptions("yes" as unknown as TemplateOptions), TypeError)
    assert.throws(() => resolveOptions(1 as unknown as TemplateOptions), TypeError)
    assert.throws(() => resolveOptions([] as unknown as TemplateOptions), TypeError)
  })

  test("rejects non-boolean strict values", () => {
    assert.throws(() => resolveOptions({ strict: "yes" as unknown as boolean }), /strict must be a boolean/)
    assert.throws(() => resolveOptions({ strict: 1 as unknown as boolean }), TypeError)
    assert.throws(() => resolveOptions({ strict: null as unknown as boolean }), TypeError)
  })
})
