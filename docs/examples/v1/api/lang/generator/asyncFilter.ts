import * as DArray from "@duplojs-v1/lang/array";
import * as DGenerator from "@duplojs-v1/lang/generator";
import * as DNumber from "@duplojs-v1/lang/number";

// Readings arrive progressively from a sensor.
declare const readings: AsyncIterable<number>;

const evenReadings = DGenerator.asyncFilter(readings, DNumber.isEven);

const result = await DArray.from(evenReadings);
//    ^?
