import * as DPath from "@duplojs-v1/lang/path";

const knownPath = DPath.declareSegment("index.ts");
//    ^?

function usePath(path: string & DPath.Segment & DPath.Path) {
	return path;
}

const result = usePath(knownPath);
// result: "index.ts"

// @ts-expect-error A segment cannot contain a separator.
DPath.declareSegment("src/index.ts");
