import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const labelLength = DCommon.pipe(
	"  DuploJS  ",
	DString.trim,
	DString.toUpperCase,
	DString.length,
);
// 7
void labelLength;
//    ^?
