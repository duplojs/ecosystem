import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const separator = DString.repeat("-", 5);
// -----

const laughter = DCommon.pipe(
	"ha",
	DString.repeat(3),
);
// "hahaha"

const empty = DString.repeat("ha", 0);
// ""
