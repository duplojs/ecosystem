import * as DString from "@duplojs-v1/lang/string";

declare const code: string & DString.LengthEqual<5> & DString.AllowedCharacters<"0-9">;

const withoutFirst = DString.shift(code);
//    ^?

const empty = DString.shift("");
// ""
