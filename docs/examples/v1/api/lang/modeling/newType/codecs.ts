import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const RegistrationDate = DModeling.createNewType(
	"RegistrationDate",
	DDataStructure.date(),
);

const decoded = RegistrationDate.decodeMap(DDataStructure.codecsJson, "date1704067200000+");
//    ^?
const registrationDate = DEither.unwrapRightOrThrow(decoded);
//    ^?

const encoded = RegistrationDate.encode(DDataStructure.codecsJson, registrationDate);
//    ^?
const serialized = DEither.unwrapRightOrThrow(encoded);
//    ^?
// serialized: "date1704067200000+"
