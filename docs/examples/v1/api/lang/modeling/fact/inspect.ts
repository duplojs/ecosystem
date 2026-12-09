// @filename: examples/v1/api/lang/modeling/fact/inspect.ts
// ---cut---
import type * as DModeling from "@duplojs-v1/lang/modeling";
import type { Seat } from "./seat";
import { SellSeatFact } from "./sellSeatFact";

type Created = DModeling.Fact<"SeatCreated", object>;

declare const seat: Seat.Entity & (Created | SellSeatFact);

if (SellSeatFact.has(seat)) {
	const payload = SellSeatFact.getPayload(seat);
	//    ^?

	const ownerId = payload.state.ownerId;
}
