import type { Project } from "../harness/project.svelte.ts";
import type { Monitored } from "../harness/types.ts";
/** One piece of work, where it runs, and the work that belongs to it, which may hold work itself. */
export interface WorkCard {
    work: Monitored;
    project: Project;
    /** The chat it belongs to. Nothing for a chat itself and for work outside any chat. */
    chat: Monitored | null;
    /** Whether it stands by itself. Other work stands inside the piece of work or the sub-agent it belongs to. */
    top: boolean;
    held: WorkCard[];
}
/**
 * Each piece of work of a project, with the work that belongs to it inside it, by the harness's own link. A check that
 * is over is left out there, because every commit and turn adds some. Dismissed work is left out unless asked for.
 */
export declare function cardsOf(project: Project, all: readonly Monitored[], withDismissed: boolean): WorkCard[];
/** The work of the shown projects, by what a person wants to know of it. */
export interface WorkGroups {
    /** A row for each piece of open work, and one for each chat at work that named none. */
    running: WorkCard[];
    /** Chats that wait or gave no sign of life for long and left nothing open, and named work without an update for long. */
    quiet: WorkCard[];
    /** Commands that stay up, such as a server: nothing in them is on its way to an end. */
    up: WorkCard[];
    /** Finished named work, and finished work no chat started, the newest first. */
    finished: WorkCard[];
}
export declare function groupsOf(cards: readonly WorkCard[]): WorkGroups;
/** The step a piece of work is at, among its own steps: those within a step don't count. Nothing when no step runs. */
export declare function stepOf({ steps }: Monitored): {
    place: number;
    total: number;
    title: string;
} | null;
/** The work a chat started, whatever holds it. */
export declare const inChatOf: (cards: readonly WorkCard[], { work, project }: WorkCard) => WorkCard[];
/** Whether it can be taken off the monitor: what is over, and work an agent named. */
export declare const canDismiss: ({ work }: WorkCard) => boolean;
/** Whether the owner can say how it stands. The harness sees for itself when a chat, a sub-agent or a command is over. */
export declare const canMark: (card: WorkCard) => boolean;
/** Whether it is a command that runs with nothing to count, such as a server. It is up, and nobody can say how far it is. */
export declare const isUp: ({ kind, state, percent }: Monitored) => boolean;
/** How much was handled, in words. Nothing for a bare percentage, which is shown as one. */
export declare function countWord(count: Monitored["count"]): string | null;
/** A length of time in milliseconds, in words. Under a minute counts as one. */
export declare const lasting: (milliseconds: number) => string;
/** Whether there is a share to show: not for a command that is up, nor for work that ended without one. */
export declare const hasShare: (work: Monitored) => boolean;
/** The time that says most about work, and its words: when it ended or started, how long it is up, or how long it gave no sign of life. */
export declare function sinceWord(work: Monitored, now: number): {
    time: string;
    text: string;
};
/** Why named work does not go on without the owner. */
export declare function whyStuck({ waitsFor, state, lastSign }: Monitored, now: number): string;
/** Whether it is a chat that finished its turn, however long ago that was: nothing in it is wrong or on its way. */
export declare const isQuietChat: ({ kind, ended, state }: Monitored) => boolean;
