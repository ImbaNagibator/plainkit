import { cutAtWordBoundary } from "./cut-at-word-boundary.ts"
import { resolveOptions } from "./resolve-options.ts"
import type { TruncateOptions } from "./types.ts"

/**
 * Shortens text to at most `maxLength` Unicode code points.
 *
 * When the text does not fit, the ellipsis is appended and the remaining budget is filled
 * with text cut at a word boundary, or hard-cut when `wordBoundary` is false. The result
 * never exceeds `maxLength` code points and never splits a surrogate pair.
 *
 * @param text - Text to shorten.
 * @param options - Maximum length, ellipsis and word-boundary flag.
 * @returns The original text when it fits, otherwise a shortened string with the ellipsis.
 * @throws {TypeError} When `text` is not a string or an option has the wrong type.
 * @throws {RangeError} When `maxLength` is missing or not a non-negative integer.
 * @example
 * truncate("hello world", { maxLength: 8 }) // "hello..."
 */
export function truncate(text: string, options: TruncateOptions): string {
  if (typeof text !== "string") {
    throw new TypeError("truncate: text must be a string")
  }
  const { maxLength, ellipsis, wordBoundary } = resolveOptions(options)
  const characters = Array.from(text)
  if (characters.length <= maxLength) return text
  if (maxLength === 0) return ""
  const ellipsisCharacters = Array.from(ellipsis)
  if (ellipsisCharacters.length >= maxLength) {
    return ellipsisCharacters.slice(0, maxLength).join("")
  }
  const budget = maxLength - ellipsisCharacters.length
  const prefix = wordBoundary
    ? cutAtWordBoundary(characters, budget)
    : characters.slice(0, budget).join("")
  return `${prefix}${ellipsis}`
}
