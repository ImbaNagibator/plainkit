import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { convertCase } from "../../src/index.ts"
import type { CaseStyle } from "../../src/index.ts"
import { CASE_STYLES } from "../../src/case/constants.ts"

const allStyles: Record<CaseStyle, string> = {
  camel: "httpServerResponse",
  pascal: "HttpServerResponse",
  snake: "http_server_response",
  kebab: "http-server-response",
  constant: "HTTP_SERVER_RESPONSE",
}

describe("convertCase", () => {
  test("lists every supported case style", () => {
    assert.deepEqual(CASE_STYLES, ["camel", "pascal", "snake", "kebab", "constant"])
  })

  test("converts an acronym input to every supported style", () => {
    for (const style of CASE_STYLES) {
      assert.equal(convertCase("HTTPServerResponse", style), allStyles[style], style)
    }
  })

  test("normalizes mixed separators and surrounding whitespace", () => {
    const input = "  foo_bar-baz.qux  "
    assert.equal(convertCase(input, "camel"), "fooBarBazQux")
    assert.equal(convertCase(input, "pascal"), "FooBarBazQux")
    assert.equal(convertCase(input, "snake"), "foo_bar_baz_qux")
    assert.equal(convertCase(input, "kebab"), "foo-bar-baz-qux")
    assert.equal(convertCase(input, "constant"), "FOO_BAR_BAZ_QUX")
  })

  test("handles acronyms in the middle and end of an identifier", () => {
    assert.equal(convertCase("parseHTML", "camel"), "parseHtml")
    assert.equal(convertCase("parseHTML", "snake"), "parse_html")
    assert.equal(convertCase("userID", "kebab"), "user-id")
    assert.equal(convertCase("XMLHttpRequest", "camel"), "xmlHttpRequest")
    assert.equal(convertCase("XMLHttpRequest", "pascal"), "XmlHttpRequest")
    assert.equal(convertCase("XMLHttpRequest", "snake"), "xml_http_request")
  })

  test("handles digits and acronyms mixed with digits", () => {
    assert.equal(convertCase("v2Api", "snake"), "v2_api")
    assert.equal(convertCase("v2Api", "constant"), "V2_API")
    assert.equal(convertCase("user2FA", "camel"), "user2Fa")
    assert.equal(convertCase("user2FA", "pascal"), "User2Fa")
    assert.equal(convertCase("parseHTML5Document", "camel"), "parseHtml5Document")
    assert.equal(convertCase("parseHTML5Document", "snake"), "parse_html5_document")
    assert.equal(convertCase("base64Encode", "constant"), "BASE64_ENCODE")
  })

  test("converts single words and identifier-like inputs", () => {
    assert.equal(convertCase("Server", "camel"), "server")
    assert.equal(convertCase("server", "pascal"), "Server")
    assert.equal(convertCase("SERVER", "snake"), "server")
    assert.equal(convertCase("server", "kebab"), "server")
    assert.equal(convertCase("server", "constant"), "SERVER")
    assert.equal(convertCase("fooBarBaz", "camel"), "fooBarBaz")
  })

  test("returns an empty string when there are no words", () => {
    assert.equal(convertCase("", "camel"), "")
    assert.equal(convertCase("", "pascal"), "")
    assert.equal(convertCase("", "snake"), "")
    assert.equal(convertCase("", "kebab"), "")
    assert.equal(convertCase("", "constant"), "")
    assert.equal(convertCase("--- ___", "snake"), "")
  })

  test("handles unicode and Cyrillic identifiers", () => {
    assert.equal(convertCase("приветМир", "camel"), "приветМир")
    assert.equal(convertCase("приветМир", "pascal"), "ПриветМир")
    assert.equal(convertCase("приветМир", "snake"), "привет_мир")
    assert.equal(convertCase("Привет, мир!", "kebab"), "привет-мир")
    assert.equal(convertCase("Привет, мир!", "constant"), "ПРИВЕТ_МИР")
  })

  test("is idempotent for every style on non-empty words", () => {
    for (const style of CASE_STYLES) {
      const once = convertCase("HTTPServer2Response", style)
      assert.equal(convertCase(once, style), once, style)
    }
  })

  test("rejects non-string input", () => {
    for (const invalid of [null, undefined, 42, [], {}]) {
      assert.throws(() => convertCase(invalid as unknown as string, "camel"), /input must be a string/)
      assert.throws(() => convertCase(invalid as unknown as string, "camel"), TypeError)
    }
  })

  test("rejects unsupported or non-string styles", () => {
    assert.throws(() => convertCase("foo", "title" as unknown as CaseStyle), /style must be one of/)
    assert.throws(() => convertCase("foo", "" as unknown as CaseStyle), TypeError)
    assert.throws(() => convertCase("foo", null as unknown as CaseStyle), TypeError)
    assert.throws(() => convertCase("foo", 1 as unknown as CaseStyle), TypeError)
  })

  test("reports every supported style in the error message", () => {
    assert.throws(
      () => convertCase("foo", "title" as unknown as CaseStyle),
      /camel, pascal, snake, kebab, constant/,
    )
  })
})
