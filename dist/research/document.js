import { counted } from "../files/words.js";
/**
 * The parts a research document must have before the research is complete, as the research skill lays them out: a plan
 * written before the search, a log of every search, findings with sources of several kinds and evidence against, the
 * options weighed, and what was not found. Research agents stop at the first page that looks like an answer; a plan
 * checked before stopping is what cut that in the studies behind the skill (TASK-14.6).
 */
/** The kinds a source may be. A source is a link written `[kind: title](address)`. */
const SOURCE_KINDS = ["docs", "code", "issue", "forum", "benchmark", "paper", "article", "changelog"];
/** The sections every research document has, as its level-two headings. */
const SECTIONS = ["Plan", "Search log", "Findings", "Alternatives", "Gaps"];
/** What one question's findings need, and what the whole document needs. */
const LEAST = { sources: 3, kinds: 2, logLinesPerQuestion: 2, alternatives: 2 };
const SOURCE = new RegExp(`\\[(${SOURCE_KINDS.join("|")})\\s*:[^\\]]*\\]\\(([^)\\s]+)\\)`, "gi");
const AGAINST = /^against:/im;
/** "Against: none found" counts only with the searches named after it. */
const NONE_FOUND = /^against:\s*none found\b.{10,}/im;
const LIST_ITEM = /^\s*[-*]\s+\S/;
const NUMBERED = /^\s*(\d+)\.\s+\S/;
/** The text under each heading of one level, by its heading. Fenced code is left out, since its lines are not headings. */
function sectionsAt(text, marks) {
    const sections = new Map();
    let heading;
    let lines = [];
    const close = () => {
        if (heading !== undefined) {
            sections.set(heading, lines.join("\n"));
        }
    };
    let fenced = false;
    for (const line of text.split("\n")) {
        if (line.trimStart().startsWith("```")) {
            fenced = !fenced;
            continue;
        }
        if (!fenced && line.startsWith(`${marks} `)) {
            close();
            heading = line.slice(marks.length + 1).trim();
            lines = [];
        }
        else if (!fenced && line.startsWith("# ")) {
            close();
            heading = undefined;
        }
        else {
            lines.push(line);
        }
    }
    close();
    return sections;
}
function lowerKeys(sections) {
    return new Map([...sections].map(([heading, text]) => [heading.toLowerCase(), text]));
}
function sources(text) {
    const found = [...text.matchAll(SOURCE)];
    return {
        addresses: new Set(found.map((match) => match[2])).size,
        kinds: new Set(found.map((match) => match[1]?.toLowerCase())).size,
    };
}
function count(text, pattern) {
    return text.split("\n").filter((line) => pattern.test(line)).length;
}
/** The numbers of the plan's questions, in the order the plan gives them. */
function questionsOf(plan) {
    const listed = lowerKeys(sectionsAt(plan, "###")).get("questions") ?? "";
    return listed.split("\n").flatMap((line) => NUMBERED.exec(line)?.slice(1, 2) ?? []);
}
/** What one question's findings lack, if anything. */
function findingFaults(question, findings) {
    const heading = [...findings.keys()].find((name) => NUMBERED.exec(name)?.[1] === question);
    if (heading === undefined) {
        return [`Question ${question} has no findings section "### ${question}. ..." under "## Findings".`];
    }
    const text = findings.get(heading) ?? "";
    const faults = [];
    const cited = sources(text);
    if (cited.addresses < LEAST.sources || cited.kinds < LEAST.kinds) {
        faults.push(`Question ${question} cites ${counted(cited.addresses, "source")} of ${counted(cited.kinds, "kind")}; it needs ${String(LEAST.sources)} sources of ${String(LEAST.kinds)} kinds, each a link written [kind: title](address).`);
    }
    const against = AGAINST.exec(text);
    const againstText = against === null ? "" : text.slice(against.index);
    if (sources(againstText).addresses === 0 && !NONE_FOUND.test(againstText)) {
        faults.push(`Question ${question} has no "Against:" part with a source, or "Against: none found" followed by the searches made.`);
    }
    return faults;
}
/** What a research document lacks before the research is complete. None when it is complete. */
export function researchFaults(text) {
    const sections = lowerKeys(sectionsAt(text, "##"));
    const missing = SECTIONS.filter((name) => !sections.has(name.toLowerCase()));
    if (missing.length > 0) {
        return missing.map((name) => `The section "## ${name}" is missing.`);
    }
    const questions = questionsOf(sections.get("plan") ?? "");
    if (questions.length === 0) {
        return ['The plan names no numbered questions under "### Questions".'];
    }
    const findings = sectionsAt(sections.get("findings") ?? "", "###");
    const faults = questions.flatMap((question) => findingFaults(question, findings));
    const logLines = count(sections.get("search log") ?? "", LIST_ITEM);
    const neededLines = LEAST.logLinesPerQuestion * questions.length;
    if (logLines < neededLines) {
        faults.push(`The search log has ${counted(logLines, "line")}; it needs ${String(LEAST.logLinesPerQuestion)} for each of the ${counted(questions.length, "question")}.`);
    }
    const alternatives = count(sections.get("alternatives") ?? "", LIST_ITEM);
    if (alternatives < LEAST.alternatives) {
        faults.push(`"## Alternatives" lists ${counted(alternatives, "option")}; it needs ${String(LEAST.alternatives)}.`);
    }
    return faults;
}
