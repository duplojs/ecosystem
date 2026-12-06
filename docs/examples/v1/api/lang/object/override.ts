import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";

const settings = {
	theme: "light",
	fontSize: 14,
};
const updated = DCommon.pipe(
	settings,
	DObject.override({
		theme: "dark",
	}),
);
// { theme: "dark", fontSize: 14 }
