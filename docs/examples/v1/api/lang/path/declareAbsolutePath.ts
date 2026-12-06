import * as DPath from "@duplojs-v1/lang/path";

const knownPath = DPath.declareAbsolutePath("/workspace/index.ts");
//    ^?

function usePath(path: string & DPath.Absolute & DPath.Path) {
	return path;
}

const result = usePath(knownPath);
// result: "/workspace/index.ts"

// @ts-expect-error A relative path is not absolute.
DPath.declareAbsolutePath("src/index.ts");
