import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";

const person = {
	name: "Ada",
	age: 37,
	active: true,
};
const textFields = DCommon.pipe(
	person,
	DObject.entries,
	DArray.filter(
		DObject.discriminateEntryValue(DCommon.isType("string")),
	),
	DObject.fromEntries,
);
void textFields;
//    ^?

// { name: "Ada" }
