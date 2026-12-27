# slug

`slug` turns arbitrary human-readable text into a lowercase, URL-safe slug for URLs, filenames
and identifiers. It strips Latin diacritics through Unicode NFKD normalization, transliterates
Cyrillic (Russian, Ukrainian, Belarusian and common Serbian letters) plus a few non-decomposing
Latin letters to ASCII, collapses any run of unsupported characters into a single configurable
separator, optionally enforces a maximum length, and can throw instead of returning an empty slug.

## Usage

```ts
import { slugify } from "daily-forge"

slugify("Привет, мир!") // "privet-mir"
slugify("Crème Brûlée", { separator: "_" }) // "creme_brulee"
slugify("Hello wonderful world", { maxLength: 17 }) // "hello-wonderful"
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `slugify` | `slugify(input: string, options?: SlugifyOptions): string` | Converts text into a lowercase, URL-safe slug. |
| `SlugifyOptions` | `{ separator?: string; maxLength?: number; strict?: boolean }` | Options accepted by `slugify`. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `separator` | `"-"` | Single character placed between words: one of `"-"`, `"_"`, `"."`, `"~"`. |
| `maxLength` | unlimited | Positive integer limit. Longer slugs are cut before the last separator in the limit, or hard-cut when the prefix has no separator. |
| `strict` | `false` | Throw a `RangeError` when the slug would be empty instead of returning `""`. |

## Examples

```ts
slugify("Hello, World!") // "hello-world"
slugify("  Hello...   World -- again  ") // "hello-world-again"
slugify("Version 2.0 (beta)") // "version-2-0-beta"
slugify("Café déjà vu") // "cafe-deja-vu"
slugify("Straße und Łódź") // "strasse-und-lodz"
slugify("Щука и ёж") // "shchuka-i-yozh"
slugify("Київ, Львів") // "kiyiv-lviv"
slugify("Hello World", { separator: "~" }) // "hello~world"
slugify("Hello wonderful world", { maxLength: 12 }) // "hello"
slugify("Hello wonderful world", { maxLength: 17 }) // "hello-wonderful"
slugify("hello-world", { maxLength: 4 }) // "hell"
slugify("!!!") // ""
slugify("!!!", { strict: true }) // throws RangeError
```

## Edge cases and limitations

- The output alphabet is ASCII only: lowercase `a-z`, digits `0-9` and the configured single-character
  separator. Unsupported characters (emoji, CJK, Arabic, Greek and other scripts without a
  transliteration entry) are dropped, and runs around them collapse into one separator.
- Diacritics are removed only when Unicode NFKD decomposes them into a base letter plus combining
  marks (`é`, `ü`, `ñ`, `ā`, `ż`, ...). Non-decomposing Latin letters mapped explicitly are
  `ß → ss`, `æ → ae`, `œ → oe`, `ø → o`, `ł → l`, `đ → d`, `ð → d`, `þ → th`; other such letters
  are dropped.
- Cyrillic uppercase and lowercase are both handled because input is lowercased first with
  locale-independent `toLowerCase()`. The hard and soft signs `ъ` and `ь` are dropped, `ё → yo`,
  `й → y`, and `ї → yi`.
- An input with nothing transliterable yields `""` in the default mode. With `{ strict: true }`
  it throws a `RangeError` with an actionable message; `strict` has no effect on non-empty results.
- `separator` must be exactly one of `"-"`, `"_"`, `"."`, `"~"`; any other value throws a
  `RangeError`. Non-string inputs and options of the wrong type throw a `TypeError`.
- `maxLength` must be a positive integer (`0`, negative, fractional, `NaN` and `Infinity` throw a
  `RangeError`). It is measured in UTF-16 code units, which equal characters for the ASCII output.
  Truncation prefers the last separator inside the limit, so words are not split when a boundary
  exists, and never leaves a trailing separator; a single long word is hard-cut.
- The function is pure and deterministic: no locale, timezone, randomness or I/O is involved, and
  the module has no runtime dependencies.
