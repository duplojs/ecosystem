import * as DEither from "@duplojs-v1/lang/either";

const saved = DEither.unwrapRight(DEither.success("saved"));
//    ^?


const missing = DEither.unwrapRight(DEither.left("missing", "not-found"));
//    ^?
