import { createDecoderSets, decode, stringDecoder } from "@scripts";

describe("StringDecodeOperation", () => {
	it.each([
		{
			name: "empty string",
			chunks: [[10, 0]],
			expected: "",
		},
		{
			name: "ASCII",
			chunks: [[
				10,
				10,
				0,
				5,
				72,
				101,
				108,
				108,
				111,
				0,
			]],
			expected: "Hello",
		},
		{
			name: "isolated identifier",
			chunks: [[10], [
				10,
				0,
				1,
				65,
				0,
			]],
			expected: "A",
		},
		{
			name: "isolated fragment start",
			chunks: [[10, 10], [0, 1, 65, 0]],
			expected: "A",
		},
		{
			name: "split length",
			chunks: [[10, 10, 0], [1, 65, 0]],
			expected: "A",
		},
		{
			name: "isolated length",
			chunks: [[10, 10, 0, 1], [65], [0]],
			expected: "A",
		},
		{
			name: "split UTF-8",
			chunks: [[
				10,
				10,
				0,
				2,
				195,
			], [169, 0]],
			expected: "é",
		},
		{
			name: "multiple fragments",
			chunks: [[
				10,
				10,
				0,
				1,
				65,
				10,
			], [0], [1], [66, 0]],
			expected: "AB",
		},
		{
			name: "payload matching markers",
			chunks: [[
				10,
				10,
				0,
				2,
				0,
				10,
				0,
			]],
			expected: "\u0000\n",
		},
	])("decodes $name", async({ chunks, expected }) => {
		const stream = new ReadableStream({
			type: "bytes",
			start(controller) {
				for (const chunk of chunks) {
					controller.enqueue(new Uint8Array(chunk));
				}
				controller.close();
			},
		});

		const result = await decode(stream, createDecoderSets([stringDecoder]));

		expect(result).toBe(expected);
	});
});
