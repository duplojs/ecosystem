import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

declare const fundamentalType: DDataStructure.FundamentalType;

if (DDataStructure.fundamentalTypeIdentifier(fundamentalType, DDataStructure.stringFundamentalTypeKind)) {
	void fundamentalType;
	//   ^?
}
