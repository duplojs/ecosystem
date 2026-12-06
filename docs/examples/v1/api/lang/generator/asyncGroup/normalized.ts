import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";
import * as DString from "@duplojs-v1/lang/string";

declare function readTags(): AsyncGenerator<string>;

// The source yields: " TypeScript ", " DUPlOJS ", " testing ".
const tagsByKind = await DCommon.pipe(
	readTags(),
	DGenerator.asyncGroup(
		DCommon.innerPipe(
			DString.trim,
			DString.toLowerCase,
			DCommon.whenElse(
				(tag: string): boolean => tag === "duplojs",
				DGenerator.groupOutput("framework"),
				DGenerator.groupOutput("other"),
			),
		),
	),
);
void tagsByKind;
//   ^?
// { framework: ["duplojs"], other: ["typescript", "testing"] }
