/** What holds the machine awake while an agent works alone. A machine that sleeps stops every agent on it. */
export interface KeepAwake {
    /** Whether it can on this system. */
    available: boolean;
    /** Holds the machine awake for this long. Gives the system's number of the program that does. */
    hold(seconds: number): number;
    /** Lets the machine sleep again. Does nothing when the program with this number is over. */
    release(holder: number): void;
}
