import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

declare const responses: readonly (string | number)[];

if (DArray.every(responses, DCommon.isType("string"))) {
	// Every response is a string.
} else {
	// At least one response is not a string.
}
