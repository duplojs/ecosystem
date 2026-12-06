import * as DPath from "@duplojs-v1/lang/path";

const path = DPath.createOrThrow("src//module/../index.ts");
//    ^?
// path: "src/index.ts"

// DPath.createOrThrow("invalid\0path") throws DPath.CreatePathError.
