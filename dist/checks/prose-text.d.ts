/**
 * Makes a reply ready for the prose linter. Quoted lines are blanked, because the writer did not
 * write them. Each table row becomes a paragraph of plain text, because the linter skips table text.
 */
export declare function prepare(text: string): string;
export interface ProseSize {
    words: number;
    questions: number;
    sectionLabels: number;
}
/**
 * The size of a reply, without its code and quoted lines. Numbers only, safe to log.
 * Questions are counted where the linter counts them: not in headings, not in web addresses.
 */
export declare function sizeOf(text: string): ProseSize;
