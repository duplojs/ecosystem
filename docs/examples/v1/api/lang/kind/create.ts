import * as DKind from "@duplojs-v1/lang/kind";

const priority = DKind.create<"priority", number>("priority");
const draft = { text: "Review the order" };
const message = priority.addTo(draft, 2);

const level = priority.getValue(message);
//    ^?
// level is 2, and draft is unchanged.
// true
priority.has(message);
// false
priority.has(draft);
