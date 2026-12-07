<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { useRoute } from "vitepress";
import DefaultTheme, { useLayout } from "vitepress/theme";
import DocBreadcrumb from "./components/DocBreadcrumb.vue";
import ResponsiveOutline from "./components/ResponsiveOutline.vue";
import PackageSwitcher from "./components/PackageSwitcher.vue";
import { useDuploNavigation } from "./composables/useDuploNavigation";
import { defaultPanelPreferences, parsePanelPreferences, toggleFocus, togglePanel, type PanelVisibility } from "./composables/panelPreferences";

const { crumbs, isApi, isDocumentation, labels } = useDuploNavigation();
const { hasSidebar, hasAside, hasLocalNav } = useLayout();
const hasOutline = computed(() => hasAside.value && hasLocalNav.value);
const panels = ref(defaultPanelPreferences());
const ready = ref(false);
const route = useRoute();
const mobile = ref(false);
const mobileTarget = ref<Element | null>(null);
let media: MediaQueryList | undefined = undefined;
function updateViewport() {
	mobile.value = media ? !media.matches : false;
	nextTick(() => {
		mobileTarget.value = document.querySelector(".duplo-doc .VPLocalNav .container");
	});
}
watch([() => route.path, hasOutline], () => {
	if (media) {
		updateViewport();
	}
});
const isFocus = computed(() => !panels.value.left && !panels.value.right);

onMounted(() => {
	media = window.matchMedia("(min-width: 60rem)");
	media.addEventListener("change", updateViewport);
	updateViewport();
	try {
		panels.value = parsePanelPreferences(localStorage.getItem("duplo-doc-panels"));
	} catch {
		// Storage can be unavailable or contain an older preference.
	}
	ready.value = true;
});

onUnmounted(() => media?.removeEventListener("change", updateViewport));

watch(panels, (value) => {
	if (!ready.value) {
		return;
	}
	try {
		localStorage.setItem("duplo-doc-panels", JSON.stringify(value));
	} catch {
		// The controls still work for the current session without storage.
	}
});

function changePanel(panel: keyof PanelVisibility) {
	panels.value = togglePanel(panels.value, panel);
}
</script>

<template>
	<DefaultTheme.Layout :class="{ 'duplo-doc': isDocumentation, 'duplo-left-closed': !panels.left, 'duplo-right-closed': !panels.right }">
		<template #layout-top>
			<div
				v-if="isDocumentation && (hasSidebar || hasOutline)"
				class="duplo-toolbar"
			>
				<div class="duplo-toolbar-inner">
					<button
						v-if="hasSidebar"
						type="button"
						:aria-pressed="panels.left"
						aria-controls="VPSidebarNav"
						@click="changePanel('left')"
					>
						<span
							class="panel-icon panel-icon-left"
							aria-hidden="true"
						/>{{ labels.navigation }}
					</button>

					<button
						v-if="hasOutline"
						type="button"
						class="outline-control desktop-outline"
						:aria-pressed="panels.right"
						@click="changePanel('right')"
					>
						<span
							class="panel-icon panel-icon-right"
							aria-hidden="true"
						/>{{ labels.outline }}
					</button>

					<ResponsiveOutline
						v-if="hasOutline && !mobile"
						class="toolbar-responsive-outline"
					/>

					<Teleport
						v-if="hasOutline && mobile && mobileTarget"
						:to="mobileTarget"
					>
						<ResponsiveOutline />
					</Teleport>

					<button
						v-if="hasSidebar && hasOutline"
						type="button"
						class="focus-control"
						:aria-pressed="isFocus"
						@click="panels = toggleFocus(panels)"
					>
						<span
							class="focus-icon"
							aria-hidden="true"
						>⛶</span>{{ isFocus ? labels.restore : labels.focus }}
					</button>
				</div>
			</div>
		</template>

		<template #sidebar-nav-before>
			<PackageSwitcher v-if="isApi" />
		</template>

		<template #doc-before>
			<div
				v-if="isApi && crumbs.length === 1"
				class="duplo-portal-label"
			>
				{{ labels.portalEyebrow }}
			</div>

			<DocBreadcrumb />
		</template>
	</DefaultTheme.Layout>
</template>
