import * as DObject from "@duplojs-v1/lang/object";

const fields = DObject.entries({
	name: "Ada",
	age: 37,
});
void fields;
//    ^?

// [["name", "Ada"], ["age", 37]]
