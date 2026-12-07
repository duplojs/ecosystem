import { API } from "@typescript/native/unstable/sync";

const configPath = new URL("./isolated-tsconfig.json", import.meta.url).pathname;
const fixturePath = new URL("../isolated-typecheck.ts", import.meta.url).pathname;

function typecheck(source: string, configuration: string) {
	const files: Partial<Record<string, string>> = {
		[configPath]: JSON.stringify({
			extends: configuration,
			files: [fixturePath],
			include: [],
		}),
		[fixturePath]: source,
	};
	const api = new API({
		fs: {
			readFile: (fileName) => files[fileName],
			fileExists: (fileName) => files[fileName] !== undefined ? true : undefined,
		},
	});

	try {
		using snapshot = api.updateSnapshot({ openProjects: [configPath] });
		const project = snapshot.getProject(configPath)!;
		return [
			...project.program.getConfigFileParsingDiagnostics(),
			...project.program.getProgramDiagnostics(),
			...project.program.getGlobalDiagnostics(),
			...project.program.getSyntacticDiagnostics(),
			...project.program.getBindDiagnostics(),
			...project.program.getSemanticDiagnostics(),
		];
	} finally {
		api.close();
	}
}

const commonSource = `
import { type RouteContractToClientResponse, type ClientResponseJsonIgnore } from "@client";
import { createJsonCodec, createJsonCodecs } from "@core";
import * as DCommon from "@duplojs/lang/common";
import * as DChrono from "@duplojs/lang/chrono";

class CustomValue {
	public constructor(public readonly amount: number) {}
	public toJSON() { return this.amount; }
}

type Body = {
	date: Date;
	theDate: DChrono.TheDate;
	theTime: DChrono.TheTime;
	integer: bigint;
	custom: CustomValue;
	plain: { nested: number[] };
};
type Route = {
	method: "GET";
	path: "/values";
	responses: { code: "200"; information: "values"; body: Body };
};
type EventsRoute = {
	method: "GET";
	path: "/events";
	responses: { code: "200"; information: "events"; events: { value: Body; text: string } };
};
type EventData = Extract<
	RouteContractToClientResponse<EventsRoute> extends AsyncIterable<infer Event> ? Event : never,
	{ event: "value" }
>["data"];
`;

describe.each(["../tsconfig.json", "../tsconfig.lib.json"])("client response JSON codec types (%s)", (configuration) => {
	it.each([
		{
			name: "default codecs preserve encoded values in bodies and SSE",
			source: `
type Expected = {
	date: Date;
	theDate: DChrono.TheDate;
	theTime: DChrono.TheTime;
	integer: bigint;
	custom: number;
	plain: { nested: number[] };
};
export type CheckBody = DCommon.ExpectType<RouteContractToClientResponse<Route>["body"], Expected, "strict">;
export type CheckEvent = DCommon.ExpectType<EventData, Expected, "strict">;
`,
		},
		{
			name: "empty override restores standard JSON and excludes no object types",
			source: `
const codecs = createJsonCodecs({});
declare module "@client" {
	interface OverrideClientResponseJsonCodecs { override: typeof codecs; }
}
export type CheckIgnore = DCommon.ExpectType<ClientResponseJsonIgnore, never, "strict">;
export type CheckBody = DCommon.ExpectType<RouteContractToClientResponse<Route>["body"], DCommon.ToJson<Body>, "strict">;
export type CheckEvent = DCommon.ExpectType<EventData, DCommon.ToJson<Body>, "strict">;
`,
		},
		{
			name: "custom override preserves only its declared constructor types",
			source: `
const codecs = createJsonCodecs({ custom: createJsonCodec(CustomValue, (value) => value.amount, (value) => new CustomValue(value)) });
declare module "@client" {
	interface OverrideClientResponseJsonCodecs { override: typeof codecs; }
}
export type CheckIgnore = DCommon.ExpectType<ClientResponseJsonIgnore, CustomValue, "strict">;
export type CheckBody = DCommon.ExpectType<RouteContractToClientResponse<Route>["body"], DCommon.ToJson<Body, CustomValue>, "strict">;
export type CheckEvent = DCommon.ExpectType<EventData, DCommon.ToJson<Body, CustomValue>, "strict">;
`,
		},
	])("$name", ({ source }) => {
		const diagnostics = typecheck(commonSource + source, configuration);

		expect(diagnostics).toStrictEqual([]);
	}, 30000);
});
