import { hardBreak } from "./hard-break.ts"
import { resolveOptions } from "./resolve-options.ts"
import type { WrapOptions } from "./types.ts"
import { wrapWords } from "./wrap-words.ts"

/**
 * Wraps text to a maximum column width, preserving existing line breaks.
 *
 * Each input line is wrapped independently and existing blank lines are kept. With
 * `breakWords: true` (the default) wrapping happens at word boundaries, collapsing
 * whitespace; words longer than `width` are hard-broken unless `breakLongWords` is false.
 * With `breakWords: false` lines are hard-cut at `width` code points. Widths count Unicode
 * code points, so surrogate pairs are never split.
 *
 * @param text - Text to wrap; `\r\n` and `\r` line endings become `\n`.
 * @param options - Column width and word-breaking flags.
 * @returns Wrapped text with lines joined by `\n`.
 * @throws {TypeError} When `text` is not a string or an option has the wrong type.
 * @throws {RangeError} When `width` is missing or not a positive integer.
 * @example
 * wrap("one two three", { width: 7 }) // "one two\nthree"
 */
export function wrap(text: string, options: WrapOptions): string {
  if (typeof text !== "string") {
    throw new TypeError("wrap: text must be a string")
  }
  const { width, breakWords, breakLongWords } = resolveOptions(options)
  const output: string[] = []
  for (const line of text.split(/\r\n|\r|\n/)) {
    if (line.trim() === "") {
      output.push("")
    } else if (breakWords) {
      output.push(...wrapWords(line, width, breakLongWords))
    } else {
      output.push(...hardBreak(line.trim(), width))
    }
  }
  return output.join("\n")
}
