import assert from "node:assert/strict"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { describe, test } from "node:test"
import { MAX_LINES, analyzeSource, checkRepo } from "../scripts/check-rules.ts"

const GOOD_MODULE_FILE = [
  "/**",
  " * Greets a person by name.",
  " * @param name - who to greet",
  " * @returns the greeting",
  " */",
  "export function greet(name: string): string {",
  "  return `Hello, ${name}!`",
  "}",
  "",
].join("\n")

function hasViolation(violations: readonly string[], fragment: string): boolean {
  return violations.some((violation) => violation.includes(fragment))
}

describe("analyzeSource", () => {
  test("accepts a single well-formed exported function", () => {
    const report = analyzeSource("greet.ts", GOOD_MODULE_FILE)
    assert.deepEqual(report.violations, [])
    assert.deepEqual(report.exports, ["greet"])
    assert.equal(report.lines, 8)
  })

  test("flags files longer than MAX_LINES", () => {
    const source = `${"// filler\n".repeat(MAX_LINES)}${GOOD_MODULE_FILE}`
    const report = analyzeSource("greet.ts", source)
    assert.ok(report.lines > MAX_LINES)
    assert.ok(hasViolation(report.violations, `has ${report.lines} lines (max ${MAX_LINES})`))
  })

  test("flags more than one export in a regular file", () => {
    const source = `${GOOD_MODULE_FILE}export const extra = 1\n`
    assert.ok(hasViolation(analyzeSource("greet.ts", source).violations, "exactly one function"))
  })

  test("flags any and ts-ignore comments in code", () => {
    const source = "export function greet(name: any): string {\n  // @ts-ignore\n  return name\n}\n"
    const violations = analyzeSource("greet.ts", source).violations
    assert.ok(hasViolation(violations, "forbidden construct"))
  })

  test("allows several type exports in types.ts", () => {
    const source = "export interface Options { readonly raw?: boolean }\nexport type Mode = \"strict\" | \"loose\"\n"
    assert.deepEqual(analyzeSource("types.ts", source).violations, [])
  })

  test("rejects value exports in types.ts", () => {
    const source = "export interface Options {}\nexport const mode = 1\n"
    assert.ok(hasViolation(analyzeSource("types.ts", source).violations, "only types and interfaces"))
  })

  test("allows several const exports in constants.ts", () => {
    const source = "export const A = 1\nexport const B = 2\n"
    assert.deepEqual(analyzeSource("constants.ts", source).violations, [])
  })

  test("rejects functions in constants.ts", () => {
    const source = "export function a(): number {\n  return 1\n}\n"
    assert.ok(hasViolation(analyzeSource("constants.ts", source).violations, "only consts"))
  })

  test("allows a barrel index.ts with re-exports only", () => {
    const source = 'export { greet } from "./greet.ts"\nexport type { Options } from "./types.ts"\n'
    assert.deepEqual(analyzeSource("index.ts", source).violations, [])
  })

  test("rejects local declarations in a barrel", () => {
    const source = 'export { greet } from "./greet.ts"\nexport const local = 1\n'
    assert.ok(hasViolation(analyzeSource("index.ts", source).violations, "must re-export"))
  })

  test("rejects default exports", () => {
    const source = "export default function greet(): string {\n  return \"hi\"\n}\n"
    assert.ok(hasViolation(analyzeSource("greet.ts", source).violations, "default exports"))
  })
})

describe("checkRepo", () => {
  test("accepts a complete module and reports missing pieces", () => {
    const root = mkdtempSync(join(tmpdir(), "daily-forge-rules-"))
    try {
      mkdirSync(join(root, "src", "greet"), { recursive: true })
      mkdirSync(join(root, "test", "greet"), { recursive: true })
      mkdirSync(join(root, "docs"), { recursive: true })
      writeFileSync(join(root, "package.json"), JSON.stringify({ name: "fixture", version: "0.0.0" }))
      writeFileSync(join(root, "README.md"), "| [greet](docs/greet.md) | greets |\n")
      writeFileSync(join(root, "src", "index.ts"), 'export * from "./greet/index.ts"\n')
      writeFileSync(join(root, "src", "greet", "greet.ts"), GOOD_MODULE_FILE)
      writeFileSync(join(root, "src", "greet", "index.ts"), 'export { greet } from "./greet.ts"\n')
      writeFileSync(join(root, "test", "greet", "greet.test.ts"), 'import { greet } from "../../src/greet/index.ts"\ngreet("a")\n')
      writeFileSync(join(root, "docs", "greet.md"), "# greet\n")

      assert.deepEqual(checkRepo(root), [])

      rmSync(join(root, "docs", "greet.md"))
      assert.ok(hasViolation(checkRepo(root), "docs/greet.md: missing module docs"))
    } finally {
      rmSync(root, { recursive: true, force: true })
    }
  })
})
