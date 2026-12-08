import * as DChrono from "@duplojs-v1/lang/chrono";

const timeout = DChrono.createTimeOrThrow({
	value: 60_000,
	second: 30,
});

// 90000
const timeoutMs = DChrono.toTimeValue(timeout);
