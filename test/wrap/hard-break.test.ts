import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { hardBreak } from "../../src/wrap/hard-break.ts"

describe("hardBreak", () => {
  test("splits text into chunks of width code points", () => {
    assert.deepEqual(hardBreak("abcdef", 2), ["ab", "cd", "ef"])
    assert.deepEqual(hardBreak("abcdefg", 3), ["abc", "def", "g"])
  })

  test("returns a single chunk when text fits", () => {
    assert.deepEqual(hardBreak("abc", 5), ["abc"])
    assert.deepEqual(hardBreak("abc", 3), ["abc"])
  })

  test("returns no chunks for empty text", () => {
    assert.deepEqual(hardBreak("", 4), [])
  })

  test("preserves spaces and punctuation", () => {
    assert.deepEqual(hardBreak("ab cd", 2), ["ab", " c", "d"])
  })

  test("never splits surrogate pairs", () => {
    assert.deepEqual(hardBreak("😀😀😀", 2), ["😀😀", "😀"])
    assert.deepEqual(hardBreak("a😀b", 2), ["a😀", "b"])
  })

  test("counts Cyrillic letters as one code point each", () => {
    assert.deepEqual(hardBreak("привет", 4), ["прив", "ет"])
  })

  test("handles width one", () => {
    assert.deepEqual(hardBreak("abc", 1), ["a", "b", "c"])
  })
})
