import { type CurrentEncodeBuffer } from "./base";

export function writeByte(currentBuffer: CurrentEncodeBuffer, value: number): void {
	currentBuffer.value[currentBuffer.offset++] = value;
}

export function writeUint16(currentBuffer: CurrentEncodeBuffer, value: number): void {
	currentBuffer.value[currentBuffer.offset++] = (value >>> 8) & 0xFF;
	currentBuffer.value[currentBuffer.offset++] = value & 0xFF;
}

export function writeFloat64(
	currentBuffer: CurrentEncodeBuffer,
	value: number,
	dataView: DataView<ArrayBuffer>,
): void {
	dataView.setFloat64(currentBuffer.offset, value, true);
	currentBuffer.offset += 8;
}
