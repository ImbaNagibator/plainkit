import { existsSync, readdirSync, readFileSync, statSync } from "node:fs"
import { join, resolve } from "node:path"
import { fileURLToPath } from "node:url"

export const MAX_LINES = 80

const VALUE_EXPORT_RE = /^export\s+(?:async\s+)?(function|const|class)\s+([A-Za-z_$][\w$]*)/gm
const TYPE_EXPORT_RE = /^export\s+(?:type|interface)\s+([A-Za-z_$][\w$]*)/gm
const DEFAULT_EXPORT_RE = /^export\s+default\b/m
const FORBIDDEN_RE = /(:\s*any\b|\bas\s+any\b|<any>|\bany\[\]|@ts-ignore|@ts-expect-error)/
const COMMENT_LINE_RE = /^\s*(\*|\/\/|\/\*)/
const TEST_BANNED_RE = /\.(skip|only)\s*\(|\btest\.todo\s*\(/

export interface SourceReport {
  readonly lines: number
  readonly exports: readonly string[]
  readonly violations: readonly string[]
}

interface ModuleContext {
  readonly readme: string
  readonly rootIndex: string
}

function codeOnly(source: string): string {
  return source
    .split("\n")
    .filter((line) => !COMMENT_LINE_RE.test(line))
    .join("\n")
}

function checkBarrel(source: string, code: string, violations: string[]): void {
  const strayLines = source
    .split("\n")
    .filter((line) => /\S/.test(line) && !/^\s*(\/\/|\/\*|\*|export\b)/.test(line))
  if (strayLines.length > 0) violations.push("index.ts is a barrel: only export lines are allowed")
  const declares = /^(?:export\s+)?(?:const|let|var|function|class|enum)\s/m.test(code)
  if (declares) violations.push("index.ts must re-export, not declare values locally")
}

/** Checks one source file against the splitting and hygiene rules. */
export function analyzeSource(fileName: string, source: string): SourceReport {
  const base = fileName.split("/").pop() ?? fileName
  const rawLines = source.split("\n")
  const lines = source.endsWith("\n") ? rawLines.length - 1 : rawLines.length
  const violations: string[] = []
  if (lines > MAX_LINES) violations.push(`has ${lines} lines (max ${MAX_LINES})`)

  const code = codeOnly(source)
  if (FORBIDDEN_RE.test(code)) violations.push("uses a forbidden construct (any / @ts-ignore / @ts-expect-error)")
  if (DEFAULT_EXPORT_RE.test(code)) violations.push("must not use default exports")

  const valueExports = [...code.matchAll(VALUE_EXPORT_RE)].map((match) => ({
    kind: match[1] ?? "",
    name: match[2] ?? "",
  }))
  const typeExports = [...code.matchAll(TYPE_EXPORT_RE)].map((match) => match[1] ?? "")
  const exported = valueExports.map((entry) => entry.name).filter((name) => name.length > 0)

  if (base === "index.ts") {
    checkBarrel(source, code, violations)
  } else if (base === "types.ts") {
    if (valueExports.length > 0) violations.push("types.ts may export only types and interfaces")
  } else if (base === "constants.ts") {
    if (valueExports.length === 0) violations.push("constants.ts must export at least one const")
    if (typeExports.length > 0) violations.push("constants.ts may export only consts")
    if (valueExports.some((entry) => entry.kind !== "const")) violations.push("constants.ts may export only consts")
  } else if (exported.length !== 1 || valueExports[0]?.kind !== "function") {
    violations.push("regular module files must export exactly one function")
  }

  return { lines, exports: exported, violations }
}

const readText = (file: string): string => readFileSync(file, "utf8")
const isDirectory = (path: string): boolean => existsSync(path) && statSync(path).isDirectory()

function checkModule(root: string, moduleName: string, context: ModuleContext, violations: string[]): void {
  const dir = join(root, "src", moduleName)
  const files = readdirSync(dir).filter((file) => file.endsWith(".ts")).sort()
  if (!files.includes("index.ts")) violations.push(`src/${moduleName}: missing index.ts barrel`)

  const exported: string[] = []
  for (const file of files) {
    const report = analyzeSource(file, readText(join(dir, file)))
    exported.push(...report.exports)
    for (const violation of report.violations) violations.push(`src/${moduleName}/${file}: ${violation}`)
  }

  const testDir = join(root, "test", moduleName)
  const testFiles = isDirectory(testDir) ? readdirSync(testDir).filter((file) => file.endsWith(".test.ts")).sort() : []
  if (testFiles.length === 0) violations.push(`test/${moduleName}: no test files found`)
  const testSources = testFiles.map((file) => readText(join(testDir, file)))
  if (testSources.some((source) => TEST_BANNED_RE.test(source))) {
    violations.push(`test/${moduleName}: skipped, focused or todo tests are not allowed`)
  }
  const joinedTests = testSources.join("\n")
  for (const name of exported) {
    if (!new RegExp(`\\b${name}\\b`).test(joinedTests)) {
      violations.push(`test/${moduleName}: no test mentions exported "${name}"`)
    }
  }

  if (!existsSync(join(root, "docs", `${moduleName}.md`))) violations.push(`docs/${moduleName}.md: missing module docs`)
  if (!context.readme.includes(`docs/${moduleName}.md`)) {
    violations.push(`README.md: module "${moduleName}" is not listed (add a link to docs/${moduleName}.md)`)
  }
  if (!context.rootIndex.includes(`./${moduleName}/index.ts`)) {
    violations.push(`src/index.ts: missing re-export of "./${moduleName}/index.ts"`)
  }
}

/** Checks the whole repository and returns a flat list of human-readable violations. */
export function checkRepo(root: string): string[] {
  const violations: string[] = []
  const packageJson = JSON.parse(readText(join(root, "package.json"))) as {
    dependencies?: Record<string, string>
  }
  if (packageJson.dependencies && Object.keys(packageJson.dependencies).length > 0) {
    violations.push("package.json: runtime dependencies are not allowed")
  }

  const srcRoot = join(root, "src")
  const modules = isDirectory(srcRoot)
    ? readdirSync(srcRoot).filter((name) => isDirectory(join(srcRoot, name))).sort()
    : []
  const context: ModuleContext = {
    readme: readText(join(root, "README.md")),
    rootIndex: readText(join(srcRoot, "index.ts")),
  }
  for (const moduleName of modules) checkModule(root, moduleName, context, violations)
  return violations
}

const invokedPath = process.argv[1]
const isMain = invokedPath !== undefined && resolve(invokedPath) === fileURLToPath(import.meta.url)
if (isMain) {
  const violations = checkRepo(process.cwd())
  if (violations.length === 0) {
    console.log("rules OK")
  } else {
    for (const violation of violations) console.error(`- ${violation}`)
    console.error(`\n${violations.length} rule violation(s)`)
    process.exitCode = 1
  }
}
