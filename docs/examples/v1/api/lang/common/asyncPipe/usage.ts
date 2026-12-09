import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const label = await DCommon.asyncPipe(
	"  DuploJS  ",
	DString.trim,
	DCommon.tap(async(value) => {
		await Promise.resolve();
		console.info(value);
	}),
	DString.toUpperCase,
);
// Logs "DuploJS", then returns "DUPLOJS".
