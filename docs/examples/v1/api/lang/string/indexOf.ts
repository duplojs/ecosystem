import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

// 0
const first = DString.indexOf("red-blue-red", "red");
// 9
const next = DString.indexOf("red-blue-red", "red", 1);
// undefined
const missing = DString.indexOf("red-blue-red", "green");

const blue = DCommon.pipe(
	"red-blue-red",
	DString.indexOf("blue"),
// 4
);
