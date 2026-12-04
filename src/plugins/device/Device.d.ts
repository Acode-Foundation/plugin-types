/** Hardware and OS details, available once `nativeReady` resolves. */
interface Device {
	/** Native runtime version. */
	runtimeVersion: string;
	/** Whether native initialization succeeded. */
	available: boolean;
	/** Device model or product name, as set by the manufacturer. */
	model: string;
	/** Operating system name, e.g. `"Android"` or `"iOS"`. */
	platform: string;
	uuid: string;
	/** Operating system version. */
	version: string;
	manufacturer: string;
	/** Whether the app runs in an emulator or simulator. */
	isVirtual: boolean;
	serial: string;
}

declare const device: Device;
