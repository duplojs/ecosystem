import * as DEither from "@duplojs-v1/lang/either";
import * as DPath from "@duplojs-v1/lang/path";

const result = DPath.createAbsolute("/workspace/src/../index.ts");

if (DEither.isRight(result)) {
	const path = DEither.unwrapRight(result);
	//    ^?
	// path: "/workspace/index.ts"
}

const rejected = DPath.createAbsolute("src/index.ts");
// rejected is a Left containing the original input.
