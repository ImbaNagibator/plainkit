import { capitalizeWord } from "./capitalize-word.ts"
import { WORD_SEPARATORS } from "./constants.ts"
import type { CaseStyle } from "./types.ts"

/**
 * Joins lowercase words into the requested case style.
 *
 * `camel` lowercases the first word and capitalizes the rest, `pascal` capitalizes every word,
 * `snake` and `kebab` join with `_` and `-`, and `constant` joins with `_` in uppercase.
 *
 * @param words - Lowercase words in order.
 * @param style - Target case style.
 * @returns Words formatted in the requested style; an empty list yields an empty string.
 * @example
 * joinWords(["http", "server"], "camel") // "httpServer"
 * joinWords(["http", "server"], "snake") // "http_server"
 */
export function joinWords(words: readonly string[], style: CaseStyle): string {
  if (style === "camel") {
    return words.map((word, index) => (index === 0 ? word : capitalizeWord(word))).join("")
  }
  if (style === "pascal") {
    return words.map((word) => capitalizeWord(word)).join("")
  }
  const separator = WORD_SEPARATORS[style]
  if (style === "constant") {
    return words.map((word) => word.toUpperCase()).join(separator)
  }
  return words.join(separator)
}
