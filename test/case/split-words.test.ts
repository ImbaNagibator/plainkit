import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { splitWords } from "../../src/case/split-words.ts"

describe("splitWords", () => {
  test("splits camelCase and PascalCase into lowercase words", () => {
    assert.deepEqual(splitWords("camelCase"), ["camel", "case"])
    assert.deepEqual(splitWords("PascalCase"), ["pascal", "case"])
    assert.deepEqual(splitWords("already"), ["already"])
    assert.deepEqual(splitWords("Server"), ["server"])
  })

  test("splits on separators and discards empty runs", () => {
    assert.deepEqual(splitWords("snake_case"), ["snake", "case"])
    assert.deepEqual(splitWords("kebab-case"), ["kebab", "case"])
    assert.deepEqual(splitWords("CONSTANT_CASE"), ["constant", "case"])
    assert.deepEqual(splitWords("  hello   world  "), ["hello", "world"])
    assert.deepEqual(splitWords("foo.bar/baz:qux"), ["foo", "bar", "baz", "qux"])
  })

  test("handles acronyms at the start, middle and end", () => {
    assert.deepEqual(splitWords("HTTPServer"), ["http", "server"])
    assert.deepEqual(splitWords("parseHTML"), ["parse", "html"])
    assert.deepEqual(splitWords("userID"), ["user", "id"])
    assert.deepEqual(splitWords("XMLHttpRequest"), ["xml", "http", "request"])
    assert.deepEqual(splitWords("API"), ["api"])
  })

  test("keeps digits attached to the preceding word", () => {
    assert.deepEqual(splitWords("v2Api"), ["v2", "api"])
    assert.deepEqual(splitWords("version2Update"), ["version2", "update"])
    assert.deepEqual(splitWords("user2FA"), ["user2", "fa"])
    assert.deepEqual(splitWords("HTTP2Server"), ["http2", "server"])
    assert.deepEqual(splitWords("foo2bar"), ["foo2bar"])
    assert.deepEqual(splitWords("base64Encode"), ["base64", "encode"])
    assert.deepEqual(splitWords("2faEnabled"), ["2fa", "enabled"])
  })

  test("splits acronyms followed by digits and another word", () => {
    assert.deepEqual(splitWords("parseHTML5Document"), ["parse", "html5", "document"])
  })

  test("handles unicode and Cyrillic letters", () => {
    assert.deepEqual(splitWords("приветМир"), ["привет", "мир"])
    assert.deepEqual(splitWords("Привет, мир!"), ["привет", "мир"])
    assert.deepEqual(splitWords("АПИСервер"), ["апи", "сервер"])
  })

  test("returns an empty array when there are no words", () => {
    assert.deepEqual(splitWords(""), [])
    assert.deepEqual(splitWords("_- . "), [])
    assert.deepEqual(splitWords("---"), [])
  })

  test("is deterministic across repeated calls", () => {
    assert.deepEqual(splitWords("XMLHttpRequest2"), ["xml", "http", "request2"])
    assert.deepEqual(splitWords("XMLHttpRequest2"), ["xml", "http", "request2"])
  })

  test("rejects non-string input", () => {
    for (const invalid of [null, undefined, 42, [], {}]) {
      assert.throws(() => splitWords(invalid as unknown as string), /input must be a string/)
      assert.throws(() => splitWords(invalid as unknown as string), TypeError)
    }
  })
})
