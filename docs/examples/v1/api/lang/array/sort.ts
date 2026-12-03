import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const scores = [8, 21, 3];

const ascendingScores = DArray.sort(
	scores,
	(first, second) => first - second,
);
// [3, 8, 21]
// scores remains [8, 21, 3].

const passingScores = DCommon.pipe(
	scores,
	DArray.filter((score) => score >= 8),
	DArray.sort((first, second) => second - first),
);
// [21, 8]
