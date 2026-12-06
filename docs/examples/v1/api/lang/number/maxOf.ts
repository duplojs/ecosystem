import * as DNumber from "@duplojs-v1/lang/number";

const scores: readonly [number, ...number[]] = [42, 105, 78];
const highestScore = DNumber.maxOf(scores);
// highestScore: 105
