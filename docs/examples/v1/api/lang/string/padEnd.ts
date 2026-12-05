import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const label = DString.padEnd("ID", 5, ".");
//    ^?
// "ID..."

const patterned = DString.padEnd("ID", 7, "ab");
// "IDababa"

const unchanged = DString.padEnd("12345", 3, "0");
// "12345"

const piped = DCommon.pipe(
	"OK",
	DString.padEnd(4, "."),
);
// "OK.."
