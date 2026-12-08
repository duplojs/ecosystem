import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

declare const priority: 1 | 2 | 3;

const queue = DCommon.pipe(
	priority,
	DPattern.matchWithNumber({
		1: (value) => {
			void value;
			//   ^?
			return "urgent" as const;
		},
		2: () => "standard" as const,
		3: () => "background" as const,
	}),
);
void queue;
//   ^?
