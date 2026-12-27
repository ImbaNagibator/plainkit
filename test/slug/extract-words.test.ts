import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { extractWords } from "../../src/slug/extract-words.ts"

describe("extractWords", () => {
  test("splits text into lowercase ASCII words", () => {
    assert.deepEqual(extractWords("Hello, World! 2026"), ["hello", "world", "2026"])
  })

  test("removes diacritics and transliterates Cyrillic", () => {
    assert.deepEqual(extractWords("Crème Привет"), ["creme", "privet"])
  })

  test("returns an empty list when nothing is left", () => {
    assert.deepEqual(extractWords(""), [])
    assert.deepEqual(extractWords("!!! 😀 東京"), [])
  })

  test("handles decomposed input and mixed separators", () => {
    assert.deepEqual(extractWords("foo_bar---baz qux"), ["foo", "bar", "baz", "qux"])
    assert.deepEqual(extractWords("e\u0301tude"), ["etude"])
  })
})
