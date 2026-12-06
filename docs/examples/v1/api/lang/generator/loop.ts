import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

const delays = DGenerator.loop(({ count, next, exit }) => {
	if (count === 3) {
		return exit();
	}

	return next(100 * (2 ** count));
});

// [100, 200, 400]
const scheduledDelays = DArray.from(delays);
