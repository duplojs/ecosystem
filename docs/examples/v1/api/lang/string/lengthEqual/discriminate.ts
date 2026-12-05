import * as DString from "@duplojs-v1/lang/string";

declare const code: (
	| string & DString.LengthEqual<2>
	| string & DString.LengthEqual<4>
	| string & DString.MinCharacters<6>
	| string & DString.MinCharacters<3> & DString.MaxCharacters<5>
);

if (DString.lengthEqual(code, 4)) {
	void code;
	//    ^?

	const lastCharacter = DString.at(code, 3);
	//    ^?
} else {
	void code;
	//    ^?
}
