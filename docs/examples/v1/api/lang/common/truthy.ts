import * as DCommon from "@duplojs-v1/lang/common";

declare const displayName: string | null;

if (DCommon.truthy(displayName)) {
	const name = displayName;
	//    ^?
}

// false
DCommon.truthy(0);
// true
DCommon.truthy("Ada");
