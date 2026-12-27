# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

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
