declare namespace Acode {
	interface ConfirmOptions {
		/** Adds an unchecked checkbox with this label under the message. */
		checkboxText?: string;
		/**
		 * Label of the confirm button. Defaults to "OK".
		 * Available from versionCode 1034.
		 */
		confirmText?: string;
		/**
		 * Leave out the cancel button. The back button still cancels.
		 * Available from versionCode 1034.
		 */
		hideCancel?: boolean;
		/**
		 * Mark the confirm button red. Use it when confirming deletes, overwrites
		 * or discards something. Available from versionCode 1034.
		 */
		danger?: boolean;
		/** Resolve with `{ confirmed, checked }` instead of a boolean. */
		returnState?: boolean;
		/** Aborting closes the dialog and counts as cancel. */
		signal?: AbortSignal;
		direction?: "ltr" | "rtl";
		/** Draw the dialog above other overlays, such as a full-screen page. */
		aboveOverlay?: boolean;
	}

	interface ConfirmState {
		confirmed: boolean;
		checked: boolean;
	}

	interface Confirm {
		(
			titleText: string,
			message: string | undefined,
			isHTML: boolean | undefined,
			options: ConfirmOptions & { returnState: true },
		): Promise<ConfirmState>;
		(
			titleText: string,
			message?: string,
			isHTML?: boolean,
			options?: ConfirmOptions & { returnState?: false },
		): Promise<boolean>;
		/** For options whose `returnState` isn't known at compile time. */
		(
			titleText: string,
			message?: string,
			isHTML?: boolean,
			options?: ConfirmOptions,
		): Promise<boolean | ConfirmState>;
	}
}
