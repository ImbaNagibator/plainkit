/**
 * Cuts a code point sequence to `limit` code points, preferring a word boundary.
 *
 * When the cut falls inside a word, the prefix is shortened to the word before it.
 * Whitespace next to the cut is never included in the result, and a missing boundary
 * or a boundary that would leave nothing falls back to a hard cut at `limit`.
 *
 * @param characters - Text split into Unicode code points.
 * @param limit - Maximum number of code points to keep; values <= 0 yield `""`.
 * @returns A prefix of at most `limit` code points, trimmed when cut at a boundary.
 * @example
 * cutAtWordBoundary(Array.from("hello world"), 8) // "hello"
 */
export function cutAtWordBoundary(characters: readonly string[], limit: number): string {
  if (limit <= 0) return ""
  const prefix = characters.slice(0, limit)
  const next = characters[limit]
  if (next === undefined) return prefix.join("")
  if (/\s/.test(next)) {
    const complete = prefix.join("").trimEnd()
    return complete === "" ? prefix.join("") : complete
  }
  for (let index = prefix.length - 1; index > 0; index--) {
    if (!/\s/.test(prefix[index] ?? "")) continue
    const candidate = prefix.slice(0, index).join("").trimEnd()
    if (candidate !== "") return candidate
  }
  return prefix.join("")
}
