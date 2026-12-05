import * as DString from "@duplojs-v1/lang/string";

const title = DString.capitalize("hello WORLD");
//    ^?

declare const code: string;

if (DString.lengthEqual(code, 4)) {
	const capitalized = DString.capitalize(code);
	//    ^?
}
