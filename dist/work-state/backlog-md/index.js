import { existsSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { parseDocument, Scalar } from "yaml";
import * as z from "zod";
import { parseJson, readTextIfThere } from "../../files/json.js";
import { parseYaml } from "../../files/yaml.js";
import { runProgram, saidBy, withNodeFirst } from "../../tools/run.js";
import { currentDocumentNamed, currentDocumentsIn, decisionsIn, documentHeadsIn, documentIn, numberedFilesIn, documentTextIn, OWN_FOLDERS, questionsIn, taskLabelsIn, tasksIn, viewOf } from "./files.js";
import { mustBePresent } from "../outdated.js";
/** Backlog.md answers in a fraction of a second. Far past this, it is stuck. */
const TIME_LIMIT_MS = 30_000;
/** What Backlog.md says in a folder that holds no project of its own, in this folder or any above it. */
const NO_PROJECT = "No Backlog.md project found";
/**
 * The parts of Backlog.md's config file the harness reads: the prefix of a task's number, letters only, as `init` takes it,
 * the labels it offers for tasks, which `init` writes as an empty list, the statuses a decision can have, which it writes only
 * when they are the project's own, and the version that last upgraded the files, which version 1 never wrote.
 */
const Config = z.looseObject({
    task_prefix: z.string().regex(/^[A-Za-z]+$/).optional(),
    labels: z.array(z.string()).default([]),
    decision_statuses: z.array(z.string()).optional(),
    backlog_data_version: z.string().optional(),
});
/** Backlog.md's config file in a project, with its place, or nothing where the project has none. */
function configIn(projectDir) {
    for (const folder of OWN_FOLDERS) {
        const path = join(projectDir, folder, "config.yml");
        const text = readTextIfThere(path);
        if (text !== undefined) {
            return { path, text, config: parseYaml(text, Config, `Backlog.md's config file in ${folder}`) };
        }
    }
    return undefined;
}
/** The place of Backlog.md's config file in a project that keeps it outside its folder, as its `init` offers. */
const ROOT_CONFIG = "backlog.config.yml";
/** The prefix Backlog.md gives a task's number when its config names none. */
const DEFAULT_PREFIX = "task";
/** The prefix of a task's number in a project, from Backlog.md's config file. Its default where no file or no prefix is there. */
function taskPrefixIn(projectDir) {
    return configIn(projectDir)?.config.task_prefix ?? DEFAULT_PREFIX;
}
/** The status Backlog.md gives a task someone is working on, in a project started with its defaults. */
const IN_PROGRESS = "In Progress";
/** The status Backlog.md gives a finished task, in a project started with its defaults. */
const DONE = "Done";
/** The statuses a decision can have in a project whose config file names none. */
const DECISION_STATUSES = ["proposed", "accepted", "rejected", "superseded"];
/**
 * Writes a list in Backlog.md's config file. It takes no command for its lists and asks for them to be written there.
 * The other lines stay as they are, and the list takes the form Backlog.md writes: on one line, each item in double quotes.
 */
function keepList(projectDir, key, items) {
    const found = configIn(projectDir);
    if (found === undefined) {
        throw new Error(`Backlog.md has no config file in the project to write its ${key} into.`);
    }
    const document = parseDocument(found.text);
    const list = document.createNode([...items], { flow: true });
    for (const item of list.items) {
        if (item instanceof Scalar) {
            item.type = Scalar.QUOTE_DOUBLE;
        }
    }
    document.set(key, list);
    writeFileSync(found.path, document.toString({ flowCollectionPadding: false }));
}
/** The form of Backlog.md's JSON answers the harness reads, as its version 2.1 writes them. Only the fields read are named. */
const FORM = z.literal(3);
const TaskView = z.object({
    schemaVersion: FORM,
    task: z.object({
        id: z.string(),
        title: z.string(),
        status: z.string(),
        labels: z.array(z.string()),
        assignees: z.array(z.string()),
        acceptanceCriteria: z.array(z.object({ text: z.string(), checked: z.boolean() })),
        finalSummary: z.string().nullable(),
        references: z.array(z.string()),
        documentation: z.array(z.string()),
        type: z.string().nullable(),
        // In the order they were written.
        comments: z.array(z.object({ body: z.string(), createdAt: z.iso.datetime() })),
    }),
});
/** What Backlog.md answers when a task has an owner and is given others: the code that confirms it. */
const TAKE_OVER = /--take-over (\w+)/;
/** The option by which Backlog.md's `task edit` marks a task finished while criteria of it are open. */
const OPEN_CRITERIA = "--force";
/** The options by which Backlog.md's `task edit` sets a task's status. */
const LONG_STATUS = "--status";
const STATUS_OPTIONS = ["-s", LONG_STATUS];
/** The options by which Backlog.md's `task edit` gives a task each part that marking it Done needs (decision-78). */
const CLOSING = {
    summary: ["--final-summary", "--append-final-summary"],
    references: ["--ref", "--add-ref"],
    record: ["--doc", "--add-doc"],
};
/** The option by which Backlog.md's `task edit` ticks an acceptance criterion, by its number. */
const TICK = "--check-ac";
/** The option by which `task edit` adds a comment. */
const COMMENT = "--comment";
/** The option that names who writes a comment, a question or an answer, or changes a status or a tick. */
const AUTHOR = "--author";
/** What `task edit` must change to take an author: it refuses one beside any other change alone. */
const AUTHORED = [...STATUS_OPTIONS, COMMENT, TICK, "--uncheck-ac", "--check-dod", "--uncheck-dod"];
/** The other commands of `task` that take an author. */
const AUTHORED_VERBS = ["ask", "answer"];
/** The kinds of task that need a linked record before they are Done (decision-78), as Backlog.md's type field names them. */
const RESEARCH_KINDS = ["research", "investigation"];
/** Whether two words are the same but for case: Backlog.md takes a status or a type in any case. */
function sameWord(one, other) {
    return one.localeCompare(other, "en", { sensitivity: "base" }) === 0;
}
/** The values a run gives any of the options, written as `--option value` or `--option=value`, in their order. */
function valuesOf(args, options) {
    return args.flatMap((arg, at) => {
        const option = options.find((name) => arg === name || arg.startsWith(`${name}=`));
        if (option === undefined) {
            return [];
        }
        const value = arg === option ? args[at + 1] : arg.slice(option.length + 1);
        return value === undefined ? [] : [value];
    });
}
/** Whether a run gives any of the options a value with more than blanks in it. */
function gives(args, options) {
    return valuesOf(args, options).some((value) => value.trim() !== "");
}
/** Backlog.md's doctor ends with this status when it finds a fault, which it prints, and with 0 when it finds none. */
const DOCTOR_FOUND = 1;
/** The length of a day, YYYY-MM-DD, at the start of a time in ISO form. */
const DAY_LENGTH = 10;
/** The arguments that name who does something, when that is known. */
const authorArgs = (author) => (author === undefined ? [] : [AUTHOR, author]);
const LABEL = "Backlog.md";
const said = (ran) => saidBy(LABEL, ran);
/**
 * Backlog.md, a task tool that keeps tasks, documents and decisions as plain files in the project's `backlog` folder
 * and changes them through its own commands. Its program is a Node script, so it runs on the Node that runs the harness.
 */
export function backlogMd(run = runProgram, env = process.env, nodeFile = process.execPath) {
    const onAnyFiles = (program, projectDir, args) => run(program, args, withNodeFirst(env, nodeFile), TIME_LIMIT_MS, projectDir);
    const filesOutdated = (projectDir) => {
        const found = configIn(projectDir);
        return found !== undefined && found.config.backlog_data_version === undefined;
    };
    const backlog = (program, projectDir, args) => {
        mustBePresent({ label: LABEL, filesOutdated }, projectDir);
        return onAnyFiles(program, projectDir, args);
    };
    const must = (ran, doing) => {
        if (ran.status !== 0) {
            throw new Error(`Backlog.md could not ${doing}: ${said(ran)}`);
        }
        return ran;
    };
    const viewTask = (program, projectDir, task) => parseJson(must(backlog(program, projectDir, ["task", "view", task, "--json"]), `show the task ${task}`).stdout, TaskView, `Backlog.md's view of the task ${task}`);
    return {
        tool: "backlog",
        label: LABEL,
        started(program, projectDir) {
            const ran = backlog(program, projectDir, ["config", "get", "projectName"]);
            if (ran.status === 0) {
                // Backlog.md also answers for a project the folder only lies inside, whose files are not this project's.
                return configIn(projectDir) !== undefined || existsSync(join(projectDir, ROOT_CONFIG));
            }
            if (ran.stderr.includes(NO_PROJECT)) {
                return false;
            }
            throw new Error(`Backlog.md could not say whether the project keeps its work in it: ${said(ran)}`);
        },
        start(program, projectDir) {
            // Its defaults, with no instruction files for agents and no browser: the harness tells the agent itself.
            const args = ["init", basename(projectDir), "--defaults", "--no-agent-instructions", "--auto-open-browser", "false"];
            must(backlog(program, projectDir, args), "start in the project");
        },
        filesOutdated,
        upgradeFiles(program, projectDir) {
            // Its first command in a project of version 1 upgrades the files. This one changes nothing else.
            must(onAnyFiles(program, projectDir, ["config", "get", "projectName"]), "upgrade the project's files");
        },
        done: (status) => status === DONE,
        taskNumber(projectDir) {
            // Backlog.md writes the prefix in capitals: "TASK-12", or "TASK-12.3" for a subtask; then a space or nothing.
            const prefix = taskPrefixIn(projectDir).toUpperCase();
            const atStart = new RegExp(`^${prefix}-\\d+(\\.\\d+)*(\\s|$)`);
            const anywhere = new RegExp(`\\b${prefix}-\\d+`, "i");
            return { startsText: (text) => atStart.test(text), inText: (text) => anywhere.test(text), startOf: (text) => atStart.exec(text)?.[0].trimEnd(), example: `${prefix}-12` };
        },
        folders: (projectDir) => OWN_FOLDERS.map((folder) => join(projectDir, folder)),
        owns: (path) => OWN_FOLDERS.some((folder) => path.startsWith(folder)),
        // From the files: Backlog.md's list takes over a second in a large project, and every session waits for it (TASK-112).
        inProgress: (projectDir) => tasksIn(projectDir)
            .filter(({ status }) => status === IN_PROGRESS)
            .map((task) => {
            const last = task.comments.at(-1);
            return {
                name: `${task.id} - ${task.title}`,
                openCriteria: task.criteria.filter((criterion) => !criterion.checked).map((criterion) => criterion.text),
                ...(last && { lastComment: { day: last.time === null ? null : last.time.slice(0, DAY_LENGTH), text: last.text } }),
            };
        }),
        currentDocuments: currentDocumentsIn,
        // Its list commands give no descriptions, plans or comments, and reading each task on its own takes a run per task.
        tasks: tasksIn,
        decisions: decisionsIn,
        documents: documentHeadsIn,
        document: documentIn,
        numberedFiles: numberedFilesIn,
        faults(program, projectDir, files) {
            const found = [];
            const doctor = backlog(program, projectDir, ["doctor"]);
            if (doctor.status === DOCTOR_FOUND && doctor.stdout.trim() !== "") {
                found.push(`Backlog.md's doctor found: ${doctor.stdout.trim()}`);
            }
            else if (doctor.status !== 0) {
                throw new Error(`Backlog.md could not check its own files: ${said(doctor)}`);
            }
            for (const file of files) {
                const view = viewOf(projectDir, file);
                if (view !== undefined) {
                    const ran = backlog(program, projectDir, view);
                    if (ran.status !== 0) {
                        found.push(`Backlog.md cannot read ${file}: ${said(ran)}`);
                    }
                }
            }
            return found;
        },
        labels: (projectDir) => configIn(projectDir)?.config.labels ?? [],
        keepLabels(projectDir, labels) {
            keepList(projectDir, "labels", labels);
        },
        decisionStatuses: (projectDir) => configIn(projectDir)?.config.decision_statuses ?? DECISION_STATUSES,
        keepDecisionStatuses(projectDir, statuses) {
            keepList(projectDir, "decision_statuses", statuses);
        },
        taskLabels: taskLabelsIn,
        addLabelArgs: (task, label) => ["task", "edit", task, "--add-label", label],
        createTaskArgs: (title, description, labels) => ["task", "create", title, "--description", description, ...labels.flatMap((label) => ["--label", label])],
        statusChangeOf(args) {
            const [noun, verb, task, ...rest] = args;
            const setsStatus = rest.some((arg) => STATUS_OPTIONS.includes(arg) || arg.startsWith(`${LONG_STATUS}=`));
            return noun === "task" && verb === "edit" && task !== undefined && setsStatus ? task : undefined;
        },
        signed(args, author) {
            const [noun, verb = "", ...rest] = args;
            const has = (options) => rest.some((arg) => options.some((option) => arg === option || arg.startsWith(`${option}=`)));
            const takesAuthor = noun === "task" && (AUTHORED_VERBS.includes(verb) || (verb === "edit" && has(AUTHORED)));
            return takesAuthor && !has([AUTHOR]) ? [...args, AUTHOR, author()] : [...args];
        },
        closingOf(args) {
            const [noun, verb, task, ...rest] = args;
            const status = valuesOf(rest, STATUS_OPTIONS).at(-1);
            if (noun !== "task" || verb !== "edit" || task === undefined || status === undefined || !sameWord(status, DONE)) {
                return undefined;
            }
            return {
                task,
                gives: { summary: gives(rest, CLOSING.summary), references: gives(rest, CLOSING.references), record: gives(rest, CLOSING.record) },
                ticks: valuesOf(rest, [TICK]).map(Number),
                comments: valuesOf(rest, [COMMENT]),
            };
        },
        startingOf(args) {
            const [noun, verb, task, ...rest] = args;
            const status = valuesOf(rest, STATUS_OPTIONS).at(-1);
            return noun === "task" && verb === "edit" && task !== undefined && status !== undefined && sameWord(status, IN_PROGRESS) ? task : undefined;
        },
        addedComments(args) {
            const [noun, verb, task, ...rest] = args;
            return noun === "task" && verb === "edit" && task !== undefined ? valuesOf(rest, [COMMENT]) : [];
        },
        closingOptions: { summary: "--final-summary <text>", references: "--ref <file or address>", record: "--doc <record>", tick: `${TICK} <number>`, comment: (text) => `${COMMENT} "${text}"`, openCriteria: OPEN_CRITERIA },
        taskState(program, projectDir, task) {
            // Backlog.md writes the status in the form its config names, whatever form the command gave it in.
            const { task: read } = viewTask(program, projectDir, task);
            const kind = read.type;
            return {
                id: read.id,
                title: read.title,
                labels: read.labels,
                owners: read.assignees,
                inProgress: read.status === IN_PROGRESS,
                done: read.status === DONE,
                has: {
                    summary: read.finalSummary !== null && read.finalSummary.trim() !== "",
                    record: read.documentation.length > 0,
                },
                references: read.references.length,
                research: kind !== null && RESEARCH_KINDS.some((research) => sameWord(kind, research)),
                criteria: read.acceptanceCriteria,
                comments: read.comments.map((comment) => ({ text: comment.body, time: comment.createdAt })),
            };
        },
        setOwners(program, projectDir, task, owners) {
            const args = ["task", "edit", task, ...owners.flatMap((owner) => ["--assignee", owner])];
            const doing = `write who works on the task ${task}`;
            const ran = backlog(program, projectDir, args);
            // A task that has an owner already takes others only with the code Backlog.md answers the first try with.
            const [, code] = ran.status === 0 ? [] : (TAKE_OVER.exec(ran.stderr) ?? []);
            must(code === undefined ? ran : backlog(program, projectDir, [...args, "--take-over", code]), doing);
        },
        finishTask(program, projectDir, task, comment, author) {
            must(backlog(program, projectDir, ["task", "edit", task, LONG_STATUS, DONE, OPEN_CRITERIA, COMMENT, comment, ...authorArgs(author)]), `mark the task ${task} done`);
        },
        comment(program, projectDir, task, text) {
            must(backlog(program, projectDir, ["task", "edit", task, COMMENT, text]), `add a comment to the task ${task}`);
        },
        documentText: documentTextIn,
        updateDocument(program, projectDir, title, text) {
            const document = currentDocumentNamed(projectDir, title);
            if (document === undefined) {
                throw new Error(`The project has no current document titled ${title}.`);
            }
            must(backlog(program, projectDir, ["doc", "edit", document.id, "--content", text]), `write the text of the document ${title}`);
        },
        setDecisionStatus(program, projectDir, id, status, decision) {
            const text = decision === undefined ? [] : ["--decision", decision];
            must(backlog(program, projectDir, ["decision", "edit", id, "--status", status, ...text]), `give the decision ${id} the status ${status}`);
        },
        createDocument(program, projectDir, title, text) {
            must(backlog(program, projectDir, ["doc", "create", title, "--content", text]), `create the document ${title}`);
            if (currentDocumentNamed(projectDir, title) === undefined) {
                throw new Error(`Backlog.md created the document ${title}, but the harness cannot find it among the current documents.`);
            }
        },
        createTask(program, projectDir, { title, description, criteria }) {
            const args = ["task", "create", title, "--description", description, ...criteria.flatMap((criterion) => ["--ac", criterion])];
            must(backlog(program, projectDir, args), `create the task ${title}`);
        },
        questionsOf: questionsIn,
        answerTaskQuestion(program, projectDir, { task, number }, text, author) {
            must(backlog(program, projectDir, ["task", "answer", task, String(number), text, ...authorArgs(author)]), `answer question ${String(number)} of the task ${task}`);
        },
        appendSummary(program, projectDir, task, text) {
            must(backlog(program, projectDir, ["task", "edit", task, "--append-final-summary", text]), `add to the final summary of the task ${task}`);
        },
    };
}
