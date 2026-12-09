import * as DCommon from "@duplojs-v1/lang/common";

const total = DCommon.loopAccumulator(0, ({ accumulator, count, next, exit }) => {
	if (count === 3) {
		return exit(accumulator);
	}

	return next(accumulator + count + 1);
});

// accumulator: 0, 1, 3, 6
// total: 6
