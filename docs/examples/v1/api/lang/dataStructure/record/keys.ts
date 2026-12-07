import * as DDataStructure from "@duplojs-v1/lang/dataStructure";

const translations = DDataStructure.record(
	DDataStructure.literal(["fr", "en"]),
	DDataStructure.string(),
);

type Translations = DDataStructure.StructureValue<typeof translations>;
//   ^?

// true
translations.is({
	fr: "Bonjour",
	en: "Hello",
});
// false: en is missing
translations.is({ fr: "Bonjour" });
// false: es is not a described key
translations.is({
	fr: "Bonjour",
	en: "Hello",
	es: "Hola",
});
