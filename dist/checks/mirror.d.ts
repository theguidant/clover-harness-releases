import type { SecretScanner } from "./secret-scanner.js";
/**
 * The one-way mirror of the project's tasks to issues on its git host, at a push (decision-150). Each task is one issue,
 * found by the task's number at the start of its title. It writes only to the repository named in the settings, and only
 * when the push goes there and the remote origin is that repository. Text that looks like a secret is not sent. A push is never stopped, and waits no
 * longer than the time of its moment and the one issue being written then.
 */
export declare function mirror(scanner: SecretScanner, now?: () => number): import("./check.js").Check;
