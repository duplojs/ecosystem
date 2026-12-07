import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

declare const structure: DDataStructure.Structure;

if (DDataStructure.structureIdentifier(structure, DDataStructure.objectStructureKind)) {
	void structure;
	//   ^?
}
