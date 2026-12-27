import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { slugify } from "../../src/index.ts"
import type { SlugifyOptions } from "../../src/index.ts"

describe("slugify", () => {
  test("converts a sentence to a lowercase slug", () => {
    assert.equal(slugify("Hello, World!"), "hello-world")
  })

  test("collapses whitespace and punctuation into a single separator", () => {
    assert.equal(slugify("  Hello...   World -- again  "), "hello-world-again")
  })

  test("keeps digits and treats underscores as word boundaries", () => {
    assert.equal(slugify("Version 2.0 (beta)"), "version-2-0-beta")
    assert.equal(slugify("already-a-slug"), "already-a-slug")
    assert.equal(slugify("snake_case_name"), "snake-case-name")
  })

  test("strips diacritics and normalizes decomposed characters", () => {
    assert.equal(slugify("Crème Brûlée"), "creme-brulee")
    assert.equal(slugify("Café déjà vu"), "cafe-deja-vu")
    assert.equal(slugify("Über naïve façade"), "uber-naive-facade")
    assert.equal(slugify("e\u0301tude"), "etude")
  })

  test("handles Latin letters without canonical decomposition", () => {
    assert.equal(slugify("Straße"), "strasse")
    assert.equal(slugify("Łódź"), "lodz")
  })

  test("transliterates Cyrillic text", () => {
    assert.equal(slugify("Привет, мир!"), "privet-mir")
    assert.equal(slugify("Щука и ёж"), "shchuka-i-yozh")
    assert.equal(slugify("Київ, Львів"), "kiyiv-lviv")
  })

  test("uses a custom separator", () => {
    assert.equal(slugify("Hello World", { separator: "_" }), "hello_world")
    assert.equal(slugify("Hello World", { separator: "." }), "hello.world")
    assert.equal(slugify("Hello World", { separator: "~" }), "hello~world")
  })

  test("limits length, preferring a word boundary", () => {
    assert.equal(slugify("Hello wonderful world", { maxLength: 12 }), "hello")
    assert.equal(slugify("Hello wonderful world", { maxLength: 17 }), "hello-wonderful")
    assert.equal(slugify("hello-world", { maxLength: 11 }), "hello-world")
    assert.equal(slugify("hello-world", { maxLength: 6 }), "hello")
    assert.equal(slugify("hello-world", { maxLength: 4 }), "hell")
    assert.equal(slugify("Hello World", { maxLength: 1 }), "h")
    assert.equal(slugify("alpha beta gamma", { separator: "_", maxLength: 12 }), "alpha_beta")
    assert.equal(slugify("Hello", { maxLength: 5 }), "hello")
  })

  test("returns an empty string when nothing transliterable remains", () => {
    assert.equal(slugify(""), "")
    assert.equal(slugify("!!!"), "")
    assert.equal(slugify("😀🚀"), "")
    assert.equal(slugify("東京"), "")
  })

  test("drops emoji between words and collapses the gap", () => {
    assert.equal(slugify("Hello 👋 World"), "hello-world")
  })

  test("strict mode throws on an empty result but accepts non-empty input", () => {
    assert.equal(slugify("Hello", { strict: true }), "hello")
    assert.equal(slugify("!!!", { strict: false }), "")
    assert.throws(() => slugify("!!!", { strict: true }), RangeError)
    assert.throws(() => slugify("", { strict: true }), /empty slug/)
    assert.throws(() => slugify("😀", { strict: true }), /empty slug/)
  })

  test("rejects non-string input with an actionable TypeError", () => {
    assert.throws(() => slugify(42 as unknown as string), /input must be a string/)
    assert.throws(() => slugify(null as unknown as string), TypeError)
  })

  test("rejects invalid options", () => {
    assert.throws(() => slugify("hello", null as unknown as SlugifyOptions), /options must be an object/)
    assert.throws(() => slugify("hello", { separator: "" }), /separator/)
    assert.throws(() => slugify("hello", { separator: "--" }), RangeError)
    assert.throws(() => slugify("hello", { separator: "a" }), RangeError)
    assert.throws(() => slugify("hello", { maxLength: 0 }), /maxLength/)
    assert.throws(() => slugify("hello", { maxLength: -3 }), RangeError)
    assert.throws(() => slugify("hello", { maxLength: 2.5 }), RangeError)
  })
})
