import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const kinds = [DDataStructure.typeKind, DDataStructure.stringTypeKind];

// true: the contained type carries both kinds
DDataStructure.typeStructureIdentifier(DDataStructure.string(), kinds);
// false: the contained type does not carry stringTypeKind
DDataStructure.typeStructureIdentifier(DDataStructure.number(), kinds);
