import * as DCommon from "@duplojs-v1/lang/common";

let executions = 0;
const cached = DCommon.memoPromise(() => {
	executions += 1;
	return Promise.reject(new Error("unavailable"));
});

const first = cached.value;
await Promise.resolve(first).catch(() => undefined);
const second = cached.value;
await Promise.resolve(second).catch(() => undefined);
// first === second: true
// executions: 1
