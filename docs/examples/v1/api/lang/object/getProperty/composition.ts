import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";
import * as DString from "@duplojs-v1/lang/string";

const user = {
	name: "Ada",
	score: 42,
};
const label = DCommon.pipe(
	user,
	DObject.getProperty("name"),
	DString.toUpperCase,
);
// "ADA"
