import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

declare const name: string;

if (DString.minCharacters(name, 3)) {
	const checked = name;
	//    ^?

	const third = DString.at(name, 2);
	//    ^?
}

const firstCharacter = DCommon.pipe(
	name,
	DCommon.when(
		DString.minCharacters(1),
		DString.first,
	),
);
void firstCharacter;
//   ^?
