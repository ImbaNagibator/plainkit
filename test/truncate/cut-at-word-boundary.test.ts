import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { cutAtWordBoundary } from "../../src/truncate/cut-at-word-boundary.ts"

const characters = (text: string): string[] => Array.from(text)

describe("cutAtWordBoundary", () => {
  test("returns the whole input when it fits", () => {
    assert.equal(cutAtWordBoundary(characters("hello"), 5), "hello")
    assert.equal(cutAtWordBoundary(characters("hello"), 10), "hello")
    assert.equal(cutAtWordBoundary([], 3), "")
  })

  test("hard-cuts when there is no whitespace in range", () => {
    assert.equal(cutAtWordBoundary(characters("helloworld"), 5), "hello")
    assert.equal(cutAtWordBoundary(characters("helloworld"), 1), "h")
  })

  test("cuts before the last whitespace instead of splitting a word", () => {
    assert.equal(cutAtWordBoundary(characters("hello world"), 6), "hello")
    assert.equal(cutAtWordBoundary(characters("hello world"), 8), "hello")
    assert.equal(cutAtWordBoundary(characters("one two three"), 9), "one two")
  })

  test("keeps a complete word that ends exactly at the limit", () => {
    assert.equal(cutAtWordBoundary(characters("hello world again"), 11), "hello world")
    assert.equal(cutAtWordBoundary(characters("hello world again"), 15), "hello world")
  })

  test("trims repeated whitespace before the cut", () => {
    assert.equal(cutAtWordBoundary(characters("hello   world"), 8), "hello")
    assert.equal(cutAtWordBoundary(characters("hello  world"), 7), "hello")
  })

  test("treats tabs and newlines as word boundaries", () => {
    assert.equal(cutAtWordBoundary(characters("hello\nworld"), 8), "hello")
    assert.equal(cutAtWordBoundary(characters("hello\tworld"), 8), "hello")
  })

  test("returns an empty string for non-positive limits", () => {
    assert.equal(cutAtWordBoundary(characters("hello"), 0), "")
    assert.equal(cutAtWordBoundary(characters("hello"), -2), "")
  })

  test("keeps the raw prefix when a boundary would leave nothing", () => {
    assert.equal(cutAtWordBoundary(characters("   abc"), 2), "  ")
    assert.equal(cutAtWordBoundary(characters(" abc"), 1), " ")
  })

  test("works on code point arrays with astral characters", () => {
    assert.equal(cutAtWordBoundary(characters("😀😀😀"), 2), "😀😀")
    assert.equal(cutAtWordBoundary(characters("hi 😀 there"), 5), "hi 😀")
  })
})
