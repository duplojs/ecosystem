import * as DEither from "@duplojs-v1/lang/either";
import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const date = DDataStructure.date();
const decoded = date.decode(DDataStructure.codecsNativeChrono, new Date("2024-01-01T00:00:00.000Z"));
//    ^?
// decode-success contains a DuploJS Chrono date
if (DEither.hasInformation(decoded, "decode-success")) {
	// encode-success contains a JavaScript Date
	const encoded = date.encode(DDataStructure.codecsNativeChrono, DEither.unwrapRight(decoded));
	//    ^?
}
