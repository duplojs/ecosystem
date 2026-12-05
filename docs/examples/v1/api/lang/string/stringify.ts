import * as DString from "@duplojs-v1/lang/string";

const event: unknown = {
	status: "ready",
	attempt: 2,
};
const message = DString.stringify(event);
// message: '{"status":"ready","attempt":2}'

const missing = DString.stringify(undefined);
// missing: "undefined", because JSON.stringify returns undefined.

const largeId = DString.stringify(12n);
// largeId: "12", because JSON.stringify throws for a bigint.
