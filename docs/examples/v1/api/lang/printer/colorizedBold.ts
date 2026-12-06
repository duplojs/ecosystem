import * as DCommon from "@duplojs-v1/lang/common";
import * as DPrinter from "@duplojs-v1/lang/printer";

const report = DPrinter.renderParagraph([
	DPrinter.colorizedBold("Summary", "cyan"),
	DPrinter.renderLine([DPrinter.dash, "2 tasks completed"]),
	DPrinter.renderLine([DPrinter.dash, "1 task pending"]),
]);
// In a compatible terminal, "Summary" appears in bold cyan above the two lines.

const warning = DCommon.pipe(
	"Check the configuration",
	DPrinter.colorizedBold("yellow"),
);
// In a compatible terminal, the warning appears in bold yellow.
