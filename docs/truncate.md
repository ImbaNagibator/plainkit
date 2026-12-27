# truncate

`truncate` shortens text to a maximum length so it fits UI labels, previews, log lines and
summaries. When the text does not fit, it appends a configurable ellipsis and prefers to cut at a
word boundary instead of splitting a word. Lengths are measured in Unicode code points, so
surrogate pairs (emoji and other astral characters) are counted as one unit and are never cut in
half.

## Usage

```ts
import { truncate } from "plainkit"

truncate("The quick brown fox", { maxLength: 12 }) // "The quick..."
truncate("Hello world", { maxLength: 8, ellipsis: "…" }) // "Hello…"
truncate("The quick brown fox", { maxLength: 11, wordBoundary: false }) // "The quic..."
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `truncate` | `truncate(text: string, options: TruncateOptions): string` | Shortens text to at most `maxLength` code points, appending the ellipsis when shortened. |
| `TruncateOptions` | `{ maxLength: number; ellipsis?: string; wordBoundary?: boolean }` | Options accepted by `truncate`. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `maxLength` | required | Non-negative integer maximum length of the result in Unicode code points. |
| `ellipsis` | `"..."` | String appended when the text is shortened. Use `""` for a plain cut or `"…"` for a single-character mark. |
| `wordBoundary` | `true` | Cut at the last whitespace inside the budget when possible; `false` always hard-cuts at the budget. |

## Examples

```ts
truncate("Hello, world!", { maxLength: 8 }) // "Hello..."
truncate("The quick brown fox", { maxLength: 12 }) // "The quick..."
truncate("The quick brown fox", { maxLength: 11 }) // "The..."
truncate("The quick brown fox", { maxLength: 11, wordBoundary: false }) // "The quic..."
truncate("supercalifragilistic", { maxLength: 8 }) // "super..."
truncate("Hello world", { maxLength: 12, ellipsis: "…" }) // "Hello world"
truncate("Hello world", { maxLength: 8, ellipsis: "…" }) // "Hello…"
truncate("Hello world", { maxLength: 10, ellipsis: "" }) // "Hello"
truncate("Hello world", { maxLength: 10, ellipsis: "", wordBoundary: false }) // "Hello worl"
truncate("Привет мир", { maxLength: 9 }) // "Привет..."
truncate("😀😀😀😀😀", { maxLength: 4 }) // "😀..."
truncate("hello", { maxLength: 2 }) // ".."
truncate("hello", { maxLength: 2, ellipsis: "…" }) // "h…"
truncate("hello", { maxLength: 0 }) // ""
```

## Edge cases and limitations

- Text whose code point length is at most `maxLength` is returned unchanged; no ellipsis is added.
  Lengths are counted in Unicode code points (`Array.from(text)`), not UTF-16 code units and not
  grapheme clusters: an emoji counts as one, a Cyrillic or accented letter counts as one, while a
  combining-mark sequence or a ZWJ emoji sequence can still be split between code points.
- The result never exceeds `maxLength` code points. When truncation is needed and the ellipsis itself
  is at least `maxLength` code points long, the result is the ellipsis sliced to `maxLength` code
  points (for example `maxLength: 2` with the default `"..."` returns `".."`). With `maxLength: 0`
  any non-empty text becomes `""`.
- With `wordBoundary: true` (the default), the ellipsis is reserved first and the remaining budget
  is filled with text. If the cut would land inside a word, the prefix is shortened to the last
  whitespace within the budget and trailing whitespace is trimmed, so the result may be shorter than
  `maxLength`. If there is no whitespace in the budget, or the boundary would leave nothing, the
  prefix is hard-cut at the budget. Set `wordBoundary: false` to always hard-cut.
- Whitespace means any character matched by `\s`, including spaces, tabs and newlines. Leading or
  all-whitespace prefixes are never replaced with an empty string by the boundary logic: when a
  boundary would leave nothing, the raw prefix of the budget length is kept.
- With `ellipsis: ""`, truncation produces a plain cut (still word-boundary aware unless
  `wordBoundary: false`).
- `text` must be a string and `options` must be a plain object; wrong types throw a `TypeError`
  with an actionable message, including non-string `ellipsis` or non-boolean `wordBoundary`.
  `maxLength` must be a non-negative integer: missing, negative, fractional, `NaN`, `Infinity` or
  non-number values throw a `RangeError`.
- The function is pure and deterministic: no locale, timezone, randomness or I/O is involved, and
  the module has no runtime dependencies.
