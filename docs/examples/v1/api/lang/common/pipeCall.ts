import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const length = DCommon.pipe(
	"  DuploJS  ",
	DString.trim,
	DCommon.pipeCall(DString.length),
);
// 7
void length;
//    ^?
