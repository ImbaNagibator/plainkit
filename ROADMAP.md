# Roadmap

Work proceeds top to bottom: the **first unchecked item** is the next increment. Finished items
stay in place as a record of what shipped. When the list runs out, append five new candidates in
the same format before starting the next one.

## Phase 1 — Text & strings

- [x] **slug** — URL-safe slugify: lowercase, strip diacritics, transliterate Cyrillic, configurable separator and max length, strict mode that throws on empty results.
- [x] **truncate** — truncate text to a maximum length at a word boundary when possible, with a custom ellipsis, never cutting a surrogate pair.
- [ ] **template** — tiny `{name}` interpolation with `{{` escaping, strict mode for unknown keys, and a list of missing keys in the error.
- [ ] **plural** — pluralize a word for a count with `en` and `ru` rules (one/few/many/other), custom word forms.
- [ ] **case** — convert identifiers between `camelCase`, `PascalCase`, `snake_case`, `kebab-case` and `CONSTANT_CASE`, handling acronyms and digits.
- [ ] **wrap** — wrap text to a column width, preserving existing newlines, with configurable break on words and hard-break of long words.

## Phase 2 — Numbers & time

- [ ] **bytes** — format and parse byte sizes in SI (kB) and binary (KiB) units with configurable precision and locale-independent parsing.
- [ ] **duration** — parse and format human durations like `1h 30m`, `500ms`, `2d`, with compact and verbose output.
- [ ] **relative-time** — format a timestamp relative to a given "now" in `en` and `ru` (`5 minutes ago`, `через 2 дня`) without `Intl.RelativeTimeFormat` locale surprises.
- [ ] **range** — numeric helpers: `clamp`, `lerp`, `inverseLerp`, `mapRange`, `snapToStep`, each as its own tiny file with boundary handling.
- [ ] **stats** — `mean`, `median`, `percentile` and `standardDeviation` for non-empty numeric lists, with clear errors for empty input.

## Phase 3 — Collections

- [ ] **group-by** — group items by a key function into a `Map` or plain object, preserving insertion order.
- [ ] **chunk** — split an array into chunks of a size, with a typed `window` helper for sliding windows.
- [ ] **deep-equal** — structural equality for JSON-like values plus `Date`, `Map`, `Set` and typed arrays.
- [ ] **unique-by** — deduplicate items by a key function or deep equality, keeping the first occurrence.
- [ ] **sort-by** — stable multi-key sorting with per-key direction, handling `undefined` and mixed strings/numbers predictably.

## Phase 4 — Parsing & validation

- [ ] **csv** — RFC 4180 CSV parse/serialize: quoted fields, escaped quotes, embedded newlines, CRLF/LF, optional header mapping.
- [ ] **dotenv** — parse `.env` text: comments, `export` prefix, single/double quotes, escapes, and a clear error with line numbers for malformed lines.
- [ ] **querystring** — parse and build query strings with repeated keys, optional array mode, and proper percent-encoding of unicode.
- [ ] **semver** — parse, format and compare semantic versions, with simple range checks (`^`, `~`, `>=`, `<`).
- [ ] **schema** — minimal runtime schema validator for `string`, `number`, `boolean`, `object`, `array` and `optional`, returning typed results and readable errors.

## Phase 5 — Async & control flow

- [ ] **retry** — retry an async function with exponential backoff, jitter, attempt limit and `AbortSignal` support.
- [ ] **debounce** — debounce and throttle factories with `cancel`/`flush` methods and typed arguments.
- [ ] **timeout** — race a promise against a timeout with cleanup and an `AbortSignal` passed to the task.
- [ ] **task-queue** — concurrency-limited async queue with `push`, `drain`, error propagation and per-task results.
- [ ] **memoize** — memoize sync functions with a custom key resolver and optional max size (LRU eviction).

## Phase 6 — Encoding & data

- [ ] **base64url** — encode/decode UTF-8 strings to base64url and hex, with strict validation of malformed input.
- [ ] **hash** — small non-cryptographic hashes: FNV-1a 32-bit and DJB2, hex output, unicode-safe.
- [ ] **luhn** — Luhn checksum validate/generate for card-like digit strings, ignoring spaces and dashes.
- [ ] **markdown-table** — build and align Markdown tables from rows, escaping pipes and newlines, with column alignment.
- [ ] **jsonl** — parse and stringify JSON Lines with line-numbered errors and streaming-friendly helpers.
- [ ] **deep-clone** — clone JSON-like values plus `Date`, `Map`, `Set` and typed arrays, preserving cycles safely.

## Phase 7 — Polish

- [ ] **cli** — a small `bin/plainkit.ts` CLI exposing finished modules as subcommands (`slug`, `bytes`, `duration`, ...), with `--help` and per-command usage.
- [ ] **examples** — a `docs/examples.md` cookbook showing realistic combinations of the modules.
- [ ] **perf-notes** — a short `docs/performance.md` with input-size notes and micro-benchmarks for the library.
