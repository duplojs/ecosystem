import * as DEither from "@duplojs-v1/lang/either";

declare const latitude: Promise<DEither.Success<number>>;
declare const longitude: Promise<DEither.Success<number>>;

const coordinates = await DEither.asyncGroup([latitude, longitude]);
//    ^?
