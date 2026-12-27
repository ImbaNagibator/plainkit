import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { CYRILLIC_TRANSLITERATION, SPECIAL_LATIN_TRANSLITERATION } from "../../src/slug/constants.ts"
import { transliterate } from "../../src/slug/transliterate.ts"

describe("transliterate", () => {
  test("lowercases and transliterates Cyrillic words", () => {
    assert.equal(transliterate("Привет"), "privet")
    assert.equal(transliterate("ЩУКА и ЁЖ"), "shchuka i yozh")
    assert.equal(transliterate("Київ, Львів, Мінск"), "kiyiv, lviv, minsk")
  })

  test("maps every Cyrillic table entry", () => {
    for (const [character, latin] of Object.entries(CYRILLIC_TRANSLITERATION)) {
      assert.equal(transliterate(character), latin)
    }
  })

  test("lowercases and maps non-decomposing Latin letters", () => {
    assert.equal(transliterate("Straße"), "strasse")
    assert.equal(transliterate("Æsir Øresund Đorđe Þór"), "aesir oresund dorde thór")
  })

  test("maps every special Latin table entry", () => {
    for (const [character, latin] of Object.entries(SPECIAL_LATIN_TRANSLITERATION)) {
      assert.equal(transliterate(character), latin)
    }
  })

  test("keeps all table keys lowercase", () => {
    const keys = [...Object.keys(CYRILLIC_TRANSLITERATION), ...Object.keys(SPECIAL_LATIN_TRANSLITERATION)]
    assert.ok(keys.every((key) => key === key.toLowerCase()))
  })

  test("leaves unmapped characters unchanged and preserves code points", () => {
    assert.equal(transliterate("héllo 123!"), "héllo 123!")
    assert.equal(transliterate("😀"), "😀")
    assert.equal(transliterate(""), "")
  })
})
