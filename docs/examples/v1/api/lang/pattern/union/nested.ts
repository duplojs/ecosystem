// @filename: examples/v1/api/lang/pattern/union/nested.ts
// ---cut---
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Order } from "./order";

declare const order: Order;

const label = DPattern.match(order)
	.with(
		{
			shipping: {
				status: DPattern.union("ready", "delayed"),
			},
		},
		(value) => {
			void value;
			//   ^?
			return `Track ${value.shipping.trackingId}`;
		},
	)
	.otherwise((value) => {
		void value;
		//   ^?
		return `Cancelled: ${value.shipping.reason}`;
	});
