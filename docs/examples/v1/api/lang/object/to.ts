import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";
import * as DString from "@duplojs-v1/lang/string";

const summary = DCommon.pipe(
	"Duplo",
	DObject.to({
		upper: DString.toUpperCase,
		length: DString.length,
	}),
);
void summary;
//    ^?

// { upper: "DUPLO", length: 5 }
