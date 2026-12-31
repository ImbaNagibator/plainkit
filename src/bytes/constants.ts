import type { ByteSystem, ByteUnit } from "./types.ts"

/** Unit system used when no `system` option is given. */
export const DEFAULT_SYSTEM: ByteSystem = "si"

/** Maximum number of fractional digits used when no `precision` option is given. */
export const DEFAULT_PRECISION = 2

/** Unit assumed by `parseBytes` when the input has no unit suffix. */
export const DEFAULT_UNIT: ByteUnit = "B"

/** Decimal SI units, each 1000 times the previous one. */
export const SI_UNITS: readonly ByteUnit[] = ["B", "kB", "MB", "GB", "TB", "PB", "EB"]

/** Binary IEC units, each 1024 times the previous one. */
export const BINARY_UNITS: readonly ByteUnit[] = ["B", "KiB", "MiB", "GiB", "TiB", "PiB", "EiB"]

/** Case-insensitive unit spellings accepted by parsing and `defaultUnit`. */
export const UNIT_ALIASES: Readonly<Record<string, ByteUnit>> = {
  b: "B",
  kb: "kB",
  mb: "MB",
  gb: "GB",
  tb: "TB",
  pb: "PB",
  eb: "EB",
  kib: "KiB",
  mib: "MiB",
  gib: "GiB",
  tib: "TiB",
  pib: "PiB",
  eib: "EiB",
}
