import * as DObject from "@duplojs-v1/lang/object";

const settings = {
	theme: "dark",
	fontSize: 16,
	animations: true,
};
const keys = DObject.keys(settings);
//    ^?
// ["theme", "fontSize", "animations"]
