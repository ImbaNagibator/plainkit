import { CYRILLIC_TRANSLITERATION, SPECIAL_LATIN_TRANSLITERATION } from "./constants.ts"

/**
 * Lowercases text and replaces Cyrillic and non-decomposing Latin letters with Latin equivalents.
 *
 * Characters outside the transliteration tables are returned unchanged.
 *
 * @param text - Text to transliterate.
 * @returns Lowercase text with mapped characters replaced.
 * @example
 * transliterate("Привет") // "privet"
 */
export function transliterate(text: string): string {
  let result = ""
  for (const character of text.toLowerCase()) {
    const latin = CYRILLIC_TRANSLITERATION[character] ?? SPECIAL_LATIN_TRANSLITERATION[character]
    result += latin ?? character
  }
  return result
}
