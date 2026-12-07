<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, useId, watch } from "vue";
import { useRoute } from "vitepress";
import { useLayout } from "vitepress/theme";
import VPDocOutlineItem from "vitepress/dist/client/theme-default/components/VPDocOutlineItem.vue";
import { useDuploNavigation } from "../composables/useDuploNavigation";

const { headers } = useLayout();
const { labels } = useDuploNavigation();
const route = useRoute();
const open = ref(false);
const container = ref<HTMLElement>();
const list = ref<HTMLElement>();
const button = ref<HTMLButtonElement>();
const listId = useId();
let desktopQuery: MediaQueryList | undefined = undefined;

function closeOnBreakpoint() {
	open.value = false;
}

function updateActive() {
	if (!open.value || !list.value) {
		return;
	}
	const links = Array.from(list.value.querySelectorAll<HTMLAnchorElement>("a.outline-link"));
	let active: HTMLAnchorElement | undefined = undefined;
	for (const link of links) {
		const heading = document.getElementById(decodeURIComponent(link.hash.slice(1)));
		const margin = heading ? parseFloat(getComputedStyle(heading).scrollMarginTop) || 0 : 0;
		if (heading && heading.getBoundingClientRect().top <= margin + 4) {
			active = link;
		}
	}
	if (window.scrollY < 1) {
		active = undefined;
	} else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1) {
		active = links.at(-1);
	}
	for (const link of links) {
		link.classList.toggle("active", link === active);
	}
}

function onPointerDown(event: PointerEvent) {
	if (event.target instanceof Node && !container.value?.contains(event.target)) {
		open.value = false;
	}
}

function onKeydown(event: KeyboardEvent) {
	if (event.key === "Escape" && open.value) {
		open.value = false;
		button.value?.focus();
	}
}

function onLinkClick(event: MouseEvent) {
	if (event.target instanceof Element && event.target.closest("a.outline-link")) {
		open.value = false;
	}
}

watch(open, async(value) => {
	if (value) {
		await nextTick();
		updateActive();
	}
});
watch(() => route.path, () => {
	open.value = false;
});
onMounted(() => {
	desktopQuery = window.matchMedia("(min-width: 80rem)");
	desktopQuery.addEventListener("change", closeOnBreakpoint);
	document.addEventListener("pointerdown", onPointerDown);
	document.addEventListener("keydown", onKeydown);
	window.addEventListener("scroll", updateActive, { passive: true });
});
onUnmounted(() => {
	desktopQuery?.removeEventListener("change", closeOnBreakpoint);
	document.removeEventListener("pointerdown", onPointerDown);
	document.removeEventListener("keydown", onKeydown);
	window.removeEventListener("scroll", updateActive);
});
</script>

<template>
	<div
		ref="container"
		class="duplo-responsive-outline"
	>
		<button
			ref="button"
			type="button"
			class="outline-control"
			:aria-expanded="open"
			:aria-controls="listId"
			@click="open = !open"
		>
			<span
				class="panel-icon panel-icon-right"
				aria-hidden="true"
			/>{{ labels.outline }}

			<span
				class="outline-chevron"
				aria-hidden="true"
			/>
		</button>

		<nav
			v-if="open"
			:id="listId"
			ref="list"
			class="duplo-outline-menu"
			:aria-label="labels.outline"
			@click="onLinkClick"
		>
			<VPDocOutlineItem
				:headers="headers"
				:root="true"
			/>
		</nav>
	</div>
</template>
