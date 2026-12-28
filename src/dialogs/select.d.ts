declare namespace Acode {
	/**
	 * Resolves with the picked item's value. When the dialog is dismissed the
	 * promise stays pending, or rejects if `options` is `true`.
	 */
	interface Select {
		(
			title: string,
			items: SelectItems,
			options?: boolean | SelectOptions,
		): Promise<string>;
	}

	type SelectItems = string[] | (string | boolean | null)[][] | SelectItem[];

	interface SelectItem {
		value: string;

		text: string;

		/** Smaller line shown under the label. */
		subText?: string;

		icon?: string;

		/** Show the icon of a file or folder. Takes priority over `icon`. */
		fileIcon?: { name: string; kind?: "file" | "folder" };

		disabled?: boolean;

		letters?: string;

		checkbox?: boolean;

		/** Custom element for the end of the row. Overrides `checkbox`. */
		tailElement?: HTMLElement;

		ontailclick?: (event: Event) => void;

		className?: string;

		title?: string;
	}

	type SelectOptions = Partial<{
		hideOnSelect: boolean;

		textTransform: boolean;

		default: string;

		className: string;

		onCancel: () => void;

		onHide: () => void;
	}>;
}
