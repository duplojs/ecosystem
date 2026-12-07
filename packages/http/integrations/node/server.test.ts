import { hub } from "@core";
import { createHttpServer } from "@duplojs/http/node";
import { bodyOptionsHeaderKey, responseJsonCodecsHeaderKey } from "@duplojs/http";
import * as DModeling from "@duplojs/lang/modeling";

describe("node server", async() => {
	const server = await createHttpServer(hub, {
		host: "0.0.0.0",
		port: 8948,
	});

	afterAll(() => {
		server.close();
	});

	it("returns a standard JSON flagged entity when Fetch does not advertise response codecs", async() => {
		const request = new Request("http://localhost:8948/entity-fixture/map", {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify({
				id: "123e4567-e89b-42d3-a456-426614174000",
				name: "Example",
				priority: 8,
				createdAt: "date1704067200000+",
				duration: "time3661007+",
				tree: {
					label: "root",
					children: [{
						label: "child",
						children: [],
					}],
				},
			}),
		});

		const response = await fetch(request);

		expect(request.headers.has(responseJsonCodecsHeaderKey)).toBe(false);
		expect(response.status).toBe(201);
		expect(response.headers.get("information")).toBe("entity-fixture.high-priority");
		expect(response.headers.get("predicted")).toBe("1");
		expect(response.headers.get(bodyOptionsHeaderKey)).toBeNull();
		expect(await response.json()).toStrictEqual({
			id: "123e4567-e89b-42d3-a456-426614174000",
			name: "Example",
			priority: 8,
			createdAt: "date1704067200000+",
			duration: "time3661007+",
			tree: {
				label: "root",
				children: [{
					label: "child",
					children: [],
					[DModeling.objectTagKind.runTimeKey]: "EntityFixtureNode",
				}],
				[DModeling.objectTagKind.runTimeKey]: "EntityFixtureNode",
			},
			[DModeling.entityKind.runTimeKey]: "EntityFixture",
			[DModeling.flagKind.runTimeKey]: { HighPriority: 8 },
		});
	});

	it("get all users", async() => {
		await expect(
			fetch("http://localhost:8948/users", { method: "GET" })
				.then(async(response) => ({
					body: await response.json(),
					headers: [...response.headers.entries()],
				})),
		).resolves.toStrictEqual({
			headers: expect.arrayContaining([
				[
					"information",
					"users.findMany",
				],
				[
					"content-type",
					"application/json; charset=utf-8",
				],
				[
					"predicted",
					"1",
				],
			]),
			body: [
				{
					age: 28,
					id: 23,
					name: "",
				},
			],
		});
	});

	it("get user", async() => {
		await expect(
			fetch("http://localhost:8948/users/15", { method: "GET" })
				.then(async(response) => ({
					body: await response.json(),
					headers: [...response.headers.entries()],
				})),
		).resolves.toStrictEqual({
			headers: expect.arrayContaining([
				[
					"information",
					"users.find",
				],
				[
					"content-type",
					"application/json; charset=utf-8",
				],
				[
					"predicted",
					"1",
				],
			]),
			body: {
				age: 28,
				id: 15,
				name: "",
			},
		});
	});

	it("port user", async() => {
		await expect(
			fetch("http://localhost:8948/users", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					id: 5,
					name: "math",
					age: 23,
				}),
			})
				.then(async(response) => ({
					body: await response.json(),
					headers: [...response.headers.entries()],
				})),
		).resolves.toStrictEqual({
			headers: expect.arrayContaining([
				[
					"information",
					"users.create",
				],
				[
					"content-type",
					"application/json; charset=utf-8",
				],
				[
					"predicted",
					"1",
				],
			]),
			body: {
				age: 23,
				id: 5,
				name: "math",
			},
		});
	});
});
