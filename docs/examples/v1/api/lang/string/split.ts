import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const fields = DString.split("red,green,blue", ",");
//    ^?
// ["red", "green", "blue"]

const firstTwo = DString.split("red,green,blue", ",", { limit: 2 });
//    ^?
// ["red", "green"]

const pipedFields = DCommon.pipe(
	"red,green",
	DString.split(","),
);
// ["red", "green"]

const captures = DString.split("a,b;c", /(,)|(;)/, { limit: 4 });
// ["a", ",", "b"]

const empty = DString.split("red,green", ",", { limit: 0 });
// [""]
