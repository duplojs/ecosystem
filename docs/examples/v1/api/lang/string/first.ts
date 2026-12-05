import * as DString from "@duplojs-v1/lang/string";

const initial = DString.first("hello");
//    ^?

const result = DString.first("");
//    ^?
declare const name: string;
if (DString.isNotEmpty(name)) {
	const firstCharacter = DString.first(name);
	//    ^?
}
