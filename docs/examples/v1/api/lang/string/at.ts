import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const second = DString.at("hello", 1);
//    ^?

const last = DCommon.pipe(
	"hello",
	DString.at(-1),
);
void last;
//   ^?

const result = DString.at("hello", 9);
//      ^?
