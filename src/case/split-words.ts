const WORD_CHAR_RE = /[\p{L}\p{N}\p{M}]/u
const UPPER_RE = /^\p{Lu}$/u
const LOWER_RE = /^\p{Ll}$/u
const DIGIT_RE = /^\p{N}$/u

function isUpper(char: string): boolean {
  return UPPER_RE.test(char)
}

function isLower(char: string): boolean {
  return LOWER_RE.test(char)
}

function isDigit(char: string): boolean {
  return DIGIT_RE.test(char)
}

function startsWord(previous: string | undefined, current: string, next: string | undefined): boolean {
  if (!isUpper(current) || previous === undefined) return false
  if (isLower(previous) || isDigit(previous)) return true
  return isUpper(previous) && next !== undefined && isLower(next)
}

function splitToken(token: string): string[] {
  const words: string[] = []
  const chars = [...token]
  let current = ""
  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index] ?? ""
    if (startsWord(chars[index - 1], char, chars[index + 1]) && current !== "") {
      words.push(current)
      current = ""
    }
    current += char
  }
  if (current !== "") words.push(current)
  return words.map((word) => word.toLowerCase())
}

/**
 * Splits an identifier into lowercase words.
 *
 * Runs of letters, digits and combining marks form a token; any other character separates tokens.
 * Within a token, camel-case transitions, acronym boundaries (`HTTPServer` -> `http`, `server`)
 * and uppercase letters after digits start a new word. Digits stay attached to the preceding
 * word, so `base64Encode` yields `base64`, `encode`.
 *
 * @param input - Identifier or free-form text to split.
 * @returns Lowercase words in input order; empty when no letters or digits remain.
 * @throws {TypeError} When `input` is not a string.
 * @example
 * splitWords("parseHTML5Document") // ["parse", "html5", "document"]
 */
export function splitWords(input: string): string[] {
  if (typeof input !== "string") {
    throw new TypeError("case: input must be a string")
  }
  const words: string[] = []
  let token = ""
  for (const char of input) {
    if (WORD_CHAR_RE.test(char)) {
      token += char
    } else if (token !== "") {
      words.push(...splitToken(token))
      token = ""
    }
  }
  if (token !== "") words.push(...splitToken(token))
  return words
}
