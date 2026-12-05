import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const first = DString.replace("red red", "red", "blue");
// "blue red"
const allWithRegex = DString.replace("red red", /red/g, "blue");
// "blue blue"

const label = DCommon.pipe(
	"order-42",
	DString.replace(
		/(?<kind>\w+)-(\d+)/,
		({ namedGroups, groups }) => `${namedGroups.kind}: #${groups[1]}`,
	),
);
// "order: #42"
