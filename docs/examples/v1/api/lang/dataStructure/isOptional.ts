import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const optionalName = DDataStructure.optional(DDataStructure.string());
const missingOnly = DDataStructure.undefined();

// true
DDataStructure.isOptional(optionalName);
// false
DDataStructure.isUndefinedStructure(optionalName);
// true
DDataStructure.isOptional(missingOnly);
// true
DDataStructure.isUndefinedStructure(missingOnly);
