import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";
import * as DPattern from "@duplojs-v1/lang/pattern";

const Email = DModeling.createTaggedObject("Email", { address: DDataStructure.string() });
const Sms = DModeling.createTaggedObject("Sms", { phone: DDataStructure.string() });
const Push = DModeling.createTaggedObject("Push", { device: DDataStructure.string() });

type Notification = DDataStructure.StructureValue<typeof Email | typeof Sms | typeof Push>;
declare const notification: Notification;

const destination = DPattern.matchWithTaggedObjectOtherwise(
	notification,
	{
		Email: (email) => {
			void email;
			//   ^?
			return email.address;
		},
	},
	(other) => {
		void other;
		//   ^?
		return "Queued for mobile delivery";
	},
);
