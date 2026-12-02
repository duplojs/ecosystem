import { type EncodeStringCache } from "./base";

export function getEncodeStringCacheIndex(stringCache: EncodeStringCache, value: string): number | undefined {
	return stringCache.store[value];
}

export function addEncodeStringCache(stringCache: EncodeStringCache, value: string): void {
	stringCache.store[value] = stringCache.offset++;
}
