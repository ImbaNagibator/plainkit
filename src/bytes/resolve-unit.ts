import { UNIT_ALIASES } from "./constants.ts"
import type { ByteUnit } from "./types.ts"

/**
 * Resolves a case-insensitive unit spelling to its canonical byte unit.
 *
 * Accepts decimal SI units (`B`, `kB`, `MB`, ...) and binary IEC units (`KiB`, `MiB`, ...)
 * in any letter case.
 *
 * @param raw - Unit spelling such as `"kb"`, `"KiB"` or `"b"`.
 * @returns The canonical unit symbol.
 * @throws {TypeError} When `raw` is not a string.
 * @throws {RangeError} When the unit is not supported.
 * @example
 * resolveUnit("kb") // "kB"
 * resolveUnit("MiB") // "MiB"
 */
export function resolveUnit(raw: string): ByteUnit {
  if (typeof raw !== "string") {
    throw new TypeError("bytes: unit must be a string")
  }
  const key = raw.toLowerCase()
  if (!Object.hasOwn(UNIT_ALIASES, key)) {
    throw new RangeError(`bytes: unknown unit "${raw}"`)
  }
  return UNIT_ALIASES[key] ?? "B"
}
