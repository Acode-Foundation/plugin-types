declare namespace Acode {
	interface ThemeInfo {
		id: string;
		/** The id with its first letter capitalized. */
		name: string;
		type: "dark" | "light";
		version: "free" | "paid";
		primaryColor: string;
	}

	interface Themes {
		add(theme: ThemeBuilder): void;

		get(name: string): ThemeBuilder | undefined;

		/**
		 * Copies the name, type and colors onto the registered theme with the
		 * same id. `version` is not copied from versionCode 1034.
		 */
		update(theme: ThemeBuilder): void;

		list(): ThemeInfo[];

		/** @deprecated Does nothing. Only the user can switch the app theme. */
		apply(id: string): void;
	}
}
