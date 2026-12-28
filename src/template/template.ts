import { assertValues } from "./assert-values.ts"
import { formatValue } from "./format-value.ts"
import { parseTemplate } from "./parse-template.ts"
import { resolveOptions } from "./resolve-options.ts"
import type { TemplateOptions, TemplateValues } from "./types.ts"

/**
 * Replaces `{name}` placeholders with values from `values`.
 *
 * `{{` and `}}` produce literal braces. Missing keys (absent, `null` or `undefined`) keep
 * their placeholder as-is by default; with `strict: true` an error listing every missing
 * key in first-appearance order is thrown instead.
 *
 * @param text - Template text containing `{name}` placeholders.
 * @param values - Map of placeholder names to values.
 * @param options - Strict-mode flag; defaults to non-strict.
 * @returns Text with placeholders replaced by formatted values.
 * @throws {TypeError} When `text`, `values`, `options` or a referenced value has the wrong type.
 * @throws {Error} When `strict` is enabled and one or more keys are missing.
 * @example
 * template("Hello, {name}!", { name: "world" }) // "Hello, world!"
 */
export function template(text: string, values: TemplateValues, options?: TemplateOptions): string {
  if (typeof text !== "string") {
    throw new TypeError("template: text must be a string")
  }
  assertValues(values)
  const { strict } = resolveOptions(options)
  const missing = new Set<string>()
  const parts: string[] = []
  for (const token of parseTemplate(text)) {
    if (token.kind === "text") {
      parts.push(token.value)
      continue
    }
    const value = Object.hasOwn(values, token.name) ? values[token.name] : undefined
    if (value === null || value === undefined) {
      missing.add(token.name)
      parts.push(`{${token.name}}`)
      continue
    }
    parts.push(formatValue(token.name, value))
  }
  if (strict && missing.size > 0) {
    throw new Error(`template: missing values for: ${[...missing].join(", ")}`)
  }
  return parts.join("")
}
