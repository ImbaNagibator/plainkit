import type { TemplateValues } from "./types.ts"

/**
 * Validates that template values are a record object.
 *
 * @param values - Values supplied by the caller.
 * @throws {TypeError} When `values` is not a non-null, non-array object.
 * @example
 * assertValues({ name: "Ann" })
 */
export function assertValues(values: TemplateValues): void {
  if (typeof values !== "object" || values === null || Array.isArray(values)) {
    throw new TypeError("template: values must be an object")
  }
}
