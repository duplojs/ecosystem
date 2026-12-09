import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";
import * as DModeling from "@duplojs-v1/lang/modeling";

interface UserGroup extends DModeling.ObjectTagGroup<"user", { readonly userId: string }> {}
interface OrderGroup extends DModeling.ObjectTagGroup<"order", { readonly orderId: string }> {}
interface CreatedGroup extends DModeling.ObjectTagGroup<"created"> {}
interface DeletedGroup extends DModeling.ObjectTagGroup<"deleted"> {}
interface UserCreated extends DModeling.ObjectTagWithGroup<"event", readonly [UserGroup, CreatedGroup]> {}
interface UserDeleted extends DModeling.ObjectTagWithGroup<"event", readonly [UserGroup, DeletedGroup]> {}
interface OrderCreated extends DModeling.ObjectTagWithGroup<"event", readonly [OrderGroup, CreatedGroup]> {}
type Event = UserCreated | UserDeleted | OrderCreated;

const userCreated = DModeling.taggedObject<UserCreated>("[user][created]event", { userId: "u1" });
const makeOrderCreated = DModeling.createTaggedObjectFactory<OrderCreated>("[order][created]event");
const orderCreated = makeOrderCreated({ orderId: "o1" });

declare const event: Event;
if (DModeling.hasTagGroup(event, "user")) {
	const userEvent = event;
	//    ^?
	const userId = event.userId;
}

declare const events: readonly Event[];
const eitherGroup = DCommon.pipe(
	events,
	DArray.filter(DModeling.hasTagGroup(["order", "deleted"])),
);
void eitherGroup;
//   ^?
const bothGroups = DCommon.pipe(
	events,
	DArray.filter(DModeling.hasTagGroup("user")),
	DArray.filter(DModeling.hasTagGroup("created")),
);
void bothGroups;
//   ^?
