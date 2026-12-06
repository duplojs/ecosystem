import * as DKind from "@duplojs-v1/lang/kind";
import type * as DCommon from "@duplojs-v1/lang/common";

const eventKind = DKind.create("event");
const createdKind = DKind.create("created");
const deletedKind = DKind.create("deleted");

type Event = DKind.Kind<typeof eventKind>;
type Created = DCommon.UnionToIntersection<Event & DKind.Kind<typeof createdKind> & { id: number }>;
type Deleted = DCommon.UnionToIntersection<Event & DKind.Kind<typeof deletedKind> & { reason: string }>;

const isEvent = DKind.createKindIdentifier<Event, Created | Deleted>();
declare const event: Event;

if (isEvent(event, createdKind)) {
	void event;
	//   ^?
	const createdId = event.id;
	//    ^?
}
