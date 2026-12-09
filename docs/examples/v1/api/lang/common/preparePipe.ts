import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const prepareText = DCommon.preparePipe<string>();
const normalize = prepareText(
	DString.trim,
	DString.toLowerCase,
);
const makeLabel = prepareText(
	DString.trim,
	DString.toUpperCase,
);

const label = DCommon.pipe(
	"  DuploJS  ",
	normalize,
	makeLabel,
);
// "DUPLOJS"
