import * as DPath from "@duplojs-v1/lang/path";

const path = DPath.createAbsoluteOrThrow("/workspace/src/../index.ts");
//    ^?
// path: "/workspace/index.ts"

// DPath.createAbsoluteOrThrow("src/index.ts") throws DPath.CreateAbsolutePathError.
