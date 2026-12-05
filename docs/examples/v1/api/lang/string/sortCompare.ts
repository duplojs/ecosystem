import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const comparison = DString.sortCompare("file2", "file10");
// comparison is negative: file2 comes before file10.

const files = ["file10", "file2", "file1"];
const sorted = DCommon.pipe(
	files,
	DArray.sort(DString.sortCompare),
);
// sorted: ["file1", "file2", "file10"]
// files remains unchanged.

const relativeToFile2 = DCommon.pipe(
	"file10",
	DString.sortCompare("file2"),
);
// relativeToFile2 is positive.
