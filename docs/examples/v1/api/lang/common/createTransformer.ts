import * as DCommon from "@duplojs-v1/lang/common";

const display = DCommon.createTransformer("display");
const first = display({ display: () => "ready" as const });
//    ^?
const second = display({ items: [{ display: () => 42 as const }] });
//    ^?

// "ready"
void first;
// { items: [42] }
void second;
