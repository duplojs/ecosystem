import * as DCommon from "@duplojs-v1/lang/common";

const status = DCommon.createEnum(["pending", "done"]);
const values = status.toTuple();
//    ^?
void values;
type Status = DCommon.GetEnumValue<typeof status>;

// "pending"
void status.pending;
status.contract<Status>();

function readStatus(input: string) {
	if (status.has(input)) {
		return input;
	}
	return undefined;
}

const accepted = readStatus("done");
//    ^?
// "done"
void accepted;
// undefined
void readStatus("missing");
