import { resolveDurationUnit } from "./resolve-duration-unit.ts"
import { resolveParseOptions } from "./resolve-parse-options.ts"
import type { ParseDurationOptions } from "./types.ts"
import { unitMilliseconds } from "./unit-milliseconds.ts"

const BARE_NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/
const COMPONENT_PATTERN = /(\d+(?:\.\d+)?|\.\d+)\s*([a-zA-Z]+)/y

/**
 * Parses a human-readable duration into milliseconds.
 *
 * Accepts one or more number+unit components (`"1h 30m"`, `"500ms"`, `"1 hour 30 minutes"`,
 * `"2d"`), a bare number interpreted with `defaultUnit` (`"ms"` by default), a leading sign that
 * applies to the whole duration, decimals with a dot, and optional whitespace. Compact and verbose
 * unit spellings are both accepted case-insensitively.
 *
 * @param text - Duration text such as `"1h 30m"`, `"500ms"` or `"2 days"`.
 * @param options - Optional fallback unit for bare numbers without a unit suffix.
 * @returns The duration in milliseconds, always a finite number.
 * @throws {TypeError} When `text` or an option has the wrong type.
 * @throws {RangeError} When the text is malformed, a unit is unknown or the duration overflows.
 * @example
 * parseDuration("1h 30m") // 5400000
 * parseDuration("2 days") // 172800000
 */
export function parseDuration(text: string, options?: ParseDurationOptions): number {
  if (typeof text !== "string") {
    throw new TypeError("parseDuration: text must be a string")
  }
  const { defaultUnit } = resolveParseOptions(options)
  const trimmed = text.trim()
  if (trimmed === "") {
    throw new RangeError(`parseDuration: cannot parse duration "${text}"`)
  }
  let sign = 1
  let total = 0
  if (BARE_NUMBER_PATTERN.test(trimmed)) {
    total = Number(trimmed) * unitMilliseconds(defaultUnit)
  } else {
    let cursor = 0
    if (trimmed.startsWith("-") || trimmed.startsWith("+")) {
      sign = trimmed.startsWith("-") ? -1 : 1
      cursor = 1
    }
    let count = 0
    while (cursor < trimmed.length) {
      while (cursor < trimmed.length && /\s/.test(trimmed[cursor] ?? "")) cursor += 1
      if (cursor >= trimmed.length) break
      COMPONENT_PATTERN.lastIndex = cursor
      const match = COMPONENT_PATTERN.exec(trimmed)
      if (match === null) {
        throw new RangeError(`parseDuration: cannot parse duration "${text}"`)
      }
      const amount = Number(match[1])
      const unit = resolveDurationUnit(match[2] ?? "")
      total += amount * unitMilliseconds(unit)
      cursor = COMPONENT_PATTERN.lastIndex
      count += 1
    }
    if (count === 0) {
      throw new RangeError(`parseDuration: cannot parse duration "${text}"`)
    }
  }
  const result = sign * total
  if (!Number.isFinite(result)) {
    throw new RangeError(`parseDuration: duration "${text}" is out of range`)
  }
  return result === 0 ? 0 : result
}
