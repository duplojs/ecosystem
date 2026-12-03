import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const tags: readonly string[] = ["typescript", "functional"];

const updatedTags = DCommon.pipe(
	tags,
	DCommon.when(
		DArray.notIncludes("documentation"),
		DArray.push("documentation"),
	),
);
