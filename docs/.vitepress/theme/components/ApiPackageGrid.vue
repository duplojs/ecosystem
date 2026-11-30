<script setup lang="ts">
import { withBase } from "vitepress";
import { useDuploNavigation } from "../composables/useDuploNavigation";

const { apiRoot, labels, packages } = useDuploNavigation();
</script>

<template>
	<div class="duplo-package-grid">
		<a
			v-for="(item, index) in packages"
			:key="item.id"
			class="duplo-package-card"
			:href="withBase(`${apiRoot}${item.id}/`)"
		>
			<span class="card-meta">
				<span>{{ String(index + 1).padStart(2, "0") }} / {{ labels.package }}</span>

				<span
					class="card-arrow"
					aria-hidden="true"
				>↗</span>
			</span>

			<span class="card-name">{{ item.name }}</span>

			<code>@duplojs/{{ item.id }}</code>

			<span class="card-description">{{ item.description }}</span>

			<span
				class="card-corner"
				aria-hidden="true"
			/>
		</a>
	</div>
</template>
