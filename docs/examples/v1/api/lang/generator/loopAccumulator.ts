import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

interface State {
	readonly current: number;
	readonly previous: number;
}

const sequence = DGenerator.loopAccumulator(
	DGenerator.loopAccumulatorFrom<State>({
		current: 1,
		previous: 0,
	}),
	({ accumulator, count, next, exit }) => {
		if (count === 5) {
			return exit();
		}

		return next({
			previous: accumulator.current,
			current: accumulator.previous + accumulator.current,
		}, accumulator.current);
	},
);

// [1, 1, 2, 3, 5]
const values = DArray.from(sequence);
