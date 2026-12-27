const TABLE_RULER = /^\s*\|?[\s:|-]+\|?\s*$/;
const HEADING = /^#+ /;
const SECTION_LABEL = /^(#+ |\*\*[^*]+\*\*)/;
const WEB_ADDRESS = /https?:\/\/\S+/g;
const CODE = /```.*?```|`[^`]*`/gs;
/**
 * Makes a reply ready for the prose linter. Quoted lines are blanked, because the writer did not
 * write them. Each table row becomes a paragraph of plain text, because the linter skips table text.
 */
export function prepare(text) {
    return text
        .split("\n")
        .map((line) => {
        const start = line.trimStart();
        if (start.startsWith(">")) {
            return "";
        }
        if (start.startsWith("|")) {
            return TABLE_RULER.test(line) ? "" : `${line.replaceAll("|", " ").trim()}\n`;
        }
        return line;
    })
        .join("\n");
}
/**
 * The size of a reply, without its code and quoted lines. Numbers only, safe to log.
 * Questions are counted where the linter counts them: not in headings, not in web addresses.
 */
export function sizeOf(text) {
    const prose = prepare(text).replace(CODE, "");
    const lines = prose.split("\n");
    const body = lines.filter((line) => !HEADING.test(line)).join("\n");
    return {
        words: prose.split(/\s+/).filter((word) => word !== "").length,
        questions: body.replace(WEB_ADDRESS, "").split("?").length - 1,
        sectionLabels: lines.filter((line) => SECTION_LABEL.test(line)).length,
    };
}
