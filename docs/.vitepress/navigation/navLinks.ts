import type { PageData } from "vitepress";
import { documentationVersions } from "./versions";

export function guideNavLink(page: PageData): string {
	const segments = page.relativePath.replace(/\.md$/, "").split("/");
	const [localeCandidate] = segments;
	const hasLocale = !!localeCandidate && localeCandidate !== "index" && !/^v[0-9]+$/.test(localeCandidate);
	const locale = hasLocale ? `/${localeCandidate}` : "";
	const candidate = segments[hasLocale ? 1 : 0];
	const version = /^v[0-9]+$/.test(candidate ?? "") ? candidate : documentationVersions[0].name;

	return `${locale}/${version}/guide/`;
}

export function apiNavLink(page: PageData): string {
	const segments = page.relativePath.replace(/\.md$/, "").split("/");
	const [localeCandidate] = segments;
	const hasLocale = !!localeCandidate && localeCandidate !== "index" && !/^v[0-9]+$/.test(localeCandidate);
	const locale = hasLocale ? `/${localeCandidate}` : "";
	const candidate = segments[hasLocale ? 1 : 0];
	const version = /^v[0-9]+$/.test(candidate ?? "") ? candidate : documentationVersions[0].name;

	return `${locale}/${version}/api/`;
}
