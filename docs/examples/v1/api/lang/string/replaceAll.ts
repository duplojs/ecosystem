import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const path = DString.replaceAll("one.two.three", ".", "/");
// "one/two/three"

const numbered = DCommon.pipe(
	"item1 item2",
	DString.replaceAll(
		/item(\d+)/,
		({ groups }) => `product-${DArray.first(groups)}`,
	),
);
// "product-1 product-2"
