import * as DPath from "@duplojs-v1/lang/path";

const absolutePath = DPath.declareAbsolutePath("/workspace/src/index.ts");
// "/workspace/src"
const absoluteParent = DPath.getParentFolderPath(absolutePath);
//    ^?

// "src"
const relativeParent = DPath.getParentFolderPath(DPath.declarePath("src/index.ts"));
// "."
const localParent = DPath.getParentFolderPath(DPath.declareSegment("index.ts"));
// ".."
const currentParent = DPath.getParentFolderPath(DPath.declarePath("."));
// null
const rootParent = DPath.getParentFolderPath(DPath.declareAbsolutePath("/"));
