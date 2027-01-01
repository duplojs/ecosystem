import * as DCreateTemplates from "@scripts/templates";
import * as DArray from "@duplojs/lang/array";
import * as DObject from "@duplojs/lang/object";
import * as DString from "@duplojs/lang/string";

interface Snippet {
	prefix: string;
	scope: string;
	body: string[];
}

describe("vscodeSnippetsTemplate", () => {
	const result = DCreateTemplates.vscodeSnippetsTemplate();
	const snippets = JSON.parse(result.content) as Record<string, Snippet>;

	it("provides only business scaffolding snippets scoped to TypeScript", () => {
		const definitions = DObject.values(snippets);

		expect(result.path).toBe(".vscode/snippets.code-snippets");
		expect(DArray.map(definitions, ({ prefix }) => prefix)).toStrictEqual([
			"dentity",
			"dnewtype",
			"dtaggedobject",
			"dfact",
			"daggregate",
			"dusecase",
		]);
		expect(DArray.every(definitions, ({ scope }) => scope === "typescript")).toBe(true);
	});

	it("keeps every editable tab stop empty", () => {
		for (const snippet of DObject.values(snippets)) {
			expect(DString.join(snippet.body, "\n")).not.toMatch(/\$\{\d+:/);
		}
	});

	it("initializes the entity namespace with a UUID Id and inferred exported types", () => {
		const content = DString.join(snippets["DuploJS entity"]!.body, "\n");

		expect(content).toContain("export namespace $1");
		expect(content).toContain("DModeling.createEntityNamespace(\"$1\")");
		expect(content).toContain("namespace.createNewType(\"Id\", DDataStructure.string(), [DDataStructure.uuid()])");
		expect(content).toContain("export type Id = DDataStructure.StructureValue<typeof Id>");
		expect(content).toContain("namespace.createEntity(() => ({\n\t\tid: Id,");
		expect(content).toContain("export type Entity = DDataStructure.StructureValue<typeof Entity>");
	});

	it.each([
		{
			name: "DuploJS entity NewType",
			method: "createNewType",
		},
		{
			name: "DuploJS tagged object",
			method: "createTaggedObject",
		},
	])("reuses the existing entity namespace and imports for $name", ({ name, method }) => {
		const content = DString.join(snippets[name]!.body, "\n");

		expect(content).not.toMatch(/^import /m);
		expect(content).toContain(`namespace.${method}("$1"`);
		expect(content).toContain("export const $1");
		expect(content).toContain("export type $1 = DDataStructure.StructureValue<typeof $1>");
	});

	it.each([
		{
			name: "DuploJS entity",
			imports: [
				"import * as DDataStructure from \"@duplojs/lang/dataStructure\";",
				"import * as DModeling from \"@duplojs/lang/modeling\";",
			],
		},
		{
			name: "DuploJS fact",
			imports: [
				"import * as DModeling from \"@duplojs/lang/modeling\";",
			],
		},
		{
			name: "DuploJS aggregate",
			imports: [
				"import * as DInvocation from \"@duplojs/lang/invocation\";",
			],
		},
		{
			name: "DuploJS use case",
			imports: [
				"import * as DInvocation from \"@duplojs/lang/invocation\";",
			],
		},
	])("imports the DuploJS namespaces without project-specific imports for $name", ({ name, imports }) => {
		expect(snippets[name]!.body).toEqual(expect.arrayContaining(imports));
		expect(DString.join(snippets[name]!.body, "\n")).not.toMatch(/^import \{/m);
	});

	it("exports the inferred fact type and connects aggregate commits to the use case port", () => {
		const fact = DString.join(snippets["DuploJS fact"]!.body, "\n");
		const aggregate = DString.join(snippets["DuploJS aggregate"]!.body, "\n");
		const useCase = DString.join(snippets["DuploJS use case"]!.body, "\n");

		expect(fact).toContain("export type $1Fact = DModeling.GetFact<typeof $1Fact>");
		expect(fact).toContain("return applyFact(entity, params)");
		expect(aggregate).toContain("yield *breakIfLeft($2.run(params))");
		expect(aggregate).toContain("yield *commit(\"$3\", entity)");
		expect(useCase).toContain("DInvocation.createReader(");
		expect(useCase).toContain("DInvocation.consumeWorkflow(");
		expect(useCase).toContain("\"commit/$5\": $4.save");
	});
});
