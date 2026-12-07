import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DEither from "@duplojs-v1/lang/either";

const notification = DDataStructure.union([
	DDataStructure.object({
		kind: DDataStructure.literal("email"),
		address: DDataStructure.string(),
	}),
	DDataStructure.object({
		kind: DDataStructure.literal("sms"),
		phone: DDataStructure.string(),
	}),
]);

type Notification = DDataStructure.StructureValue<typeof notification>;
//   ^?

declare const input: unknown;
const result = notification.check(input);

if (DEither.isRight(result)) {
	const validNotification = DEither.unwrapRight(result);
	if (validNotification.kind === "email") {
		const address = validNotification.address;
		//    ^?
	}
}
