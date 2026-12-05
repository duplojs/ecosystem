import * as DString from "@duplojs-v1/lang/string";

const code = DString.toUpperCase("ab-42_xY");
//    ^?

declare const source: string & DString.MinCharacters<3>;

const result = DString.toUpperCase(source);
//    ^?
