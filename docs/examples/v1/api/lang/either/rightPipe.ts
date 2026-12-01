import * as DEither from "@duplojs-v1/lang/either";
import * as DString from "@duplojs-v1/lang/string";

declare const input: string;
declare function validateName(name: string): DEither.Success<string> | DEither.Left<"invalid-name", undefined>;

const result = DEither.rightPipe(
	input,
	DString.trim,
	DString.toLowerCase,
	validateName,
	DString.split(" "),
);

const output = result;
//    ^?
