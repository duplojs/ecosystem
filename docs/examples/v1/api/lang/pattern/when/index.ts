// @filename: examples/v1/api/lang/pattern/when/index.ts
// ---cut---
import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Response } from "./response";

declare const response: Response;

const message = DCommon.pipe(
	response,
	DPattern.when(
		DPattern.isMatch({
			data: {
				id: DCommon.isType("string"),
			},
		}),
		(value) => {
			void value;
			//   ^?
			return `Welcome ${value.data.name}`;
		},
	),
	DPattern.otherwise((remaining) => {
		void remaining;
		//   ^?
		return remaining.error.message;
	}),
);
