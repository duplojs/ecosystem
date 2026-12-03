import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const tags = [" TypeScript ", " DUPlOJS ", " testing "];

const tagsByKind = DArray.group(
	tags,
	DCommon.innerPipe(
		DString.trim,
		DString.toLowerCase,
		DCommon.whenElse(
			(tag: string): boolean => tag === "duplojs",
			DArray.groupOutput("framework"),
			DArray.groupOutput("other"),
		),
	),
);
void tagsByKind;
//   ^?
// { framework: ["duplojs"], other: ["typescript", "testing"] }
