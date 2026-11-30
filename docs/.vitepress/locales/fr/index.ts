import type { LocaleConfig, ThemeConfig } from "../types";
import { frV1ApiPackages, frV1ThemeConfig } from "./v1";
import type { DuploThemeOptions } from "../../navigation/types";

const themeConfig = {
	...frV1ThemeConfig,
	duplo: {
		versions: {
			v1: { apiPackages: frV1ApiPackages },
		},
		labels: {
			api: "API",
			guide: "Guide",
			portalEyebrow: "DuploJS / Documentation",
			package: "Package",
			breadcrumb: "Fil d’Ariane",
			packages: "Changer de package",
			navigation: "Navigation",
			outline: "Sommaire",
			focus: "Mode lecture",
			restore: "Restaurer les panneaux",
		},
	},
	nav: [
		{
			text: "Guide",
			// VitePress serializes nav functions, so the locale fallback must be self-contained.
			link: (page) => {
				const [, version] = page.relativePath.split("/");
				return `/fr/${/^v[0-9]+$/.test(version ?? "") ? version : "v1"}/guide/`;
			},
			activeMatch: "^/fr/v[0-9]+/guide/",
		},
		{
			text: "API",
			link: (page) => {
				const [, version] = page.relativePath.split("/");
				return `/fr/${/^v[0-9]+$/.test(version ?? "") ? version : "v1"}/api/`;
			},
			activeMatch: "^/fr/v[0-9]+/api/",
		},
		{ component: "VersionSwitcher" },
	],
} satisfies ThemeConfig & { duplo: DuploThemeOptions };

export const fr = {
	label: "Francais",
	lang: "fr-FR",
	link: "/fr/",
	title: "DuploJS",
	description: "Documentation de l'ecosysteme DuploJS.",
	themeConfig,
} satisfies LocaleConfig;
