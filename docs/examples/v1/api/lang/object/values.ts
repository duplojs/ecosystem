import * as DObject from "@duplojs-v1/lang/object";

const settings = {
	theme: "dark",
	fontSize: 16,
	animations: true,
};
const values = DObject.values(settings);
//    ^?
// ["dark", 16, true]
