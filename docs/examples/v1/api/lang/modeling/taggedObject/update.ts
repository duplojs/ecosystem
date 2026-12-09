import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

const Borrowed = DModeling.createTaggedObject("Borrowed", {
	userId: DDataStructure.string(),
	days: DDataStructure.number(),
});
const loan = Borrowed.new({
	userId: "u1",
	days: 7,
});
const extended = Borrowed.update(loan, { days: 14 });
//    ^?
