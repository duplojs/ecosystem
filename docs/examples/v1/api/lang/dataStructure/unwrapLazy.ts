import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const text = DDataStructure.string();
const deferredText = DDataStructure.lazy(() => text);
const resolved = DDataStructure.unwrapLazy(deferredText);

// true: resolved is the original structure
void (resolved === text);
const result = resolved.check("hello");
//    ^?
