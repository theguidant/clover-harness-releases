import { type Command, type Host, type HostAddress, type NewTab } from "../host.js";
/** The id of Orca's app on a Mac (Orca.app's Info.plist). */
export declare const ORCA_MAC_APP = "com.stablyai.orca";
/**
 * Opens a terminal tab in the workspace a folder is in, and shows it (orca terminal create --help). Orca types the command
 * into the tab's own shell. It has no command that opens a copy of a chat as a chat (stablyai/orca issue 72355).
 */
export declare const orcaTab: (address: HostAddress, { title, folder, command }: NewTab) => Command;
/** Starts a new agent as a new agent tab of Orca does: as a chat or in a terminal, by the user's own setting (orca agent launch --help). */
export declare const orcaChat: NonNullable<Host["startChat"]>;
/** Makes an Orca workspace under the one the chat is in, from the commit the project is at (orca worktree create --help). */
export declare const orcaWorkFolder: NonNullable<Host["workFolder"]>;
/** An Orca chat: Orca's command line sends it a message by its Orca session id, and shows its workspace (orca --help). An agent in an Orca terminal is the host orca-terminal. */
export declare const orca: Host;
