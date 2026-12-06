import * as DCommon from "@duplojs-v1/lang/common";
import * as DObject from "@duplojs-v1/lang/object";
import * as DString from "@duplojs-v1/lang/string";

const order = { customer: { name: "Ada" } };
const label = DCommon.pipe(
	order,
	DObject.getDeepProperty("customer.name"),
	DString.toUpperCase,
);
// "ADA"
