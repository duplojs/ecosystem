import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const prepareText = DCommon.prepareAsyncPipe<string>();
const normalize = prepareText(
	DString.trim,
	(value) => Promise.resolve(value),
	DString.toLowerCase,
);
const label = await DCommon.asyncPipe(
	Promise.resolve("  DuploJS  "),
	normalize,
	DString.toUpperCase,
);
// "DUPLOJS"
