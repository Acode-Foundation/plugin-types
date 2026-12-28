declare namespace Acode {
	/**
	 * Opens the color picker dialog.
	 * Resolves with the selected color string (hex / rgb / hsl, with alpha when used).
	 * Rejects with `Error("cancelled")` when the user cancels or dismisses the dialog.
	 * `title` replaces the default heading, available from versionCode 1034.
	 */
	interface ColorPicker {
		(
			defaultColor?: string,
			onhide?: () => void,
			title?: string,
		): Promise<string>;
	}
}
