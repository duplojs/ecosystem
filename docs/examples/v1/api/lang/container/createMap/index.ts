import * as DArray from "@duplojs-v1/lang/array";
import * as DContainer from "@duplojs-v1/lang/container";

const scores = DContainer.createMap([["Ada", 10], ["Lin", 8]]);
// replaces Ada's score
scores.set("Ada", 12);
scores.set("Sam", 9);
// 12
const ada = scores.get("Ada");
//    ^?
// true
const removed = scores.delete("Lin");
// undefined
const missing = scores.get("Lin");
// [["Ada", 12], ["Sam", 9]]
const entries = DArray.from(scores);
