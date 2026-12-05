import * as DString from "@duplojs-v1/lang/string";

declare const code: (
	| string & DString.LengthEqual<2>
	| string & DString.LengthEqual<4>
	| string & DString.MinCharacters<8>
	| string & DString.MinCharacters<3> & DString.MaxCharacters<6>
);

if (DString.minCharacters(code, 4)) {
	void code;
	//    ^?

	if (DString.maxCharacters(code, 6)) {
		void code;
		//    ^?
	}
} else {
	void code;
	//    ^?
}
