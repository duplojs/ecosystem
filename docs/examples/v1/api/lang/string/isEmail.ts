import * as DArray from "@duplojs-v1/lang/array";
import * as DString from "@duplojs-v1/lang/string";

declare const input: string;

if (DString.isEmail(input)) {
	const parts = DString.split(input, "@");
	//    ^?
	const domain = DArray.at(parts, 1);
	//    ^?
}
