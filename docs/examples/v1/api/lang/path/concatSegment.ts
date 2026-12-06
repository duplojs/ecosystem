import * as DCommon from "@duplojs-v1/lang/common";
import * as DPath from "@duplojs-v1/lang/path";

const name = DPath.declareSegment("report");
const extension = DPath.declareSegment(".ts");
// "report.ts"
const fileName = DPath.concatSegment(name, extension);
//    ^?

// "report.test.ts"
const testFileName = DCommon.pipe(
	name,
	DPath.concatSegment(DPath.declareSegment(".test")),
	DPath.concatSegment(extension),
);
