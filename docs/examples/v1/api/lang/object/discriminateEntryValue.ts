import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";

const textFields = DCommon.pipe(
	{
		name: "Ada",
		age: 37,
		city: "London",
	},
	DObject.entries,
	DArray.filter(DObject.discriminateEntryValue(DCommon.isType("string"))),
);
void textFields;
//    ^?

// [["name", "Ada"], ["city", "London"]]
