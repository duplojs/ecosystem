import * as DNumber from "@duplojs-v1/lang/number";

const temperatures: readonly [number, ...number[]] = [12, -3, 5];
const lowestTemperature = DNumber.minOf(temperatures);
// lowestTemperature: -3
