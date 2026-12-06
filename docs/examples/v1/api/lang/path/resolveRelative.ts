import * as DPath from "@duplojs-v1/lang/path";

// "project/tests/main.test.ts"
const relative = DPath.resolveRelative([
	DPath.declarePath("project/src"),
	DPath.declarePath("../tests"),
	DPath.declareSegment("main.test.ts"),
]);
void relative;
//   ^?

// "/workspace/src/index.ts"
const absolute = DPath.resolveRelative([
	DPath.declarePath("ignored"),
	DPath.declareAbsolutePath("/workspace"),
	DPath.declarePath("src/index.ts"),
]);
void absolute;
//   ^?
