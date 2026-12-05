import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const character = DString.charAt("hello", 1);
//    ^?
// Result: "e".

const missing = DString.charAt("hello", 9);
// Result: "".

const initial = DCommon.pipe(
	"hello",
	DString.charAt(0),
);
// Result: "h".
