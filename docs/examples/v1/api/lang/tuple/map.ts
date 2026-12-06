import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";
import * as DTuple from "@duplojs-v1/lang/tuple";

const positions = DTuple.map(
	["draft", "ready"],
	(_state, { index }) => index,
);
void positions;
//    ^?
// positions is [0, 1].

const key = DCommon.pipe(
	["draft", "ready"] as const,
	DTuple.map(DString.toUpperCase),
	DString.join("-"),
);
// key is "DRAFT-READY".

declare const names: readonly [string, ...string[]];
const upperNames = DTuple.map(names, DString.toUpperCase);
//    ^?
