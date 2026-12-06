import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";

const pages = DGenerator.loop(({ count, next, exit }) => {
	if (count === 0) {
		return next(["Ada", "Lin"]);
	}
	if (count === 1) {
		return next(["Sam"]);
	}
	return exit();
});

const names = DGenerator.flat(pages);

const result = DArray.from(names);
//    ^?
// ["Ada", "Lin", "Sam"]
