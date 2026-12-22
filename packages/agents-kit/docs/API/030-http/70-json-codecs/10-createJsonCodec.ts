/**
 * @title createJsonCodec
 *
 * Associer un constructeur à l'encodage JSON et à la reconstruction de ses valeurs.
 */
import { createJsonCodec, type JsonCodec } from "@duplojs/http";
import type * as DCommon from "@duplojs/lang/common";

export class Amount {
	public constructor(public readonly cents: number) {}

	public toJSON() {
		return this.cents;
	}
}

export const amountJsonCodec = createJsonCodec(
	Amount,
	(value) => value.cents,
	(value) => new Amount(value),
);

type CheckCodec = DCommon.ExpectType<
	typeof amountJsonCodec,
	JsonCodec<typeof Amount, number>,
	"strict"
>;

const encoded = amountJsonCodec.encode(new Amount(1250));

type CheckEncoded = DCommon.ExpectType<
	typeof encoded,
	number,
	"strict"
>;

const decoded = amountJsonCodec.decode(encoded);

type CheckDecoded = DCommon.ExpectType<
	typeof decoded,
	Amount,
	"strict"
>;

// Le résultat de l'encodeur doit être compatible JSON.
