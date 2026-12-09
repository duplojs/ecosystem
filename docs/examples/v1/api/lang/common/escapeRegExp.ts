import * as DCommon from "@duplojs-v1/lang/common";

const fileName = "report[1].pdf";
const escapedFileName = DCommon.escapeRegExp(fileName);
// "report\\[1\\]\\.pdf"

const fileNameInText = new RegExp(escapedFileName);
// true
const found = fileNameInText.test("Open report[1].pdf now");
// false
const differentName = fileNameInText.test("Open report1xpdf now");
