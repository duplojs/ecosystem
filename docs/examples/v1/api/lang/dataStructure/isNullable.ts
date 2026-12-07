import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const nullableName = DDataStructure.nullable(DDataStructure.string());
const nullOnly = DDataStructure.null();

// true
DDataStructure.isNullable(nullableName);
// false
DDataStructure.isNullStructure(nullableName);
// true
DDataStructure.isNullable(nullOnly);
// true
DDataStructure.isNullStructure(nullOnly);
