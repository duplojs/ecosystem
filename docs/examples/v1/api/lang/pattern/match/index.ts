// @filename: examples/v1/api/lang/pattern/match/index.ts
// ---cut---
import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";
import type { Product } from "./product";

declare const product: Product;

const label = DPattern.match(product)
	.with(
		{ merchant: { name: DCommon.isType("string") } },
		(value) => {
			void value;
			//   ^?
			return `Sold by ${value.merchant.name}`;
		},
	)
	.with(
		{ secondHand: { condition: DPattern.union("good", "damaged") } },
		(value) => {
			void value;
			//   ^?
			return `Discount: ${value.secondHand.discount}`;
		},
	)
	.otherwise((remaining) => {
		void remaining;
		//   ^?
		return remaining.unavailable.reason;
	});
