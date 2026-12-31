import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { wrapWords } from "../../src/wrap/wrap-words.ts"

describe("wrapWords", () => {
  test("keeps short text on one line", () => {
    assert.deepEqual(wrapWords("hello world", 20, true), ["hello world"])
    assert.deepEqual(wrapWords("hello world", 11, true), ["hello world"])
  })

  test("wraps at word boundaries", () => {
    assert.deepEqual(wrapWords("one two three four", 7, true), ["one two", "three", "four"])
    assert.deepEqual(wrapWords("The quick brown fox", 10, true), ["The quick", "brown fox"])
  })

  test("collapses repeated whitespace between words", () => {
    assert.deepEqual(wrapWords("  hello   world  ", 20, true), ["hello world"])
    assert.deepEqual(wrapWords("hello\tworld", 20, true), ["hello world"])
  })

  test("returns one empty line for blank input", () => {
    assert.deepEqual(wrapWords("", 10, true), [""])
    assert.deepEqual(wrapWords("   ", 10, true), [""])
  })

  test("hard-breaks words longer than the width", () => {
    assert.deepEqual(wrapWords("abcdefghij", 4, true), ["abcd", "efgh", "ij"])
    assert.deepEqual(wrapWords("hi abcdefghij ok", 4, true), ["hi", "abcd", "efgh", "ij", "ok"])
  })

  test("continues a wrapped remainder with the next word when it fits", () => {
    assert.deepEqual(wrapWords("abcdefg hi", 5, true), ["abcde", "fg hi"])
    assert.deepEqual(wrapWords("ab abcdefg hi", 5, true), ["ab", "abcde", "fg hi"])
  })

  test("keeps long words intact when breakLongWords is false", () => {
    assert.deepEqual(wrapWords("hi abcdefghij ok", 4, false), ["hi", "abcdefghij", "ok"])
    assert.deepEqual(wrapWords("abcdefghij", 4, false), ["abcdefghij"])
    assert.deepEqual(wrapWords("ab abcdefghij", 4, false), ["ab", "abcdefghij"])
  })

  test("works with width one and unicode", () => {
    assert.deepEqual(wrapWords("a b", 1, true), ["a", "b"])
    assert.deepEqual(wrapWords("привет мир", 7, true), ["привет", "мир"])
    assert.deepEqual(wrapWords("😀😀😀", 2, true), ["😀😀", "😀"])
  })

  test("handles a word that exactly fills the line", () => {
    assert.deepEqual(wrapWords("ab cd ef", 5, true), ["ab cd", "ef"])
    assert.deepEqual(wrapWords("abcde f", 5, true), ["abcde", "f"])
  })
})
