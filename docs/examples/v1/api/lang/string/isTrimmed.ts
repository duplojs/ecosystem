import * as DString from "@duplojs-v1/lang/string";

declare const name: string;

if (DString.isTrimmed(name) && DString.isNotEmpty(name)) {
	const validName = name;
	//    ^?
}
