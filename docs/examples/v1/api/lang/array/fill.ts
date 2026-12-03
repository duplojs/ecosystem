import * as DArray from "@duplojs-v1/lang/array";
import * as DCommon from "@duplojs-v1/lang/common";

const seats = ["free", "free", "free", "free"];

const reservedSeats = DArray.fill(seats, "reserved", 1, 3);
// ["free", "reserved", "reserved", "free"]

const clearedSeats = DCommon.pipe(
	reservedSeats,
	DArray.fill("free", 1, 3),
);
// ["free", "free", "free", "free"]
