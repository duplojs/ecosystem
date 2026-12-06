import * as DCommon from "@duplojs-v1/lang/common";
import * as DPath from "@duplojs-v1/lang/path";

declare const input: string;

if (DPath.is(input)) {
	const name = DPath.getBaseName(input);
	//    ^?
}

const nameOrInput = DCommon.pipe(
	input,
	DCommon.when(
		DPath.is,
		(path) => DPath.getBaseName(path),
	),
);
// An invalid input is returned unchanged.

// true
DPath.is("../src/index.ts");
// false
DPath.is("src/../index.ts");
