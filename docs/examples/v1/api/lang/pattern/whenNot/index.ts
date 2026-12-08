// @filename: examples/v1/api/lang/pattern/whenNot/index.ts
// ---cut---
import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Response } from "./response";

declare const response: Response;

const message = DCommon.pipe(
	response,
	DPattern.whenNot(
		DPattern.isMatch({
			data: {
				id: DCommon.isType("string"),
			},
		}),
		(value) => {
			void value;
			//   ^?
			return `Error: ${value.error.message}`;
		},
	),
	DPattern.otherwise((remaining) => {
		void remaining;
		//   ^?
		return `Welcome ${remaining.data.name}`;
	}),
);
