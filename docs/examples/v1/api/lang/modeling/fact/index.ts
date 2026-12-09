// @filename: examples/v1/api/lang/modeling/fact/index.ts
// @errors: 2322
// ---cut---
import * as DEither from "@duplojs-v1/lang/either";
import type { Client } from "./client";
import { Seat } from "./seat";
import { SellSeatFact } from "./sellSeatFact";

declare const seat: Seat.Entity;

declare const client: Client.Entity;

const result = Seat.refineState(seat);

if (DEither.hasInformation(result, "available")) {
	const availableSeat = DEither.unwrapRight(result);

	const sale = SellSeatFact.run({
		seat: availableSeat,
		client,
	});

	const soldSeat = DEither.unwrapRight(sale);
	//    ^?

	SellSeatFact.run({
		// @ts-expect-error A sold seat is no longer available.
		seat: soldSeat,
		client,
	});
}
