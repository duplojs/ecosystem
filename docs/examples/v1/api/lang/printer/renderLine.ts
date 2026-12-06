import * as DPrinter from "@duplojs-v1/lang/printer";

const line = DPrinter.renderLine(["Name", ["Ada", false], true]);
// "Name Ada true"

const label = DPrinter.renderLine(["Name", ": ", "Ada"], {
	joinCharacter: "",
	indent: DPrinter.Indent.space2,
	indentLevel: 2,
});
// "    Name: Ada"

const multiline = DPrinter.renderLine(["First\nSecond", "last"], {
	indent: DPrinter.Indent.space2,
	indentLevel: 1,
});
// "  First\nSecond last"
