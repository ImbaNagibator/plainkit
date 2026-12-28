import { PLACEHOLDER_NAME } from "./constants.ts"
import type { TemplateToken } from "./types.ts"

interface PlaceholderMatch {
  readonly name: string
  readonly end: number
}

function matchPlaceholder(text: string, start: number): PlaceholderMatch | null {
  const end = text.indexOf("}", start + 1)
  if (end === -1) return null
  const name = text.slice(start + 1, end)
  return PLACEHOLDER_NAME.test(name) ? { name, end } : null
}

function pushText(tokens: TemplateToken[], literal: string): void {
  if (literal !== "") tokens.push({ kind: "text", value: literal })
}

/**
 * Splits template text into literal text and `{name}` placeholder tokens.
 *
 * `{{` and `}}` collapse into literal braces. A `{` that does not open a valid placeholder
 * (empty, malformed name or unclosed) is kept as literal text and scanning continues.
 *
 * @param text - Template text to parse.
 * @returns Tokens in source order, with adjacent literal text merged.
 * @example
 * parseTemplate("Hi {name}!")
 * // [{ kind: "text", value: "Hi " }, { kind: "placeholder", name: "name" }, { kind: "text", value: "!" }]
 */
export function parseTemplate(text: string): TemplateToken[] {
  const tokens: TemplateToken[] = []
  let literal = ""
  let index = 0
  while (index < text.length) {
    if (text.startsWith("{{", index) || text.startsWith("}}", index)) {
      literal += text.charAt(index)
      index += 2
      continue
    }
    const placeholder = text.charAt(index) === "{" ? matchPlaceholder(text, index) : null
    if (placeholder === null) {
      literal += text.charAt(index)
      index += 1
      continue
    }
    pushText(tokens, literal)
    literal = ""
    tokens.push({ kind: "placeholder", name: placeholder.name })
    index = placeholder.end + 1
  }
  pushText(tokens, literal)
  return tokens
}
