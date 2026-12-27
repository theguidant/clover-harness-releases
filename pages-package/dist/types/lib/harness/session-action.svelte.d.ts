import type { HostAction } from "./types.ts";
/** What can be done with a session: what its program can do to it, and opening a side chat of it. */
type SessionAction = HostAction | "side";
/** Acts on the chats of the project in scope through the program each runs in, and tells the person how it went. */
export declare class SessionActions {
    #private;
    busy: boolean;
    /** Gives whether it was done. */
    act(session: string, action: SessionAction, text?: string): Promise<boolean>;
}
export {};
