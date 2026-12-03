import * as DArray from "@duplojs-v1/lang/array";

declare const input: string[] & DArray.LengthEqual<4>;

const result = DArray.pop(input);
//    ^?
const value = ["DuploJS", "Typescript"];

if (DArray.minElements(value, 2)) {
	const remaining = DArray.pop(value);
	//    ^?
}

