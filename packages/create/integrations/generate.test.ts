import { cleanAndGenerate, installGeneratedProject, snapshotGeneratedFiles } from "./utils/lifecycle";
import { registerGenerationChecks } from "./utils/registerGenerationChecks";
import { registerAgentChecks } from "./utils/registerAgentChecks";
import { registerGitChecks } from "./utils/registerGitChecks";
import { registerHttpChecks } from "./utils/registerHttpChecks";
import { registerQualityChecks } from "./utils/registerQualityChecks";
import { registerSdkChecks } from "./utils/registerSdkChecks";
import { registerSnippetChecks } from "./utils/registerSnippetChecks";

describe("generated project", () => {
	it("generates, snapshots and installs the project", async() => {
		await cleanAndGenerate();
		await snapshotGeneratedFiles();
		await installGeneratedProject();
	}, 180_000);

	registerGenerationChecks();

	describe("initialized project", () => {
		registerQualityChecks();
		registerSnippetChecks();
		registerGitChecks();
		registerAgentChecks();
		registerHttpChecks();
		registerSdkChecks();
	});
});
