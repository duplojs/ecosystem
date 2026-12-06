import * as DArray from "@duplojs-v1/lang/array";
import * as DTuple from "@duplojs-v1/lang/tuple";

declare const names: readonly string[];

if (DArray.lengthEqual(names, 2)) {
	const pair = DTuple.from(names);
	//    ^?
	const [, second] = pair;
	void second;
	//    ^?
}

if (DArray.minElements(names, 2)) {
	const nonEmpty = DTuple.from(names);
	//    ^?
}

const entry = ["age", 42] as const;
const rebuilt = DTuple.from(entry);
//    ^?
// The runtime value and reference are unchanged: ["age", 42].
