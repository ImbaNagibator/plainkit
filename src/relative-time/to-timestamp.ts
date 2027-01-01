import type { RelativeTimeInput } from "./types.ts"

/**
 * Converts a timestamp input to epoch milliseconds.
 *
 * Accepts a finite number of milliseconds or a valid `Date` and rejects anything else with an
 * error that names the offending input.
 *
 * @param value - Epoch milliseconds or a `Date`.
 * @param label - Name used in error messages, such as `"formatRelativeTime: timestamp"`.
 * @returns Epoch milliseconds.
 * @throws {RangeError} When a number is not finite or a `Date` is invalid.
 * @throws {TypeError} When `value` is neither a number nor a `Date`.
 * @example
 * toTimestamp(0, "timestamp") // 0
 * toTimestamp(new Date(1000), "timestamp") // 1000
 */
export function toTimestamp(value: RelativeTimeInput, label: string): number {
  if (value instanceof Date) {
    const time = value.getTime()
    if (Number.isNaN(time)) throw new RangeError(`${label} must be a valid Date`)
    return time
  }
  if (typeof value === "number") {
    if (!Number.isFinite(value)) throw new RangeError(`${label} must be a finite number`)
    return value
  }
  throw new TypeError(`${label} must be a finite number or a valid Date`)
}
