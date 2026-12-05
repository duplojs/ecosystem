import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const suffix = DString.substring("invoice-2024", 8);
//    ^?
// "2024"

const portion = DCommon.pipe(
	"abcdef",
	DString.substring(4, 1),
);
// "bcd"

const fromStart = DString.substring("abcdef", -3, 2);
// "ab"

declare const code: string & DString.LengthEqual<5> & DString.AllowedCharacters<"0-9">;

const part = DString.substring(code, 1, 3);
//    ^?
