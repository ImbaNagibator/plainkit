# duration

`duration` parses and formats human-readable durations in milliseconds. `parseDuration` reads
compact (`1h 30m`, `500ms`, `2d`) and verbose (`1 hour 30 minutes`) strings, optionally mixing both,
with a leading sign that applies to the whole duration and decimal dots that are independent of
locale. `formatDuration` renders a millisecond value as compact or verbose text, splitting it into
weeks, days, hours, minutes, seconds and milliseconds and omitting zero components.

## Usage

```ts
import { formatDuration, parseDuration } from "plainkit"

parseDuration("1h 30m") // 5400000
parseDuration("500ms") // 500
parseDuration("2 days") // 172800000

formatDuration(5_400_000) // "1h 30m"
formatDuration(5_400_000, { style: "verbose" }) // "1 hour 30 minutes"
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `parseDuration` | `parseDuration(text: string, options?: ParseDurationOptions): number` | Parses compact or verbose duration text into milliseconds. |
| `formatDuration` | `formatDuration(milliseconds: number, options?: FormatDurationOptions): string` | Formats milliseconds as compact or verbose duration text. |
| `DurationStyle` | `"compact" \| "verbose"` | Output style for `formatDuration`. |
| `DurationUnit` | `"w" \| "d" \| "h" \| "m" \| "s" \| "ms"` | Canonical units from weeks down to milliseconds. |
| `DurationPart` | `{ unit: DurationUnit; value: number }` | One whole-unit component of a decomposed duration. |
| `ParseDurationOptions` | `{ defaultUnit?: DurationUnit }` | Options accepted by `parseDuration`. |
| `FormatDurationOptions` | `{ style?: DurationStyle }` | Options accepted by `formatDuration`. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `defaultUnit` (parse) | `"ms"` | Unit used when the input is a bare number without a suffix; accepts the same case-insensitive spellings as the parser. |
| `style` (format) | `"compact"` | `"compact"` renders `1h 30m`; `"verbose"` renders `1 hour 30 minutes` with singular/plural labels. |

### Units

| Unit | Accepted aliases (case-insensitive) | Milliseconds |
| --- | --- | --- |
| `w` | `w`, `wk`, `wks`, `week`, `weeks` | `604800000` |
| `d` | `d`, `day`, `days` | `86400000` |
| `h` | `h`, `hr`, `hrs`, `hour`, `hours` | `3600000` |
| `m` | `m`, `min`, `mins`, `minute`, `minutes` | `60000` |
| `s` | `s`, `sec`, `secs`, `second`, `seconds` | `1000` |
| `ms` | `ms`, `msec`, `msecs`, `millisecond`, `milliseconds` | `1` |

## Examples

```ts
parseDuration("0") // 0
parseDuration("500ms") // 500
parseDuration("2d") // 172800000
parseDuration("1h 30m") // 5400000
parseDuration("1h30m") // 5400000
parseDuration("1 week 2 days") // 777600000
parseDuration("1.5h") // 5400000
parseDuration(".25h") // 900000
parseDuration("-1h 30m") // -5400000
parseDuration("2", { defaultUnit: "s" }) // 2000

formatDuration(0) // "0ms"
formatDuration(500) // "500ms"
formatDuration(1_500) // "1s 500ms"
formatDuration(90_000) // "1m 30s"
formatDuration(5_400_000) // "1h 30m"
formatDuration(604_800_000) // "1w"
formatDuration(788_645_006) // "1w 2d 3h 4m 5s 6ms"
formatDuration(-5_400_000) // "-1h 30m"
formatDuration(90_000, { style: "verbose" }) // "1 minute 30 seconds"
formatDuration(0, { style: "verbose" }) // "0 milliseconds"
```

## Edge cases and limitations

- `parseDuration` accepts one or more number-plus-unit components, a single bare number, optional
  whitespace around the input and between components (`"1 h 30 m"` and `"1h30m"` both work), and
  decimal components with a dot (`"1.5h"`, `".25h"`). Components may appear in any order and
  repeated units are summed (`"30m 1h"`, `"1h 1h"`).
- A leading `+` or `-` applies to the whole duration: `parseDuration("-1h 30m")` returns
  `-5400000`, not `-1800000`. Signs are only accepted at the very start, so `"1h -30m"` and
  `"--1h"` are rejected. Negative zero is normalized to `0`.
- Only `.` is accepted as the decimal separator: `"1,5h"` is rejected, and exponent notation such as
  `"1e3ms"` is not supported. A trailing decimal point like `"1."` is rejected. Unit names are
  ASCII letters; non-Latin spellings such as `"1ч"` are rejected as malformed or unknown.
- A bare number without a unit uses `defaultUnit` (`"ms"` by default). `defaultUnit` accepts the
  same case-insensitive aliases as the parser; unsupported units throw a `TypeError`, while an
  unknown unit inside the parsed text throws a `RangeError` that names the unit. Malformed text and
  durations that overflow to infinity also throw a `RangeError`. Non-string input throws a
  `TypeError`. Parsed values are always finite numbers.
- `formatDuration` takes a finite number of milliseconds and rounds it to the nearest whole
  millisecond before splitting (`0.4` gives `"0ms"`, `0.5` gives `"1ms"`, `999.5` gives `"1s"`).
  Values whose rounded magnitude exceeds `Number.MAX_SAFE_INTEGER` throw a `RangeError`; so do
  `NaN`, `Infinity` and non-number inputs.
- Output includes only non-zero components, ordered from weeks down to milliseconds. Weeks are the
  largest unit, so longer durations keep growing in weeks (`formatDuration(1_209_600_000)` returns
  `"2w"`); months and years are not supported. Zero renders as `"0ms"` or `"0 milliseconds"`.
- Negative values keep a leading `-` (`"-1h 30m"`, `"-1 hour 30 minutes"`); values that round to
  zero drop the sign, so `formatDuration(-0)` and `formatDuration(-0.4)` both return `"0ms"`.
  Verbose labels are singular only for a value of `1` (`"1 hour"`, `"2 hours"`,
  `"0 milliseconds"`).
- Both functions are pure and deterministic: no locale, timezone, clock, randomness, I/O or
  runtime dependencies are involved.
