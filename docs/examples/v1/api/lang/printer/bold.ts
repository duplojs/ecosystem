import * as DPrinter from "@duplojs-v1/lang/printer";

const message = DPrinter.renderLine([
	DPrinter.bold("Warning"),
	"Check the configuration.",
], { joinCharacter: ": " });
// In a compatible terminal: Warning: Check the configuration.
// Only "Warning" appears in bold.
