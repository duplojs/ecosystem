import * as DCommon from "@duplojs-v1/lang/common";

const fileName = "report[1].pdf";
const exactFileName = DCommon.toRegExp(fileName);
// /^report\[1\]\.pdf$/

// true
const matches = exactFileName.test("report[1].pdf");
// false
const extraText = exactFileName.test("Open report[1].pdf");
// false
const differentName = exactFileName.test("report1xpdf");
