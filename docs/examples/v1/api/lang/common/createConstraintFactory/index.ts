// @errors: 2345
import * as DCommon from "@duplojs-v1/lang/common";
import type * as DString from "@duplojs-v1/lang/string";

type ShortName = string & DString.MinCharacters<3> & DString.MaxCharacters<8>;
const declareShortName = DCommon.createConstraintFactory<ShortName>();

const input = "Alice";
//    ^?
const name = declareShortName(input);
//    ^?

// @ts-expect-error The literal does not prove the minimum length.
declareShortName("Al");
