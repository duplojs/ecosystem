import { addDecodeStringCache, getDecodeStringCacheValue, type DecodeStringCache } from "@scripts";

describe("decode string cache helpers", () => {
	it("appends values and preserves previously allocated indices", () => {
		const cache: DecodeStringCache = [];

		addDecodeStringCache(cache, "first");
		addDecodeStringCache(cache, "second");

		expect(getDecodeStringCacheValue(cache, 0)).toBe("first");
		expect(getDecodeStringCacheValue(cache, 1)).toBe("second");
		expect(getDecodeStringCacheValue(cache, 2)).toBeUndefined();
		expect(cache).toStrictEqual(["first", "second"]);
	});
});
