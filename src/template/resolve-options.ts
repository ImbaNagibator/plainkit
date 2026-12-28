import type { ResolvedTemplateOptions, TemplateOptions } from "./types.ts"

/**
 * Validates template options and applies defaults.
 *
 * @param options - Options supplied by the caller; omitted means defaults.
 * @returns Options with a validated strict flag.
 * @throws {TypeError} When `options` is not an object or `strict` is not a boolean.
 * @example
 * resolveOptions() // { strict: false }
 */
export function resolveOptions(options?: TemplateOptions): ResolvedTemplateOptions {
  const resolved = options === undefined ? {} : options
  if (typeof resolved !== "object" || resolved === null || Array.isArray(resolved)) {
    throw new TypeError("template: options must be an object")
  }
  const strict = resolved.strict === undefined ? false : resolved.strict
  if (typeof strict !== "boolean") {
    throw new TypeError("template: strict must be a boolean")
  }
  return { strict }
}
