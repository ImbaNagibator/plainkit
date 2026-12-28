import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { PLACEHOLDER_NAME } from "../../src/template/constants.ts"
import { parseTemplate } from "../../src/template/parse-template.ts"

describe("parseTemplate", () => {
  test("returns an empty list for empty text and one text token for plain text", () => {
    assert.deepEqual(parseTemplate(""), [])
    assert.deepEqual(parseTemplate("plain text"), [{ kind: "text", value: "plain text" }])
  })

  test("splits text and placeholders into tokens", () => {
    assert.deepEqual(parseTemplate("Hi {name}!"), [
      { kind: "text", value: "Hi " },
      { kind: "placeholder", name: "name" },
      { kind: "text", value: "!" },
    ])
    assert.deepEqual(parseTemplate("{a}{b}"), [
      { kind: "placeholder", name: "a" },
      { kind: "placeholder", name: "b" },
    ])
  })

  test("keeps repeated placeholders and surrounding text in order", () => {
    assert.deepEqual(parseTemplate("{a} - {a}"), [
      { kind: "placeholder", name: "a" },
      { kind: "text", value: " - " },
      { kind: "placeholder", name: "a" },
    ])
  })

  test("turns doubled braces into literal brace tokens", () => {
    assert.deepEqual(parseTemplate("{{name}}"), [{ kind: "text", value: "{name}" }])
    assert.deepEqual(parseTemplate("{{"), [{ kind: "text", value: "{" }])
    assert.deepEqual(parseTemplate("}}"), [{ kind: "text", value: "}" }])
    assert.deepEqual(parseTemplate("{{{{"), [{ kind: "text", value: "{{" }])
    assert.deepEqual(parseTemplate("{{x}}"), [{ kind: "text", value: "{x}" }])
  })

  test("parses placeholders next to escaped braces", () => {
    assert.deepEqual(parseTemplate("{{{name}}}"), [
      { kind: "text", value: "{" },
      { kind: "placeholder", name: "name" },
      { kind: "text", value: "}" },
    ])
    assert.deepEqual(parseTemplate("{{ {name} }}"), [
      { kind: "text", value: "{ " },
      { kind: "placeholder", name: "name" },
      { kind: "text", value: " }" },
    ])
  })

  test("keeps malformed placeholders as literal text", () => {
    assert.deepEqual(parseTemplate("{}"), [{ kind: "text", value: "{}" }])
    assert.deepEqual(parseTemplate("{ name }"), [{ kind: "text", value: "{ name }" }])
    assert.deepEqual(parseTemplate("{1name}"), [{ kind: "text", value: "{1name}" }])
    assert.deepEqual(parseTemplate("{a-b}"), [{ kind: "text", value: "{a-b}" }])
    assert.deepEqual(parseTemplate("{"), [{ kind: "text", value: "{" }])
    assert.deepEqual(parseTemplate("}"), [{ kind: "text", value: "}" }])
    assert.deepEqual(parseTemplate("a {b"), [{ kind: "text", value: "a {b" }])
  })

  test("continues scanning after a malformed opening brace", () => {
    assert.deepEqual(parseTemplate("{a{b}"), [
      { kind: "text", value: "{a" },
      { kind: "placeholder", name: "b" },
    ])
    assert.deepEqual(parseTemplate("{ a } {a}"), [
      { kind: "text", value: "{ a } " },
      { kind: "placeholder", name: "a" },
    ])
  })

  test("accepts unicode names and underscores but not leading digits", () => {
    assert.deepEqual(parseTemplate("Привет, {имя}!"), [
      { kind: "text", value: "Привет, " },
      { kind: "placeholder", name: "имя" },
      { kind: "text", value: "!" },
    ])
    assert.deepEqual(parseTemplate("{_a1}"), [{ kind: "placeholder", name: "_a1" }])
    assert.deepEqual(parseTemplate("{é}"), [{ kind: "placeholder", name: "é" }])
    assert.deepEqual(parseTemplate("{1a}"), [{ kind: "text", value: "{1a}" }])
  })

  test("PLACEHOLDER_NAME matches identifiers in any script", () => {
    assert.equal(PLACEHOLDER_NAME.test("name"), true)
    assert.equal(PLACEHOLDER_NAME.test("_x1"), true)
    assert.equal(PLACEHOLDER_NAME.test("имя"), true)
    assert.equal(PLACEHOLDER_NAME.test("é2"), true)
    assert.equal(PLACEHOLDER_NAME.test(""), false)
    assert.equal(PLACEHOLDER_NAME.test("1name"), false)
    assert.equal(PLACEHOLDER_NAME.test("with-dash"), false)
    assert.equal(PLACEHOLDER_NAME.test("with space"), false)
    assert.equal(PLACEHOLDER_NAME.test("{a}"), false)
  })
})
