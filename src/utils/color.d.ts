declare namespace Acode {
	interface ColorConstructor {
		(color: string): Color;
	}

	interface RgbColor {
		r: number;
		g: number;
		b: number;
		a: number;
		/** `alpha` forces the alpha channel in or out of the string. */
		toString(alpha?: boolean): string;
	}

	interface HexColor {
		r: number;
		g: number;
		b: number;
		/** Between 0 and 255. */
		a: number;
		readonly rgb: RgbColor;
		/** `alpha` forces the alpha channel in or out of the string. */
		toString(alpha?: boolean): string;
	}

	interface HslColor {
		/** Between 0 and 1. */
		h: number;
		/** Between 0 and 1. */
		s: number;
		/** Between 0 and 1. */
		l: number;
		a: number;
		readonly rgb: RgbColor;
		/** `alpha` forces the alpha channel in or out of the string. */
		toString(alpha?: boolean): string;
	}

	interface Color {
		rgb: RgbColor;

		readonly isDark: boolean;

		readonly isLight: boolean;

		/** Between 0 and 1. */
		readonly lightness: number;

		/** Between 0 and 1. */
		readonly luminance: number;

		readonly hex: HexColor;

		readonly hsl: HslColor;

		darken(ratio: number): Color;

		lighten(ratio: number): Color;

		/**
		 * Lays another color over this one, the way CSS opacity does. `opacity`
		 * is between 0 and 1. Available from versionCode 1034.
		 */
		blend(color: string, opacity: number): Color;
	}
}
