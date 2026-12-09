import * as DCommon from "@duplojs-v1/lang/common";

declare const displayName: string | null;

if (DCommon.falsy(displayName)) {
	const missingName = displayName;
	//    ^?
}

// true
DCommon.falsy(0);
// false
DCommon.falsy("Ada");
