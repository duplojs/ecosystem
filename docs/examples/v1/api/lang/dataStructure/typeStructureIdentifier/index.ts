import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

declare const structure: DDataStructure.Structure;

if (DDataStructure.typeStructureIdentifier(structure, DDataStructure.numberTypeKind)) {
	void structure;
	//   ^?
}
