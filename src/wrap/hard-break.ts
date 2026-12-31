/**
 * Splits text into chunks of at most `width` Unicode code points.
 *
 * @param text - Text to split; an empty string yields no chunks.
 * @param width - Positive integer maximum chunk length in code points.
 * @returns Chunks in order, never splitting a surrogate pair.
 * @example
 * hardBreak("abcdefg", 3) // ["abc", "def", "g"]
 */
export function hardBreak(text: string, width: number): string[] {
  const characters = Array.from(text)
  const chunks: string[] = []
  for (let index = 0; index < characters.length; index += width) {
    chunks.push(characters.slice(index, index + width).join(""))
  }
  return chunks
}
