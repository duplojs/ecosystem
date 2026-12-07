import * as DDataStructure from "@duplojs-v1/lang/dataStructure";
import * as DString from "@duplojs-v1/lang/string";

const numberCodec = DDataStructure.createCodec(
	DDataStructure.TheNumber,
	(data): data is string => typeof data === "string" && DString.isNumber(data),
	(number) => number.toString(),
	(text) => Number(text),
);
const codecs = DDataStructure.createCodecs({ number: numberCodec });
const product = DDataStructure.object({
	name: DDataStructure.string(),
	price: DDataStructure.number(),
});

// encode-success: { name: "Book", price: "12.5" }
const encoded = product.encode(codecs, {
	name: "Book",
	price: 12.5,
});
void encoded;
//   ^?
// decode-success: { name: "Book", price: 12.5 }
const decoded = product.decode(codecs, {
	name: "Book",
	price: "12.5",
});
void decoded;
//   ^?
// decode-error: "free" is not a numeric string
const invalid = product.decode(codecs, {
	name: "Book",
	price: "free",
});
