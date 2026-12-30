import type { Catalog } from "../catalog/catalog.js";
import { ChecksChange } from "../printed.js";
import type { VersionControl } from "../version-control/version-control.js";
/**
 * The change to the checks file that waits for the user: the file holds other checks than setup took in. Each check
 * that differs, field by field, and why, when the agent that made it said. Nothing when there is none.
 */
export declare function waitingChange(projectDir: string, catalog: Catalog): ChecksChange | null;
/** The waiting change by its name. Stops when there is none, or the file changed since it was shown. */
export declare function changeShown(projectDir: string, catalog: Catalog, id: string): ChecksChange;
/** Notes why an agent changed the checks file, for the user who accepts or declines it. Only while a change waits. */
export declare function proposeChange(projectDir: string, catalog: Catalog, why: string, session: string | null): ChecksChange;
/** Forgets why the last change was made, once it is taken in or declined. */
export declare function changeSettled(projectDir: string): void;
/**
 * Puts the checks file back as setup took it in. The text of the last commit, when it holds those checks, so the
 * file's own layout and comments come back; else the checks written out anew.
 */
export declare function declineChange(projectDir: string, catalog: Catalog, id: string, versionControl: VersionControl): void;
/** The waiting change for a person to read, line by line: why, then each check and what changed in it. */
export declare function changeLines({ id, checks, why }: ChecksChange): string[];
