import { transliterate } from "./transliterate.ts"

/**
 * Splits text into lowercase ASCII words, stripping diacritics and transliterating Cyrillic.
 *
 * Runs of unsupported characters separate words and are discarded.
 *
 * @param input - Text to split into words.
 * @returns Words containing only `a-z` and `0-9`, in input order.
 * @example
 * extractWords("Crème, Привет!") // ["creme", "privet"]
 */
export function extractWords(input: string): string[] {
  const normalized = transliterate(input)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
  return normalized === "" ? [] : normalized.split(" ")
}
