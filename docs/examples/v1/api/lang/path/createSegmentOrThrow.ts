import * as DPath from "@duplojs-v1/lang/path";

const path = DPath.createSegmentOrThrow("src/../index.ts");
//    ^?
// path: "index.ts"

// DPath.createSegmentOrThrow("src/index.ts") throws DPath.CreateSegmentPathError.
