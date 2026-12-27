import type { AppLogs } from "../harness/types.ts";
export declare function sizeWord(bytes: number): string;
/** How much the logs of a project's applications take, and since when they are kept. */
export declare function logsWord({ files, bytes, oldest }: AppLogs): string;
