import * as DCommon from "@duplojs-v1/lang/common";

interface State {
	readonly total: number;
	readonly previous?: number;
}

const initial = DCommon.loopAccumulatorFrom<State>({ total: 0 });

const finalState = DCommon.loopAccumulator(initial, ({ accumulator, count, next, exit }) => {
	if (count === 2) {
		return exit(accumulator);
	}

	return next({
		total: accumulator.total + 1,
		previous: accumulator.total,
	});
});

// accumulator: { total: 0 }, { total: 1, previous: 0 }, { total: 2, previous: 1 }
// finalState: { total: 2, previous: 1 }
