import * as DCreatePackageName from "@scripts/normalizePackageName";
import type * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";

describe("normalizePackageName", () => {
	it.each([
		{
			input: "my-project",
			expected: "my-project",
		},
		{
			input: "My Project",
			expected: "my-project",
		},
		{
			input: "__My..PROJECT__",
			expected: "my-project",
		},
		{
			input: "  hello--WORLD!! ",
			expected: "hello-world",
		},
		{
			input: "App42",
			expected: "app42",
		},
		{
			input: "123",
			expected: "123",
		},
	])("normalizes $input to $expected", ({ input, expected }) => {
		const result = DCreatePackageName.normalizePackageName(input);
		const name = DEither.unwrapByInformationOrThrow(result, "parse-success");

		type _CheckName = DCommon.ExpectType<typeof name, DCreatePackageName.PackageName, "strict">;
		type _CheckRawName = DCommon.ExpectType<string extends DCreatePackageName.PackageName ? true : false, false, "strict">;

		expect(name).toBe(expected);
	});

	it.each([
		"",
		"!!!",
		"---",
		"...",
		"   ",
	])("rejects %j when normalization produces an empty name", (input) => {
		const result = DCreatePackageName.normalizePackageName(input);
		const error = DEither.unwrapByInformationOrThrow(result, "parse-error");

		expect(error).toBeDefined();
	});

	describe("PackageName", () => {
		it.each(["my-project", "app42", "a", "123"])("accepts normalized name %s", (input) => {
			const result = DCreatePackageName.PackageName.parse(input);
			const name = DEither.unwrapByInformationOrThrow(result, "parse-success");

			expect(name).toBe(input);
		});

		it.each([
			"My Project",
			"my_project",
			"my.project",
			"-project",
			"project-",
			"my--project",
			"",
		])("rejects unnormalized name %j", (input) => {
			const result = DCreatePackageName.PackageName.parse(input);
			const error = DEither.unwrapByInformationOrThrow(result, "parse-error");

			expect(error).toBeDefined();
		});
	});
});
