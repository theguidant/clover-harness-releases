import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";
import * as z from "zod";
import { parseYaml } from "../../files/yaml.js";
/** The folders Backlog.md keeps its files in, by the names its `init` offers. A project that names another folder is not covered. */
export const OWN_FOLDERS = ["backlog/", ".backlog/"];
/** The folders of the documents folder that hold no current document: records and source notes (decision-126). */
const NOT_CURRENT = ["records", "sources"];
/** The head of a document file the harness reads: its id and title. */
/** The head of a document file, as Backlog.md writes it. */
const DocumentFileHead = z.looseObject({ id: z.string().min(1), title: z.string().min(1) });
/** The head of any file Backlog.md numbers. */
const NumberedHead = z.looseObject({ id: z.string().min(1) });
/** The line of a file's head that holds its id. */
const ID_LINE = /^id: *['"]?([\w.-]+)/m;
/** What opens and closes the head of a file Backlog.md writes. */
const HEAD_MARK = "---\n";
/** The head of a task file the harness reads: its number and labels. Backlog.md writes `labels: []` for a task with none. */
const TaskHead = z.looseObject({ id: z.string().min(1), labels: z.array(z.string()) });
/** A file Backlog.md writes, split into its head and the text below it. */
function partsOf(file, name) {
    const text = readFileSync(file, "utf8");
    const end = text.indexOf(`\n${HEAD_MARK}`, HEAD_MARK.length - 1);
    if (!text.startsWith(HEAD_MARK) || end === -1) {
        throw new Error(`${name} has no head of the form Backlog.md writes.`);
    }
    return { head: text.slice(HEAD_MARK.length, end), body: text.slice(end + 1 + HEAD_MARK.length) };
}
/** The head of a file, as Backlog.md writes it at the top. */
function headOf(file, name, schema) {
    return parseYaml(partsOf(file, name).head, schema, `The head of ${name}`);
}
/** The project's folder of this kind of Backlog.md file, such as "docs". Nothing when the project has none. */
function folderOf(projectDir, kind) {
    return OWN_FOLDERS.map((own) => join(projectDir, own, kind)).find((folder) => existsSync(folder));
}
/** The Markdown files in a folder of Backlog.md's and the folders under it, by their place in it. */
function markdownIn(folder, recursive) {
    return readdirSync(folder, { recursive, encoding: "utf8" }).filter((path) => path.endsWith(".md"));
}
/** In the order of their numbers, such as doc-2 before doc-10. */
const byNumber = (a, b) => a.id.localeCompare(b.id, "en", { numeric: true });
/** The ids and titles of the project's current documents, with the file of each, in the order of their numbers. */
function currentDocumentHeadsIn(projectDir) {
    const folder = folderOf(projectDir, "docs");
    if (folder === undefined) {
        return [];
    }
    return markdownIn(folder, true)
        .filter((path) => !NOT_CURRENT.some((skip) => path.startsWith(`${skip}/`)))
        .map((path) => ({ ...headOf(join(folder, path), path, DocumentFileHead), file: join(folder, path) }))
        .sort(byNumber);
}
/** The project's current documents, by number and title. */
export function documentHeadsIn(projectDir) {
    return currentDocumentHeadsIn(projectDir).map(({ id, title }) => ({ id, title }));
}
/** The file of every document, current or a record, and of every decision, by its place in the project, each kind in the order of its numbers. */
export function numberedFilesIn(projectDir) {
    return ["docs", "decisions"].flatMap((kind) => {
        const folder = folderOf(projectDir, kind);
        if (folder === undefined) {
            return [];
        }
        return markdownIn(folder, true)
            .map((path) => ({ id: headOf(join(folder, path), path, NumberedHead).id, file: relative(projectDir, join(folder, path)).split(sep).join("/") }))
            .sort(byNumber);
    });
}
/** A document, current or a record, by the number in its head: a file's name may leave it out. Nothing when the project has none with that number. */
export function documentIn(projectDir, id) {
    const folder = folderOf(projectDir, "docs");
    if (folder === undefined) {
        return undefined;
    }
    const file = markdownIn(folder, true).find((path) => headOf(join(folder, path), path, NumberedHead).id === id);
    if (file === undefined) {
        return undefined;
    }
    const { head, body } = partsOf(join(folder, file), file);
    const { id: number, title } = parseYaml(head, DocumentFileHead, `The head of ${file}`);
    return { id: number, title, body };
}
/** The text between the marks Backlog.md puts around a part of a file, such as DESCRIPTION. Empty when it has none. */
function sectionOf(body, part) {
    const begin = `<!-- SECTION:${part}:BEGIN -->`;
    const start = body.indexOf(begin);
    const end = body.indexOf(`<!-- SECTION:${part}:END -->`);
    return start === -1 || end < start ? "" : body.slice(start + begin.length, end).trim();
}
/** The text between two marks of Backlog.md's, such as its comments. Empty when it has none. */
function between(body, begin, end) {
    const start = body.indexOf(begin);
    const stop = body.indexOf(end);
    return start === -1 || stop < start ? "" : body.slice(start + begin.length, stop);
}
/** What stands before a comment's text: who wrote it, when a name was given, and when. */
const COMMENT_HEAD = /^(?:author: (.+)\n)?created: (\S+)$/;
/** A task's comments. Backlog.md writes each as a block, after a block that holds its time; blocks are split by a line "---". */
function commentsOf(body) {
    const comments = [];
    let head = { time: null, author: null };
    for (const block of between(body, "<!-- COMMENTS:BEGIN -->", "<!-- COMMENTS:END -->").split(/\n---\n/)) {
        const trimmed = block.trim();
        const [, author, time] = COMMENT_HEAD.exec(trimmed) ?? [];
        if (time !== undefined) {
            head = { time, author: author ?? null };
        }
        else if (trimmed !== "") {
            comments.push({ ...head, text: trimmed });
            head = { time: null, author: null };
        }
    }
    return comments;
}
/** Who wrote a question or its answer, and when: "Asked 2026-12-26T10:00:00Z by @octo-user". */
const SIGNED = /^(Asked|Answered)(?: (\S+))?(?: by (.+))?$/m;
/** A question or one of its answers: the line that signs it, and its text as a quote, with "> " before each line. */
function quoteIn(block) {
    const [, , time, author] = SIGNED.exec(block) ?? [];
    const lines = block.split("\n").filter((line) => line.startsWith(">"));
    return { text: lines.map((line) => line.replace(/^> ?/, "")).join("\n"), time: time ?? null, author: author ?? null };
}
/** The questions on a task, each under its heading "### Q1", with its answers below it, oldest first. */
export function questionsIn(body) {
    return sectionOf(body, "QUESTIONS")
        .split(/^### Q(?=\d+$)/m)
        .slice(1)
        .map((part) => {
        const [asked = "", ...answers] = part.split(/^(?=Answered\b)/m);
        return { number: Number.parseInt(asked, 10), ...quoteIn(asked), answers: answers.map(quoteIn) };
    });
}
/** A task's acceptance criteria, each on its line as "- [x] #1 text". */
function criteriaOf(body) {
    return between(body, "<!-- AC:BEGIN -->", "<!-- AC:END -->")
        .split("\n")
        .flatMap((line) => {
        const [, mark, text] = /^- \[( |x)\] (?:#\d+ )?(.*)$/.exec(line.trim()) ?? [];
        return mark === undefined || text === undefined ? [] : [{ checked: mark === "x", text }];
    });
}
/** The head of a task file, as Backlog.md writes it. */
const FullTaskHead = z.looseObject({
    id: z.string().min(1),
    title: z.string(),
    status: z.string(),
    labels: z.array(z.string()).default([]),
    parent_task_id: z.string().optional(),
    dependencies: z.array(z.string()).default([]),
    /** Its milestone, by the milestone's number or its title. */
    milestone: z.string().optional(),
    created_date: z.string().optional(),
    updated_date: z.string().optional(),
    references: z.array(z.string()).default([]),
});
/**
 * Each file directly in one of Backlog.md's folders, such as "tasks", read through its head and the text below it, in
 * the order of their numbers. None when the project has no such folder.
 */
function eachFileIn(projectDir, kind, schema, read) {
    const folder = folderOf(projectDir, kind);
    if (folder === undefined) {
        return [];
    }
    return markdownIn(folder, false)
        .map((path) => {
        const { head, body } = partsOf(join(folder, path), path);
        return read(parseYaml(head, schema, `The head of ${path}`), body);
    })
        .sort(byNumber);
}
/** The title of each milestone, by its number. */
function milestoneTitles(projectDir) {
    const milestones = eachFileIn(projectDir, "milestones", z.looseObject({ id: z.string().min(1), title: z.string() }), (read) => read);
    return new Map(milestones.map((milestone) => [milestone.id, milestone.title]));
}
/** Every task of the project, outside its archive and drafts, in the order of their numbers. Claims are the harness's to read. */
export function tasksIn(projectDir) {
    const titles = milestoneTitles(projectDir);
    return eachFileIn(projectDir, "tasks", FullTaskHead, (read, body) => ({
        id: read.id,
        title: read.title,
        status: read.status,
        labels: read.labels,
        parent: read.parent_task_id ?? null,
        // A task names its milestone by number, or by title when it was written by hand.
        milestone: read.milestone === undefined ? null : (titles.get(read.milestone) ?? read.milestone),
        created: read.created_date ?? null,
        updated: read.updated_date ?? null,
        description: sectionOf(body, "DESCRIPTION"),
        plan: sectionOf(body, "PLAN"),
        finalSummary: sectionOf(body, "FINAL_SUMMARY"),
        criteria: criteriaOf(body),
        comments: commentsOf(body),
        questions: questionsIn(body),
        references: read.references,
        dependencies: read.dependencies,
    }));
}
/** The head of a decision file. Older ones have only the day they were made. */
const DecisionHead = z.looseObject({ id: z.string().min(1), title: z.string(), status: z.string(), date: z.string().optional(), created_date: z.string().optional() });
/** Every decision of the project, in the order of their numbers, with the text of what was decided. */
export function decisionsIn(projectDir) {
    return eachFileIn(projectDir, "decisions", DecisionHead, (read, body) => ({
        id: read.id,
        title: read.title,
        status: read.status,
        date: read.date ?? read.created_date ?? null,
        context: sectionOf(body, "CONTEXT"),
        decision: sectionOf(body, "DECISION"),
    }));
}
/** The current document with this title. Nothing when there is none; an error when there are several. */
export function currentDocumentNamed(projectDir, title) {
    const found = currentDocumentHeadsIn(projectDir).filter((head) => head.title === title);
    if (found.length > 1) {
        throw new Error(`The project has ${String(found.length)} current documents titled ${title}: ${found.map((head) => head.id).join(", ")}. Keep one.`);
    }
    return found[0];
}
/** The text of the current document with this title, below its head. Nothing when there is none. */
export function documentTextIn(projectDir, title) {
    const document = currentDocumentNamed(projectDir, title);
    return document === undefined ? undefined : partsOf(document.file, document.id).body;
}
/** The project's current documents, as "doc-36 - Work state spec", in the order of their numbers. */
export function currentDocumentsIn(projectDir) {
    return currentDocumentHeadsIn(projectDir).map(({ id, title }) => `${id} - ${title}`);
}
/** Each task among the files, with its labels, read from the head of its file. Only files in the tasks folder hold a task. */
export function taskLabelsIn(projectDir, files) {
    return files
        .filter((file) => file.endsWith(".md") && OWN_FOLDERS.some((folder) => file.startsWith(`${folder}tasks/`)))
        .map((file) => {
        const { id, labels } = headOf(join(projectDir, file), file, TaskHead);
        return { task: id, labels };
    });
}
/** The Backlog.md command that shows a file, by the folder it is in. */
const VIEWED_BY = { tasks: "task", drafts: "task", docs: "doc", decisions: "decision" };
/**
 * The Backlog.md command that reads one of its files, by the file's place in the project: a task, a draft, a document,
 * a decision or the config file. Nothing for a file it keeps no record of, such as one in its archive.
 * A file is looked up by the id in its head: its name may leave it out. One whose head holds none is looked up by its
 * whole name, which Backlog.md cannot find, so it is reported.
 */
export function viewOf(projectDir, file) {
    const own = OWN_FOLDERS.find((folder) => file.startsWith(folder));
    if (own === undefined) {
        return undefined;
    }
    const inside = file.slice(own.length);
    if (inside === "config.yml") {
        return ["config", "list"];
    }
    if (!inside.endsWith(".md")) {
        return undefined;
    }
    const command = VIEWED_BY[inside.slice(0, inside.indexOf("/"))];
    if (command === undefined) {
        return undefined;
    }
    // Read as text, so that a head that is broken elsewhere still leads to Backlog.md's own words about it.
    const id = ID_LINE.exec(readFileSync(join(projectDir, file), "utf8"))?.[1] ?? basename(inside, ".md");
    return [command, "view", id, "--plain"];
}
