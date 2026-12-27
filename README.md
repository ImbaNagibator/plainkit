# daily-forge

[![CI](https://github.com/ImbaNagibator/daily-forge/actions/workflows/ci.yml/badge.svg)](https://github.com/ImbaNagibator/daily-forge/actions/workflows/ci.yml)

A zero-dependency TypeScript toolkit that grows by one complete, tested utility every day.

An autonomous maintainer — a scheduled OpenCode agent — wakes up every day at **20:00 (Europe/Minsk)**,
picks the next item from [ROADMAP.md](ROADMAP.md), builds it test-first under the rules in
[AGENTS.md](AGENTS.md), and pushes the result here. `main` is always green: the rules check, strict
typecheck and tests must pass before every push, and CI re-runs them on GitHub.

## Modules

| Module | What it does |
| --- | --- |
| [slug](docs/slug.md) | Lowercase, URL-safe slugs with diacritic stripping, Cyrillic transliteration, custom separator, length limit and strict empty-result errors. |

## Usage

```ts
import { /* module functions */ } from "daily-forge"
```

Node.js >= 22.18 (native TypeScript type stripping). No runtime dependencies.

## Development

```bash
npm install
npm run check   # rules check + typecheck + tests
```

## How it works

- [AGENTS.md](AGENTS.md) — the maintainer's rules: layout, code style, tests, docs, commits, daily flow.
- [ROADMAP.md](ROADMAP.md) — the backlog; the first unchecked item is the next increment.
- [CHANGELOG.md](CHANGELOG.md) — what shipped when.
- [docs/](docs/) — one page per module.
- [scripts/check-rules.ts](scripts/check-rules.ts) — enforces the mechanical rules: file length, one
  export per file, tests and docs for every module, no `any`, no runtime dependencies.

## License

MIT © Dima Zhuk
