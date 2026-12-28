declare namespace Acode {
	interface Settings {
		readonly QUICKTOOLS_ROWS: number;
		readonly QUICKTOOLS_GROUP_CAPACITY: number;
		readonly QUICKTOOLS_GROUPS: number;
		readonly QUICKTOOLS_TRIGGER_MODE_TOUCH: string;
		readonly QUICKTOOLS_TRIGGER_MODE_CLICK: string;
		readonly OPEN_FILE_LIST_POS_HEADER: string;
		readonly OPEN_FILE_LIST_POS_SIDEBAR: string;
		readonly OPEN_FILE_LIST_POS_BOTTOM: string;
		readonly KEYBOARD_MODE_NO_SUGGESTIONS: string;
		readonly KEYBOARD_MODE_NO_SUGGESTIONS_AGGRESSIVE: string;
		readonly KEYBOARD_MODE_NORMAL: string;
		readonly CONSOLE_ERUDA: string;
		readonly CONSOLE_LEGACY: string;
		readonly PREVIEW_MODE_INAPP: string;
		readonly PREVIEW_MODE_BROWSER: string;

		uiSettings: any;

		value: ISettings;

		init(): Promise<void>;

		update(
			settings?: Partial<ISettings>,
			showToast?: boolean,
			save?: boolean,
		): Promise<void>;

		reset(setting?: string): Promise<void>;

		on<K extends keyof ISettings>(
			event: `update:${K}` | `update:${K}:after`,
			callback: (value: ISettings[K]) => void,
		): void;
		on(event: "reset", callback: (value: ISettings) => void): void;
		/**
		 * Settings changed outside the settings pages: in `settings.json` or by
		 * settings sync. Available from versionCode 1034.
		 */
		on(event: "reload", callback: () => void): void;

		off<K extends keyof ISettings>(
			event: `update:${K}` | `update:${K}:after`,
			callback: (value: ISettings[K]) => void,
		): void;
		off(event: "reset", callback: (value: ISettings) => void): void;
		off(event: "reload", callback: () => void): void;

		get<K extends keyof ISettings>(setting: K): ISettings[K];

		/** Default value of a setting. Available from versionCode 1034. */
		getDefault<K extends keyof ISettings>(setting: K): ISettings[K];

		applyAnimationSetting(): Promise<void>;
		applyLangSetting(): Promise<void>;
	}

	interface ISettings {
		animation: string;
		appTheme: string;
		autosave: number;
		fileBrowser: {
			showHiddenFiles: boolean;
			sortByName: boolean;
		};
		formatter: Record<string, unknown>;
		/** Megabytes. Larger files open only after a warning. */
		maxFileSize: number;
		serverPort: number;
		previewPort: number;
		showConsoleToggler: boolean;
		previewMode: string;
		disableCache: boolean;
		useCurrentFileForPreview: boolean;
		host: string;
		search: {
			caseSensitive: boolean;
			regExp: boolean;
			wholeWord: boolean;
		};
		/** Search in files while typing. Available from versionCode 1034. */
		searchInFilesOnType: boolean;
		lang: string;
		fontSize: string;
		editorTheme: string;
		textWrap: boolean;
		softTab: boolean;
		tabSize: number;
		retryRemoteFsAfterFail: boolean;
		linenumbers: boolean;
		formatOnSave: boolean;
		fadeFoldWidgets: boolean;
		autoCorrect: boolean;
		openFileListPos: string;
		quickTools: number;
		quickToolsTriggerMode: string;
		editorFont: string;
		vibrateOnTap: boolean;
		fullscreen: boolean;
		floatingButton: boolean;
		liveAutoCompletion: boolean;
		showPrintMargin: boolean;
		printMargin: number;
		scrollbarSize: number;
		showSpaces: boolean;
		confirmOnExit: boolean;
		lineHeight: number;
		lineHeightMigrated: boolean;
		leftMargin: number;
		checkFiles: boolean;
		checkForAppUpdates: boolean;
		/** Available from versionCode 1034. */
		countDiscoverViews: boolean;
		desktopMode: boolean;
		console: string;
		keyboardMode: string;
		rememberFiles: boolean;
		rememberFolders: boolean;
		diagonalScrolling: boolean;
		reverseScrolling: boolean;
		scrollSpeed: string;
		customTheme: Record<string, string>;
		/** Themes saved in the theme editor. Available from versionCode 1034. */
		savedThemes: Record<string, unknown>[];
		relativeLineNumbers: boolean;
		elasticTabstops: boolean;
		rtlText: boolean;
		useTextareaForIME: boolean;
		touchMoveThreshold: number;
		quicktoolsItems: unknown[];
		excludeFolders: string[];
		defaultFileEncoding: string;
		inlineAutoCompletion: boolean;
		colorPreview: boolean;
		maxRetryCount: number;
		showRetryToast: boolean;
		showSideButtons: boolean;
		showSponsorSidebarApp: boolean;
		/** Suggest plugins for files Acode has no language mode for. */
		recommendExtensions: boolean;
		showAnnotations: boolean;
		pluginsDisabled: Record<string, boolean>;
		appIcon: string;
		/** Available from versionCode 1030. */
		showWelcomeOnStart: boolean;
		/** Active file/folder icon pack ID. Defaults to `"builtin"`. */
		iconTheme: string;
		/** Editor renderer. `"canvas"` is experimental. */
		editorRenderer: "dom" | "canvas";
		canvasBackend: "auto" | "webgl2" | "webgpu";
		canvasGutterMarkers: "shared" | "columns" | "overlay";
		canvasMagnifier: boolean;
		stickyScroll: boolean;
		stickyScrollMaxLines: number;
		cursorWidth: number;
		cursorBlinkRate: number;
		wrappingIndent: "none" | "same" | "indent" | "deepIndent";
		cursorController: boolean;
		cursorControllerHaptics: boolean;
		/** Percent. */
		uiZoom: number;
		appFont: string;
		localWordCompletion: boolean;
		languageCompletion: boolean;
		useEmmet: boolean;
		autoIndent: boolean;
		codeFolding: boolean;
		autoCloseBrackets: boolean;
		bracketMatching: boolean;
		highlightActiveLine: boolean;
		highlightSelectionMatches: boolean;
		autoCloseTags: boolean;
		autoRenameTags: boolean;
		scrollbarHeight: number;
		scrollPastEnd: "none" | "small" | "medium" | "full";
		useFileOperationExclusions: boolean;
		lintGutter: boolean;
		indentGuides: boolean;
		rainbowBrackets: boolean;
		shiftClickSelection: boolean;
		showShareButton: boolean;
		developerMode: boolean;
		/** Prettier options per language. */
		prettier: Record<string, unknown>;
		/** Language server settings. */
		lsp: Record<string, unknown>;
	}
}
