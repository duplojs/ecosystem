import * as DEither from "@duplojs-v1/lang/either";
import * as DCommon from "@duplojs-v1/lang/common";

declare const input: DEither.Success<"saved"> | DEither.Left<"missing", Error>;

const direct = DEither.matchInformation(input, {
	success: (value) => `stored:${value}`,
	missing: (value) => `missing:${value.message}`,
});
// Direct and curried forms can be used in the same way.
const piped = DCommon.pipe(
	input,
	DEither.matchInformation({
		success: (value) => `stored:${value}`,
		missing: (value) => `missing:${value.message}`,
	}),
);
