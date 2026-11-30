export interface PanelVisibility {
	left: boolean;
	right: boolean;
}

export interface PanelPreferences extends PanelVisibility {
	previous: PanelVisibility;
}

export function defaultPanelPreferences(): PanelPreferences {
	return {
		left: true,
		right: true,
		previous: {
			left: true,
			right: true,
		},
	};
}

function isVisibility(value: unknown): value is PanelVisibility {
	return typeof value === "object" && value !== null
		&& "left" in value && typeof value.left === "boolean"
		&& "right" in value && typeof value.right === "boolean";
}

export function parsePanelPreferences(serialized: string | null): PanelPreferences {
	try {
		const value: unknown = JSON.parse(serialized ?? "null");
		if (!isVisibility(value)) {
			return defaultPanelPreferences();
		}
		const previous = "previous" in value && isVisibility(value.previous)
			&& (value.previous.left || value.previous.right)
			? value.previous
			: {
				left: true,
				right: true,
			};
		return {
			left: value.left,
			right: value.right,
			previous,
		};
	} catch {
		return defaultPanelPreferences();
	}
}

export function togglePanel(current: PanelPreferences, panel: keyof PanelVisibility): PanelPreferences {
	const next = {
		left: current.left,
		right: current.right,
		[panel]: !current[panel],
	};
	return {
		...next,
		previous: next.left || next.right ? next : current.previous,
	};
}

export function toggleFocus(current: PanelPreferences): PanelPreferences {
	if (!current.left && !current.right) {
		return {
			...current.previous,
			previous: current.previous,
		};
	}
	return {
		left: false,
		right: false,
		previous: {
			left: current.left,
			right: current.right,
		},
	};
}
