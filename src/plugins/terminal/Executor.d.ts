type ExecutorOutputType = "stdout" | "stderr" | "exit" | "unknown";

type ExecutorOutputCallback = (type: ExecutorOutputType, data: string) => void;

interface ExecutorProcessInfo {
	id: string;
	pid: number;
	command: string;
	alpine: boolean;
	startedAt: number;
	background: boolean;
}

interface ExecutorOSProcess {
	pid: number;
	ppid: number;
	name: string;
	command: string;
	state: string;
	memory: number;
	isSelf: boolean;
}

interface Executor {
	readonly ExecutorType: "Executor" | "BackgroundExecutor";

	BackgroundExecutor: Executor;

	start(
		command: string,
		onData: ExecutorOutputCallback,
		alpine?: boolean,
	): Promise<string>;

	/**
	 * Spawn a process and stream its raw stdin/stdout over a local WebSocket
	 * with binary frames. `command` is the argv array.
	 */
	spawnStream(
		command: string[],
		callback: (socket: WebSocket) => void,
		onError?: (error: unknown) => void,
	): void;

	write(uuid: string, input: string): Promise<string>;

	moveToBackground(): Promise<string>;

	moveToForeground(): Promise<string>;

	stop(uuid: string): Promise<string>;

	isRunning(uuid: string): Promise<boolean>;

	/** Processes started by this executor. */
	listProcesses(): Promise<ExecutorProcessInfo[]>;

	/** Every process visible to the app. */
	listAllProcesses(): Promise<ExecutorOSProcess[]>;

	killProcess(pid: number): Promise<string>;

	stopService(): Promise<string>;

	execute(command: string, alpine?: boolean): Promise<string>;

	loadLibrary(path: string): Promise<string>;
}

declare const Executor: Executor;
