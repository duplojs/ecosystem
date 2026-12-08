import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DEither from "@duplojs-v1/lang/either";

const fixedDate = DChrono.createDate("2026-09-30");
//    ^?
// September 30, 2026 at 00:00 UTC

const timestamp = Date.now();
const result = DChrono.createDate(timestamp);
//    ^?

if (DEither.isRight(result)) {
	const date = DEither.unwrapRight(result);
	//    ^?
}
