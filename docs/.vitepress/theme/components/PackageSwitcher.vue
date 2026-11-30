<script setup lang="ts">
import { withBase } from "vitepress";
import { useDuploNavigation } from "../composables/useDuploNavigation";

const { apiRoot, currentPackage, labels, packages } = useDuploNavigation();
</script>

<template>
	<details
		v-if="currentPackage"
		class="duplo-package-switcher"
	>
		<summary :aria-label="labels.packages">
			<span
				class="duplo-package-mark"
				aria-hidden="true"
			>
				{{ currentPackage.name[0] }}
			</span>

			<span class="package-label">
				<small>{{ labels.api }}</small>

				<strong>{{ currentPackage.name }}</strong>
			</span>

			<span
				class="chevron"
				aria-hidden="true"
			/>
		</summary>

		<ul>
			<li
				v-for="item in packages"
				:key="item.id"
			>
				<a
					:href="withBase(`${apiRoot}${item.id}/`)"
					:aria-current="item.id === currentPackage.id ? 'page' : undefined"
				>{{ item.name }}</a>
			</li>
		</ul>
	</details>
</template>
