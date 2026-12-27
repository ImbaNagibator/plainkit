# AGENTS.md — engineering rules

These rules apply to every change in **plainkit**, a zero-dependency TypeScript toolkit of small,
tested utilities. They apply equally to humans and AI agents; `npm run check` enforces the
mechanical ones automatically.

## One increment = one branch = one pull request

Never commit directly to `main` and never push to `main` by hand. Every new utility (and every
change to an existing one) ships through a short-lived branch and a pull request that you review
yourself before merging.

### 1. Sync and branch

- Work inside the repository root. Run `git switch main && git pull --rebase origin main`.
- The working tree must be clean before you start; if it is not, stop and report it.
- If `node_modules` is missing, run `npm install` once. If `node` is not found, prepend
  `$HOME/.nvm/versions/node/v22.18.0/bin` to `PATH`; `gh` lives in `$HOME/.local/bin`.
- Read this file, `ROADMAP.md`, `README.md`, `CHANGELOG.md`, and one finished module under
  `src/` with its tests and docs to match the style.
- Pick the **first unchecked (`- [ ]`) item** in `ROADMAP.md`. If none is left, append five new
  candidate items in the same format, commit them as `docs(roadmap): propose next ideas` on the
  branch, then build the first new one.
- Create the branch: `git switch -c feat/<module>` (use `fix/<module>` for bug fixes).

### 2. Build it in mini commits (test-first)

Write tests first (red), then the smallest code that passes (green), then refactor. Every commit
must be one tiny, self-explanatory step that touches as few files as possible — ideally a single
file and well under 100 changed lines. Never mix unrelated files in one commit.

Typical commit sequence for a new module (each line is its own commit):

1. `test(<module>): add failing tests for <function>` — one commit per test file.
2. `feat(<module>): add <module> types` — `types.ts` only.
3. `feat(<module>): add <module> constants` — `constants.ts` only (when needed).
4. `feat(<module>): add <function>` — one commit per source file / function.
5. `feat(<module>): export <module> public API` — module barrel and root `src/index.ts`.
6. `docs(<module>): add module page` — `docs/<module>.md`.
7. `docs(<module>): list <module> in README and roadmap` — README row + roadmap checkbox
   (split into two commits if you prefer).
8. `docs(changelog): record <version>` — `CHANGELOG.md`.
9. `chore(release): <version>` — package version bump via `npm version minor --no-git-tag-version`.

Intermediate commits on the branch may be red; the final head of the branch must be green.
Never weaken, skip or delete a test to get green. Never commit `node_modules` or unrelated edits.

### 3. Verify

Run `npm run check` (rules + typecheck + tests) on the final branch head. It must pass with zero
violations and zero failures. Never open a pull request with a red head.

### 4. Open the pull request

```bash
git push -u origin feat/<module>
gh pr create --base main --head feat/<module> \
  --title "<type>(<module>): <short summary>" \
  --body "<what changed and why; checklist with check results>"
```

The PR body must state what was built, which roadmap item it closes, the verification commands
and their results (for example `npm run check` — rules OK, typecheck OK, 47 tests passed), and
the list of commits. Keep the PR small: one module per PR.

### 5. Review the pull request yourself — before merging

You are the reviewer of your own PR. Do this concretely, not as a formality:

1. Read the whole diff: `gh pr diff` and `git log --oneline main..HEAD`.
2. Go through the **Self-review checklist** below point by point against that diff.
3. Post the review on the PR: `gh pr review --comment --body "<verdict, findings, evidence>"`
   (findings first, then what is clean). If you find any problem: fix it in new mini commits on
   the same branch, push, and post a follow-up review comment. Only a PR with **no unresolved
   findings** may be merged.
4. Confirm CI on the PR is green: `gh pr checks --watch` (fix and push again if anything failed).

### 6. Merge, then sync

Only after the self-review comment is posted and the PR checks are green:

```bash
gh pr merge --rebase --delete-branch
git switch main && git pull --ff-only origin main
```

Rebase-merge keeps every mini commit in `main`'s history. If the local branch still exists, remove
it with `git branch -d feat/<module>`. Then confirm `git status` is clean and `git log --oneline -3`
shows your commits. Never force-push, never rewrite published history, never merge with failing
checks, never leave the PR open.

If something cannot be finished: restore a clean tree (`git checkout -- . && git clean -fd`),
switch back to `main`, delete the local branch, push nothing, and report the blocker. One
complete increment per PR — half-done work never lands. Never work outside this repository.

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
.github/workflows/ci.yml          CI: npm ci && npm run check on every push and pull request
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

## Code conventions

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
  `### Added` / `### Changed` / `### Fixed` bullets. Use the date of the change (Europe/Minsk).
- Bump the minor version for a new module (`npm version minor --no-git-tag-version`), the patch
  version for fixes.

## Self-review checklist (post the result on the PR)

- **Behavior**: the module fully implements its roadmap item; every option and error path works
  as documented.
- **Boundaries**: empty input, wrong types, unicode/Cyrillic, min/max length, duplicates,
  first/last item and error paths are handled and tested.
- **Determinism**: no hidden clock, locale, randomness or network; inputs are injected.
- **Splitting**: every `src/` file is at most 80 lines, one exported function per file, types and
  constants in their own files, barrels only re-export.
- **Types**: strict, no `any`, no casts hiding mismatches, explicit return types, JSDoc on every
  export.
- **Tests**: would fail without the code, exact assertions, no `.skip`/`.only`/`todo`, no
  weakened assertions.
- **Docs**: `docs/<module>.md` (purpose, usage, API table, edge cases), README row, roadmap
  checked, CHANGELOG entry, semver bump.
- **Hygiene**: no debug logs, commented-out code, unused imports, secrets or temporary files; no
  runtime dependencies added.
- **Commits**: mini commits, Conventional Commits scoped by the module, each one logical step.
- **Evidence**: `npm run check` result and PR CI status are quoted in the PR body or review.

## Report format (final message of an increment)

```
<YYYY-MM-DD> — <module>
Built: <1–2 sentences about what shipped>
Files: <n> new, <m> changed
Checks: rules OK; typecheck OK; <n> tests passed; PR CI green
Commits: <short hash> <subject>   (one per line)
PR: #<number> <url> (self-reviewed, rebase-merged)
Merged: main @ <short hash>
Next: <next unchecked roadmap item, or "roadmap empty — new ideas proposed">
```
