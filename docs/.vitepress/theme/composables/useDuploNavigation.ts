import { computed } from "vue";
import { useData, withBase } from "vitepress";
import { apiNavLink, guideNavLink } from "../../navigation/navLinks";
import type { DuploThemeOptions } from "../../navigation/types";

const defaultLabels: DuploThemeOptions["labels"] = {
	api: "API",
	guide: "Guide",
	portalEyebrow: "DuploJS / Documentation",
	package: "Package",
	breadcrumb: "Breadcrumb",
	packages: "Change package",
	navigation: "Navigation",
	outline: "On this page",
	focus: "Focus content",
	restore: "Restore panels",
};

export function useDuploNavigation() {
	const { page, theme } = useData();
	const options = computed(() => (theme.value as { duplo?: DuploThemeOptions }).duplo);
	const labels = computed(() => options.value?.labels ?? defaultLabels);
	const apiRoot = computed(() => apiNavLink(page.value));
	const segments = computed(() => page.value.relativePath.replace(/(?:\/index)?\.md$/, "").split("/"));
	const apiIndex = computed(() => segments.value.indexOf("api"));
	const guideIndex = computed(() => segments.value.indexOf("guide"));
	const isApi = computed(() => apiIndex.value >= 0);
	const isGuide = computed(() => !isApi.value && guideIndex.value >= 0);
	const isDocumentation = computed(() => isApi.value || isGuide.value);
	const sectionIndex = computed(() => isApi.value ? apiIndex.value : guideIndex.value);
	const sectionRoot = computed(() => isApi.value ? apiRoot.value : guideNavLink(page.value));
	const packages = computed(() => options.value?.versions[segments.value[apiIndex.value - 1] ?? ""]?.apiPackages ?? []);
	const currentPackage = computed(() => packages.value.find(
		(item) => item.id === segments.value[apiIndex.value + 1],
	));
	const crumbs = computed(() => {
		if (!isDocumentation.value) {
			return [];
		}

		const parts = segments.value.slice(sectionIndex.value + 1);
		const result = [{
			text: isApi.value ? labels.value.api : labels.value.guide,
			link: withBase(sectionRoot.value),
		}];
		for (const [index, part] of parts.entries()) {
			const isDirectory = index < parts.length - 1 || page.value.relativePath.endsWith("/index.md");
			let name = part;
			if (isApi.value && index === 0) {
				name = currentPackage.value?.name ?? part;
			} else if (isGuide.value && index === parts.length - 1) {
				name = page.value.title || part;
			} else if (isDirectory) {
				name = `${part.charAt(0).toUpperCase()}${part.slice(1)}`;
			}
			result.push({
				text: name,
				link: withBase(`${sectionRoot.value}${parts.slice(0, index + 1).join("/")}/`),
			});
		}
		return result;
	});

	return {
		apiRoot,
		crumbs,
		currentPackage,
		isApi,
		isDocumentation,
		labels,
		packages,
	};
}
