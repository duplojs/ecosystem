interface Console {
	log(...data: any[]): void;
	table(...data: any[]): void;
	dir(...data: any[]): void;
	info(...data: any[]): void;
	warn(...data: any[]): void;
	error(...data: any[]): void;
}

declare let console: Console;

interface TextEncoderEncodeIntoResult {
	read: number;
	written: number;
}

interface TextEncoder {
	encode(input?: string): Uint8Array<ArrayBuffer>;
	encodeInto(source: string, destination: Uint8Array<ArrayBufferLike>): TextEncoderEncodeIntoResult;
}

declare const TextEncoder: new() => TextEncoder;

interface TextDecoderOptions {
	fatal?: boolean;
	ignoreBOM?: boolean;
}

interface TextDecodeOptions {
	stream?: boolean;
}

interface TextDecoder {
	readonly encoding: string;
	readonly fatal: boolean;
	readonly ignoreBOM: boolean;

	decode(
		input?: ArrayBufferLike | ArrayBufferView<ArrayBufferLike>,
		options?: TextDecodeOptions,
	): string;
}

declare const TextDecoder: {
	prototype: TextDecoder;

	new(
		label?: string,
		options?: TextDecoderOptions,
	): TextDecoder;
};

type ReadableStreamDefaultReaderResult = (
	| {
		done: false;
		value: Uint8Array;
	}
	| {
		done: true;
		value?: Uint8Array;
	}
);

interface ReadableStreamDefaultReader {
	readonly closed: Promise<void>;

	read(): Promise<
		| {
			done: false;
			value: Uint8Array;
		}
		| {
			done: true;
			value?: Uint8Array;
		}
	>;

	cancel(reason?: unknown): Promise<void>;
	releaseLock(): void;
}

interface ReadableStream {
	readonly locked: boolean;

	getReader(): ReadableStreamDefaultReader;
	cancel(reason?: unknown): Promise<void>;
}

interface ReadableByteStreamController {
	readonly desiredSize: number | null;

	close(): void;
	enqueue(chunk: ArrayBufferView<ArrayBuffer>): void;
	error(reason?: unknown): void;
}

interface ByteQueuingStrategy {
	highWaterMark?: number;
}

interface UnderlyingByteSource {
	type: "bytes";
	autoAllocateChunkSize?: number;

	start?(
		controller: ReadableByteStreamController,
	): void | PromiseLike<void>;

	pull?(
		controller: ReadableByteStreamController,
	): void | PromiseLike<void>;

	cancel?(reason?: unknown): void | PromiseLike<void>;
}

declare const ReadableStream: new(
	source: UnderlyingByteSource,
	strategy?: ByteQueuingStrategy,
) => ReadableStream;
