import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DGenerator from "@duplojs-v1/lang/generator";

const pageNumbers = DGenerator.loop(
	({ count, next, exit }) => count < 3
		? next(count + 1)
		: exit(),
);

const pagePaths = DCommon.pipe(
	pageNumbers,
	DGenerator.map((page) => `/articles?page=${page}`),
);

const remainingPaths = DArray.from(pagePaths);
//    ^?
// ["/articles?page=2", "/articles?page=3"]
