import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

interface Cursor {
	readonly page: number;
	readonly remaining: number;
}

const fetchPage = async(page: number) => Promise.resolve(`Page ${page}`);

const pages = DGenerator.asyncLoopAccumulator(
	DGenerator.loopAccumulatorFrom<Cursor>({
		page: 1,
		remaining: 3,
	}),
	async({ accumulator, next, exit }) => {
		if (accumulator.remaining === 0) {
			return exit();
		}

		const page = await fetchPage(accumulator.page);
		return next({
			page: accumulator.page + 1,
			remaining: accumulator.remaining - 1,
		}, page);
	},
);

// ["Page 1", "Page 2", "Page 3"]
const receivedPages = await DArray.from(pages);
