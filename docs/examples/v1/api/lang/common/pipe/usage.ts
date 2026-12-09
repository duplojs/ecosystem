import * as DCommon from "@duplojs-v1/lang/common";
import * as DArray from "@duplojs-v1/lang/array";
import * as DString from "@duplojs-v1/lang/string";

const tags = DCommon.pipe(
	" TypeScript, DuploJS ",
	DString.split(","),
	DArray.map(DString.trim),
	DArray.map(DString.toLowerCase),
);
// ["typescript", "duplojs"]
