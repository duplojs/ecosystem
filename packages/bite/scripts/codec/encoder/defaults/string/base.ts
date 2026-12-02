import { getEncodeStringCacheIndex, addEncodeStringCache } from "../../stringCache";
import { writeByte } from "../../buffer";
import { pushOperation } from "../../../operationsStack";
import { endByte, maxCachedStringLength, maximumStringCacheIndex, minimumRemainingByteLength } from "@scripts/constants";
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
				return;
			}
			addEncodeStringCache(stringCache, value);
		}

		writeByte(currentBuffer, byteIdentifier);
		operation.init(value);
		if (currentBuffer.value.length - currentBuffer.offset >= minimumRemainingByteLength) {
			operation.exec(currentBuffer, operationsStack);
		} else {
			pushOperation(operationsStack, operation);
		}
	},
});
