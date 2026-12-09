import * as DCommon from "@duplojs-v1/lang/common";

let executions = 0;
const cached = DCommon.memo(() => {
	executions += 1;
	return 21 * 2;
});
// executions: 0

const first = cached.value;
const second = cached.value;
// first: 42, second: 42, executions: 1
