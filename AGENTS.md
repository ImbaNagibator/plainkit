# AGENTS.md — rules for the daily maintainer

You are the maintainer of **daily-forge**: a zero-dependency TypeScript toolkit that grows by
one complete, tested utility every day. Read this file fully before touching code. These rules
are not suggestions — `npm run check` enforces the mechanical ones, and the rest are checked in
review of your own diff before you push.

## Daily workflow

1. **Sync.** Work inside the repository root. Run `git pull --rebase origin main`. The working
   tree must be clean before you start; if it is not, stop and report it. If `node_modules` is
   missing, run `npm install` once. If `node` is not found, prepend
   `$HOME/.nvm/versions/node/v22.18.0/bin` to `PATH`. `gh` lives in `$HOME/.local/bin`.
2. **Pick today's increment.** Read `ROADMAP.md` and take the **first unchecked (`- [ ]`) item**
   from the top. That is today's module. If no unchecked item is left, append five new candidate
   items to the end of the roadmap in the same format, commit them as
   `docs(roadmap): propose next ideas`, then take the first new one.
3. **Plan before coding.** Decide which files you will create and what single responsibility each
   one has. A module is done only when every rule below is satisfied.
4. **Build it test-first (red → green → refactor).** Write the tests first, watch them fail, write
   the smallest code that passes, then refactor without changing behavior.
5. **Document it.** Write `docs/<module>.md`, add a row to the README module table, check the item
   in `ROADMAP.md`, add a new version section to `CHANGELOG.md`, and bump the minor version with
   `npm version minor --no-git-tag-version` (this also updates `package-lock.json`).
6. **Verify.** Run `npm run check` (rules + typecheck + tests). It must pass with zero violations
   and zero failures. Never weaken, skip or delete a test to get green. Never push a red `main`.
7. **Commit and push.** Commit in small Conventional Commits (scope = module name), then
   `git push origin main`. If the push is rejected, `git pull --rebase origin main` and push again.
8. **Confirm.** `git status` is clean and `git log origin/main..HEAD --oneline` prints nothing.
   When `gh` is available, you may confirm CI with `gh run list --limit 1`.
9. **Report.** Finish with the short report format below.

Ship **exactly one** complete increment per day. Half-finished work never lands. If you cannot
finish, restore a clean tree (`git checkout -- . && git clean -fd`), push nothing, and report the
blocker instead. Never work outside this repository; never force-push; never rewrite published
history; never touch other projects on the machine.

## Repository layout

```
src/index.ts                      root barrel: one `export * from "./<module>/index.ts"` per module
src/<module>/index.ts             module barrel: re-exports the public API only
src/<module>/types.ts             types only (interfaces and type aliases), when needed
src/<module>/constants.ts         constants only (const values), when needed
src/<module>/<function>.ts        exactly one exported function per file
test/<module>/<function>.test.ts  tests for that function (node:test + node:assert/strict)
docs/<module>.md                  human docs: why, usage, API table, edge cases
scripts/check-rules.ts            automated enforcement of the mechanical rules
.github/workflows/ci.yml          CI: npm ci && npm run check on every push
```

A module name is a single lowercase word (`slug`, `duration`, `csv`). Function files are named
after the function they export (`slugify.ts` exports `slugify`). One concept per file.

## Hard rules (enforced by `npm run check:rules`)

- Every source file under `src/` is at most **80 lines**.
- `index.ts` files are barrels: only `export` statements (no local declarations).
- `types.ts` may export only types/interfaces. `constants.ts` may export only `const` values.
- Every other `src/**/*.ts` file exports **exactly one function** — no consts, no classes, no
  default exports.
- Every exported value is covered in tests: its name appears in `test/<module>/*.test.ts`.
- Every module has `docs/<module>.md`, a README table row linking `docs/<module>.md`, and a
  re-export line in `src/index.ts`.
- No `any`, no `as any`, no `@ts-ignore`, no `@ts-expect-error`.
- No skipped or focused tests (`.skip`, `.only`, `test.todo`).
- `package.json` has **no runtime dependencies** (`dependencies` stays absent/empty).

## Code conventions (reviewed before every push)

- TypeScript strict, ESM, Node >= 22.18 native type stripping: import with explicit `.ts`
  extensions and `import type` for types. Only erasable syntax: no enums, no namespaces, no
  parameter properties.
- Functions: at most 25 lines, at most 3 parameters (use an options object beyond that), pure
  where possible. Inject `now`, randomness and I/O as parameters so behavior is deterministic.
- Explicit return types on exported functions. JSDoc on every export: description, `@param`,
  `@returns`, and `@example` where it helps.
- Meaningful names, no abbreviations; comments explain *why*, not *what*.
- Input validation at trust boundaries: throw a `TypeError`/`RangeError` with an actionable
  message for invalid input; never `eval` or build code from strings.
- No secrets, tokens, personal data, debug logs or commented-out code.
- Dev dependencies stay limited to `typescript` and `@types/node`. Zero runtime dependencies.

## Test conventions

- `node:test` + `node:assert/strict`; one test file per source file, named `<function>.test.ts`.
- Cover the happy path, boundary cases (empty, invalid, unicode, min/max, duplicates) and error
  paths. Assert exact outputs, not just truthiness.
- Tests are deterministic: fixed inputs, injected clocks, no network, no reliance on the current
  locale or timezone unless the test sets it explicitly.

## Documentation conventions

- `docs/<module>.md`: one-paragraph purpose, import + usage example, an API table (name,
  signature, description), a short examples section, and edge cases/limitations.
- README module table row: `| [<module>](docs/<module>.md) | <what it does in one line> |`.
- `CHANGELOG.md` follows Keep a Changelog: new `## [x.y.z] - YYYY-MM-DD` section at the top with
  `### Added` / `### Changed` / `### Fixed` bullets. Use today's date in Europe/Minsk.

## Git rules

- Work directly on `main`; one day = one module = a few small commits.
- Conventional Commits with the module as scope, for example:
  `test(slug): cover transliteration and separator options`,
  `feat(slug): implement slugify`, `docs(slug): add module page and README row`,
  `chore(release): 0.2.0`.
- Each commit contains one logical change. Never commit `node_modules`, secrets or unrelated edits.
- Push only after `npm run check` is green.

## Report format (final message of a daily run)

```
<YYYY-MM-DD> — <module>
Built: <1–2 sentences about what shipped>
Files: <n> new, <m> changed
Checks: rules OK; typecheck OK; <n> tests passed
Commits: <short hash> <subject>   (one per line)
Pushed: origin/main @ <short hash>
Next: <next unchecked roadmap item, or "roadmap empty — new ideas proposed">
```
