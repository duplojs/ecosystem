import { runOutputCommand } from "./helpers";

export function registerHttpChecks() {
	it.each([
		{
			configuration: "the development env file",
			variables: {},
			url: "http://localhost:1506/health",
		},
		{
			configuration: "process variables overriding the env file",
			variables: {
				HOST: "127.0.0.1",
				PORT: "1507",
				ENVIRONMENT: "PROD",
			},
			url: "http://127.0.0.1:1507/health",
		},
	])("starts HTTP using $configuration and serves the health route", ({ variables, url }) => {
		const result = runOutputCommand(["exec", "tsx", "--eval", `
const DObject = require("@duplojs/lang/object");
process.env = DObject.override(DObject.omit(process.env, ["HOST", "PORT", "ENVIRONMENT"]), ${JSON.stringify(variables)});
void import("./src/infrastructure/http/main.ts").then(async() => {
const response = await fetch(${JSON.stringify(url)});
console.log(JSON.stringify({
	status: response.status,
	information: response.headers.get("information"),
	body: await response.text(),
}));
process.exit(0);
});
`]);

		expect(result.error).toBeUndefined();
		expect(result.status, result.stdout + result.stderr).toBe(0);
		expect(JSON.parse(result.stdout)).toStrictEqual({
			status: 200,
			information: "health",
			body: "OK",
		});
	});

	it.each([
		{ variables: { PORT: "invalid" } },
		{ variables: { HOST: "invalid-host" } },
		{ variables: { ENVIRONMENT: "invalid-environment" } },
	])("rejects invalid HTTP environment variables $variables before starting", ({ variables }) => {
		const result = runOutputCommand(["exec", "tsx", "--eval", `
const DObject = require("@duplojs/lang/object");
process.env = DObject.override(DObject.omit(process.env, ["HOST", "PORT", "ENVIRONMENT"]), ${JSON.stringify(variables)});
void import("./src/infrastructure/http/main.ts");
`]);

		expect(result.error).toBeUndefined();
		expect(result.status).toBeGreaterThan(0);
		expect(result.stdout + result.stderr).toContain("EnvironmentVariableError");
	});
}
