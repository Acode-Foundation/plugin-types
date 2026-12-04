declare namespace Acode {
	type WebViewMode = "fullscreen" | "hidden";

	type WebViewCacheMode =
		| "default"
		| "no-cache"
		| "cache-only"
		| "cache-else-network";

	type WebViewMixedContentMode =
		| "never-allow"
		| "compatibility"
		| "always-allow";

	type WebViewUserAgentMode = "default" | "mobile" | "desktop";

	type WebViewAlgorithmicDarkening = "auto" | "on" | "off";

	type WebViewEventName =
		| "pageStarted"
		| "pageCommitVisible"
		| "pageFinished"
		| "progressChanged"
		| "titleChanged"
		| "faviconChanged"
		| "historyChanged"
		| "scrollChanged"
		| "renderProcessGone"
		| "ready"
		| "closed"
		| "navigationRequested"
		| "navigationBlocked"
		| "resourceError"
		| "httpError"
		| "sslError"
		| "consoleMessage"
		| "jsAlert"
		| "jsConfirm"
		| "jsPrompt"
		| "jsBeforeUnload"
		| "permissionRequest"
		| "geolocationPermissionRequest"
		| "fullscreenChanged"
		| "windowRequested"
		| "downloadRequested"
		| "downloadStarted"
		| "downloadFailed"
		| "shown"
		| "hidden"
		| "destroyed";

	/** WebView settings accepted by `create()` and `configure()`. */
	interface WebViewSettings {
		userAgent?: string;
		userAgentMode?: WebViewUserAgentMode;
		javaScript?: boolean;
		domStorage?: boolean;
		databaseStorage?: boolean;
		cacheMode?: WebViewCacheMode;
		mediaPlaybackRequiresUserGesture?: boolean;
		loadImages?: boolean;
		mixedContentMode?: WebViewMixedContentMode;
		/** Percent, clamped to 25–500. */
		textZoom?: number;
		/** Percent, clamped to 0–1000. */
		initialScale?: number;
		useWideViewPort?: boolean;
		loadWithOverviewMode?: boolean;
		supportZoom?: boolean;
		builtInZoomControls?: boolean;
		displayZoomControls?: boolean;
		geolocation?: boolean;
		safeBrowsing?: boolean;
		algorithmicDarkening?: WebViewAlgorithmicDarkening;
		acceptThirdPartyCookies?: boolean;
		backgroundColor?: string;
	}

	interface WebViewCreateOptions extends WebViewSettings {
		/**
		 * `"fullscreen"` opens the WebView in its own activity.
		 * `"hidden"` creates a headless WebView that is never displayed.
		 * @default "hidden"
		 */
		mode?: WebViewMode;
		/** Title shown in the fullscreen activity. */
		title?: string;
		/**
		 * Whether a fullscreen WebView is shown immediately.
		 * When `false`, call {@link WebViewInstance.show} later.
		 * @default true
		 */
		visible?: boolean;
		/** Run in a throwaway profile whose data is cleared on destroy. */
		incognito?: boolean;
		/**
		 * Run in a named, isolated profile (1–64 characters from `A-Z`,
		 * `a-z`, `0-9`, `_` or `-`). Requires multi-profile support.
		 */
		profileName?: string;
		/**
		 * Whether the page is allowed to navigate.
		 * When `false`, all in-page navigation is blocked.
		 * @default true
		 */
		allowNavigation?: boolean;
		/**
		 * Enables downloads via the system DownloadManager.
		 * @default false
		 */
		allowDownloads?: boolean;
	}

	interface WebViewLoadHTMLOptions {
		baseUrl?: string;
		/** @default "text/html" */
		mimeType?: string;
		/** @default "UTF-8" */
		encoding?: string;
		historyUrl?: string;
	}

	type WebViewEventData = Record<string, unknown> | undefined;

	type WebViewMessageCallback = (message: unknown) => void;

	type WebViewEventCallback = (
		data: WebViewEventData,
		event: WebViewEventName,
	) => void;

	type WebViewAnyEventCallback = (
		event: WebViewEventName,
		data: WebViewEventData,
	) => void;

	interface WebViewInstance {
		/** Unique instance id. */
		readonly id: string;
		/** Resolved creation options, including native defaults. */
		readonly options: Readonly<WebViewCreateOptions & { isolated?: boolean }>;
		readonly capabilities: Readonly<Record<string, unknown>>;
		readonly isDestroyed: boolean;
		/** `true` once the native WebView exists. See {@link waitForReady}. */
		readonly ready: boolean;
		readonly isIncognito: boolean;
		/** `true` when the instance runs in its own isolated profile. */
		readonly isIsolated: boolean;
		readonly profileName: string | null;
		readonly url: string;
		readonly title: string;
		readonly progress: number;
		readonly loading: boolean;
		readonly canGoBack: boolean;
		readonly canGoForward: boolean;

		/**
		 * Loads a URL. Only `http://` and `https://` are allowed.
		 * Input without a scheme is loaded over `https`.
		 */
		loadURL(url: string, headers?: Record<string, string>): Promise<void>;

		/** Loads an HTML string directly. */
		loadHTML(html: string, options?: WebViewLoadHTMLOptions): Promise<void>;

		/** Evaluates JavaScript in the page and resolves with the result. */
		evaluate(js: string): Promise<unknown>;

		/**
		 * Sends a message to the page.
		 * Non-string values are JSON-stringified.
		 */
		postMessage(message: unknown): Promise<void>;

		reload(): Promise<void>;
		stopLoading(): Promise<void>;
		goBack(): Promise<void>;
		goForward(): Promise<void>;
		/** Re-reads history flags from the native WebView. */
		refreshHistory(): Promise<void>;

		/**
		 * Resolves once the native WebView exists. Rejects on close, destroy
		 * or timeout.
		 * @param timeout Milliseconds; `0` waits forever. Defaults to `15000`.
		 */
		waitForReady(timeout?: number): Promise<void>;

		/**
		 * Resolves when the main frame finishes loading, or rejects on a
		 * main-frame load error, close, destroy or timeout. Call it before
		 * starting the navigation.
		 * @param timeout Milliseconds; `0` waits forever. Defaults to `15000`.
		 */
		waitForLoad(timeout?: number): Promise<WebViewEventData>;

		/** Shows a fullscreen WebView (or restores it after {@link hide}). */
		show(): Promise<void>;

		/** Backgrounds a fullscreen WebView without destroying page state. */
		hide(): Promise<void>;

		clearCache(includeDiskFiles?: boolean): Promise<void>;
		clearHistory(): Promise<void>;
		clearFormData(): Promise<void>;

		/** Sets a custom user agent, or a preset with `mode`. */
		setUserAgent(
			userAgent?: string | null,
			mode?: WebViewUserAgentMode | null,
		): Promise<void>;
		getUserAgent(): Promise<string>;

		/** Applies a partial set of settings and resolves to the result. */
		configure(settings: WebViewSettings): Promise<Record<string, unknown>>;
		getSettings(): Promise<Record<string, unknown>>;

		/** Live snapshot: url, title, progress, history, isolation, user agent. */
		getInfo(): Promise<Record<string, unknown>>;

		/** Subscribes to an event, or `"*"` for every event. */
		on(event: WebViewEventName | "*", callback: WebViewEventCallback): this;
		off(event: WebViewEventName | "*", callback: WebViewEventCallback): this;
		/** Subscribes to a single dispatch of an event. */
		once(event: WebViewEventName, callback: WebViewEventCallback): this;
		/** Subscribes to every event. */
		onAny(callback: WebViewAnyEventCallback): this;
		offAny(callback: WebViewAnyEventCallback): this;
		/** Removes listeners for one event, or every listener when omitted. */
		removeAllListeners(event?: WebViewEventName): this;

		/** Receives messages posted by the page via `window.webview.postMessage`. */
		onMessage(callback: WebViewMessageCallback): this;
		offMessage(callback: WebViewMessageCallback): this;

		/**
		 * Destroys the instance and releases native resources.
		 * Must be called when the WebView is no longer needed.
		 */
		destroy(): Promise<void>;
	}

	/**
	 * Native WebView plugin API (`acode.require("webview")`).
	 * Available from the WebView Plugin API release (v1.12.7+).
	 */
	interface WebViewApi {
		create(options?: WebViewCreateOptions): Promise<WebViewInstance>;
		/** Feature support, e.g. multiple profiles. */
		getCapabilities(): Promise<Record<string, unknown>>;
		/** Live instance for an id, or `null`. */
		get(id: string): WebViewInstance | null;
		/** Ids of all live instances. */
		list(): string[];
		/** Destroys every live instance. */
		destroyAll(): Promise<void>;
		readonly events: Readonly<Record<string, WebViewEventName>>;
		readonly modes: Readonly<Record<string, WebViewMode>>;
		readonly cacheModes: Readonly<Record<string, WebViewCacheMode>>;
		readonly mixedContentModes: Readonly<
			Record<string, WebViewMixedContentMode>
		>;
		readonly userAgentModes: Readonly<Record<string, WebViewUserAgentMode>>;
		readonly algorithmicDarkeningModes: Readonly<
			Record<string, WebViewAlgorithmicDarkening>
		>;
	}
}
