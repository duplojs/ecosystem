// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";

// 65_250
const delay = DCommon.stringToMillisecond("1m", "5s", "250ms");
// 1_800_000
const halfHour = DCommon.stringToMillisecond("0.5h");
// 1
const fractionalMillisecond = DCommon.stringToMillisecond("1.5ms");

// @ts-expect-error Each duration requires a supported unit.
DCommon.stringToMillisecond("5seconds");
