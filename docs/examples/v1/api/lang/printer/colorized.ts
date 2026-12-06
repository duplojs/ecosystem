import * as DCommon from "@duplojs-v1/lang/common";
import * as DPrinter from "@duplojs-v1/lang/printer";

const status = DPrinter.colorized("Saved", "green");
// In a compatible terminal, "Saved" appears in green.

const message = DCommon.pipe(
	["Pending", "Waiting for approval"],
	(parts) => DPrinter.renderLine(parts, { joinCharacter: ": " }),
	DPrinter.colorized("yellow"),
);
