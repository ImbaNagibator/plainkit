/**
 * Uppercases the first code point of a word.
 *
 * Surrogate pairs are treated as single characters, so emoji and astral letters are not split.
 * The rest of the word is returned unchanged.
 *
 * @param word - Word to capitalize; an empty string is returned unchanged.
 * @returns Word with its first character uppercased and the rest untouched.
 * @example
 * capitalizeWord("server") // "Server"
 * capitalizeWord("2fa") // "2fa"
 */
export function capitalizeWord(word: string): string {
  const [first, ...rest] = word
  if (first === undefined) return ""
  return `${first.toUpperCase()}${rest.join("")}`
}
