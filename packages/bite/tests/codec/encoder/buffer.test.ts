import { writeByte, writeFloat64, writeUint16, type CurrentEncodeBuffer } from "@scripts";

describe("encode buffer helpers", () => {
	it("appends byte and uint16 values without changing adjacent bytes", () => {
		const buffer: CurrentEncodeBuffer = {
			value: new Uint8Array(6),
			offset: 1,
		};

		writeByte(buffer, 255);
		writeUint16(buffer, 4_660);
		writeByte(buffer, 256);

		expect(buffer.value).toStrictEqual(new Uint8Array([
			0,
			255,
			18,
			52,
			0,
			0,
		]));
		expect(buffer.offset).toBe(5);
	});

	it("writes little-endian float64 values using the existing view", () => {
		const buffer: CurrentEncodeBuffer = {
			value: new Uint8Array(18),
			offset: 1,
		};
		const view = new DataView(buffer.value.buffer);

		writeFloat64(buffer, 1, view);
		writeFloat64(buffer, -0, view);

		expect(buffer.value.subarray(1, 9)).toStrictEqual(new Uint8Array([
			0,
			0,
			0,
			0,
			0,
			0,
			240,
			63,
		]));
		expect(view.getFloat64(9, true)).toBe(-0);
		expect(buffer.value[0]).toBe(0);
		expect(buffer.value[17]).toBe(0);
		expect(buffer.offset).toBe(17);
	});
});
