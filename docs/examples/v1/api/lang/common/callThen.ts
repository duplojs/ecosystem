import * as DCommon from "@duplojs-v1/lang/common";

const immediate = DCommon.callThen(
	4,
	(value) => value * 2,
);
const promised = DCommon.callThen(
	Promise.resolve(4),
	(value) => value * 2,
);
// immediate: 8
// promised resolves to 8

const recovered = DCommon.callThen(
	() => JSON.parse("invalid") as unknown,
	DCommon.forward,
	DCommon.justReturn("invalid input"),
);
// recovered: "invalid input"
