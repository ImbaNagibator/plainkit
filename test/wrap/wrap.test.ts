import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { wrap } from "../../src/index.ts"
import type { WrapOptions } from "../../src/index.ts"

describe("wrap", () => {
  test("wraps plain text at the given width", () => {
    assert.equal(wrap("one two three four", { width: 7 }), "one two\nthree\nfour")
    assert.equal(wrap("The quick brown fox", { width: 10 }), "The quick\nbrown fox")
  })

  test("returns text that fits unchanged", () => {
    assert.equal(wrap("hello world", { width: 20 }), "hello world")
    assert.equal(wrap("", { width: 10 }), "")
    assert.equal(wrap("привет", { width: 6 }), "привет")
  })

  test("preserves existing newlines and empty lines", () => {
    assert.equal(wrap("one two three\nfour five", { width: 7 }), "one two\nthree\nfour five")
    assert.equal(wrap("a\n\nb", { width: 5 }), "a\n\nb")
    assert.equal(wrap("a\n\n\nb", { width: 5 }), "a\n\n\nb")
  })

  test("normalizes CRLF and CR line endings to LF", () => {
    assert.equal(wrap("one two\r\nthree four", { width: 7 }), "one two\nthree\nfour")
    assert.equal(wrap("a\rb", { width: 5 }), "a\nb")
  })

  test("trims and collapses whitespace inside each line", () => {
    assert.equal(wrap("  hello   world  ", { width: 20 }), "hello world")
    assert.equal(wrap("   \n  hi  ", { width: 10 }), "\nhi")
    assert.equal(wrap("hello\tworld", { width: 20 }), "hello world")
  })

  test("hard-breaks long words by default", () => {
    assert.equal(wrap("abcdefghij", { width: 4 }), "abcd\nefgh\nij")
    assert.equal(wrap("hi abcdefghij ok", { width: 4 }), "hi\nabcd\nefgh\nij\nok")
  })

  test("keeps long words intact with breakLongWords false", () => {
    assert.equal(wrap("hi abcdefghij ok", { width: 4, breakLongWords: false }), "hi\nabcdefghij\nok")
  })

  test("disables word boundaries with breakWords false", () => {
    assert.equal(wrap("The quick brown fox", { width: 11, breakWords: false }), "The quick b\nrown fox")
    assert.equal(wrap("abcdefghij", { width: 4, breakWords: false }), "abcd\nefgh\nij")
    assert.equal(wrap("a\n\nbcdef", { width: 3, breakWords: false }), "a\n\nbcd\nef")
  })

  test("never splits surrogate pairs", () => {
    assert.equal(wrap("😀😀😀", { width: 2 }), "😀😀\n😀")
    assert.equal(wrap("hi 😀😀😀😀", { width: 3 }), "hi\n😀😀😀\n😀")
  })

  test("handles Cyrillic and width one", () => {
    assert.equal(wrap("привет мир", { width: 7 }), "привет\nмир")
    assert.equal(wrap("a b", { width: 1 }), "a\nb")
  })

  test("rejects non-string text with an actionable TypeError", () => {
    assert.throws(() => wrap(42 as unknown as string, { width: 5 }), /text must be a string/)
    assert.throws(() => wrap(null as unknown as string, { width: 5 }), TypeError)
  })

  test("rejects invalid options", () => {
    assert.throws(() => wrap("hello", undefined as unknown as WrapOptions), /options must be an object/)
    assert.throws(() => wrap("hello", { width: 0 }), /width/)
    assert.throws(() => wrap("hello", { width: 2.5 }), RangeError)
    assert.throws(() => wrap("hello", { width: "5" as unknown as number }), RangeError)
    assert.throws(() => wrap("hello", { width: 5, breakWords: "no" as unknown as boolean }), /breakWords/)
    assert.throws(() => wrap("hello", { width: 5, breakLongWords: 1 as unknown as boolean }), /breakLongWords/)
  })
})
