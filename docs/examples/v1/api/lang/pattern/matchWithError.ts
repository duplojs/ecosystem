import * as DCommon from "@duplojs-v1/lang/common";
import * as DPattern from "@duplojs-v1/lang/pattern";

class InvalidAddress extends DCommon.DuploJSError.parentClass("invalid-address") {
	public readonly field = "address";
}
class StorageUnavailable extends DCommon.DuploJSError.parentClass("storage-unavailable", Error) {}
class NetworkUnavailable extends DCommon.DuploJSError.parentClass("network-unavailable", Error) {}

declare function saveOrder(): InvalidAddress | StorageUnavailable | NetworkUnavailable;
const error = saveOrder();

const response = DPattern.matchWithError(
	error,
	{
		"invalid-address": (value) => {
			void value;
			//   ^?
			return `Check ${value.field}`;
		},
		"storage-unavailable": (value) => value.cause,
		"network-unavailable": (value) => value.cause,
	},
);
