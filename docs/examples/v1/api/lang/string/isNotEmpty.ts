import * as DString from "@duplojs-v1/lang/string";

declare const label: string;

if (DString.isNotEmpty(label)) {
	const nonEmpty = label;
	//    ^?

	const first = DString.first(label);
	//    ^?
}
