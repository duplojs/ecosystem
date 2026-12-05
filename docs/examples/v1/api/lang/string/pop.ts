import * as DString from "@duplojs-v1/lang/string";

declare const code: string & DString.LengthEqual<5> & DString.AllowedCharacters<"0-9">;

const withoutLast = DString.pop(code);
//    ^?

const empty = DString.pop("");
// ""
