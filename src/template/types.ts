/** Primitive value types that `template` can interpolate. */
export type TemplateValue = string | number | boolean | bigint

/** Map of placeholder names to values; `null` and `undefined` mean the key is missing. */
export type TemplateValues = Readonly<Record<string, TemplateValue | null | undefined>>

/** Options controlling how `template` handles missing placeholders. */
export interface TemplateOptions {
  /** Throw an error listing missing keys instead of leaving their placeholders untouched. Defaults to `false`. */
  readonly strict?: boolean
}

/** Validated template options with defaults applied. */
export interface ResolvedTemplateOptions {
  readonly strict: boolean
}

/** A piece of a parsed template: literal text or a `{name}` placeholder. */
export type TemplateToken =
  | { readonly kind: "text"; readonly value: string }
  | { readonly kind: "placeholder"; readonly name: string }
