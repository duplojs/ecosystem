import * as DPath from "@duplojs-v1/lang/path";

const origin = DPath.declareAbsolutePath("/workspace/project");
const inside = DPath.resolveFrom(origin, [DPath.declarePath("src/index.ts")], { stayInOrigin: true });
//    ^?
// "/workspace/project/src/index.ts"

const outside = DPath.resolveFrom(origin, [DPath.declarePath("../shared")]);
//    ^?
// "/workspace/shared"

const rejected = DPath.resolveFrom(origin, [DPath.declarePath("../shared")], { stayInOrigin: true });
// null
const replacement = DPath.resolveFrom(origin, [DPath.declareAbsolutePath("/other")]);
// "/other"
