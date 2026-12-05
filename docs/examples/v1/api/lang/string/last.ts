import * as DString from "@duplojs-v1/lang/string";

const finalCharacter = DString.last("hello");
//    ^?

const result = DString.last("");
//    ^?

declare const name: string;
if (DString.isNotEmpty(name)) {
	const lastCharacter = DString.last(name);
	//    ^?
}
