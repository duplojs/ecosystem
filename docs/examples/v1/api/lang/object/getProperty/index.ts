import * as DObject from "@duplojs-v1/lang/object";

const user = {
	name: "Ada",
	score: 42,
};
const name = DObject.getProperty(user, "name");
//    ^?
// "Ada"
