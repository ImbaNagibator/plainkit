import { CASE_STYLES } from "./constants.ts"
import { joinWords } from "./join-words.ts"
import { splitWords } from "./split-words.ts"
import type { CaseStyle } from "./types.ts"

function isCaseStyle(value: unknown): value is CaseStyle {
  return CASE_STYLES.some((style) => style === value)
}

/**
 * Converts an identifier or phrase to a target case style.
 *
 * Input is split into words on separators, camel-case transitions, acronym boundaries and
 * uppercase letters after digits. Acronyms are normalized to ordinary words, so `HTTPServer`
 * becomes `httpServer` in camel case and `http_server` in snake case. Digits stay attached to
 * the word before them (`base64Encode` -> `base64_encode`). An input with no letters or digits
 * produces an empty string.
 *
 * @param input - Identifier or free-form text to convert.
 * @param style - Target case style: `"camel"`, `"pascal"`, `"snake"`, `"kebab"` or `"constant"`.
 * @returns The converted text.
 * @throws {TypeError} When `input` is not a string or `style` is not a supported case style.
 * @example
 * convertCase("HTTPServer", "camel") // "httpServer"
 * convertCase("HTTPServer", "snake") // "http_server"
 * convertCase("parse HTML5 document", "constant") // "PARSE_HTML5_DOCUMENT"
 */
export function convertCase(input: string, style: CaseStyle): string {
  if (typeof input !== "string") {
    throw new TypeError("case: input must be a string")
  }
  if (!isCaseStyle(style)) {
    throw new TypeError(`case: style must be one of ${CASE_STYLES.join(", ")}`)
  }
  return joinWords(splitWords(input), style)
}
