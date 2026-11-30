<script setup lang="ts">
import { useDuploNavigation } from "../composables/useDuploNavigation";

const { crumbs, isDocumentation, labels } = useDuploNavigation();
</script>

<template>
	<nav
		v-if="isDocumentation && crumbs.length > 1"
		class="duplo-breadcrumb"
		:aria-label="labels.breadcrumb"
	>
		<ol>
			<li
				v-for="(crumb, index) in crumbs"
				:key="crumb.link"
			>
				<span
					v-if="index > 0"
					class="separator"
					aria-hidden="true"
				>/</span>

				<a
					v-if="index < crumbs.length - 1"
					:href="crumb.link"
				>{{ crumb.text }}</a>

				<span
					v-else
					aria-current="page"
				>{{ crumb.text }}</span>
			</li>
		</ol>
	</nav>
</template>
