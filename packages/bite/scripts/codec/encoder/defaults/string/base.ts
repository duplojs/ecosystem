import { getEncodeStringCacheIndex, addEncodeStringCache } from "../../stringCache";
import { writeByte } from "../../buffer";
import { pushOperation } from "../../../operationsStack";
import { endByte, maxCachedStringLength, maximumStringCacheIndex } from "@scripts/constants";
import { createEncoder } from "@scripts/codec/encoder/base";
import { StringEncodeOperation } from "./operation";
import { stringByteIdentifier } from "@scripts/codec/stringConstants";
import { encodeStringCache } from "../../encodeStringCache";

export const stringEncoder = createEncoder({
	byteIdentifier: stringByteIdentifier,
	valueConstructor: String,
	operationConstructor: StringEncodeOperation,
	start(
		value: string,
		currentBuffer,
		byteIdentifier,
		operation,
		operationsStack,
		stringCache,
	) {
		if (value === "") {
			writeByte(currentBuffer, byteIdentifier);
			writeByte(currentBuffer, endByte);
			return;
		}

		if (value.length < maxCachedStringLength) {
			const cacheIndex = getEncodeStringCacheIndex(stringCache, value);
			if (cacheIndex !== undefined && cacheIndex <= maximumStringCacheIndex) {
				encodeStringCache(cacheIndex, currentBuffer);
			} else {
				writeByte(currentBuffer, byteIdentifier);
				addEncodeStringCache(stringCache, value);
				operation.init(value);
				pushOperation(operationsStack, operation);
			}
			return;
		}

		writeByte(currentBuffer, byteIdentifier);
		operation.init(value);
		pushOperation(operationsStack, operation);
	},
});
