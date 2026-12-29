// ABOUTME: Provides the site palette for psychophysics result charts.
// ABOUTME: Redraws visible charts when the visitor's theme changes.
export function chartColors() {
	const style = getComputedStyle(document.documentElement);
	return {
		background: style.getPropertyValue('--bg'),
		text: style.getPropertyValue('--fg'),
		muted: style.getPropertyValue('--fg-muted'),
		accent: style.getPropertyValue('--accent'),
		rule: style.getPropertyValue('--rule'),
	};
}

export function resultChart(id: string, draw: () => void) {
	const canvas = document.getElementById(id) as HTMLCanvasElement;
	window.addEventListener('themechange', () => {
		if (canvas.offsetWidth) draw();
	});
	return canvas;
}
