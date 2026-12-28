import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { template } from "../../src/index.ts"
import type { TemplateOptions, TemplateValues } from "../../src/index.ts"

describe("template", () => {
  test("interpolates named placeholders", () => {
    assert.equal(template("Hello, {name}!", { name: "world" }), "Hello, world!")
    assert.equal(template("{greeting}, {name}!", { greeting: "Hi", name: "Ann" }), "Hi, Ann!")
    assert.equal(template("{a}{b}", { a: "x", b: "y" }), "xy")
    assert.equal(template("{name} and {name}", { name: "A" }), "A and A")
  })

  test("returns text without placeholders unchanged", () => {
    assert.equal(template("", {}), "")
    assert.equal(template("plain text", {}), "plain text")
    assert.equal(template("plain text", { unused: "value" }), "plain text")
    assert.equal(template("Привет, мир! 😀", {}), "Привет, мир! 😀")
  })

  test("formats every supported value type", () => {
    const values: TemplateValues = {
      text: "ok",
      empty: "",
      zero: 0,
      negative: -12.5,
      nan: Number.NaN,
      yes: true,
      no: false,
      big: 9007199254740993n,
    }
    assert.equal(
      template("{text}|{empty}|{zero}|{negative}|{nan}|{yes}|{no}|{big}", values),
      "ok||0|-12.5|NaN|true|false|9007199254740993",
    )
  })

  test("supports unicode values and placeholder names", () => {
    assert.equal(template("Привет, {имя}!", { имя: "Мир" }), "Привет, Мир!")
    assert.equal(template("{emoji} {буква}", { emoji: "😀", буква: "ж" }), "😀 ж")
  })

  test("escapes literal braces with doubled braces", () => {
    assert.equal(template("{{name}}", {}), "{name}")
    assert.equal(template("{{{name}}}", { name: "Ann" }), "{Ann}")
    assert.equal(template("{{", {}), "{")
    assert.equal(template("}}", {}), "}")
    assert.equal(template("a {{ b }} c", {}), "a { b } c")
    assert.equal(template("{{{{", {}), "{{")
    assert.equal(template("}}}}", {}), "}}")
  })

  test("leaves malformed placeholders as literal text", () => {
    assert.equal(template("{", {}), "{")
    assert.equal(template("}", {}), "}")
    assert.equal(template("{}", {}), "{}")
    assert.equal(template("{ name }", {}), "{ name }")
    assert.equal(template("{1name}", {}), "{1name}")
    assert.equal(template("{first-name}", {}), "{first-name}")
    assert.equal(template("a {b", { b: "x" }), "a {b")
    assert.equal(template("{a{b}", { b: "x" }), "{ax")
    assert.equal(template("{ a } {a}", { a: "x" }), "{ a } x")
  })

  test("keeps missing placeholders in non-strict mode", () => {
    assert.equal(template("Hi {name}, {missing}!", { name: "Ann" }), "Hi Ann, {missing}!")
    assert.equal(template("{missing} {missing}", {}), "{missing} {missing}")
    assert.equal(template("{name}", { name: undefined }), "{name}")
    assert.equal(template("{name}", { name: null }), "{name}")
    assert.equal(template("{name}", { name: "" }), "")
  })

  test("only reads own properties and supports null-prototype records", () => {
    assert.equal(template("{toString} {constructor} {hasOwnProperty}", {}), "{toString} {constructor} {hasOwnProperty}")
    const values = Object.assign(Object.create(null) as Record<string, string>, { name: "Ann" })
    assert.equal(template("Hi {name} {toString}", values), "Hi Ann {toString}")
  })

  test("throws on missing keys in strict mode and lists them in order", () => {
    const options: TemplateOptions = { strict: true }
    assert.equal(template("Hi {name}!", { name: "Ann" }, options), "Hi Ann!")
    assert.equal(template("{{name}}", {}, options), "{name}")
    assert.equal(template("{ name } {1x}", {}, options), "{ name } {1x}")
    assert.throws(
      () => template("Hi {name}, {city}!", {}, options),
      { name: "Error", message: "template: missing values for: name, city" },
    )
    assert.throws(
      () => template("{b} {a} {b} {c}", { a: "1" }, options),
      { message: "template: missing values for: b, c" },
    )
  })

  test("strict mode treats null, undefined and inherited keys as missing", () => {
    const options: TemplateOptions = { strict: true }
    assert.throws(() => template("{name}", { name: undefined }, options), /missing values for: name/)
    assert.throws(() => template("{name}", { name: null }, options), /missing values for: name/)
    assert.throws(() => template("{toString}", {}, options), /missing values for: toString/)
    assert.equal(template("{name}", { name: "" }, options), "")
  })

  test("rejects non-string text and non-object values", () => {
    assert.throws(() => template(42 as unknown as string, {}), /text must be a string/)
    assert.throws(() => template(null as unknown as string, {}), TypeError)
    assert.throws(() => template("hi", null as unknown as TemplateValues), /values must be an object/)
    assert.throws(() => template("hi", [] as unknown as TemplateValues), /values must be an object/)
  })

  test("rejects invalid options and referenced value types", () => {
    assert.throws(() => template("hi", {}, null as unknown as TemplateOptions), /options must be an object/)
    assert.throws(
      () => template("hi", {}, { strict: "yes" } as unknown as TemplateOptions),
      /strict must be a boolean/,
    )
    const values = { user: { name: "Ann" } } as unknown as TemplateValues
    assert.throws(() => template("Hi {user}!", values), /value for "user" must be a string, number, boolean or bigint/)
  })
})
