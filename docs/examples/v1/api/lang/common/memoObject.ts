import * as DCommon from "@duplojs-v1/lang/common";

let executions = 0;
const profile = DCommon.memoObject(() => {
	executions += 1;
	return {
		name: "Ada",
		score: 42,
	};
});
// executions: 0

const name = profile.name;
const score = profile.score;
// name: "Ada", score: 42, executions: 1
