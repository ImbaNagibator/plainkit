/** Unit systems supported by the bytes module. */
export type ByteSystem = "si" | "binary"

/** Canonical byte units: decimal SI (kB) and binary IEC (KiB). */
export type ByteUnit =
  | "B"
  | "kB"
  | "MB"
  | "GB"
  | "TB"
  | "PB"
  | "EB"
  | "KiB"
  | "MiB"
  | "GiB"
  | "TiB"
  | "PiB"
  | "EiB"

/** Options controlling how `formatBytes` renders a byte count. */
export interface FormatBytesOptions {
  /** Unit system: `"si"` uses powers of 1000, `"binary"` uses powers of 1024. Defaults to `"si"`. */
  readonly system?: ByteSystem
  /** Maximum number of fractional digits, an integer from 0 to 20. Defaults to `2`. */
  readonly precision?: number
}

/** Validated format options with defaults applied, used internally by the bytes module. */
export interface ResolvedFormatBytesOptions {
  readonly system: ByteSystem
  readonly precision: number
}

/** Options controlling how `parseBytes` interprets a size string. */
export interface ParseBytesOptions {
  /** Unit used when the input has no unit suffix. Defaults to `"B"`. */
  readonly defaultUnit?: ByteUnit
}

/** Validated parse options with defaults applied, used internally by the bytes module. */
export interface ResolvedParseBytesOptions {
  readonly defaultUnit: ByteUnit
}
