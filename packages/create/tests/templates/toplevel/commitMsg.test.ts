import * as DCreateTemplates from "@scripts/templates";

describe("commitMsgTemplate", () => {
	it("passes the commit message file to commitlint", () => {
		const result = DCreateTemplates.commitMsgTemplate();

		expect(result).toStrictEqual({
			path: ".husky/commit-msg",
			content: "#!/usr/bin/env sh\npnpm exec duplojs-commitlint --edit \"$1\"\n",
		});
	});
});
