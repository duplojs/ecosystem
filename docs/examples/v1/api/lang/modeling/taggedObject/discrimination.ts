import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DPattern from "@duplojs-v1/lang/pattern";

const Reserved = DModeling.createTaggedObject("Reserved", { userId: DDataStructure.string() });
const Borrowed = DModeling.createTaggedObject("Borrowed", { userId: DDataStructure.string() });
type State = DDataStructure.StructureValue<typeof Reserved | typeof Borrowed>;
declare const state: State;

if (DModeling.hasTagValue(state, "Reserved")) {
	const reserved = state;
	//    ^?
}

const message = DPattern.matchWithTaggedObject(state, {
	Reserved: (reservation) => `Reserved for ${reservation.userId}`,
	Borrowed: (loan) => `Borrowed by ${loan.userId}`,
});
