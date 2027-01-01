import assert from "node:assert/strict"
import { describe, test } from "node:test"
import { COMPACT_UNITS, VERBOSE_UNITS } from "../../src/duration/constants.ts"
import { formatDurationPart } from "../../src/duration/format-duration-part.ts"
import type { DurationStyle, DurationUnit } from "../../src/duration/types.ts"

describe("formatDurationPart", () => {
  test("renders compact components without a space", () => {
    assert.equal(formatDurationPart({ unit: "w", value: 2 }, "compact"), "2w")
    assert.equal(formatDurationPart({ unit: "d", value: 2 }, "compact"), "2d")
    assert.equal(formatDurationPart({ unit: "h", value: 1 }, "compact"), "1h")
    assert.equal(formatDurationPart({ unit: "m", value: 30 }, "compact"), "30m")
    assert.equal(formatDurationPart({ unit: "s", value: 5 }, "compact"), "5s")
    assert.equal(formatDurationPart({ unit: "ms", value: 500 }, "compact"), "500ms")
  })

  test("renders verbose components with singular and plural labels", () => {
    assert.equal(formatDurationPart({ unit: "w", value: 1 }, "verbose"), "1 week")
    assert.equal(formatDurationPart({ unit: "w", value: 2 }, "verbose"), "2 weeks")
    assert.equal(formatDurationPart({ unit: "d", value: 1 }, "verbose"), "1 day")
    assert.equal(formatDurationPart({ unit: "d", value: 3 }, "verbose"), "3 days")
    assert.equal(formatDurationPart({ unit: "h", value: 1 }, "verbose"), "1 hour")
    assert.equal(formatDurationPart({ unit: "h", value: 4 }, "verbose"), "4 hours")
    assert.equal(formatDurationPart({ unit: "m", value: 1 }, "verbose"), "1 minute")
    assert.equal(formatDurationPart({ unit: "m", value: 30 }, "verbose"), "30 minutes")
    assert.equal(formatDurationPart({ unit: "s", value: 1 }, "verbose"), "1 second")
    assert.equal(formatDurationPart({ unit: "s", value: 5 }, "verbose"), "5 seconds")
    assert.equal(formatDurationPart({ unit: "ms", value: 1 }, "verbose"), "1 millisecond")
    assert.equal(formatDurationPart({ unit: "ms", value: 0 }, "verbose"), "0 milliseconds")
  })

  test("exposes compact suffixes and verbose labels for every unit", () => {
    assert.deepEqual(Object.keys(COMPACT_UNITS), ["w", "d", "h", "m", "s", "ms"])
    assert.equal(COMPACT_UNITS.ms, "ms")
    assert.deepEqual(VERBOSE_UNITS.h, { one: "hour", many: "hours" })
    assert.equal(VERBOSE_UNITS.ms.one, "millisecond")
    assert.equal(VERBOSE_UNITS.w.many, "weeks")
  })

  test("rejects malformed parts", () => {
    assert.throws(() => formatDurationPart(null as unknown as never, "compact"), TypeError)
    assert.throws(() => formatDurationPart(undefined as unknown as never, "compact"), TypeError)
    assert.throws(
      () => formatDurationPart({ unit: "h", value: -1 }, "compact"),
      /non-negative integer/,
    )
    assert.throws(
      () => formatDurationPart({ unit: "h", value: 1.5 }, "compact"),
      RangeError,
    )
    assert.throws(
      () => formatDurationPart({ unit: "y" as unknown as DurationUnit, value: 1 }, "compact"),
      /unknown unit "y"/,
    )
  })

  test("rejects unsupported styles", () => {
    assert.throws(
      () => formatDurationPart({ unit: "h", value: 1 }, "short" as unknown as DurationStyle),
      /style/,
    )
  })
})
