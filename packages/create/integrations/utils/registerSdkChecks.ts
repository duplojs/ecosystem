import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import * as DPath from "@duplojs/lang/path";
import * as DSFile from "@duplojs/server/file";
import { checkConsumerTypes, outputDirectory, runOutputCommand, runProjectCommand } from "./helpers";

export function registerSdkChecks() {
	it("generates usable HTTP contracts with the SDK configuration", async() => {
		const result = await runProjectCommand("build:sdk");

		expect(result.error).toBeUndefined();
		expect(result.status, result.stdout + result.stderr).toBe(0);

		const contractsPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("dist/sdk/routes/routes.d.ts")]);
		const contracts = await DCommon.asyncPipe(
			DSFile.readTextFile(contractsPath),
			DEither.unwrapByInformationOrThrow("file-system-read-text-file"),
		);

		expect(contracts).toContain("/health");
		expect(contracts).toContain("GET");
		expect(contracts).toContain("export type Routes =");
		expect(contracts).not.toContain("Routes = never");

		const consumerPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("route-contract.test.ts")]);

		try {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(consumerPath, `import { createHttpClient } from "@duplojs/http/client";
import type { Routes } from "./dist/sdk/routes/routes";

const client = createHttpClient<Routes>({ baseUrl: "http://localhost:1506" });
client.get("/health");
// @ts-expect-error only declared routes are available
client.get("/unknown");
`),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			const consumer = checkConsumerTypes("route-contract.test.ts");

			expect(consumer.error).toBeUndefined();
			expect(consumer.status, consumer.stdout + consumer.stderr).toBe(0);
		} finally {
			await DCommon.asyncPipe(
				DSFile.remove(consumerPath),
				DEither.unwrapByInformationOrThrow("file-system-remove"),
			);
		}
	}, 60_000);

	it("exports selected backend values, utilities and types as client slices", async() => {
		const selectedPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/business/domains/types/sdkFixture.ts")]);
		const unselectedPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("src/business/domains/repositories/sdkFixture.ts")]);
		const consumerPath = DPath.resolveFrom(outputDirectory, [DPath.declarePath("sdk-slices.test.ts")]);

		try {
			await DCommon.asyncPipe(
				DSFile.writeTextFile(selectedPath, `export const selectedValue = "shared";
export interface SharedValue { value: string; }
export function formatLabel(input: SharedValue) {
return "shared:" + input.value;
}
`),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			await DCommon.asyncPipe(
				DSFile.writeTextFile(unselectedPath, "export const serverOnlyValue = \"server-only\";\n"),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);

			const build = await runProjectCommand("build:sdk");

			expect(build.error).toBeUndefined();
			expect(build.status, build.stdout + build.stderr).toBe(0);

			const runtime = runOutputCommand(["exec", "node", "--input-type=module", "--eval", `
import { Domains } from "./dist/sdk/slices/index.js";
console.log(JSON.stringify({
value: Domains.selectedValue,
label: Domains.formatLabel({ value: "client" }),
serverOnly: "serverOnlyValue" in Domains,
}));
`]);

			expect(runtime.error).toBeUndefined();
			expect(runtime.status, runtime.stdout + runtime.stderr).toBe(0);
			expect(JSON.parse(runtime.stdout)).toStrictEqual({
				value: "shared",
				label: "shared:client",
				serverOnly: false,
			});

			await DCommon.asyncPipe(
				DSFile.writeTextFile(consumerPath, `import { Domains } from "./dist/sdk/slices/index.js";

const input: Domains.SharedValue = { value: "client" };
const label: string = Domains.formatLabel(input);
const value: "shared" = Domains.selectedValue;
// @ts-expect-error repository exports were not selected for clients
Domains.serverOnlyValue;
`),
				DEither.unwrapByInformationOrThrow("file-system-write-text-file"),
			);
			const consumer = checkConsumerTypes("sdk-slices.test.ts");

			expect(consumer.error).toBeUndefined();
			expect(consumer.status, consumer.stdout + consumer.stderr).toBe(0);
		} finally {
			for (const path of [selectedPath, unselectedPath, consumerPath]) {
				await DCommon.asyncPipe(
					DSFile.remove(path),
					DEither.unwrapByInformationOrThrow("file-system-remove"),
				);
			}
		}
	}, 60_000);
}
