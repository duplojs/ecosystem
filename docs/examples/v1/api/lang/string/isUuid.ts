import * as DString from "@duplojs-v1/lang/string";

declare const input: string;

if (DString.isUuid(input)) {
	const parts = DString.split(input, "-");
	//    ^?
}
