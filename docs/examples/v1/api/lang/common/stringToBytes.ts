// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";

// 1_536
const fileSize = DCommon.stringToBytes("1.5kb");
// 2_097_152
const bufferSize = DCommon.stringToBytes("2mb");
// 1
const fractionalByte = DCommon.stringToBytes("1.5b");
// 512
const alreadyInBytes = DCommon.stringToBytes(512);

// @ts-expect-error The unit must be lowercase and supported.
DCommon.stringToBytes("1KiB");
