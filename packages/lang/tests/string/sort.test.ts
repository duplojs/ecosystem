import * as DCommon from "@scripts/common";
import * as DString from "@scripts/string";
import type * as DArray from "@scripts/array";

describe("sort", () => {
	it("should sort strings in ascending order without mutating the source", () => {
		const source = ["b", "a", "c"] as
			& string[]
			& DArray.LengthEqual<3>
			& DArray.MinElements<3>
			& DArray.MaxElements<3>;
		const result = DString.sort(source, "ASC");

		expect(result).toEqual(["a", "b", "c"]);
		expect(source).toEqual(["b", "a", "c"]);

		type _CheckResult = DCommon.ExpectType<
			typeof result,
			string[] & DArray.LengthEqual<3> & DArray.MinElements<3> & DArray.MaxElements<3>,
			"strict"
		>;
	});

	it.each([
		{
			input: ["a", "b", "a"],
			expected: ["b", "a", "a"],
		},
		{
			input: ["b", "a", "a"],
			expected: ["b", "a", "a"],
		},
	])("should sort strings in descending order: $input", ({ input, expected }) => {
		expect(DString.sort(input, "DSC")).toEqual(expected);
	});

	it("should sort strings in pipe", () => {
		const result = DCommon.pipe(
			["b", "a", "c"] as const,
			DString.sort("ASC"),
		);

		expect(result).toEqual(["a", "b", "c"]);
	});
});
