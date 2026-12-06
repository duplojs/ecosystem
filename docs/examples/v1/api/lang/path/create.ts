import * as DEither from "@duplojs-v1/lang/either";
import * as DPath from "@duplojs-v1/lang/path";

const result = DPath.create("src//module/../index.ts");

if (DEither.isRight(result)) {
	const path = DEither.unwrapRight(result);
	//    ^?
	// path: "src/index.ts"
}

const rejected = DPath.create("invalid\0path");
// rejected is a Left containing the original input.
