import * as z from "zod";
import { parseJson } from "../../files/json.js";
/** The time one call to GitHub may take. */
const CALL_TIME_LIMIT_MS = 30_000;
/** The most issues and labels one list holds. gh reads them page by page up to this. */
const LIST_LIMIT = "100000";
/** A remote's address on GitHub, over HTTPS or SSH, with the repository as owner/name. */
const ON_GITHUB = /^(?:https:\/\/(?:[^@/]+@)?github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)([\w.-]+\/[\w.-]+?)(?:\.git)?\/?$/;
/** The variables gh reads from this process's: where it finds programs, its sign-in and its settings. */
const PASSED_VARIABLES = ["PATH", "HOME", "USERPROFILE", "APPDATA", "LOCALAPPDATA", "XDG_CONFIG_HOME", "GH_CONFIG_DIR", "SSL_CERT_FILE", "HTTPS_PROXY", "NO_PROXY"];
/** The token variable this adapter reads, and the one gh itself reads. */
const TOKEN_VARIABLE = "HARNESS_GITHUB_TOKEN";
const GH_TOKEN = "GH_TOKEN";
/** An issue as `gh issue list --json` prints it. */
const Listed = z.array(z.object({
    number: z.number().int(),
    title: z.string(),
    body: z.string(),
    state: z.enum(["OPEN", "CLOSED"]),
    labels: z.array(z.object({ name: z.string() })),
    milestone: z.object({ title: z.string() }).nullable(),
}));
/** Milestones as `gh api --paginate --slurp` prints them: one list per page. */
const MilestonePages = z.array(z.array(z.object({ title: z.string() })));
/** An issue's address, as `gh issue create` prints it; the number is its last part. */
const ISSUE_ADDRESS = /\/issues\/(\d+)\s*$/;
/** GitHub, reached through its own command-line tool, gh (decision-150). */
export function github(run) {
    /** What gh printed. Throws with gh's own words when it did not do it. */
    function gh(access, args, input) {
        const ran = run(access.program, args, access.env, CALL_TIME_LIMIT_MS, undefined, input);
        if (ran.status !== 0) {
            throw new Error(`gh ${args.slice(0, 2).join(" ")} failed for ${access.repository}: ${ran.stderr.trim()}`);
        }
        return ran.stdout;
    }
    function setState(access, number, closed) {
        gh(access, ["issue", closed ? "close" : "reopen", String(number), "--repo", access.repository]);
    }
    return {
        id: "github",
        label: "GitHub",
        tool: "gh",
        tokenVariable: TOKEN_VARIABLE,
        environment(env) {
            const passed = Object.fromEntries(PASSED_VARIABLES.flatMap((name) => {
                const value = env[name];
                return value === undefined ? [] : [[name, value]];
            }));
            const token = env[TOKEN_VARIABLE];
            // gh asks nothing and prints no colour: nobody answers it at a push.
            const quiet = { GH_PROMPT_DISABLED: "1", NO_COLOR: "1" };
            return token === undefined || token === ""
                ? { env: { ...passed, ...quiet }, ownSignIn: true }
                : { env: { ...passed, ...quiet, [GH_TOKEN]: token }, ownSignIn: false };
        },
        account(program, env) {
            const ran = run(program, ["config", "get", "user", "--host", "github.com"], env, CALL_TIME_LIMIT_MS);
            const name = ran.stdout.trim();
            return ran.status === 0 && name !== "" ? name : undefined;
        },
        repositoryAt(url) {
            return ON_GITHUB.exec(url.trim())?.[1];
        },
        fileAddress(repository, path) {
            // GitHub reads HEAD as the repository's main branch, whatever its name.
            return `https://github.com/${repository}/blob/HEAD/${path.split("/").map(encodeURIComponent).join("/")}`;
        },
        issueAddress: (repository, issue) => `https://github.com/${repository}/issues/${String(issue)}`,
        issues(access) {
            const printed = gh(access, ["issue", "list", "--repo", access.repository, "--state", "all", "--limit", LIST_LIMIT, "--json", "number,title,body,state,labels,milestone"]);
            return parseJson(printed, Listed, "gh's list of issues").map((issue) => ({
                number: issue.number,
                title: issue.title,
                body: issue.body,
                closed: issue.state === "CLOSED",
                labels: issue.labels.map((label) => label.name),
                milestone: issue.milestone?.title ?? null,
            }));
        },
        createIssue(access, text) {
            const labels = text.labels.flatMap((label) => ["--label", label]);
            const milestone = text.milestone === null ? [] : ["--milestone", text.milestone];
            const printed = gh(access, ["issue", "create", "--repo", access.repository, "--title", text.title, "--body-file", "-", ...labels, ...milestone], text.body);
            const number = ISSUE_ADDRESS.exec(printed)?.[1];
            if (number === undefined) {
                throw new Error(`gh created an issue in ${access.repository} and printed no address for it: ${printed.trim()}`);
            }
            if (text.closed) {
                setState(access, Number(number), true);
            }
            return Number(number);
        },
        updateIssue(access, issue, text) {
            const added = text.labels.filter((label) => !issue.labels.includes(label)).flatMap((label) => ["--add-label", label]);
            const removed = issue.labels.filter((label) => !text.labels.includes(label)).flatMap((label) => ["--remove-label", label]);
            const milestone = text.milestone === issue.milestone ? [] : text.milestone === null ? ["--remove-milestone"] : ["--milestone", text.milestone];
            gh(access, ["issue", "edit", String(issue.number), "--repo", access.repository, "--title", text.title, "--body-file", "-", ...added, ...removed, ...milestone], text.body);
            if (text.closed !== issue.closed) {
                setState(access, issue.number, text.closed);
            }
        },
        labels(access) {
            const printed = gh(access, ["label", "list", "--repo", access.repository, "--limit", LIST_LIMIT, "--json", "name"]);
            return parseJson(printed, z.array(z.object({ name: z.string() })), "gh's list of labels").map((label) => label.name);
        },
        createLabel(access, name) {
            gh(access, ["label", "create", name, "--repo", access.repository]);
        },
        milestones(access) {
            const printed = gh(access, ["api", "--paginate", "--slurp", `repos/${access.repository}/milestones?state=all`]);
            return parseJson(printed, MilestonePages, "GitHub's list of milestones").flat().map((milestone) => milestone.title);
        },
        createMilestone(access, title) {
            gh(access, ["api", "--method", "POST", `repos/${access.repository}/milestones`, "-f", `title=${title}`]);
        },
    };
}
