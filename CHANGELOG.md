# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [0.10.0] - 2027-01-02

### Added

- `relative-time` module: `formatRelativeTime()` formats a timestamp (epoch milliseconds or `Date`)
  relative to a required `now` in `en` and `ru` without `Intl.RelativeTimeFormat`, rendering past
  times (`5 minutes ago`, `5 минут назад`), future times (`in 2 days`, `через 2 дня`) and
  differences that round to zero (`just now`, `только что`). Units are chosen automatically from
  seconds up to 365-day years with rounded amounts promoted at unit limits, English singular/plural
  labels, and Russian one/few/many forms in the accusative case. Includes `docs/relative-time.md`
  and unit tests for every helper.

## [0.9.0] - 2027-01-01

### Added

- `duration` module: `parseDuration()` parses compact (`1h 30m`, `500ms`, `2d`) and verbose
  (`1 hour 30 minutes`) duration strings into milliseconds, accepting mixed, repeated and
  out-of-order units, dot decimals, a leading sign that applies to the whole duration, a
  configurable `defaultUnit` for bare numbers, and clear errors for malformed input, unknown units
  and overflow. `formatDuration()` renders milliseconds as compact or verbose text with
  singular/plural labels, rounding to the nearest millisecond, splitting into weeks, days, hours,
  minutes, seconds and milliseconds, omitting zero components, and rejecting non-finite or
  out-of-range values. Includes `docs/duration.md` and unit tests for every helper.

## [0.8.0] - 2027-01-01

### Added

- `bytes` module: `formatBytes()` renders byte counts in decimal SI (`B`, `kB`, `MB`, ..., `EB`)
  and binary IEC (`B`, `KiB`, `MiB`, ..., `EiB`) units with configurable `system` and `precision`
  (0-20 fractional digits, trailing zeros stripped), negative values and locale-independent
  output. `parseBytes()` parses size strings with optional sign, dot decimals, whitespace and
  case-insensitive SI/IEC units, a configurable `defaultUnit`, and clear errors for malformed
  input, unknown units and overflow. Includes `docs/bytes.md` and unit tests for every helper.

## [0.7.0] - 2026-12-31

### Added

- `wrap` module: `wrap()` breaks text into lines of at most `width` Unicode code points,
  preserving existing newlines and blank lines, normalizing CRLF/CR to LF, wrapping at word
  boundaries with whitespace collapsing (`breakWords`, default `true`), hard-breaking words longer
  than `width` (or keeping them intact with `breakLongWords: false`), hard-cutting lines when
  `breakWords: false`, and throwing clear errors for non-string text or invalid options. Includes
  `docs/wrap.md` and unit tests for every helper.

## [0.6.0] - 2026-12-30

### Added

- `case` module: `convertCase()` converts identifiers between `camel`, `pascal`, `snake`, `kebab`
  and `constant` styles, splitting on separators, camel-case transitions, acronym boundaries and
  uppercase letters after digits, keeping digits attached to the preceding word, handling Unicode
  and Cyrillic letters, and throwing clear errors for non-string input or unsupported styles.
  Includes `docs/case.md` and unit tests for every helper.

## [0.5.0] - 2026-12-29

### Added

- `plural` module: `plural()` selects a word form for a count using built-in `en` (one/other)
  and `ru` (one/few/many/other) rules, custom forms per category with fallback to `other`,
  absolute values for negative counts, fractions as `other`, and clear errors for invalid
  counts, forms or options. Includes `docs/plural.md` and unit tests for every helper.

## [0.4.0] - 2026-12-28

### Added

- `template` module: `template()` interpolates `{name}` placeholders with string, number,
  boolean and bigint values, collapses `{{`/`}}` into literal braces, leaves malformed braces and
  missing placeholders untouched by default, and in `strict: true` mode throws an error listing
  every missing key in first-appearance order. Includes `docs/template.md` and unit tests for
  every helper.

## [0.3.0] - 2026-12-27

### Added

- `truncate` module: `truncate()` shortens text to a maximum length in Unicode code points,
  cutting at a word boundary when possible (or hard-cutting with `wordBoundary: false`), with a
  configurable `ellipsis` including `""` and `"…"`, never exceeding `maxLength` or splitting a
  surrogate pair. Includes `docs/truncate.md` and unit tests for every helper.

## [0.2.0] - 2026-12-27

### Added

- `slug` module: `slugify()` turns text into a lowercase, URL-safe slug with NFKD diacritic
  stripping, Cyrillic and non-decomposing Latin transliteration, a configurable single-character
  separator, optional word-boundary-aware maximum length, and strict mode that throws on empty
  results. Includes `docs/slug.md` and unit tests for every helper.

## [0.1.0] - 2026-12-27

### Added

- Repository scaffold: engineering rules (`AGENTS.md`), roadmap, changelog, CI workflow and the
  self-checking rules script (`scripts/check-rules.ts`) with tests.
