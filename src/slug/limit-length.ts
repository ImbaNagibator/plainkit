/**
 * Truncates a slug to `maxLength`, preferring a word boundary.
 *
 * When the prefix contains the separator, the slug is cut just before its last
 * occurrence; otherwise the prefix is hard-cut to the limit.
 *
 * @param slug - Slug to limit.
 * @param maxLength - Maximum length in UTF-16 code units; use `Infinity` for no limit.
 * @param separator - Single-character separator between words.
 * @returns The slug unchanged when it fits, otherwise a prefix of at most `maxLength` characters.
 * @example
 * limitLength("hello-world", 8, "-") // "hello"
 */
export function limitLength(slug: string, maxLength: number, separator: string): string {
  if (slug.length <= maxLength) return slug
  const prefix = slug.slice(0, maxLength)
  const boundary = prefix.lastIndexOf(separator)
  return boundary > 0 ? prefix.slice(0, boundary) : prefix
}
