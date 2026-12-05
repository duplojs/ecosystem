import * as DString from "@duplojs-v1/lang/string";

declare const code: (
	| string & DString.LengthEqual<2>
	| string & DString.LengthEqual<6>
	| string & DString.MinCharacters<8>
	| string & DString.MinCharacters<3> & DString.MaxCharacters<6>
);

if (DString.maxCharacters(code, 4)) {
	void code;
	//    ^?

	if (DString.minCharacters(code, 3)) {
		void code;
		//    ^?
	}
} else {
	void code;
	//    ^?
}
