import * as DString from "@duplojs-v1/lang/string";

const identifier = DString.toLowerCase("Order-ID_42");
//    ^?

declare const source: string & DString.MinCharacters<3>;

const result = DString.toLowerCase(source);
//    ^?
