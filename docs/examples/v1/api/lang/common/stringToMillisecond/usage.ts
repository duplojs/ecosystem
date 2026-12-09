import * as DCommon from "@duplojs-v1/lang/common";

// 1_250
const withNumber = DCommon.stringToMillisecond("1s", 250);
// 250
const numberFirst = DCommon.stringToMillisecond(250, "1s");
// 1_000
const zeroInMiddle = DCommon.stringToMillisecond("1s", 0, "2s");
