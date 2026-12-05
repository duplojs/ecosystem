import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const identifier = DString.padStart("42", 5, "0");
//    ^?
// "00042"

const patterned = DString.padStart("42", 7, "ab");
// "ababa42"

const unchanged = DString.padStart("12345", 3, "0");
// "12345"

const piped = DCommon.pipe(
	"7",
	DString.padStart(3, "0"),
);
// "007"
