type TerminalLogger = (message: string, ...args: unknown[]) => void;

interface Terminal {
	/** Message from the last failed `install()`, or `""`. */
	lastInstallError: string;

	startAxs(
		installing?: boolean,
		logger?: TerminalLogger,
		errorLogger?: TerminalLogger,
		failsafe?: boolean,
	): Promise<boolean | undefined>;

	stopAxs(): Promise<void>;

	isAxsRunning(): Promise<boolean>;

	install(
		logger?: TerminalLogger,
		errorLogger?: TerminalLogger,
	): Promise<boolean>;

	isInstalled(): Promise<boolean>;

	isSupported(): Promise<boolean>;

	backup(): Promise<string>;

	restore(): Promise<string>;

	uninstall(): Promise<string>;
}
