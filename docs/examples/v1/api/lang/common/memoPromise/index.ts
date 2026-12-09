import * as DCommon from "@duplojs-v1/lang/common";

let executions = 0;
const cached = DCommon.memoPromise(() => {
	executions += 1;
	return Promise.resolve(42);
});
// executions: 0

const first = cached.value;
const second = cached.value;
const values = await DCommon.promiseAll([first, second]);
const later = cached.value;
// values: [42, 42], later: 42, executions: 1
