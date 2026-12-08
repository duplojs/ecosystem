// @filename: examples/v1/api/lang/pattern/matchWithFact.ts
// ---cut---
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { OrderEvent } from "./identifiedStructures/order";

// The current fact is Shipped (tracking), Cancelled or Returned (reason).
declare const event: OrderEvent;

const message = DPattern.matchWithFact(
	event,
	{
		Shipped: (value, payload) => {
			void payload;
			//   ^?
			return `Track ${payload.tracking} for ${value.id}`;
		},
		Cancelled: (_value, payload) => `Cancelled: ${payload.reason}`,
		Returned: (_value, payload) => `Returned: ${payload.reason}`,
	},
);
