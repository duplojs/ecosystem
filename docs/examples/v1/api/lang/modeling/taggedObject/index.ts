import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

const Available = DModeling.createTaggedObject("Available", {});
type Available = DDataStructure.StructureValue<typeof Available>;

const Borrowed = DModeling.createTaggedObject("Borrowed", {
	borrowerId: DDataStructure.string(),
});
type Borrowed = DDataStructure.StructureValue<typeof Borrowed>;

type BookState = Available | Borrowed;

const state: BookState = Borrowed.new({ borrowerId: "user-42" });
const tag = DModeling.getTagValue(state);
//    ^?
