import * as DCommon from "@duplojs-v1/lang/common";
import * as DString from "@duplojs-v1/lang/string";

const composed = "caf\u00e9";
const decomposed = "cafe\u0301";
const sameText = (left: string, right: string) => left === right;

const before = sameText(composed, decomposed);
// false

const normalized = DCommon.pipe(
	decomposed,
	DString.normalize("NFC"),
);
const after = sameText(composed, normalized);
// true

const compatibility = DString.normalize("①", "NFKC");
// "1"
