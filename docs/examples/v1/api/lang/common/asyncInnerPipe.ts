import * as DCommon from "@duplojs-v1/lang/common";
import * as DArray from "@duplojs-v1/lang/array";
import * as DString from "@duplojs-v1/lang/string";

const tags = await DCommon.asyncPipe(
	[" TypeScript ", " DuploJS "],
	DArray.map(
		DCommon.asyncInnerPipe(
			DString.trim,
			(value) => Promise.resolve(value),
			DString.toLowerCase,
		),
	),
	DCommon.promiseAll,
);
// ["typescript", "duplojs"]
