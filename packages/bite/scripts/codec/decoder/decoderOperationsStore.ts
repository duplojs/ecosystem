import { type DecodeOperation, type Decoder } from "./base";

export interface DecoderOperationsStore {
	get<
		GenericDecoder extends Decoder,
	>(decoder: GenericDecoder): InstanceType<GenericDecoder["operationConstructor"]>;
}

class _DecoderOperationsStore implements DecoderOperationsStore {
	private readonly operationsMap = new Map<Decoder, DecodeOperation[]>();

	public get<
		GenericDecoder extends Decoder,
	>(decoder: GenericDecoder): InstanceType<GenericDecoder["operationConstructor"]> {
		const operations = this.operationsMap.get(decoder);

		/* oxlint-disable duplojs-plugin/prefer-destructuring -- Read pool entries directly. */
		if (operations) {
			const firstOperation = operations[0];
			if (firstOperation && !firstOperation.isBeingUsed) {
				return firstOperation as never;
			}

			const secondOperation = operations[1];
			if (secondOperation && !secondOperation.isBeingUsed) {
				return secondOperation as never;
			}

			const thirdOperation = operations[2];
			if (thirdOperation && !thirdOperation.isBeingUsed) {
				return thirdOperation as never;
			}

			const fourthOperation = operations[3];
			if (fourthOperation && !fourthOperation.isBeingUsed) {
				return fourthOperation as never;
			}

			const fifthOperation = operations[4];
			if (fifthOperation && !fifthOperation.isBeingUsed) {
				return fifthOperation as never;
			}

			/* oxlint-enable duplojs-plugin/prefer-destructuring */
			for (let index = 5; index < operations.length; index++) {
				const operation = operations[index]!;

				if (!operation.isBeingUsed) {
					return operation as never;
				}
			}
		}

		const operation = new decoder.operationConstructor();

		if (operations) {
			operations[operations.length] = operation;
		} else {
			this.operationsMap.set(decoder, [operation]);
		}

		return operation as never;
	}
}

export function createDecoderOperationsStore(): DecoderOperationsStore {
	return new _DecoderOperationsStore();
}
