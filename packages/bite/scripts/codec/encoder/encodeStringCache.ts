import { writeByte, writeUint16 } from "./buffer";
import { stringCacheByte } from "@scripts/constants";
import { type CurrentEncodeBuffer } from "./base";

export function encodeStringCache(
	cacheIndex: number,
	currentBuffer: CurrentEncodeBuffer,
) {
	writeByte(currentBuffer, stringCacheByte);
	writeUint16(currentBuffer, cacheIndex);
}
