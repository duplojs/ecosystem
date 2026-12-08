// @filename: examples/v1/api/lang/pattern/isMatch/filter.ts
// ---cut---
import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Event } from "./event";

declare const events: Event[];

const payments = DCommon.pipe(
	events,
	DArray.filter(
		DPattern.isMatch({
			payment: {
				amount: DCommon.isType("number"),
			},
		}),
	),
);
void payments;
//   ^?
