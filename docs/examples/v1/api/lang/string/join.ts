import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const segments = ["docs", "api", "string"] as const;
const path = DString.join(segments, "/");
//    ^?
// "docs/api/string"

const tags = DCommon.pipe(
	["typescript", "functional"] as const,
	DString.join(", "),
);
// "typescript, functional"

const empty = DString.join([], ", ");
// ""
