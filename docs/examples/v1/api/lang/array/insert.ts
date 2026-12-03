import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const source: number[];

const piped = DCommon.pipe(
	"ready",
	DArray.insert(source),
);
void piped;
//    ^?
