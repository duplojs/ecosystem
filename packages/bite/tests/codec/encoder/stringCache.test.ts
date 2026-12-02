import { addEncodeStringCache, getEncodeStringCacheIndex, type EncodeStringCache } from "@scripts";

describe("encode string cache helpers", () => {
	it("allocates consecutive indices and handles prototype property names", () => {
		const cache: EncodeStringCache = {
			store: Object.create(null),
			offset: 0,
		};

		expect(getEncodeStringCacheIndex(cache, "__proto__")).toBeUndefined();
		addEncodeStringCache(cache, "__proto__");
		addEncodeStringCache(cache, "constructor");

		expect(getEncodeStringCacheIndex(cache, "__proto__")).toBe(0);
		expect(getEncodeStringCacheIndex(cache, "constructor")).toBe(1);
		expect(cache.offset).toBe(2);
	});
});
