import * as DString from "@duplojs-v1/lang/string";

const result = DString.extract("order-42", /(?<kind>order)-(\d+)/);
// { matchedValue: "order-42", groups: ["order", "42"],
//   namedGroups: { kind: "order" }, offset: 0, self: "order-42" }

// undefined
const missing = DString.extract("order", /\d+/);
