import * as DString from "@duplojs-v1/lang/string";

declare const identifier: string;

if (DString.isComposedOf(identifier, ["a-z", "0-9"])) {
	const checked = identifier;
	//    ^?
}
