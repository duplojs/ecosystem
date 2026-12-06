import * as DPath from "@duplojs-v1/lang/path";

const path = DPath.declarePath("reports/annual.report.pdf");

// "annual.report.pdf"
const name = DPath.getBaseName(path);
//    ^?
// "annual.report"
const withoutExtension = DPath.getBaseName(path, { removeExtension: true });
// null
const rootName = DPath.getBaseName(DPath.declareAbsolutePath("/"));
// ".env"
const hiddenName = DPath.getBaseName(DPath.declareSegment(".env"), { removeExtension: true });
