import * as DPath from "@duplojs-v1/lang/path";

const knownPath = DPath.declarePath("src/index.ts");
//    ^?

function usePath(path: string & DPath.Path) {
	return path;
}

const result = usePath(knownPath);
// result: "src/index.ts"

// @ts-expect-error Repeated separators are not a normalized path.
DPath.declarePath("src//index.ts");
