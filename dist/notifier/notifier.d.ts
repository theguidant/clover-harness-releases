/** One notification of the system: a bold first line, a smaller line under it, and the text. */
export interface Notice {
    title: string;
    subtitle: string;
    text: string;
}
/** What shows notifications on the person's own screen. */
export interface Notifier {
    /** Whether it can on this system. */
    available: boolean;
    /** Shows one. Throws when the system refused it. */
    send(notice: Notice): void;
}
