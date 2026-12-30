# case

`convertCase` converts identifiers and free-form text between `camelCase`, `PascalCase`,
`snake_case`, `kebab-case` and `CONSTANT_CASE`. It splits words on separators, camel-case
transitions, acronym boundaries and uppercase letters after digits, so inputs like `HTTPServer`,
`XMLHttpRequest` and `parseHTML5Document` normalize predictably. The function is pure,
deterministic and locale-independent.

## Usage

```ts
import { convertCase } from "plainkit"

convertCase("HTTPServerResponse", "camel") // "httpServerResponse"
convertCase("HTTPServerResponse", "pascal") // "HttpServerResponse"
convertCase("HTTPServerResponse", "snake") // "http_server_response"
convertCase("HTTPServerResponse", "kebab") // "http-server-response"
convertCase("HTTPServerResponse", "constant") // "HTTP_SERVER_RESPONSE"
convertCase("  foo_bar-baz  ", "camel") // "fooBarBaz"
```

## API

| Name | Signature | Description |
| --- | --- | --- |
| `convertCase` | `convertCase(input: string, style: CaseStyle): string` | Splits `input` into words and joins them in the requested case style. |
| `CaseStyle` | `"camel" \| "pascal" \| "snake" \| "kebab" \| "constant"` | Target case styles supported by `convertCase`. |

### Styles

| Style | Input `"HTTPServer2Response"` | Joining rule |
| --- | --- | --- |
| `"camel"` | `"httpServer2Response"` | First word lowercase, later words capitalized, no separator. |
| `"pascal"` | `"HttpServer2Response"` | Every word capitalized, no separator. |
| `"snake"` | `"http_server2_response"` | Lowercase words joined with `_`. |
| `"kebab"` | `"http-server2-response"` | Lowercase words joined with `-`. |
| `"constant"` | `"HTTP_SERVER2_RESPONSE"` | Uppercase words joined with `_`. |

## Examples

```ts
convertCase("foo_bar-baz", "camel") // "fooBarBaz"
convertCase("foo_bar-baz", "pascal") // "FooBarBaz"
convertCase("foo_bar-baz", "snake") // "foo_bar_baz"
convertCase("foo_bar-baz", "kebab") // "foo-bar-baz"
convertCase("foo_bar-baz", "constant") // "FOO_BAR_BAZ"

convertCase("parseHTML", "camel") // "parseHtml"
convertCase("parseHTML", "snake") // "parse_html"
convertCase("userID", "kebab") // "user-id"
convertCase("XMLHttpRequest", "pascal") // "XmlHttpRequest"

convertCase("v2Api", "snake") // "v2_api"
convertCase("base64Encode", "constant") // "BASE64_ENCODE"
convertCase("parseHTML5Document", "camel") // "parseHtml5Document"
convertCase("foo2bar", "snake") // "foo2bar"

convertCase("приветМир", "pascal") // "ПриветМир"
convertCase("Привет, мир!", "kebab") // "привет-мир"
convertCase("", "camel") // ""
```

## Edge cases and limitations

- `input` must be a string; any other value throws a `TypeError` with `case: input must be a
  string`. `style` must be one of `camel`, `pascal`, `snake`, `kebab` or `constant`; any other
  value throws a `TypeError` listing the supported styles.
- Empty input, or input containing only separators and punctuation, has no words and returns
  `""` for every style.
- Any character that is not a Unicode letter, digit or combining mark separates words, so
  `foo.bar/baz` yields `foo`, `bar`, `baz`, while `foo bar` and `foo__bar` yield `foo`, `bar`.
- Acronyms are normalized to ordinary words: consecutive capitals are kept together until the
  last capital before a lowercase letter, so `HTTPServer` yields `http`, `server`,
  `parseHTML` yields `parse`, `html` and `XMLHttpRequest` yields `xml`, `http`, `request`.
- Digits stay attached to the preceding word, and an uppercase letter after a digit starts a new
  word: `base64Encode` yields `base64`, `encode`, `v2Api` yields `v2`, `api`, and `user2FA`
  yields `user2`, `fa`. Lowercase letters after digits do not split, so `foo2bar` stays one word.
- A leading digit cannot be capitalized, so `2faEnabled` converts to `2faEnabled` in both `camel`
  and `pascal` styles, and to `2fa_enabled` / `2FA_ENABLED` in the separated styles.
- Case conversion is Unicode-aware but not locale-aware: `toLowerCase`/`toUpperCase` handle
  Cyrillic and other cased scripts, while a few letters expand when uppercased (for example
  `ß` becomes `SS` in `constant` style).
- The function accepts only the five built-in styles; there are no custom separators, custom
  transforms or number/boolean preservation options. Combined words and punctuation are always
  treated as word boundaries, never preserved.
- The module is pure and deterministic: no `Intl`, locale environment, timezone, randomness or
  I/O is involved, and it has no runtime dependencies.
