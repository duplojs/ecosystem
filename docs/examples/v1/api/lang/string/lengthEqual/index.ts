import * as DString from "@duplojs-v1/lang/string";

declare const code: string;

if (DString.lengthEqual(code, 4)) {
	const character = DString.at(code, 2);
	//    ^?
}
