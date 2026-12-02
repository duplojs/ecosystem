import { type DecodeStringCache } from "./base";

export function getDecodeStringCacheValue(stringCache: DecodeStringCache, cacheIndex: number): string | undefined {
	return stringCache[cacheIndex];
}

export function addDecodeStringCache(stringCache: DecodeStringCache, value: string): void {
	stringCache.push(value);
}
