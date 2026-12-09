import * as DCommon from "@duplojs-v1/lang/common";

const total = await DCommon.asyncLoopAccumulator(
	0,
	async({ accumulator, count, next, exit }) => {
		if (count === 3) {
			return exit(accumulator);
		}

		const value = await Promise.resolve(count + 1);
		return next(accumulator + value);
	},
);

// accumulator: 0, 1, 3, 6
// total: 6
