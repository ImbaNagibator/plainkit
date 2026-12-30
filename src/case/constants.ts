import type { CaseStyle } from "./types.ts"

/** Every supported case style, used for documentation and runtime validation. */
export const CASE_STYLES: readonly CaseStyle[] = ["camel", "pascal", "snake", "kebab", "constant"]

/** Word separator for each style; camel and pascal join words without one. */
export const WORD_SEPARATORS: Readonly<Record<CaseStyle, string>> = {
  camel: "",
  pascal: "",
  snake: "_",
  kebab: "-",
  constant: "_",
}
