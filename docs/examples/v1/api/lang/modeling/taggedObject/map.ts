import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DModeling from "@duplojs-v1/lang/modeling";

const Reservation = DModeling.createTaggedObject("Reservation", {
	userId: DDataStructure.string([DDataStructure.minCharacters(2)]),
});

const valid = Reservation.map({ userId: "u1" });
// Left: map-error
const rejected = Reservation.map({ userId: "u" });
const decoded = Reservation.decodeMap(DDataStructure.codecsString, { userId: "u1" });
