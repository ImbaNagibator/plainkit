# relative-time

`relative-time` formats a timestamp relative to an explicit `now` in English or Russian without
relying on `Intl.RelativeTimeFormat`, so wording is identical across ICU versions, browsers and
locales. `formatRelativeTime` chooses a unit from seconds up to years, rounds the difference to the
nearest whole unit, and renders past times as `5 minutes ago` / `5 минут назад`, future times as
`in 5 minutes` / `через 5 минут`, and differences that round to zero as `just now` / `только что`.

## Usage

```ts
import { formatRelativeTime } from "plainkit"

const now = Date.UTC(2027, 0, 2, 12, 0, 0)

formatRelativeTime(now - 5 * 60_000, { now }) // "5 minutes ago"
formatRelativeTime(now + 2 * 86_400_000, { now, locale: "ru" }) // "через 2 дня"
formatRelativeTime(new Date(now + 60_000), { now: new Date(now) }) // "in 1 minute"
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `formatRelativeTime` | `formatRelativeTime(timestamp: RelativeTimeInput, options: RelativeTimeOptions): string` | Formats a timestamp relative to `options.now` as English or Russian text. |
| `RelativeTimeInput` | `number \| Date` | Timestamp accepted by `formatRelativeTime` and `options.now`. |
| `RelativeTimeLocale` | `"en" \| "ru"` | Output language. |
| `RelativeTimeUnit` | `"second" \| "minute" \| "hour" \| "day" \| "month" \| "year"` | Units used for a relative difference. |
| `RelativeTimeQuantity` | `{ unit: RelativeTimeUnit; value: number }` | Rounded amount and chosen unit for an absolute difference. |
| `RelativeTimeOptions` | `{ now: RelativeTimeInput; locale?: RelativeTimeLocale }` | Options accepted by `formatRelativeTime`. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `now` | required | Reference point the timestamp is compared against: epoch milliseconds or a valid `Date`. |
| `locale` | `"en"` | `"en"` for English, `"ru"` for Russian. |

### Units and thresholds

| Unit | Length | Promoted to the next unit when the rounded amount reaches |
| --- | --- | --- |
| `second` | `1000` ms | `60` seconds |
| `minute` | `60` seconds | `60` minutes |
| `hour` | `60` minutes | `24` hours |
| `day` | `24` hours | `30` days |
| `month` | `30` days | `12` months |
| `year` | `365` days | — |

## Examples

```ts
const now = 1_700_000_000_000

formatRelativeTime(now, { now }) // "just now"
formatRelativeTime(now + 499, { now }) // "just now"
formatRelativeTime(now - 1_000, { now }) // "1 second ago"
formatRelativeTime(now - 5 * 60_000, { now }) // "5 minutes ago"
formatRelativeTime(now - 2 * 3_600_000, { now }) // "2 hours ago"
formatRelativeTime(now - 3 * 86_400_000, { now }) // "3 days ago"
formatRelativeTime(now - 90 * 86_400_000, { now }) // "3 months ago"
formatRelativeTime(now - 365 * 86_400_000, { now }) // "1 year ago"
formatRelativeTime(now + 60_000, { now }) // "in 1 minute"
formatRelativeTime(now + 2 * 86_400_000, { now }) // "in 2 days"

formatRelativeTime(now, { now, locale: "ru" }) // "только что"
formatRelativeTime(now - 1_000, { now, locale: "ru" }) // "1 секунду назад"
formatRelativeTime(now - 2 * 86_400_000, { now, locale: "ru" }) // "2 дня назад"
formatRelativeTime(now + 5 * 3_600_000, { now, locale: "ru" }) // "через 5 часов"
formatRelativeTime(now + 5 * 31_536_000_000, { now, locale: "ru" }) // "через 5 лет"
```

## Edge cases and limitations

- `now` is required, and both `now` and `timestamp` accept epoch milliseconds or a `Date`. Results
  are pure and deterministic: no system clock, locale, timezone, randomness or network is used.
  Invalid numbers (`NaN`, `±Infinity`) and invalid `Date` objects throw a `RangeError`; other types
  throw a `TypeError`; a missing `now` or unsupported `locale` throws a `TypeError`.
- The difference is rounded to the nearest whole unit: below half a second it renders as
  `just now` / `только что`, `499` ms is still `just now`, `500` ms is `1 second`, and `1500` ms is
  `2 seconds`. When rounding reaches a unit's limit the next larger unit is used, so `59.5`
  seconds is `1 minute` and `23.5` hours is `1 day`.
- Months are always 30 days and years are always 365 days, independent of calendar months and leap
  years. Durations that round to 12 months or more switch to years: `345` days is `1 year ago`
  while `344` days is `11 months ago`.
- The timestamp must be within `Number.MAX_SAFE_INTEGER` milliseconds of `now` and the two values
  must not overflow when subtracted; otherwise a `RangeError` is thrown.
- English uses the singular label only for `1`; Russian selects the accusative `one`, `few` or
  `many` form by the standard plural rules, so both `назад` and `через` read naturally:
  `1 секунду назад`, `2 секунды назад`, `5 секунд назад`, `через 21 секунду`, `через 2 дня`,
  `через 5 лет`.
- Only `en` and `ru` are built in. Custom wordings, abbreviated units (`5m ago`) and calendar-aware
  dates (`yesterday`, `tomorrow`) are intentionally out of scope; words are never capitalized so
  callers can embed the result in a sentence.
