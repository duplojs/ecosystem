import * as DEither from "@duplojs-v1/lang/either";

declare const user: Promise<DEither.Success<string> | DEither.Left<"user-not-found", undefined>>;
declare function loadCart(): Promise<DEither.Success<number> | DEither.Left<"cart-not-found", undefined>>;
declare function getCurrency(): DEither.Success<string>;

const checkout = await DEither.asyncGroup({
	user,
	cart: loadCart,
	currency: getCurrency,
});

const output = checkout;
//    ^?
