import { useEffect } from 'react';
import { accents, themes } from 'src/data/themes';
import type { SettingsStore } from 'src/types/settings';

export function useChangeTheme(colorPicker: SettingsStore['settings']['colorPicker']) {
	useEffect(() => {
		document.documentElement.style.setProperty('--accent', colorPicker.accent ? accents[colorPicker.accent] : Object.values(accents)[0]);
		if (colorPicker.preset === 'custom') {
			setColorVariables('dark', {
				bgDark: `oklch(0.18 ${(colorPicker.chroma as number) / 2500} ${colorPicker.hue})`,
				bgNormal: `oklch(0.22 ${(colorPicker.chroma as number) / 2500} ${colorPicker.hue})`,
				bgLight: `oklch(0.26 ${(colorPicker.chroma as number) / 2500} ${colorPicker.hue})`,
				textMain: `oklch(0.95 ${(colorPicker.chroma as number) / 1000} ${colorPicker.hue})`,
				textMuted: `oklch(0.7 ${(colorPicker.chroma as number) / 1000} ${colorPicker.hue})`,
				border: `oklch(0.4 ${(colorPicker.chroma as number) / 500} ${colorPicker.hue})`,
			});
		} else {
			Object.keys(themes).forEach((key) => {
				if (key !== colorPicker.preset) return;
				let lightness: 'dark' | 'light' = 'dark';

				const lightnessValue = themes[key as keyof typeof themes].bgNormal.split('(')[1].split(' ')[0];
				if (parseFloat(lightnessValue) > 0.5) lightness = 'light';

				setColorVariables(lightness, themes[key as keyof typeof themes]);
			});
		}
	}, [colorPicker]);
}

function setColorVariables(lightness: 'dark' | 'light', { bgDark, bgNormal, bgLight, textMain, textMuted, border }: Record<string, string>) {
	document.documentElement.style.setProperty('--bg-dark', bgDark);
	document.documentElement.style.setProperty('--bg-base', bgNormal);
	document.documentElement.style.setProperty('--bg-light', bgLight);
	document.documentElement.style.setProperty('--text-main', textMain);
	document.documentElement.style.setProperty('--text-muted', textMuted);
	document.documentElement.style.setProperty('--border', border);

	let shadowOpacity = lightness == 'dark' ? 0.25 : 0.05;

	document.documentElement.style.setProperty('--shadow-opacity', shadowOpacity.toString());
}
