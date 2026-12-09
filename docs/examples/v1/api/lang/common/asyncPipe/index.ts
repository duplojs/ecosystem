import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const label = await DCommon.asyncPipe(
	Promise.resolve("  duplo  "),
	DString.trim,
	(value) => Promise.resolve(`${value}js`),
	DString.toUpperCase,
);
// "DUPLOJS"
void label;
//    ^?
