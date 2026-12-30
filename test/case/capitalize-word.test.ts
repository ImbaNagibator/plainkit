import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { capitalizeWord } from "../../src/case/capitalize-word.ts"

describe("capitalizeWord", () => {
  test("uppercases the first character of a lowercase word", () => {
    assert.equal(capitalizeWord("server"), "Server")
    assert.equal(capitalizeWord("a"), "A")
    assert.equal(capitalizeWord("html5"), "Html5")
  })

  test("leaves the rest of the word unchanged", () => {
    assert.equal(capitalizeWord("hTTPServer"), "HTTPServer")
    assert.equal(capitalizeWord("already"), "Already")
  })

  test("returns an empty string for empty input", () => {
    assert.equal(capitalizeWord(""), "")
  })

  test("leaves digit-leading words unchanged", () => {
    assert.equal(capitalizeWord("2fa"), "2fa")
    assert.equal(capitalizeWord("64bit"), "64bit")
  })

  test("handles Cyrillic and surrogate pairs", () => {
    assert.equal(capitalizeWord("привет"), "Привет")
    assert.equal(capitalizeWord("𐐨ab"), "𐐀ab")
    assert.equal(capitalizeWord("😀cat"), "😀cat")
  })
})
