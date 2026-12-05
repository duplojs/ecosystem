import * as DString from "@duplojs-v1/lang/string";

const source = "order-42";

if (DString.test(source, /^order-\d+$/)) {
	// true
}

// false
const invalid = DString.test("order-abc", /^order-\d+$/);
