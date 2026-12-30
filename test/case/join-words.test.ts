import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { WORD_SEPARATORS } from "../../src/case/constants.ts"
import { joinWords } from "../../src/case/join-words.ts"
import type { CaseStyle } from "../../src/case/types.ts"

describe("joinWords", () => {
  test("exposes one separator per style", () => {
    assert.deepEqual(WORD_SEPARATORS, {
      camel: "",
      pascal: "",
      snake: "_",
      kebab: "-",
      constant: "_",
    })
  })

  test("joins words in camelCase", () => {
    assert.equal(joinWords(["http", "server"], "camel"), "httpServer")
    assert.equal(joinWords(["http", "server", "response"], "camel"), "httpServerResponse")
    assert.equal(joinWords(["server"], "camel"), "server")
    assert.equal(joinWords([], "camel"), "")
  })

  test("joins words in PascalCase", () => {
    assert.equal(joinWords(["http", "server"], "pascal"), "HttpServer")
    assert.equal(joinWords(["server"], "pascal"), "Server")
    assert.equal(joinWords([], "pascal"), "")
  })

  test("joins words in snake_case and kebab-case", () => {
    assert.equal(joinWords(["http", "server"], "snake"), "http_server")
    assert.equal(joinWords(["http", "server"], "kebab"), "http-server")
    assert.equal(joinWords(["single"], "snake"), "single")
    assert.equal(joinWords([], "kebab"), "")
  })

  test("joins words in CONSTANT_CASE", () => {
    assert.equal(joinWords(["http", "server"], "constant"), "HTTP_SERVER")
    assert.equal(joinWords(["single"], "constant"), "SINGLE")
    assert.equal(joinWords([], "constant"), "")
  })

  test("keeps digits in place across every style", () => {
    const words = ["version2", "update"]
    const expected: Record<CaseStyle, string> = {
      camel: "version2Update",
      pascal: "Version2Update",
      snake: "version2_update",
      kebab: "version2-update",
      constant: "VERSION2_UPDATE",
    }
    for (const style of Object.keys(expected) as CaseStyle[]) {
      assert.equal(joinWords(words, style), expected[style], style)
    }
  })

  test("capitalizes every word for PascalCase and the tail words for camelCase", () => {
    assert.equal(joinWords(["xml", "http"], "pascal"), "XmlHttp")
    assert.equal(joinWords(["a", "b"], "camel"), "aB")
  })
})
