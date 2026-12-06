import * as DPath from "@duplojs-v1/lang/path";

const path = DPath.declarePath("backups/archive.tar.gz");

// "gz"
const extension = DPath.getExtensionName(path);
//    ^?
// ".gz"
const withDot = DPath.getExtensionName(path, { withDot: true });
// null
const hiddenName = DPath.getExtensionName(DPath.declareSegment(".env"));
// null
const trailingDot = DPath.getExtensionName(DPath.declareSegment("report."));
