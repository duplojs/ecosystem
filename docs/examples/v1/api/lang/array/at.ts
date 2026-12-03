import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const colors = ["red", "green", "blue"] as const;

const color = DArray.at(colors, 1);
//    ^?
// Result: "green".

// Result: undefined.
DArray.at(colors, 3);

const lastColor = DCommon.pipe(
	colors,
	DArray.at(-1),
);
// Result: "blue".

declare const names: readonly string[];
if (DArray.minElements(names, 2)) {
	const secondName = DArray.at(names, 1);
	//    ^?
	const thirdName = DArray.at(names, 2);
	//    ^?
}
