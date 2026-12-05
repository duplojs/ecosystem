import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const prefix = DString.slice("invoice-2024", 0, 7);
//    ^?
// "invoice"

const year = DCommon.pipe(
	"invoice-2024",
	DString.slice(-4, 12),
);
// "2024"

const reversed = DString.slice("abcdef", 4, 1);
// ""

declare const code: string & DString.LengthEqual<5> & DString.AllowedCharacters<"0-9">;

const part = DString.slice(code, 1, 3);
//    ^?
