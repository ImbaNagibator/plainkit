# template

`template` is a tiny `{name}` string interpolation helper for messages, labels, filenames and
templates. Placeholders are replaced with string, number, boolean or bigint values; literal braces
are written as `{{` and `}}`. Missing keys keep their placeholder by default, or with
`strict: true` an error lists every missing key in first-appearance order.

## Usage

```ts
import { template } from "plainkit"

template("Hello, {name}!", { name: "world" }) // "Hello, world!"
template("{{name}} is {name}", { name: "Ann" }) // "{name} is Ann"
template("Total: {count} items", { count: 3 }) // "Total: 3 items"
template("Hi {name}, {city}!", { name: "Ann" }, { strict: true })
// throws Error: template: missing values for: city
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `template` | `template(text: string, values: TemplateValues, options?: TemplateOptions): string` | Replaces `{name}` placeholders with formatted values from `values`. |
| `TemplateOptions` | `{ strict?: boolean }` | Options accepted by `template`. |
| `TemplateValues` | `Readonly<Record<string, TemplateValue \| null \| undefined>>` | Map of placeholder names to values; `null` and `undefined` count as missing. |
| `TemplateValue` | `string \| number \| boolean \| bigint` | Value types that can be interpolated. |

### Options

| Option | Default | Description |
| --- | --- | --- |
| `strict` | `false` | Throw an `Error` listing all missing keys instead of leaving their placeholders untouched. |

## Syntax

- `{name}` is a placeholder where `name` is a Unicode letter or `_`, followed by letters, digits
  or `_` (for example `name`, `_x1`, `имя`).
- `{{` produces a literal `{` and `}}` produces a literal `}`. Escapes are processed left to
  right, so `{{{name}}}` renders as `{` + value + `}`.
- Any other brace sequence (`{`, `}`, `{}`, `{ name }`, `{1name}`, `{a-b}`, unclosed `{name`) is
  kept as literal text. After a malformed `{`, scanning continues, so `{a{b}` still interpolates
  `{b}` and yields `{a` + the value of `b`.

## Examples

```ts
template("Hello, {name}!", { name: "world" }) // "Hello, world!"
template("{a}{b}", { a: "x", b: "y" }) // "xy"
template("{count} of {total}", { count: 2, total: 5 }) // "2 of 5"
template("{enabled} / {size}", { enabled: false, size: 10n }) // "false / 10"
template("Привет, {имя}!", { имя: "Мир" }) // "Привет, Мир!"
template("{{name}}", {}) // "{name}"
template("{{{name}}}", { name: "Ann" }) // "{Ann}"
template("a {{ b }} c", {}) // "a { b } c"
template("Hi {name}, {city}!", { name: "Ann" }) // "Hi Ann, {city}!"
template("Hi {name}!", { name: undefined }) // "Hi {name}!"
template("Hi {name}!", { name: "" }) // "Hi !"
template("{ a } {a}", { a: "x" }) // "{ a } x"
template("{a{b}", { b: "x" }) // "{ax"
```

## Edge cases and limitations

- Placeholder values are formatted with `String()` for numbers, booleans and bigints, so `0`,
  `NaN`, `Infinity`, `true` and `10n` become `"0"`, `"NaN"`, `"Infinity"`, `"true"` and `"10"`.
  Strings are inserted as-is, including `""`.
- A key is missing when it is not an own property of `values`, or when its value is `null` or
  `undefined`. Inherited properties such as `toString` or `constructor` are never read, so
  `{toString}` is a missing key; records created with `Object.create(null)` work.
- In non-strict mode a missing placeholder stays in the output exactly as written. In strict mode
  rendering collects every missing key (duplicates collapsed, first-appearance order preserved)
  and throws `Error` with message `template: missing values for: key1, key2`; placeholders inside
  escapes and malformed braces do not count, and an empty string `""` is a present value.
- Unreferenced entries in `values` are ignored. A referenced value that is an object, array,
  symbol or function throws a `TypeError`; `values` itself must be a non-null, non-array object.
- `text` must be a string, and `options` when provided must be an object with a boolean `strict`
  flag; wrong types throw a `TypeError` with an actionable message.
- The function is pure and deterministic: no locale, timezone, randomness or I/O is involved, and
  the module has no runtime dependencies.
