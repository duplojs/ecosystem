import { fileURLToPath } from "node:url";
import { runOutputCommand } from "./helpers";

const workerRunner = fileURLToPath(new URL("./runHttpWorker.ts", import.meta.url));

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
		const result = runOutputCommand([
			"exec",
			"tsx",
			workerRunner,
			JSON.stringify(variables),
			url,
		]);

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
		const result = runOutputCommand(["exec", "tsx", workerRunner, JSON.stringify(variables)]);

		expect(result.error).toBeUndefined();
		expect(result.status).toBeGreaterThan(0);
		expect(result.stdout + result.stderr).toContain("Failed to load environment variables");
	});
}
