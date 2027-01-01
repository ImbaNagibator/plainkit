import { NOW_TEXT } from "./constants.ts"
import { formatAmount } from "./format-amount.ts"
import { resolveOptions } from "./resolve-options.ts"
import { selectQuantity } from "./select-quantity.ts"
import { toTimestamp } from "./to-timestamp.ts"
import type { RelativeTimeInput, RelativeTimeOptions } from "./types.ts"

/**
 * Formats a timestamp relative to a given `now` in English or Russian.
 *
 * Past times read `5 minutes ago` / `5 минут назад`, future times `in 5 minutes` /
 * `через 5 минут`, and differences that round to zero render as `just now` / `только что`.
 * The unit is chosen automatically from seconds up to years.
 *
 * @param timestamp - Time to describe: epoch milliseconds or a `Date`.
 * @param options - Required reference `now` plus optional `locale` (`"en"` by default).
 * @returns Relative text such as `"5 minutes ago"`, `"in 2 days"` or `"через 2 дня"`.
 * @throws {TypeError} When `timestamp` or `options` has the wrong type or `locale` is unsupported.
 * @throws {RangeError} When a timestamp is not finite, a `Date` is invalid or values are out of range.
 * @example
 * formatRelativeTime(0, { now: 300_000 }) // "5 minutes ago"
 * formatRelativeTime(172_800_000, { now: 0, locale: "ru" }) // "через 2 дня"
 */
export function formatRelativeTime(timestamp: RelativeTimeInput, options: RelativeTimeOptions): string {
  const { now, locale } = resolveOptions(options)
  const time = toTimestamp(timestamp, "formatRelativeTime: timestamp")
  const difference = time - now
  const magnitude = Math.abs(difference)
  if (!Number.isFinite(magnitude) || magnitude > Number.MAX_SAFE_INTEGER) {
    throw new RangeError("formatRelativeTime: timestamps are too far apart")
  }
  const { unit, value } = selectQuantity(magnitude)
  if (value === 0) return NOW_TEXT[locale]
  const amount = formatAmount(value, unit, locale)
  const future = difference > 0
  if (locale === "en") return future ? `in ${amount}` : `${amount} ago`
  return future ? `через ${amount}` : `${amount} назад`
}
