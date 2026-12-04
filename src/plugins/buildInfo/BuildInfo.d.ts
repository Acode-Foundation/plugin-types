/** Build details of the running app, available once `nativeReady` resolves. */
interface BuildInfo {
	baseUrl: string | null;
	packageName: string;
	basePackageName: string;
	displayName: string;
	name: string;
	/** Version name, e.g. `"1.13.8"`. */
	version: string;
	/** Compare against this to gate APIs by app version. */
	versionCode: number;
	debug: boolean;
	installDate: Date | null;
	buildType: string;
	flavor: string;
}

declare const BuildInfo: BuildInfo;

/** Resolves when the native runtime and its globals are ready. */
declare const nativeReady: Promise<void>;
