# plural

`plural` selects the word form that agrees with a count, so labels and messages can say
`1 item` or `5 items` and `1 яблоко`, `2 яблока`, `5 яблок` without hand-written conditions.
It ships built-in `en` and `ru` rules, accepts custom word forms per category, falls back to
the `other` form when an optional category is omitted, and is pure and deterministic.

## Usage

```ts
import { plural } from "plainkit"

plural(1, { one: "item", other: "items" }) // "item"
plural(5, { one: "item", other: "items" }) // "items"
plural(21, { one: "яблоко", few: "яблока", many: "яблок", other: "яблока" }, { locale: "ru" })
// "яблоко"
`${21} ${plural(21, { one: "яблоко", few: "яблока", many: "яблок", other: "яблока" }, { locale: "ru" })}`
// "21 яблоко"
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `plural` | `plural(count: number, forms: PluralForms, options?: PluralOptions): string` | Returns the word form that agrees with `count` in the selected locale. |
| `PluralForms` | `{ one?: string; few?: string; many?: string; other: string }` | Word forms keyed by plural category; `other` is required and omitted categories fall back to it. |
| `PluralOptions` | `{ locale?: PluralLocale }` | Options accepted by `plural`. |
| `PluralLocale` | `"en" \| "ru"` | Locales with built-in pluralization rules. |
| `PluralCategory` | `"one" \| "few" \| "many" \| "other"` | Grammatical number categories used to pick a word form. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `locale` | `"en"` | Locale rules to apply: `"en"` (one/other) or `"ru"` (one/few/many/other). |

### Categories

| Category | English | Russian |
| --- | --- | --- |
| `one` | `1` | integers ending in `1` except `11` (`1`, `21`, `101`, `1001`) |
| `few` | — | integers ending in `2`–`4` except `12`–`14` (`2`, `3`, `4`, `22`, `102`) |
| `many` | — | `0`, integers ending in `5`–`9`, and `11`–`14` (`0`, `5`, `11`, `12`, `13`, `14`, `20`) |
| `other` | everything else (`0`, `2`, fractions) | fractions (`1.5`, `0.5`) |

## Examples

```ts
const item = { one: "item", other: "items" }
plural(1, item) // "item"
plural(0, item) // "items"
plural(2, item) // "items"
plural(1.5, item) // "items"
plural(-1, item) // "item"

const apple = { one: "яблоко", few: "яблока", many: "яблок", other: "яблока" }
plural(1, apple, { locale: "ru" }) // "яблоко"
plural(2, apple, { locale: "ru" }) // "яблока"
plural(5, apple, { locale: "ru" }) // "яблок"
plural(11, apple, { locale: "ru" }) // "яблок"
plural(21, apple, { locale: "ru" }) // "яблоко"
plural(22, apple, { locale: "ru" }) // "яблока"
plural(1.5, apple, { locale: "ru" }) // "яблока"

plural(2, { one: "штука", other: "штук" }, { locale: "ru" }) // "штук"
plural(1, { one: "штука", other: "штук" }, { locale: "ru" }) // "штука"
plural(2, { other: "things" }) // "things"
```

## Edge cases and limitations

- Counts must be finite numbers: `NaN`, `Infinity`, `-Infinity` and non-number values throw a
  `RangeError` with `plural: count must be a finite number`.
- Negative counts use their absolute value, so `plural(-1, item)` returns `"item"` and
  `plural(-2, apple, { locale: "ru" })` returns `"яблока"`. Fractional counts use `other` in
  both locales; integers follow the one/few/many rules.
- `forms` must be a non-null, non-array object with a string `other`; `one`, `few` and `many`
  are optional, but when present they must be strings. Any omitted category falls back to
  `other`, including `one` in English. Empty strings are valid forms and are returned as-is.
- `options` when provided must be an object, and `locale` must be `"en"` or `"ru"`; any other
  value throws a `TypeError` with an actionable message. The function does not mutate `forms`.
- The function returns only the word form, not the number: combine them as
  `` `${count} ${plural(count, forms)}` `` when rendering a label. There is no automatic
  cardinal/ordinal distinction, and only English and Russian rules are built in.
- The module is pure and deterministic: no `Intl`, locale environment, timezone, randomness or
  I/O is involved, and it has no runtime dependencies.
