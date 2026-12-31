# wrap

`wrap` breaks text into lines no wider than a column width for terminals, plain-text emails,
commit bodies, code comments and other fixed-width output. It keeps existing line breaks and blank
lines, wraps at word boundaries by default, and can hard-break words that are longer than the
width. Widths are measured in Unicode code points, so surrogate pairs (emoji and other astral
characters) are counted as one unit and are never cut in half.

## Usage

```ts
import { wrap } from "plainkit"

wrap("one two three four", { width: 7 })
// "one two\nthree\nfour"
wrap("hi abcdefghij ok", { width: 4, breakLongWords: false })
// "hi\nabcdefghij\nok"
wrap("The quick brown fox", { width: 11, breakWords: false })
// "The quick b\nrown fox"
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `wrap` | `wrap(text: string, options: WrapOptions): string` | Wraps text to at most `width` code points per line, preserving existing newlines. |
| `WrapOptions` | `{ width: number; breakWords?: boolean; breakLongWords?: boolean }` | Options accepted by `wrap`. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `width` | required | Positive integer maximum number of Unicode code points per line. |
| `breakWords` | `true` | Wrap at word boundaries and collapse whitespace; `false` hard-cuts every line at `width`. |
| `breakLongWords` | `true` | In word mode, hard-break words longer than `width`; `false` keeps them intact on their own overflowing line. |

## Examples

```ts
wrap("The quick brown fox", { width: 10 }) // "The quick\nbrown fox"
wrap("hello world", { width: 20 }) // "hello world"
wrap("one two three\nfour five", { width: 9 }) // "one two\nthree\nfour five"
wrap("a\n\nb", { width: 5 }) // "a\n\nb"
wrap("  hello   world  ", { width: 20 }) // "hello world"
wrap("hello\tworld", { width: 20 }) // "hello world"
wrap("abcdefghij", { width: 4 }) // "abcd\nefgh\nij"
wrap("abcdefg hi", { width: 5 }) // "abcde\nfg hi"
wrap("hi abcdefghij ok", { width: 4 }) // "hi\nabcd\nefgh\nij\nok"
wrap("hi abcdefghij ok", { width: 4, breakLongWords: false }) // "hi\nabcdefghij\nok"
wrap("привет мир", { width: 7 }) // "привет\nмир"
wrap("😀😀😀", { width: 2 }) // "😀😀\n😀"
wrap("a b", { width: 1 }) // "a\nb"
wrap("a\r\nb", { width: 5 }) // "a\nb"
```

## Edge cases and limitations

- Input is split on `\r\n`, `\r` or `\n`; output lines are always joined with `\n`, so CRLF and CR
  line endings are normalized to LF. Existing line breaks and blank lines are preserved, and each
  line is wrapped independently.
- With `breakWords: true` (the default), each non-blank line is trimmed, split into words on runs
  of whitespace (`\s`), and words are joined with single spaces. Multiple spaces and tabs therefore
  collapse to one space.
- Words longer than `width` are hard-broken into chunks of `width` code points. The last chunk
  stays on the current line and may be followed by the next word when it fits, for example
  `wrap("abcdefg hi", { width: 5 })` returns `"abcde\nfg hi"`. With `breakLongWords: false` a long
  word is kept intact on its own line and may exceed `width`.
- With `breakWords: false`, each non-blank line is trimmed and cut every `width` code points with
  no word awareness; `breakLongWords` has no effect in this mode.
- Widths are counted in Unicode code points (`Array.from(text)`), not UTF-16 code units and not
  grapheme clusters: an emoji counts as one, a Cyrillic or accented letter counts as one, while a
  combining-mark sequence or a ZWJ emoji sequence can still be split between code points.
- `text` must be a string and `options` must be a plain object; wrong types throw a `TypeError`
  with an actionable message, including non-boolean `breakWords` or `breakLongWords`. `width` must
  be a positive integer: missing, zero, negative, fractional, `NaN`, `Infinity` or non-number
  values throw a `RangeError`.
- The function is pure and deterministic: no locale, timezone, randomness or I/O is involved, and
  the module has no runtime dependencies.
