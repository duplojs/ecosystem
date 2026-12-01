import * as DEither from "@duplojs-v1/lang/either";

const reason = DEither.unwrapLeft(DEither.left("invalid", "bad-input"));
//    ^?


const saved = DEither.unwrapLeft(DEither.success("saved"));
//    ^?
