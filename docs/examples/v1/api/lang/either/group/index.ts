import * as DEither from "@duplojs-v1/lang/either";

declare const product: DEither.Success<string> | DEither.Left<"product-not-found", undefined>;
declare function getQuantity(): DEither.Success<number> | DEither.Left<"invalid-quantity", undefined>;
declare function getUnitPrice(): DEither.Success<number> | DEither.Left<"price-not-found", undefined>;

const order = DEither.group({
	product,
	quantity: getQuantity,
	unitPrice: getUnitPrice,
});

