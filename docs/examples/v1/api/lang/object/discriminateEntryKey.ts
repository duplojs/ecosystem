import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";

const fields = DObject.entries({
	name: "Ada",
	age: 37,
});
const [first] = fields;

if (first && DObject.discriminateEntryKey(first, DCommon.equal("name"))) {
	void first;
	//    ^?
}
