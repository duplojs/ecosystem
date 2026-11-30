import { type Encoder, type EncodeOperation } from "./base";

export interface EncoderOperationsStore {
	get<
		GenericEncoder extends Encoder,
	>(encoder: GenericEncoder): InstanceType<GenericEncoder["operationConstructor"]>;
}

class _EncoderOperationsStore implements EncoderOperationsStore {
	private readonly operationsMap = new Map<Encoder, EncodeOperation[]>();

	public get<
		GenericEncoder extends Encoder,
	>(encoder: GenericEncoder): InstanceType<GenericEncoder["operationConstructor"]> {
		const operations = this.operationsMap.get(encoder);

		/* oxlint-disable duplojs-plugin/prefer-destructuring -- Read pool entries directly. */
		if (operations) {
			block : {
				const firstOperation = operations[0];
				if (firstOperation === undefined) {
					break block;
				} else if (!firstOperation.isBeingUsed) {
					return firstOperation as never;
				}

				const secondOperation = operations[1];
				if (secondOperation === undefined) {
					break block;
				} else if (!secondOperation.isBeingUsed) {
					return secondOperation as never;
				}

				const thirdOperation = operations[2];
				if (thirdOperation === undefined) {
					break block;
				} else if (!thirdOperation.isBeingUsed) {
					return thirdOperation as never;
				}

				const fourthOperation = operations[3];
				if (fourthOperation === undefined) {
					break block;
				} else if (!fourthOperation.isBeingUsed) {
					return fourthOperation as never;
				}

				const fifthOperation = operations[4];
				if (fifthOperation === undefined) {
					break block;
				} else if (!fifthOperation.isBeingUsed) {
					return fifthOperation as never;
				}

				const sixthOperation = operations[5];
				if (sixthOperation === undefined) {
					break block;
				} else if (!sixthOperation.isBeingUsed) {
					return sixthOperation as never;
				}

				const seventhOperation = operations[6];
				if (seventhOperation === undefined) {
					break block;
				} else if (!seventhOperation.isBeingUsed) {
					return seventhOperation as never;
				}

				const eighthOperation = operations[7];
				if (eighthOperation === undefined) {
					break block;
				} else if (!eighthOperation.isBeingUsed) {
					return eighthOperation as never;
				}

				const ninthOperation = operations[8];
				if (ninthOperation === undefined) {
					break block;
				} else if (!ninthOperation.isBeingUsed) {
					return ninthOperation as never;
				}

				const tenthOperation = operations[9];
				if (tenthOperation === undefined) {
					break block;
				} else if (!tenthOperation.isBeingUsed) {
					return tenthOperation as never;
				}

				/* oxlint-enable duplojs-plugin/prefer-destructuring */
				for (let index = 10; index < operations.length; index++) {
					const operation = operations[index]!;

					if (!operation.isBeingUsed) {
						return operation as never;
					}
				}
			}
		}

		const operation = new encoder.operationConstructor();

		if (operations) {
			operations[operations.length] = operation;
		} else {
			this.operationsMap.set(encoder, [operation]);
		}

		return operation as never;
	}
}

export function createEncoderOperationsStore(): EncoderOperationsStore {
	return new _EncoderOperationsStore();
}
