import { rendererFloatingVue } from "@shikijs/vitepress-twoslash";

export function createTwoslashLineRenderer() {
	const renderer = rendererFloatingVue({ queryRendering: "line" });
	const lineQuery = renderer.lineQuery;

	// Keep the renderer's offset as a flex item and let normal hover handling apply.
	renderer.nodeQuery = undefined;
	renderer.lineQuery = function(query, targetNode) {
		const nodes = lineQuery?.call(this, query, targetNode) ?? [];
		for (const node of nodes) {
			if (node.type === "element" && node.children[0]?.type === "text") {
				node.children[0] = {
					type: "element",
					tagName: "span",
					properties: { class: "twoslash-query-offset" },
					children: [node.children[0]],
				};
			}
		}
		return nodes;
	};

	return renderer;
}
