// @filename: examples/v1/api/lang/pattern/isMatch/index.ts
// ---cut---
import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Response } from "./response";

declare const response: Response;

if (
	DPattern.isMatch(
		response,
		{
			data: {
				downloadUrl: DCommon.isType("string"),
			},
		},
	)
) {
	const download = response.data;
	//    ^?
} else {
	const failure = response;
	//    ^?
}
