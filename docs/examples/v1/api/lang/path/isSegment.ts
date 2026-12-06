import * as DPath from "@duplojs-v1/lang/path";

declare const input: string;

if (DPath.isSegment(input)) {
	const name = DPath.concatSegment(DPath.declareSegment("report"), input);
	//    ^?
}

// true
DPath.isSegment(".csv");
// false
DPath.isSegment("reports/2025.csv");
// false
DPath.isSegment("..");
