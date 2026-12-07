import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

declare const type: DDataStructure.Type;

if (DDataStructure.typeIdentifier(type, DDataStructure.stringLiteralTypeKind)) {
	void type;
	//   ^?
}
