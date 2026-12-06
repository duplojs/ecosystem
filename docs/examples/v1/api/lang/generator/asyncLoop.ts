import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

const readPage = async(page: number) => Promise.resolve(`Page ${page}`);

const pages = DGenerator.asyncLoop(async({ count, next, exit }) => {
	if (count === 3) {
		return exit();
	}

	return next(await readPage(count + 1));
});

// ["Page 1", "Page 2", "Page 3"]
const receivedPages = await DArray.from(pages);
