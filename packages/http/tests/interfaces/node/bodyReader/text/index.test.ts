import { BodySizeExceedsLimitError, ParseJsonError, WrongContentTypeError } from "@core/errors";
import { createTextBodyReaderImplementation } from "@interface-node/bodyReaders/text";
import * as DCommon from "@duplojs/lang/common";
import * as DEither from "@duplojs/lang/either";
import { createFakeRequest } from "@test-utils/request";
import { type HttpServerParams, controlBodyAsText, defaultJsonCodecs } from "@core";
import * as DDataStructure from "@duplojs/lang/dataStructure";
import * as DChrono from "@duplojs/lang/chrono";

describe("createTextBodyReaderImplementation", () => {
	const serverParams: HttpServerParams = {
		interface: "node",
		host: "localhost",
		port: 3000,
		maxBodySize: "10mb",
		informationHeaderKey: "information",
		predictedHeaderKey: "predicted",
		fromHookHeaderKey: "from-hook",
		uploadFolder: DCommon.cast("upload"),
	};

	it("returns WrongContentTypeError when content-type is unsupported", async() => {
		const request = createFakeRequest({
			headers: {
				"content-type": "application/xml",
			},
		});
		const reader = createTextBodyReaderImplementation(serverParams);

		const result = await reader.read(request, {});

		expect(DEither.hasInformation(result, "reader-error")).toBe(true);
		expect(DEither.unwrapLeft(result)).toBeInstanceOf(WrongContentTypeError);
	});

	it("returns WrongContentTypeError when content-type is missing", async() => {
		const request = createFakeRequest();
		const reader = createTextBodyReaderImplementation(serverParams);

		const result = await reader.read(request, {});

		expect(DEither.hasInformation(result, "reader-error")).toBe(true);
		expect(DEither.unwrapLeft(result)).toBeInstanceOf(WrongContentTypeError);
	});

	it("parses json body when content-type is application/json", async() => {
		const request = createFakeRequest({
			headers: {
				"content-type": "application/json; charset=utf-8",
			},
			raw: {
				request: {
					bodyChunks: ["{\"ok\":true}"],
				},
			},
		});
		const reader = createTextBodyReaderImplementation(serverParams);

		const result = await reader.read(request, {});

		expect(result).toStrictEqual(DEither.success({ ok: true }));
	});

	it("reads standard JSON before Data Structure codecs validate request values", async() => {
		const date = DChrono.createDateOrThrow(1735689600000);
		const body = JSON.stringify({
			date,
			count: "42",
		});
		const request = createFakeRequest({
			headers: { "content-type": "application/json" },
			raw: { request: { bodyChunks: [body] } },
		});
		const implementation = createTextBodyReaderImplementation(serverParams);
		const controller = controlBodyAsText().createReaderOrThrow(implementation);
		const result = await controller.getResult(request).extract(
			DCommon.forward,
			DDataStructure.object({
				date: DDataStructure.date(),
				count: DDataStructure.string(),
			}).asyncParse,
		);

		expect(DEither.unwrapByInformationOrThrow(result, "parse-success")).toStrictEqual({
			date,
			count: "42",
		});
	});

	it("leaves JSON codec envelopes untouched in request bodies", async() => {
		const wire = defaultJsonCodecs.jsonStringify({ value: 42n });
		const request = createFakeRequest({
			headers: {
				"content-type": "application/json",
				"x-duplojs-body-options": "json-codecs",
			},
			raw: { request: { bodyChunks: [wire] } },
		});

		const result = await createTextBodyReaderImplementation(serverParams).read(request, {});

		expect(DEither.unwrapByInformationOrThrow(result, "success")).toStrictEqual(JSON.parse(wire));
	});

	it("returns ParseJsonError when json body is invalid", async() => {
		const request = createFakeRequest({
			headers: {
				"content-type": "application/json",
			},
			raw: {
				request: {
					bodyChunks: ["{"],
				},
			},
		});
		const reader = createTextBodyReaderImplementation(serverParams);

		const result = await reader.read(request, {});

		expect(DEither.hasInformation(result, "reader-error")).toBe(true);
		expect(DEither.unwrapLeft(result)).toBeInstanceOf(ParseJsonError);
	});

	it("returns text body when content-type is text/plain", async() => {
		const request = createFakeRequest({
			headers: {
				"content-type": "text/plain",
			},
			raw: {
				request: {
					bodyChunks: ["hello"],
				},
			},
		});
		const reader = createTextBodyReaderImplementation(serverParams);

		const result = await reader.read(request, {});

		expect(result).toStrictEqual(DEither.success("hello"));
	});

	it("uses bodyMaxSize from params when provided", async() => {
		const request = createFakeRequest({
			headers: {
				"content-type": "text/plain",
			},
			raw: {
				request: {
					bodyChunks: ["abcd"],
				},
			},
		});
		const reader = createTextBodyReaderImplementation(serverParams);

		const result = await reader.read(request, { bodyMaxSize: 3 });

		expect(DEither.hasInformation(result, "reader-error")).toBe(true);
		expect(DEither.unwrapLeft(result)).toBeInstanceOf(BodySizeExceedsLimitError);
		expect((DEither.unwrapLeft(result) as BodySizeExceedsLimitError).bytesInString).toBe(3);
	});

	it("throws when readRequestText returns server-error", async() => {
		const error = new Error("boom");
		const request = createFakeRequest({
			headers: {
				"content-type": "text/plain",
			},
			raw: {
				request: {
					bodyIteratorError: error,
				},
			},
		});
		const reader = createTextBodyReaderImplementation(serverParams);

		await expect(reader.read(request, {})).rejects.toBe(error);
	});
});
