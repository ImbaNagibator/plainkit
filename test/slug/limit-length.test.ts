import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { limitLength } from "../../src/slug/limit-length.ts"

describe("limitLength", () => {
  test("returns the slug unchanged when it fits", () => {
    assert.equal(limitLength("hello-world", 11, "-"), "hello-world")
    assert.equal(limitLength("hello-world", Number.POSITIVE_INFINITY, "-"), "hello-world")
  })

  test("cuts back to the last separator when truncation would split a word", () => {
    assert.equal(limitLength("hello-world", 7, "-"), "hello")
    assert.equal(limitLength("hello-world", 6, "-"), "hello")
    assert.equal(limitLength("alpha_beta_gamma", 12, "_"), "alpha_beta")
  })

  test("hard cuts when no separator boundary exists in the prefix", () => {
    assert.equal(limitLength("hello-world", 5, "-"), "hello")
    assert.equal(limitLength("hello-world", 4, "-"), "hell")
    assert.equal(limitLength("slug", 1, "-"), "s")
  })

  test("handles an empty slug and an empty prefix", () => {
    assert.equal(limitLength("", 5, "-"), "")
    assert.equal(limitLength("hello", 0, "-"), "")
  })
})
