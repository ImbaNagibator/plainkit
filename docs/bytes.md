# bytes

`bytes` formats and parses human-readable byte sizes. `formatBytes` renders a numeric byte count
with decimal SI units (`kB`, `MB`, ...) or binary IEC units (`KiB`, `MiB`, ...) and a configurable
number of fractional digits. `parseBytes` reads size strings back into a number of bytes, accepting
both unit systems, optional signs and whitespace, with locale-independent decimal parsing. Output
always uses a dot as the decimal separator and a single space before the unit, so results are
stable across locales.

## Usage

```ts
import { formatBytes, parseBytes } from "plainkit"

formatBytes(1500) // "1.5 kB"
formatBytes(1536, { system: "binary" }) // "1.5 KiB"
formatBytes(1234, { precision: 3 }) // "1.234 kB"

parseBytes("1.5 kB") // 1500
parseBytes("10 KiB") // 10240
parseBytes("2", { defaultUnit: "kB" }) // 2000
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `formatBytes` | `formatBytes(value: number, options?: FormatBytesOptions): string` | Formats a byte count in SI or binary units with a configurable precision. |
| `parseBytes` | `parseBytes(text: string, options?: ParseBytesOptions): number` | Parses a size string into bytes using SI and binary IEC units. |
| `ByteSystem` | `"si" \| "binary"` | Unit system: powers of 1000 or powers of 1024. |
| `ByteUnit` | `"B" \| "kB" \| "MB" \| ... \| "EiB"` | Canonical unit symbols supported by both functions. |
| `FormatBytesOptions` | `{ system?: ByteSystem; precision?: number }` | Options accepted by `formatBytes`. |
| `ParseBytesOptions` | `{ defaultUnit?: ByteUnit }` | Options accepted by `parseBytes`. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `system` (format) | `"si"` | `"si"` steps by 1000 (`kB`, `MB`, ..., `EB`); `"binary"` steps by 1024 (`KiB`, `MiB`, ..., `EiB`). |
| `precision` (format) | `2` | Maximum number of fractional digits, an integer from `0` to `20`; trailing zeros are stripped. |
| `defaultUnit` (parse) | `"B"` | Unit used when the input has no unit suffix; accepted in any letter case. |

### Units

| System | Units |
| --- | --- |
| SI (decimal, powers of 1000) | `B`, `kB`, `MB`, `GB`, `TB`, `PB`, `EB` |
| Binary (IEC, powers of 1024) | `B`, `KiB`, `MiB`, `GiB`, `TiB`, `PiB`, `EiB` |

## Examples

```ts
formatBytes(0) // "0 B"
formatBytes(999) // "999 B"
formatBytes(1000) // "1 kB"
formatBytes(1500) // "1.5 kB"
formatBytes(1500, { precision: 0 }) // "2 kB"
formatBytes(1500, { precision: 4 }) // "1.5 kB"
formatBytes(1234, { precision: 1 }) // "1.2 kB"
formatBytes(1234, { precision: 3 }) // "1.234 kB"
formatBytes(1024) // "1.02 kB"
formatBytes(1024, { system: "binary" }) // "1 KiB"
formatBytes(1536, { system: "binary" }) // "1.5 KiB"
formatBytes(1024 ** 3, { system: "binary" }) // "1 GiB"
formatBytes(-1500) // "-1.5 kB"

parseBytes("1024") // 1024
parseBytes("1.5 kB") // 1500
parseBytes("2MB") // 2000000
parseBytes("1 KB") // 1000
parseBytes("1.5KiB") // 1536
parseBytes("2", { defaultUnit: "kB" }) // 2000
parseBytes("-2 KiB") // -2048
parseBytes(".5") // 0.5
```

## Edge cases and limitations

- `formatBytes` picks the largest unit whose scale keeps the value below 1000 (SI) or 1024
  (binary). Values at or beyond `EB` / `EiB` stay in that unit, for example
  `formatBytes(2_000_000_000_000_000_000)` returns `"2 EB"` and larger counts grow in `EB`.
- Precision is validated as an integer from 0 to 20; values outside that range, fractional values,
  `NaN`, `Infinity` and non-numbers throw a `RangeError`. `value` must be a finite number and
  throws a `RangeError` otherwise (including non-number inputs).
- Rounding happens after the unit is chosen and trailing zeros are stripped, so `1.500000` becomes
  `"1.5 kB"`. Rounding can reach the next scale without promoting the unit, so
  `formatBytes(999_999)` returns `"1000 kB"` rather than `"1 MB"`.
- Negative values keep a leading `-`; values that round to zero drop the sign, so `formatBytes(-0)`
  and `formatBytes(-0.004)` both return `"0 B"`.
- `parseBytes` accepts an optional `+` or `-`, digits with an optional `.` fraction, optional
  whitespace, and an optional unit in any letter case. Only `.` is accepted as the decimal
  separator: `"1,5 kB"` and `"1 000 B"` are rejected, and exponent notation (`"1e3 B"`) is not
  supported. A trailing decimal point such as `"1."` is rejected; leading-dot fractions such as
  `".5"` are accepted.
- Unit symbols are case-insensitive when parsing: `"kb"`, `"KB"` and `"kB"` all mean 1000 bytes,
  `"kib"` and `"KIB"` mean 1024 bytes, and `"b"` / `"B"` mean bytes. Bits are not supported, so
  there is no distinction between a lower-case byte alias and bits. Formatting always emits the
  canonical spelling (`kB`, `KiB`, `MB`, `MiB`, ...).
- Without a unit suffix, `parseBytes` uses `defaultUnit` (bytes by default). `defaultUnit` accepts
  the same case-insensitive spellings; unsupported units throw a `TypeError`, while an unknown unit
  inside the parsed text throws a `RangeError`.
- `parseBytes` requires `text` to be a string and `options` to be a plain object; wrong types
  (including a non-string `defaultUnit`) throw a `TypeError`. Malformed text, unknown unit suffixes
  and results that overflow to infinity throw a `RangeError`. Negative zero is normalized to `0`.
  Parsed sizes are always finite numbers. Sizes are multiplied using
  standard JavaScript floating-point arithmetic, so decimal fractions that are not exact in binary
  (and the byte counts derived from them) can carry ordinary floating-point rounding.
- Both functions are pure and deterministic: no locale, timezone, clock, randomness, I/O or
  runtime dependencies are involved.
