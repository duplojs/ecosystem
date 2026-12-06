import * as DEither from "@duplojs-v1/lang/either";
import * as DPath from "@duplojs-v1/lang/path";

const result = DPath.createSegment("src/../index.ts");

if (DEither.isRight(result)) {
	const path = DEither.unwrapRight(result);
	//    ^?
	// path: "index.ts"
}

const rejected = DPath.createSegment("src/index.ts");
// rejected is a Left containing the original input.
