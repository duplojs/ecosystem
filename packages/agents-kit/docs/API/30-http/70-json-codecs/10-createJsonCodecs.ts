/**
 * @title createJsonCodecs
 *
 * Assembler les codecs et sérialiser ou parser un document JSON contenant leurs valeurs.
 */
import { createJsonCodecs, defaultJsonCodecs } from "@duplojs/http";
import type * as DCommon from "@duplojs/lang/common";
import { amountJsonCodec, Amount } from "./10-createJsonCodec";

export const jsonCodecs = createJsonCodecs({
	// Conserver les codecs fournis pour les étendre.
	...defaultJsonCodecs.definition,
	amount: amountJsonCodec,
});

const serialized = jsonCodecs.jsonStringify(new Amount(1250));

type CheckSerialized = DCommon.ExpectType<
	typeof serialized,
	string,
	"strict"
>;

const restored = jsonCodecs.jsonParse(serialized);

type CheckRestored = DCommon.ExpectType<
	typeof restored,
	unknown,
	"strict"
>;

// restored est un Amount avec cents: 1250 ; le retour de jsonParse reste unknown.

const plainJsonCodecs = createJsonCodecs({});
const withoutAmountCodec = plainJsonCodecs.jsonParse(serialized);

type CheckWithoutAmountCodec = DCommon.ExpectType<
	typeof withoutAmountCodec,
	unknown,
	"strict"
>;

// Sans codec correspondant, l'enveloppe reste un objet JSON.

// @ts-expect-error Deux codecs ne peuvent pas cibler le même constructeur.
createJsonCodecs({
	first: amountJsonCodec,
	second: amountJsonCodec,
});

// L'identification utilise constructor.name, pas la clé de definition.
// Ces noms doivent être uniques et stables entre l'encodage et le décodage.
// jsonStringify(undefined) produit "{}" ; les erreurs de sérialisation et parsing remontent.
