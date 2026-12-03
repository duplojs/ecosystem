import * as DArray from "@duplojs-v1/lang/array";

// Result: ["b", "a"].
const duplicates = DArray.findDuplicates([
	"a",
	"b",
	"b",
	"a",
	"b",
]);
void duplicates;
//    ^?
// Result: undefined.
const missing = DArray.findDuplicates(["a", "b", "c"]);
