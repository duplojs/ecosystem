import * as DCommon from "@duplojs-v1/lang/common";
import type * as DString from "@duplojs-v1/lang/string";

type ShortName = string & DString.MinCharacters<3> & DString.MaxCharacters<8>;
const declareShortName = DCommon.createConstraintFactory<ShortName>();

declare const verified: string & DString.MinCharacters<4> & DString.MaxCharacters<6>;
//            ^?
const name = declareShortName(verified);
//    ^?
