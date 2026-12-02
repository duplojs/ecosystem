import { rendererFloatingVue } from "@shikijs/vitepress-twoslash";

export function createTwoslashLineRenderer() {
	const renderer = rendererFloatingVue({ queryRendering: "line" });
	const lineQuery = renderer.lineQuery;

	// Keep queries in the code flow and align their arrows with the inferred tokens.
	renderer.nodeQuery = undefined;
	renderer.lineQuery = function(query, targetNode) {
		const nodes = lineQuery?.call(this, query, targetNode) ?? [];
		const sourceLine = this.source.split("\n")[query.line] ?? "";
		const lineBeforeTarget = sourceLine.slice(0, query.character);
		// Preserve tabs so the offset uses the same tab stops as the source line.
		const spacingBeforeTarget = lineBeforeTarget.replace(/[^\t]/g, " ");
		const halfTargetLength = Math.floor(query.length / 2);
		const offsetToCenter = spacingBeforeTarget + " ".repeat(halfTargetLength);

		for (const node of nodes) {
			if (node.type !== "element" || node.children[0]?.type !== "text") {
				continue;
			}

			node.children[0] = {
				type: "element",
				tagName: "span",
				properties: {
					class: "twoslash-query-offset",
					style: query.length % 2
						? "padding-right: 0.5ch"
						: undefined,
				},
				children: [{
					type: "text",
					value: offsetToCenter,
				}],
			};
		}

		return nodes;
	};

	return renderer;
}
