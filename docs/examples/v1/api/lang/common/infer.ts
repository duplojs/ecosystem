// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";
import type * as DString from "@duplojs-v1/lang/string";

declare function createUser(name: string & DString.MinCharacters<10>): {
	name: string & DString.MinCharacters<10>;
};

// @ts-expect-error name is to short
const user = createUser(DCommon.infer("Alice"));
