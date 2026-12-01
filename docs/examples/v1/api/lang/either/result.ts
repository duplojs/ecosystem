import * as DEither from "@duplojs-v1/lang/either";

import * as DCommon from "@duplojs-v1/lang/common";

const direct = DEither.result("validated", 42);
//    ^?


const piped = DCommon.pipe(
	42,
	DEither.result("validated"),
);
