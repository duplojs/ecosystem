import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

declare const constraint: DDataStructure.Constraint;

if (DDataStructure.constraintIdentifier(constraint, DDataStructure.startsWithConstraintKind)) {
	void constraint;
	//   ^?
}
