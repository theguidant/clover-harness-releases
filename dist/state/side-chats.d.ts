import * as z from "zod";
/** What is noted of a session that is a side chat (decision-169). */
declare const SideNote: z.ZodObject<{
    main: z.ZodString;
    told: z.ZodBoolean;
    ended: z.ZodBoolean;
    syncedTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type SideNote = z.infer<typeof SideNote>;
/** What a side chat hands to its main chat. The side chat writes it, and the main chat notes that it was told. */
declare const Handover: z.ZodObject<{
    side: z.ZodString;
    main: z.ZodString;
    at: z.ZodISODateTime;
    what: z.ZodArray<z.ZodString>;
    told: z.ZodBoolean;
}, z.core.$strict>;
export type Handover = z.infer<typeof Handover>;
export declare function readSideNote(projectDir: string, session: string): SideNote | undefined;
export declare function noteSide(projectDir: string, session: string, note: SideNote): void;
export declare function noteHandover(projectDir: string, handover: Handover): void;
/** Everything side chats handed over that is still noted, oldest first. */
export declare function handovers(projectDir: string): Handover[];
export {};
