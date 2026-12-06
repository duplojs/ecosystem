import * as DCommon from "@duplojs-v1/lang/common";
import * as DPrinter from "@duplojs-v1/lang/printer";

const paragraph = DPrinter.renderParagraph([
	"Report",
	["First item", false],
	"Second item\nDetails",
], {
	indent: DPrinter.Indent.space2,
	indentLevel: 1,
});
// "  Report\n  First item\n  Second item\n  Details"

const windowsParagraph = DCommon.pipe(
	["Ready", "Saved"],
	DPrinter.renderParagraph({ back: DPrinter.Back.CRLF }),
);
// "Ready\r\nSaved"
