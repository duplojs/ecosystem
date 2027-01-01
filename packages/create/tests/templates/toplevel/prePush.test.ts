import * as DCreateTemplates from "@scripts/templates";

describe("prePushTemplate", () => {
	it("runs the type and lint checks before pushing", () => {
		const result = DCreateTemplates.prePushTemplate();

		expect(result).toStrictEqual({
			path: ".husky/pre-push",
			content: "#!/usr/bin/env sh\n\npnpm test:types\npnpm test:lint\n",
		});
	});
});
