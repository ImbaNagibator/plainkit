import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { truncate } from "../../src/index.ts"
import type { TruncateOptions } from "../../src/index.ts"

describe("truncate", () => {
  test("returns text that fits in maxLength unchanged", () => {
    assert.equal(truncate("hello", { maxLength: 5 }), "hello")
    assert.equal(truncate("hello", { maxLength: 20 }), "hello")
    assert.equal(truncate("", { maxLength: 0 }), "")
    assert.equal(truncate("Привет", { maxLength: 6 }), "Привет")
    assert.equal(truncate("😀😀", { maxLength: 2 }), "😀😀")
  })

  test("truncates with the default ellipsis without exceeding maxLength", () => {
    assert.equal(truncate("hello world", { maxLength: 8 }), "hello...")
    assert.equal(truncate("hello world", { maxLength: 9 }), "hello...")
    assert.equal(truncate("The quick brown fox", { maxLength: 12 }), "The quick...")
    assert.equal(truncate("The quick brown fox", { maxLength: 14 }), "The quick...")
  })

  test("hard-cuts when the first word does not fit", () => {
    assert.equal(truncate("hello world", { maxLength: 6 }), "hel...")
    assert.equal(truncate("supercalifragilistic", { maxLength: 8 }), "super...")
    assert.equal(truncate("Hello", { maxLength: 4 }), "H...")
  })

  test("can disable word boundaries", () => {
    assert.equal(truncate("The quick brown fox", { maxLength: 11, wordBoundary: false }), "The quic...")
    assert.equal(truncate("The quick brown fox", { maxLength: 11 }), "The...")
    assert.equal(truncate("hello world", { maxLength: 8, wordBoundary: false }), "hello...")
  })

  test("supports a custom ellipsis", () => {
    assert.equal(truncate("hello world", { maxLength: 8, ellipsis: "…" }), "hello…")
    assert.equal(truncate("hello world", { maxLength: 10, ellipsis: ">> " }), "hello>> ")
    assert.equal(truncate("Привет мир", { maxLength: 9 }), "Привет...")
  })

  test("supports an empty ellipsis", () => {
    assert.equal(truncate("hello world", { maxLength: 5, ellipsis: "" }), "hello")
    assert.equal(truncate("hello world", { maxLength: 8, ellipsis: "" }), "hello")
    assert.equal(truncate("hello world", { maxLength: 8, ellipsis: "", wordBoundary: false }), "hello wo")
  })

  test("never exceeds maxLength when the ellipsis does not fit", () => {
    assert.equal(truncate("hello", { maxLength: 0 }), "")
    assert.equal(truncate("hello", { maxLength: 1 }), ".")
    assert.equal(truncate("hello", { maxLength: 2 }), "..")
    assert.equal(truncate("hello", { maxLength: 3 }), "...")
    assert.equal(truncate("hello", { maxLength: 2, ellipsis: "…" }), "h…")
    assert.equal(truncate("hello", { maxLength: 1, ellipsis: "😀" }), "😀")
  })

  test("never cuts a surrogate pair", () => {
    assert.equal(truncate("😀😀😀😀", { maxLength: 3, ellipsis: "" }), "😀😀😀")
    assert.equal(truncate("😀😀😀😀😀", { maxLength: 4 }), "😀...")
    assert.equal(truncate("😀😀😀", { maxLength: 2, ellipsis: "x" }), "😀x")
    assert.equal(truncate("hi 😀😀", { maxLength: 4, ellipsis: "", wordBoundary: false }), "hi 😀")
    assert.equal(truncate("hello", { maxLength: 1, ellipsis: "😀😀" }), "😀")
  })

  test("handles emoji and Cyrillic around word boundaries", () => {
    assert.equal(truncate("hi 😀 there", { maxLength: 8 }), "hi 😀...")
    assert.equal(truncate("привет мир", { maxLength: 9 }), "привет...")
    assert.equal(truncate("hello   world", { maxLength: 8 }), "hello...")
    assert.equal(truncate("hello world again", { maxLength: 14 }), "hello world...")
  })

  test("rejects non-string text with an actionable TypeError", () => {
    assert.throws(() => truncate(42 as unknown as string, { maxLength: 5 }), /text must be a string/)
    assert.throws(() => truncate(null as unknown as string, { maxLength: 5 }), TypeError)
  })

  test("rejects invalid options", () => {
    assert.throws(() => truncate("hello", undefined as unknown as TruncateOptions), /options must be an object/)
    assert.throws(() => truncate("hello", null as unknown as TruncateOptions), TypeError)
    assert.throws(() => truncate("hello", { maxLength: -1 }), /maxLength/)
    assert.throws(() => truncate("hello", { maxLength: 2.5 }), RangeError)
    assert.throws(() => truncate("hello", { maxLength: "5" as unknown as number }), RangeError)
    assert.throws(() => truncate("hello", { maxLength: 5, ellipsis: 1 as unknown as string }), /ellipsis/)
    assert.throws(() => truncate("hello", { maxLength: 5, wordBoundary: "no" as unknown as boolean }), /wordBoundary/)
  })
})
