import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const nullOnly = DDataStructure.null();
const nullableName = DDataStructure.nullable(DDataStructure.string());

// true
DDataStructure.isNullStructure(nullOnly);
// false
DDataStructure.isNullStructure(nullableName);
// true
DDataStructure.isNullable(nullableName);
