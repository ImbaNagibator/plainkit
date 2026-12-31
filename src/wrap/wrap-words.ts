import { hardBreak } from "./hard-break.ts"

/**
 * Wraps one logical line at word boundaries into lines of at most `width` code points.
 *
 * Runs of whitespace collapse to a single space. Words longer than `width` are hard-broken
 * when `breakLongWords` is true, otherwise kept intact on their own overflowing line.
 *
 * @param paragraph - Single line of text without newlines.
 * @param width - Positive integer maximum line length in code points.
 * @param breakLongWords - Whether to hard-break words longer than `width`.
 * @returns Non-empty array of lines; blank input yields `[""]`.
 * @example
 * wrapWords("one two three", 7, true) // ["one two", "three"]
 */
export function wrapWords(paragraph: string, width: number, breakLongWords: boolean): string[] {
  const lines: string[] = []
  let current = ""
  for (const word of paragraph.split(/\s+/).filter((part) => part !== "")) {
    if (Array.from(word).length > width) {
      if (current !== "") lines.push(current)
      const chunks = breakLongWords ? hardBreak(word, width) : [word]
      current = chunks.pop() ?? ""
      lines.push(...chunks)
      continue
    }
    const candidate = current === "" ? word : `${current} ${word}`
    if (Array.from(candidate).length <= width) {
      current = candidate
    } else {
      lines.push(current)
      current = word
    }
  }
  if (current !== "") lines.push(current)
  return lines.length === 0 ? [""] : lines
}
