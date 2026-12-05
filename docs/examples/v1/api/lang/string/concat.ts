import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const address = DString.concat("user", "@", "example.com");
//    ^?
// "user@example.com"

const filename = DCommon.pipe(
	"report",
	DString.concat(".pdf"),
);
// "report.pdf"
