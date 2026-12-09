import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const label = DCommon.pipe(
	"  DuploJS  ",
	DString.trim,
	DCommon.tap((value) => DCommon.print(value, "info")),
	DString.toUpperCase,
);
// Logs "DuploJS", then returns "DUPLOJS".
