interface SystemShortcut {
	id: string;
	label: string;
	description: string;
	icon: string;
	action: string;
	data: string;
}

interface SystemAppInfo {
	packageName: string;
	versionName: string;
	versionCode: number;
	label: string;
	firstInstallTime: number;
	lastUpdateTime: number;
}

interface SystemWebviewInfo {
	packageName: string;
	versionName: string;
}

interface SystemInAppBrowser {
	onOpenExternalBrowser: ((url: string) => void) | null;
	onError: ((error: string) => void) | null;
}

interface SystemIntent {
	/** Content URIs shared with the intent, when there are several. */
	uris?: string[];
	package?: string;
	action?: string;
	data?: string;
	type?: string;
	extras?: Record<string, unknown>;
}

interface SystemFileShortcut {
	id: string;
	label: string;
	description?: string;
	icon?: string;
	uri: string;
}

type SystemFileAction = "VIEW" | "EDIT" | "SEND" | "SEND_MULTIPLE" | "RUN";

interface SystemLaunchAppWithFileOptions {
	/** Package name of the target app. Omit to let the system choose. */
	app?: string;
	/** Fully qualified activity class name. Requires `app`. */
	className?: string;
	/** `file://` URL of a file to hand over, or an existing `content://` URI. */
	fileUri?: string;
	/** Several files to hand over together; `fileUri`, if given, comes first. */
	fileUris?: string[];
	/** Display name used when a shareable copy has to be created. */
	filename?: string;
	/** Label for the shared item; defaults to the file name. */
	clipLabel?: string;
	/** MIME type to advertise. Detected from the files when omitted. */
	mimeType?: string;
	/**
	 * Intent action, short or fully qualified. Defaults to `VIEW` for one
	 * file, `SEND_MULTIPLE` for several, and `MAIN` when no file is given.
	 */
	action?: SystemFileAction | (string & {});
	/** Intent categories, e.g. `["LAUNCHER"]`, or fully qualified names. */
	categories?: string[];
	/** Intent flags as names (`NEW_TASK`, `SINGLE_TOP`, …) or raw integers. */
	flags?: Array<string | number>;
	/** Intent extras. Arrays arrive as typed arrays on the receiving side. */
	extras?: Record<
		string,
		string | number | boolean | Array<string | number | boolean>
	>;
	/** Grant the target write access; implied by the `EDIT` action. */
	writeAccess?: boolean;
	/** Also place the first URI in `Intent.EXTRA_STREAM`. */
	attachAsStream?: boolean;
	/** Launch the activity in a new task. Defaults to `true`. */
	newTask?: boolean;
}

interface SystemLaunchAppWithFileResult {
	/** First content URI handed over, or `""` when no file was passed. */
	uri: string;
	/** Every content URI handed over, in order. */
	uris: string[];
	/** Package actually targeted; empty when the system or user chooses. */
	app: string;
	/** Targeted activity class, or `""` when not pinned down. */
	className: string;
	/** `package/class` of the target, or `""` when not pinned down. */
	component: string;
	/** Fully qualified action the intent was created with. */
	action: string;
	/** MIME type the intent was resolved to. */
	mimeType: string;
}

interface SystemHttpStreamOptions {
	/** Defaults to `"GET"`. */
	method?: string;
	headers?: Record<string, string>;
	/** Sent as UTF-8 text unless `bodyIsBase64` is set. */
	body?: string;
	bodyIsBase64?: boolean;
	/** Defaults to `true`. */
	followRedirects?: boolean;
	/** Connect timeout in ms. Defaults to `30000`. */
	connectTimeout?: number;
	/** Read timeout in ms. `0` (default) means none. */
	readTimeout?: number;
	/** Requested native chunk size in bytes. Defaults to `32768`. */
	chunkSize?: number;
	/** Aborting cancels the native request. */
	signal?: AbortSignal;
}

type SystemSuccessCallback<T = string> = (result: T) => void;

type SystemErrorCallback = (error: string) => void;

