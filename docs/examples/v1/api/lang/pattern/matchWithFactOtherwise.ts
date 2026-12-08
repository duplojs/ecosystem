// @filename: examples/v1/api/lang/pattern/matchWithFactOtherwise.ts
// ---cut---
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { OrderEvent } from "./identifiedStructures/order";

// The current fact is Shipped (tracking), Cancelled or Returned (reason).
declare const event: OrderEvent;

const message = DPattern.matchWithFactOtherwise(
	event,
	{
		Shipped: (_value, payload) => {
			void payload;
			//   ^?
			return `Track ${payload.tracking}`;
		},
	},
	(other) => {
		void other;
		//   ^?
		return `Order ${other.id}: ${DModeling.factKind.getValue(other).payload.reason}`;
	},
);
