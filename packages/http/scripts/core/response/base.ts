import * as DString from "@duplojs/lang/string";
import { createKind } from "../kind";
import * as DKind from "@duplojs/lang/kind";
import * as DObject from "@duplojs/lang/object";
import * as DArray from "@duplojs/lang/array";
import * as DCommon from "@duplojs/lang/common";

export type InformationResponseCode = `1${DString.Digit}${DString.Digit}`;

export type SuccessResponseCode = `2${DString.Digit}${DString.Digit}`;

export type RedirectionResponseCode = `3${DString.Digit}${DString.Digit}`;

export type ClientErrorResponseCode = `4${DString.Digit}${DString.Digit}`;

export type ServerErrorResponseCode = `5${DString.Digit}${DString.Digit}`;

export type ResponseCode = (
	| InformationResponseCode
	| SuccessResponseCode
	| RedirectionResponseCode
	| ClientErrorResponseCode
	| ServerErrorResponseCode
);

export class Response<
	GenericCode extends ResponseCode = ResponseCode,
	GenericInformation extends string = string,
	GenericBody extends unknown = unknown,
> extends DKind.parentClass(
		createKind("response"),
	) {
	public code: GenericCode;

	public information: GenericInformation;

	public body: GenericBody;

	public headers: Record<string, string | string[]> | undefined = undefined;

	public constructor(
		code: GenericCode,
		information: GenericInformation,
		body: GenericBody,
	) {
		super(null);

		this.code = code;
		this.information = information;
		this.body = body;
	}

	public setHeaders(headers: Partial<Record<string, string | string[]>>) {
		this.headers = DObject.override(
			this.headers ?? {},
			headers,
		);

		return this;
	}

	public setHeader(key: string, header?: string | string[]) {
		if (!this.headers) {
			this.headers = {};
		}

		if (typeof header !== "undefined") {
			this.headers[key] = header;
		}

		return this;
	}

	public appendHeader(key: string, header: string | readonly string[]) {
		for (const value of DArray.coalescing(header)) {
			const currentHeader = this.headers?.[key];
			if (currentHeader === undefined) {
				this.setHeader(key, value);
			} else if (!this.headerInclude(key, value)) {
				if (typeof currentHeader === "string") {
					this.setHeader(key, currentHeader ? `${currentHeader}, ${value}` : value);
				} else {
					const [firstValue] = currentHeader;
					const appendedValue = firstValue ? `${firstValue}, ${value}` : value;
					this.setHeader(
						key,
						currentHeader.length === 0
							? [value]
							: DArray.set(currentHeader, 0, appendedValue),
					);
				}
			}
		}

		return this;
	}

	public headerInclude(key: string, value: string) {
		const header = this.headers?.[key];
		if (header === undefined) {
			return false;
		}
		const regex = new RegExp(`(?:^|,)\\s*${DCommon.escapeRegExp(value)}\\s*(?=,|$)`);

		return typeof header === "string"
			? DString.test(header, regex)
			: DArray.some(header, (item) => DString.test(item, regex));
	}

	public deleteHeader(key: string) {
		if (!this.headers) {
			return this;
		}

		const {
			[key]: deleteHeader,
			...rest
		} = this.headers;

		this.headers = rest;

		return this;
	}
}
