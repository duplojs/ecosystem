import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const middleName = DDataStructure.nullable(DDataStructure.string());

type MiddleName = DDataStructure.StructureValue<typeof middleName>;
//   ^?

// true
middleName.is(null);
// true
middleName.is("Anne");
// false
middleName.is(undefined);
