import * as DString from "@duplojs-v1/lang/string";

declare const code: (
	| string & DString.MaxCharacters<4>
	| string & DString.MinCharacters<8>
);

if (DString.maxCharacters(code, 4)) {
	void code;
	//    ^?
} else {
	void code;
	//    ^?
}
