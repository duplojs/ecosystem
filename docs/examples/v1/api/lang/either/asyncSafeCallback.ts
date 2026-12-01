import * as DEither from "@duplojs-v1/lang/either";

declare function loadName(): Promise<string>;

const result = await DEither.asyncSafeCallback(loadName);
//     ^?



const fromPromise = await DEither.asyncSafeCallback(Promise.resolve("Bob"));
// Both results are SafeCallbackSuccess values when their promises resolve.
