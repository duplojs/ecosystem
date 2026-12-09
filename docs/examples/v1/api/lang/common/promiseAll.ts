import * as DCommon from "@duplojs-v1/lang/common";

const values = [Promise.resolve("Ada"), Promise.resolve(3), true] as const;
const result = await DCommon.promiseAll(values);
//    ^?

// result: ["Ada", 3, true]
