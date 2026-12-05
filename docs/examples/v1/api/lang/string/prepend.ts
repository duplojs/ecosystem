import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const address = DString.prepend("example.com", "https://", "www.");
//    ^?
// "https://www.example.com"

const filename = DCommon.pipe(
	"report.pdf",
	DString.prepend("draft-"),
);
// "draft-report.pdf"
