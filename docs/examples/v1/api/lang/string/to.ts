import * as DString from "@duplojs-v1/lang/string";

const orderNumber = DString.to(42);
//    ^?
// The result is "42" and its type is "42".

const label = DString.to({ toString: () => "order-pending" as const });
//    ^?
// The result and its type are "order-pending".
