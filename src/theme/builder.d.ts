declare namespace Acode {
	/**
	 * Colors of a see-through theme, as `"red, green, blue"`.
	 * Available from versionCode 1034.
	 */
	interface GlassTint {
		/** Color of pages. */
		page: string;
		/** Color of dialogs and menus. */
		floating: string;
		/** CSS filters applied to what is behind the glass. */
		backdropFilter: string;
		/** Opacity of dialogs and menus on devices that can't blur. */
		unfilteredOpacity: number;
	}

	export class ThemeBuilder {
		version: "free" | "paid";
		name: string;

		type: "dark" | "light";

		autoDarkened: boolean;

		preferredEditorTheme: string | null;

		preferredTerminalTheme: string | null;

		preferredFont: string | null;

		/**
		 * Makes pages, dialogs and menus see-through. `null` for a solid theme.
		 * Not part of `toJSON()`. Available from versionCode 1034.
		 */
		glassTint: GlassTint | null;

		constructor(
			name?: string,
			type?: "dark" | "light",
			version?: "free" | "paid",
		);

		readonly id: string;

		popupBorderRadius: string;

		activeColor: string;

		activeIconColor: string;

		borderColor: string;

		boxShadowColor: string;

		buttonActiveColor: string;

		buttonBackgroundColor: string;

		buttonTextColor: string;

		errorTextColor: string;

		successTextColor: string;

		primaryColor: string;

		primaryTextColor: string;

		/** System bar color while a dialog is open. */
		darkenedPrimaryColor: string;

		secondaryColor: string;

		secondaryTextColor: string;

		linkTextColor: string;

		scrollbarColor: string;

		popupBorderColor: string;

		popupIconColor: string;

		popupBackgroundColor: string;

		popupTextColor: string;

		popupActiveColor: string;

		dangerColor: string;

		/** Text on `dangerColor`. Available from versionCode 1034. */
		dangerTextColor: string;

		fileTabWidth: string;

		activeTextColor: string;

		/**
		 * CSS variable declarations without a selector, for scoping the theme to
		 * one element. Available from versionCode 1034.
		 */
		readonly cssVariables: string;

		readonly css: string;

		matches(id: string): boolean;

		toJSON(colorType?: "rgba" | "hex" | "none"): Record<string, string>;

		toString(): string;

		darkenPrimaryColor(): void;

		static fromCSS(name: string, css: string): ThemeBuilder;

		static fromJSON(json: Record<string, string>): ThemeBuilder;
	}
}