interface System {
	isManageExternalStorageDeclared(
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	hasGrantedStorageManager(
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	requestStorageManager(
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	copyToUri(
		srcUri: string,
		destUri: string,
		fileName: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	fileExists(
		path: string,
		countSymlinks: boolean,
		success: SystemSuccessCallback<number>,
		error: SystemErrorCallback,
	): void;

	createSymlink(
		target: string,
		linkPath: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	writeText(
		path: string,
		content: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	deleteFile(
		path: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	setExec(
		path: string,
		executable: boolean,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	getNativeLibraryPath(
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	getFilesDir(success: SystemSuccessCallback, error: SystemErrorCallback): void;

	getParentPath(
		path: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	listChildren(
		path: string,
		success: SystemSuccessCallback<string[]>,
		error: SystemErrorCallback,
	): void;

	mkdirs(
		path: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	getArch(
		success: SystemSuccessCallback<
			"arm64-v8a" | "armeabi-v7a" | "x86_64" | "x86"
		>,
		error: SystemErrorCallback,
	): void;

	clearCache(success: SystemSuccessCallback, error: SystemErrorCallback): void;

	getWebviewInfo(
		success: SystemSuccessCallback<SystemWebviewInfo>,
		error: SystemErrorCallback,
	): void;

	isPowerSaveMode(
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	fileAction(
		fileUri: string,
		filename: string,
		action: string,
		mimeType: string,
		onFail?: SystemErrorCallback,
	): void;

	fileAction(
		fileUri: string,
		action: string,
		mimeType: string,
		onFail?: SystemErrorCallback,
	): void;

	getAppInfo(
		success: SystemSuccessCallback<SystemAppInfo>,
		error: SystemErrorCallback,
	): void;

	addShortcut(
		shortcut: SystemShortcut,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	removeShortcut(
		id: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	pinShortcut(
		id: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	manageAllFiles(
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	getAndroidVersion(
		success: SystemSuccessCallback<number>,
		error: SystemErrorCallback,
	): void;

	isExternalStorageManager(
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	requestPermission(
		permission: string,
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	requestPermissions(
		permissions: string[],
		success: SystemSuccessCallback<Record<string, boolean>>,
		error: SystemErrorCallback,
	): void;

	hasPermission(
		permission: string,
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	openInBrowser(src: string): void;

	/** Launch an activity, with `extras` as its intent extras. */
	launchApp(
		app: string,
		className: string,
		extras?: Record<string, string | number | boolean>,
		success?: SystemSuccessCallback,
		error?: SystemErrorCallback,
	): void;

	inAppBrowser(
		url: string,
		title: string,
		showButtons?: boolean,
		disableCache?: boolean,
	): SystemInAppBrowser;

	setIntentHandler(
		handler: (intent: SystemIntent) => void,
		onerror: SystemErrorCallback,
	): void;

	/**
	 * Read the intent that opened the app. Replaces `getCordovaIntent`,
	 * which was removed in versionCode 1023.
	 */
	getIntent(
		success: SystemSuccessCallback<SystemIntent>,
		error: SystemErrorCallback,
	): void;

	/** `type` is one of the `KEYBOARD_MODE_*` settings values. */
	setInputType(
		type: string,
		success?: SystemSuccessCallback,
		error?: SystemErrorCallback,
	): void;

	getGlobalSetting(
		key: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	compareFileText(
		fileUri: string,
		encoding: string,
		currentText: string,
	): Promise<boolean>;

	compareTexts(text1: string, text2: string): Promise<boolean>;

	/** Name of the package that installed the app. */
	getInstaller(
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	/** Open the system share sheet for plain text. */
	shareText(
		text: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	/** Copy a bundled app asset to `destinationPath`. */
	extractAsset(
		assetName: string,
		destinationPath: string,
		success: SystemSuccessCallback,
		error: SystemErrorCallback,
	): void;

	/** Pin a home screen shortcut that opens a file in Acode. */
	pinFileShortcut(
		shortcut: SystemFileShortcut,
		success: SystemSuccessCallback<boolean>,
		error: SystemErrorCallback,
	): void;

	/**
	 * Launch an activity and hand it content URIs for one or more files.
	 */
	launchAppWithFile(
		options: SystemLaunchAppWithFileOptions,
		success?: SystemSuccessCallback<SystemLaunchAppWithFileResult>,
		error?: SystemErrorCallback,
	): void;

	/** Enable or disable the WebView's native text selection menu. */
	setNativeContextMenuDisabled(
		disabled: boolean,
		success?: () => void,
		error?: SystemErrorCallback,
	): void;

	/**
	 * Make an HTTP request and receive the body as a `ReadableStream` of
	 * `Uint8Array` chunks as bytes arrive. HTTP error statuses resolve
	 * normally; only transport failures reject. Available from versionCode 1010.
	 */
	httpStream(url: string, options?: SystemHttpStreamOptions): Promise<Response>;
}

declare const system: System;
