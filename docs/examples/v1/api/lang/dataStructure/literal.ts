import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const admin = DDataStructure.literal("admin");
// true
admin.is("admin");
// false
admin.is("member");

const status = DDataStructure.literal(["draft", "published"]);
// true
status.is("published");
// false
status.is("archived");

type Status = DDataStructure.StructureValue<typeof status>;
//   ^?

const result = status.check("published");
if (DEither.isRight(result)) {
	const validStatus = DEither.unwrapRight(result);
	//    ^?
}
