/** The end of a file as text, so a file of any size can be looked at. `whole` says that it is all of the file. */
export declare function fileEnd(path: string, bytes: number): {
    text: string;
    whole: boolean;
};
/** The whole lines at the end of a file. The first one is dropped when the reading starts inside it. */
export declare function lastLines(path: string, bytes: number): string[];
/** The first whole lines of a file, up to `count` of them. Reads no further than it has to. A last line with no end yet is left out. */
export declare function firstLines(path: string, count: number): string[];
