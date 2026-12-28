import type { TemplateValue } from "./types.ts"

/**
 * Formats a present placeholder value as text.
 *
 * @param name - Placeholder name, used in error messages.
 * @param value - String, number, boolean or bigint to format.
 * @returns The value converted to a string.
 * @throws {TypeError} When `value` is not a supported primitive.
 * @example
 * formatValue("count", 3) // "3"
 */
export function formatValue(name: string, value: TemplateValue): string {
  switch (typeof value) {
    case "string":
      return value
    case "number":
    case "boolean":
    case "bigint":
      return String(value)
    default:
      throw new TypeError(`template: value for "${name}" must be a string, number, boolean or bigint`)
  }
}
