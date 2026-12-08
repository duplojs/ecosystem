import * as DChrono from "@duplojs-v1/lang/chrono";
import * as DEither from "@duplojs-v1/lang/either";

const fixedDelay = DChrono.createTime(2, "minute");
//    ^?
// 2 minutes, or 120000 milliseconds

const milliseconds = Number("90000");
const result = DChrono.createTime(milliseconds);
//    ^?

if (DEither.isRight(result)) {
	const duration = DEither.unwrapRight(result);
	//    ^?
}
