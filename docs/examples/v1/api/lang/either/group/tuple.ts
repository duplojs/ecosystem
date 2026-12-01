import * as DEither from "@duplojs-v1/lang/either";

declare const latitude: DEither.Success<number>;
declare const longitude: DEither.Success<number>;

const coordinates = DEither.group([
	latitude,
	longitude,
]);
