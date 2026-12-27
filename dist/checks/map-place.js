import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
/** The map as a current document of the work state. */
export function inWorkState(workState, tools, command, title) {
    return {
        where: `the document ${title} in ${workState.label}`,
        change: `with \`${command} doc edit <id> --content\``,
        text: (projectDir) => workState.documentText(projectDir, title),
        start: (projectDir, map) => {
            workState.createDocument(tools.programOf(workState.tool), projectDir, title, map);
        },
    };
}
/** The heading of the map in a README. */
const HEADING = "## Folders";
/** The project's README, by the name it has there, or the usual name for one it does not have yet. */
function readmeOf(projectDir) {
    return join(projectDir, readdirSync(projectDir).find((name) => name.toLowerCase() === "readme.md") ?? "README.md");
}
/** The map as a section of the project's README, for a project that keeps no documents through the harness. */
export const inReadme = {
    where: `the section "${HEADING}" of the README`,
    change: "in that section",
    text(projectDir) {
        const path = readmeOf(projectDir);
        const lines = existsSync(path) ? readFileSync(path, "utf8").split(/\r?\n/) : [];
        const start = lines.findIndex((line) => line.trimEnd() === HEADING);
        if (start === -1) {
            return undefined;
        }
        const rest = lines.slice(start + 1);
        const end = rest.findIndex((line) => /^##? /.test(line));
        return rest.slice(0, end === -1 ? undefined : end).join("\n");
    },
    start(projectDir, map) {
        const path = readmeOf(projectDir);
        const before = existsSync(path) ? readFileSync(path, "utf8").trimEnd() : "";
        writeFileSync(path, `${before}${before === "" ? "" : "\n\n"}${HEADING}\n\n${map.trim()}\n`);
    },
};
