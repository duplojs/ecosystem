import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const missingOnly = DDataStructure.undefined();
const optionalName = DDataStructure.optional(DDataStructure.string());

// true
DDataStructure.isUndefinedStructure(missingOnly);
// false
DDataStructure.isUndefinedStructure(optionalName);
// true
DDataStructure.isOptional(optionalName);
