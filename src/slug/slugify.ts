import { extractWords } from "./extract-words.ts"
import { limitLength } from "./limit-length.ts"
import { resolveOptions } from "./resolve-options.ts"
import type { SlugifyOptions } from "./types.ts"

/**
 * Converts text into a lowercase, URL-safe slug.
 *
 * Diacritics are stripped, Cyrillic is transliterated to Latin, and every run of
 * unsupported characters becomes a single separator. The result contains only
 * `a-z`, `0-9` and the configured separator.
 *
 * @param input - Text to convert.
 * @param options - Separator, maximum length and strict mode.
 * @returns The URL-safe slug, or an empty string when no supported characters remain.
 * @throws {TypeError} When `input` is not a string or an option has the wrong type.
 * @throws {RangeError} When an option is invalid, or `strict` is true and the slug is empty.
 * @example
 * slugify("Привет, мир!") // "privet-mir"
 */
export function slugify(input: string, options: SlugifyOptions = {}): string {
  if (typeof input !== "string") {
    throw new TypeError("slugify: input must be a string")
  }
  const { separator, maxLength, strict } = resolveOptions(options)
  const slug = limitLength(extractWords(input).join(separator), maxLength, separator)
  if (slug === "" && strict) {
    throw new RangeError("slugify: input produced an empty slug in strict mode")
  }
  return slug
}
