declare namespace Acode {
	interface InputHints {
		(
			$input: HTMLInputElement,
			hints: Hint[] | HintCallback,
			onSelect?: (value: string) => void,
			options?: InputHintsOptions,
		): {
			getSelected(): HTMLLIElement | undefined;

			container: HTMLUListElement;
		};
	}

	interface InputHintsOptions {
		/** Call the hint callback again whenever the input changes. */
		dynamic?: boolean;
	}

	interface HintObj {
		value: string;
		text: string;
		/**
		 * Text to match the query with, instead of `text`.
		 * Available from versionCode 1034.
		 */
		search?: string;
		active?: boolean;
	}

	type Hint = string | HintObj;

	interface HintModification {
		add(hint: Hint, index?: number): void;
		remove(hint: Hint): void;
		removeIndex(index: number): void;
	}

	type HintCallback = (
		setHints: (hints: Array<Hint>) => void,
		modification: HintModification,
		query: string,
	) => void;
}
