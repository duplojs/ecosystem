import * as DPath from "@duplojs-v1/lang/path";

const source = DPath.declareAbsolutePath("/workspace/src");
const destination = DPath.declareAbsolutePath("/workspace/tests/main.test.ts");
// "../tests/main.test.ts"
const route = DPath.computeRelative(source, destination);
//    ^?

// "/workspace/tests/main.test.ts"
const resolved = DPath.resolveFrom(source, [route]);

// "."
const same = DPath.computeRelative(source, source);
