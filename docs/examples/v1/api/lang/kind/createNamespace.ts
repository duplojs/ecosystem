import * as DKind from "@duplojs-v1/lang/kind";

const orderKinds = DKind.createNamespace("orders");
const status = orderKinds<"status", "pending" | "shipped">("status");
const order = status.addTo({ id: 42 }, "pending");

// "@duplojs/lang/kind/@orders/status"

void status.runTimeKey;
// "pending"
status.getValue(order);
