// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";

const orderMessage = DCommon.createInterpolation("Order {id} is ready for {name}.", true);

const firstMessage = orderMessage({
	id: "42",
	name: "Ada",
});
void firstMessage;
//   ^?

// @ts-expect-error Missing the name required by the template.
orderMessage({ id: "44" });
