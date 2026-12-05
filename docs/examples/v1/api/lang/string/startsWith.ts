import * as DString from "@duplojs-v1/lang/string";

declare const identifier: string;

if (DString.startsWith(identifier, "user-")) {
	void identifier;
	//    ^?
}
