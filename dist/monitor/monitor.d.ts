import type { Wiring } from "../wiring.js";
import { Monitored } from "./shown.js";
/** Only the part of the wiring that reading on needs: how each agent's transcript is read. */
type Agents = Pick<Wiring, "agentFor">;
/**
 * Every piece of work the monitor knows in a project, with how it stands now. First reads on in the transcript of each
 * session, so work in the background is there without any agent reporting it.
 */
export declare function monitored(projectDir: string, wiring: Agents & Pick<Wiring, "hosts">, now: number): Monitored[];
/** Reads on in one session's transcript, so what its agent started is kept also when nobody looks at the monitor. */
export declare function followSession(projectDir: string, session: string, agents: Agents): void;
export {};
