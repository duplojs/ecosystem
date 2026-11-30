export interface ApiPackage {
	id: string;
	name: string;
	description: string;
}

export interface DuploThemeOptions {
	versions: Record<string, { apiPackages: ApiPackage[] }>;
	labels: {
		api: string;
		guide: string;
		portalEyebrow: string;
		package: string;
		breadcrumb: string;
		packages: string;
		navigation: string;
		outline: string;
		focus: string;
		restore: string;
	};
}
