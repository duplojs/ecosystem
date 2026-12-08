/**
 * @title defaultJsonCodecs
 *
 * Utiliser les codecs fournis pour TheDate, TheTime, bigint et Date.
 */
import { defaultJsonCodecs, theDateJsonCodec, theTimeJsonCodec, bigintJsonCodec, nativeDateJsonCodec } from "@duplojs/http";
import * as DChrono from "@duplojs/lang/chrono";
import type * as DCommon from "@duplojs/lang/common";

const date = DChrono.createDate("2026-12-08");
const time = DChrono.createTime(2, "hour");
const nativeDate = new Date("2026-12-08T00:00:00.000Z");

// TheDate et TheTime : millisecondes ; bigint : chaîne décimale ; Date : ISO.
const encodedDate = theDateJsonCodec.encode(date);
const encodedTime = theTimeJsonCodec.encode(time);
const encodedBigint = bigintJsonCodec.encode(12345678901234567890n);
const encodedNativeDate = nativeDateJsonCodec.encode(nativeDate);

type CheckEncoded = DCommon.ExpectType<
	[typeof encodedDate, typeof encodedTime, typeof encodedBigint, typeof encodedNativeDate],
	[number, number, `${bigint}`, string],
	"strict"
>;

const decodedDate = theDateJsonCodec.decode(encodedDate);
const decodedTime = theTimeJsonCodec.decode(encodedTime);
const decodedBigint = bigintJsonCodec.decode(encodedBigint);
const decodedNativeDate = nativeDateJsonCodec.decode(encodedNativeDate);

type CheckDecoded = DCommon.ExpectType<
	[typeof decodedDate, typeof decodedTime, typeof decodedBigint, typeof decodedNativeDate],
	[DChrono.TheDate, DChrono.TheTime, bigint, Date],
	"strict"
>;

const serialized = defaultJsonCodecs.jsonStringify({
	date,
	time,
	integer: 12345678901234567890n,
	nativeDate,
});

type CheckSerialized = DCommon.ExpectType<
	typeof serialized,
	string,
	"strict"
>;

const restored = defaultJsonCodecs.jsonParse(serialized);

type CheckRestored = DCommon.ExpectType<
	typeof restored,
	unknown,
	"strict"
>;

// Cet ensemble est utilisé par défaut par le Hub et createHttpClient.
