import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const files = ["file2", "file10", "file1"] as const;

const ascending = DString.sort(files, "ASC");
//    ^?
// ascending: ["file1", "file10", "file2"]
// files remains ["file2", "file10", "file1"].

const descending = DCommon.pipe(
	files,
	DString.sort("DSC"),
);
// descending: ["file2", "file10", "file1"]
