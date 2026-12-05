import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

// 6
const position = DString.search("order-42", /\d+/);
// undefined
const missing = DString.search("order", /\d+/);

const piped = DCommon.pipe(
	"order-42",
	DString.search(/\d+/),
// 6
);
