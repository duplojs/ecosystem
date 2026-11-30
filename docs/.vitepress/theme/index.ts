import DefaultTheme from "vitepress/theme";
import TwoslashFloatingVue from "@shikijs/vitepress-twoslash/client";
import type { Theme } from "vitepress";
import VersionSwitcher from "./components/VersionSwitcher.vue";
import ApiPackageGrid from "./components/ApiPackageGrid.vue";
import DuploLayout from "./DuploLayout.vue";
import "@shikijs/vitepress-twoslash/style.css";
import "virtual:group-icons.css";
import "./styles/index.css";

export default {
	extends: DefaultTheme,
	Layout: DuploLayout,
	enhanceApp({ app }) {
		app.component("VersionSwitcher", VersionSwitcher);
		app.component("ApiPackageGrid", ApiPackageGrid);
		app.use(TwoslashFloatingVue);
	},
} satisfies Theme;
