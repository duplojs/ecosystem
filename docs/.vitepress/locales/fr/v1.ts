import type { ThemeConfig } from "../types";

const apiRoot = "/fr/v1/api/";

export const frV1ApiPackages = [
	{
		id: "lang",
		name: "Lang",
		description: "Les primitives fonctionnelles au cœur de l’écosystème.",
	},
	{
		id: "server",
		name: "Server",
		description: "Les capacités serveur, indépendantes de la plateforme.",
	},
	{
		id: "http",
		name: "HTTP",
		description: "Des applications et des clients HTTP typés et composables.",
	},
	{
		id: "json-web-token",
		name: "JSON Web Token",
		description: "La création et la vérification de jetons JWT.",
	},
	{
		id: "playwright",
		name: "Playwright",
		description: "Des parcours de test structurés autour de vos interfaces.",
	},
	{
		id: "form",
		name: "Form",
		description: "Des formulaires typés construits à partir de champs composables.",
	},
];

export const frV1ThemeConfig = {
	sidebar: {
		"/fr/v1/guide/": [
			{
				text: "Guide",
				collapsed: true,
				items: [
					{
						text: "Introduction",
						link: "/fr/v1/guide/",
					},
					{
						text: "Lire la documentation",
						link: "/fr/v1/guide/lecture",
					},
				],
			},
		],
		[`${apiRoot}lang/`]: [
			{
				text: "Lang",
				link: `${apiRoot}lang/`,
			},
			{
				text: "Array",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/array/`,
					},
					{
						text: "map",
						link: `${apiRoot}lang/array/map`,
					},
				],
			},
			{
				text: "String",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/string/`,
					},
					{
						text: "split",
						link: `${apiRoot}lang/string/split`,
					},
					{
						text: "capitalize",
						link: `${apiRoot}lang/string/capitalize`,
					},
					{
						text: "replace",
						link: `${apiRoot}lang/string/replace`,
					},
					{
						text: "trim",
						link: `${apiRoot}lang/string/trim`,
					},
					{
						text: "includes",
						link: `${apiRoot}lang/string/includes`,
					},
					{
						text: "startsWith",
						link: `${apiRoot}lang/string/startsWith`,
					},
					{
						text: "slice",
						link: `${apiRoot}lang/string/slice`,
					},
					{
						text: "extract",
						link: `${apiRoot}lang/string/extract`,
					},
				],
			},
			{
				text: "Either",
				collapsed: true,
				items: [
					{
						text: "Vue d’ensemble",
						link: `${apiRoot}lang/either/`,
					},
					{
						text: "left",
						link: `${apiRoot}lang/either/left`,
					},
					{
						text: "right",
						link: `${apiRoot}lang/either/right`,
					},
					{
						text: "success",
						link: `${apiRoot}lang/either/success`,
					},
					{
						text: "fail",
						link: `${apiRoot}lang/either/fail`,
					},
					{
						text: "safeCallback",
						link: `${apiRoot}lang/either/safeCallback`,
					},
					{
						text: "hasInformation",
						link: `${apiRoot}lang/either/hasInformation`,
					},
					{
						text: "isLeft",
						link: `${apiRoot}lang/either/isLeft`,
					},
					{
						text: "matchInformation",
						link: `${apiRoot}lang/either/matchInformation`,
					},
					{
						text: "rightPipe",
						link: `${apiRoot}lang/either/rightPipe`,
					},
					{
						text: "unwrapOr",
						link: `${apiRoot}lang/either/unwrapOr`,
					},
				],
			},
		],
		[`${apiRoot}server/`]: [{
			text: "Server",
			link: `${apiRoot}server/`,
		}],
		[`${apiRoot}http/`]: [{
			text: "HTTP",
			link: `${apiRoot}http/`,
		}],
		[`${apiRoot}json-web-token/`]: [{
			text: "JSON Web Token",
			link: `${apiRoot}json-web-token/`,
		}],
		[`${apiRoot}playwright/`]: [{
			text: "Playwright",
			link: `${apiRoot}playwright/`,
		}],
		[`${apiRoot}form/`]: [{
			text: "Form",
			link: `${apiRoot}form/`,
		}],
	},
	outline: {
		label: "Sur cette page",
	},
	docFooter: {
		prev: "Page precedente",
		next: "Page suivante",
	},
	lastUpdated: {
		text: "Derniere mise a jour",
	},
	search: {
		options: {
			locales: {
				root: {
					translations: {
						button: {
							buttonText: "Rechercher",
							buttonAriaLabel: "Rechercher",
						},
						modal: {
							displayDetails: "Afficher les details",
							resetButtonTitle: "Reinitialiser",
							backButtonTitle: "Fermer",
							noResultsText: "Aucun resultat pour",
							footer: {
								selectText: "selectionner",
								selectKeyAriaLabel: "Entree",
								navigateText: "naviguer",
								navigateUpKeyAriaLabel: "fleche haut",
								navigateDownKeyAriaLabel: "fleche bas",
								closeText: "fermer",
								closeKeyAriaLabel: "Echap",
							},
						},
					},
				},
			},
		},
	},
} satisfies ThemeConfig;
