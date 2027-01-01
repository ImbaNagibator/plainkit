# plainkit

[![CI](https://github.com/ImbaNagibator/plainkit/actions/workflows/ci.yml/badge.svg)](https://github.com/ImbaNagibator/plainkit/actions/workflows/ci.yml)

A zero-dependency TypeScript toolkit: small, focused, strictly typed utilities for Node.js.

Every utility lives in its own folder under `src/`, is split into tiny single-purpose files and
is covered by tests for the happy path and the edge cases. The public API is re-exported from the
package root, and the roadmap of planned utilities is in [ROADMAP.md](ROADMAP.md).

## Modules

| Module | What it does |
| --- | --- |
| [bytes](docs/bytes.md) | Format and parse byte sizes in decimal SI (kB) and binary IEC (KiB) units with configurable precision and locale-independent parsing. |
| [case](docs/case.md) | Convert identifiers between camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE, handling acronyms and digits. |
| [duration](docs/duration.md) | Parse and format human durations in milliseconds with compact and verbose output and locale-independent units. |
| [plural](docs/plural.md) | Pick plural word forms for a count with English and Russian rules, custom forms per category and fallback to `other`. |
| [relative-time](docs/relative-time.md) | Format a timestamp relative to a given `now` in English or Russian with automatic unit selection and plural-aware wording. |
| [slug](docs/slug.md) | Lowercase, URL-safe slugs with diacritic stripping, Cyrillic transliteration, custom separator, length limit and strict empty-result errors. |
| [template](docs/template.md) | Tiny `{name}` interpolation with `{{`/`}}` escaping, strict mode that lists missing keys and formatting for primitive values. |
| [truncate](docs/truncate.md) | Shorten text to a maximum length at a word boundary with a custom ellipsis, never splitting surrogate pairs. |
| [wrap](docs/wrap.md) | Wrap text to a column width, preserving existing newlines, with word-boundary wrapping and hard-breaking of long words. |

## Usage

```ts
import { slugify } from "plainkit"

slugify("Привет, мир!") // "privet-mir"
```

Requires Node.js >= 22.18 (native TypeScript type stripping). No runtime dependencies.

## Development

```bash
npm install
npm run check   # rules check + typecheck + tests
```

## Contributing

- [AGENTS.md](AGENTS.md) — engineering rules: layout, code style, tests, docs, commits and the review checklist.
- [ROADMAP.md](ROADMAP.md) — planned utilities; the first unchecked item is next.
- [CHANGELOG.md](CHANGELOG.md) — what shipped when.
- [docs/](docs/) — one page per module.
- [scripts/check-rules.ts](scripts/check-rules.ts) — enforces the mechanical rules: file length, one
  export per file, tests and docs for every module, no `any`, no runtime dependencies.

Changes go through a short-lived branch (`feat/<module>`) with small Conventional Commits, a pull
request, a self-review against the checklist in `AGENTS.md`, green CI, and a rebase-merge. Direct
pushes to `main` are not allowed.

## License

MIT © Dima Zhuk
