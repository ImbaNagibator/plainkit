import { BINARY_UNITS, SI_UNITS } from "./constants.ts"
import type { ByteUnit } from "./types.ts"

/**
 * Returns the number of bytes represented by one unit.
 *
 * SI units are powers of 1000 and binary IEC units are powers of 1024; `B` is 1 in both.
 *
 * @param unit - Canonical byte unit.
 * @returns The multiplier in bytes.
 * @throws {RangeError} When `unit` is not a supported byte unit.
 * @example
 * unitMultiplier("kB") // 1000
 * unitMultiplier("KiB") // 1024
 */
export function unitMultiplier(unit: ByteUnit): number {
  const siIndex = SI_UNITS.indexOf(unit)
  if (siIndex !== -1) return 1000 ** siIndex
  const binaryIndex = BINARY_UNITS.indexOf(unit)
  if (binaryIndex !== -1) return 1024 ** binaryIndex
  throw new RangeError(`bytes: unknown unit "${String(unit)}"`)
}
