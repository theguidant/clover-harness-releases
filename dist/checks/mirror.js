import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as z from "zod";
import { budgetAt } from "../contracts/moment.js";
import { SETUP_COMMAND } from "../invocation/invocation.js";
import { START_SCRIPT } from "../invocation/start-script.js";
import { messageOf } from "../errors.js";
import { issueOf, issuesByTask, mirrorPlan } from "../mirror/mirror.js";
import { allowed, defineCheck, toolProgram } from "./check.js";
/** What the mirror tells at a push: one paragraph, as a result for the person pushing. Nothing stops the push. */
function told(lines, facts) {
    return { answer: { kind: "add-text", text: lines.join("\n") }, rules: [], facts };
}
/** The tasks whose text holds what looks like a secret, by scanning the text each would send. Throws when the scan does not finish. */
function withSecrets(scanner, program, wanted) {
    const dir = mkdtempSync(join(tmpdir(), "harness-mirror-"));
    try {
        const files = [...wanted].map(([task, text]) => {
            const file = `${task}.md`;
            writeFileSync(join(dir, file), `${text.title}\n\n${text.body}\n`);
            return file;
        });
        const scanned = scanner.scan(program, files, dir, undefined);
        if (!scanned.finished) {
            throw new Error(`The secret scan did not finish, so nothing was sent: ${scanned.why}`);
        }
        return new Set(scanned.finds.map((find) => find.file.replace(/\.md$/, "")));
    }
    finally {
        rmSync(dir, { recursive: true, force: true });
    }
}
/**
 * The one-way mirror of the project's tasks to issues on its git host, at a push (decision-150). Each task is one issue,
 * found by the task's number at the start of its title. It writes only to the repository named in the settings, and only
 * when the push goes there and the remote origin is that repository. Text that looks like a secret is not sent. A push is never stopped, and waits no
 * longer than the time of its moment and the one issue being written then.
 */
export function mirror(scanner, now = Date.now) {
    return defineCheck({
        name: "mirror",
        readsFiles: false,
        long: true,
        onlyAt: ["at-push"],
        options: z.strictObject({}),
        files: () => [],
        work(event, _options, context) {
            const limitMs = budgetAt(event.moment);
            const stopAt = now() + limitMs;
            const level = context.settings.mirror;
            if (level === "off") {
                return allowed();
            }
            const { gitHost: host, versionControl, workState } = context.wiring;
            const origin = versionControl.remoteUrl(event.projectDir, "origin");
            const atOrigin = origin === undefined ? undefined : host.repositoryAt(origin);
            if (atOrigin === undefined) {
                return told([`Tasks not copied to ${host.label}: the remote origin is no ${host.label} repository.`], {});
            }
            const [named] = context.settings.mirrorRepository;
            if (named === undefined) {
                return told([
                    `Tasks not copied to ${host.label}: the settings name no repository for them.`,
                    `To copy each task to an issue of ${atOrigin}, run \`sh ${START_SCRIPT} ${SETUP_COMMAND} --mirror-repository ${atOrigin} --change-settings\`.`,
                ], {});
            }
            if (named !== atOrigin) {
                return told([`Tasks not copied to ${host.label}: the remote origin is ${atOrigin}, and the settings name ${named}. The mirror writes only to ${named}.`], {});
            }
            // A push to another repository, such as a copy on this machine, brings the tasks' repository nothing new.
            if (event.to !== undefined && host.repositoryAt(event.to) !== named) {
                return allowed();
            }
            const signIn = host.environment(process.env);
            const access = { program: toolProgram(context, host.tool), repository: named, env: signIn.env };
            const tasks = workState.tasks(event.projectDir);
            // Two tasks with one number would share one issue; the work state spec stops the mirror until they are told apart.
            const ids = tasks.map((task) => task.id);
            const twice = ids.filter((id, index) => ids.indexOf(id) !== index);
            if (twice.length > 0) {
                return told([`Tasks not copied to ${host.label}: more than one task has the number ${[...new Set(twice)].join(", ")}. Give each task its own number.`], {});
            }
            const number = workState.taskNumber(event.projectDir);
            const issues = issuesByTask(host.issues(access), (title) => number.startOf(title));
            // A task whose issue is made in this run has no address yet: the next run links its number.
            const addresses = new Map([
                ...workState.numberedFiles(event.projectDir).map(({ id, file }) => [id.toLowerCase(), host.fileAddress(named, file)]),
                ...[...issues].map(([task, issue]) => [task.toLowerCase(), host.issueAddress(named, issue.number)]),
            ]);
            const wanted = new Map(tasks.map((task) => [task.id, issueOf({ ...task, done: workState.done(task.status) }, level, workState.label, addresses)]));
            const secret = withSecrets(scanner, toolProgram(context, scanner.tool), wanted);
            for (const task of secret) {
                wanted.delete(task);
            }
            const plan = mirrorPlan(wanted, issues);
            const writing = [...plan.create, ...plan.update].map((change) => change.text);
            const labels = new Set(host.labels(access));
            for (const label of new Set(writing.flatMap((text) => text.labels))) {
                if (!labels.has(label)) {
                    host.createLabel(access, label);
                }
            }
            const milestones = new Set(host.milestones(access));
            for (const milestone of new Set(writing.flatMap((text) => (text.milestone === null ? [] : [text.milestone])))) {
                if (!milestones.has(milestone)) {
                    host.createMilestone(access, milestone);
                }
            }
            // One issue that cannot be written does not keep the others from being written.
            const failed = [];
            let left = 0;
            let tried = 0;
            const wrote = (task, write) => {
                if (now() >= stopAt) {
                    left += 1;
                    return 0;
                }
                try {
                    write();
                    return 1;
                }
                catch (error) {
                    failed.push(`- ${task}: ${messageOf(error)}`);
                    return 0;
                }
                finally {
                    tried += 1;
                    context.count?.(tried, writing.length, "tasks");
                }
            };
            let created = 0;
            for (const change of plan.create) {
                created += wrote(change.task, () => {
                    host.createIssue(access, change.text);
                });
            }
            let updated = 0;
            for (const change of plan.update) {
                updated += wrote(change.task, () => {
                    host.updateIssue(access, change.issue, change.text);
                });
            }
            return told([
                `Tasks copied to ${host.label} ${named}: ${String(created)} created, ${String(updated)} updated, ${String(plan.unchanged)} unchanged.`,
                ...(left === 0 ? [] : [`Stopped after ${String(limitMs / 1000)} seconds, with ${String(left)} left. The next push goes on from there.`]),
                ...(secret.size === 0 ? [] : [`Not sent, as their text looks like a secret: ${[...secret].join(", ")}. Take the secret out of the task.`]),
                ...(failed.length === 0 ? [] : [`Not written:`, ...failed]),
                ...(signIn.ownSignIn ? [`Written with your own ${host.tool} sign-in, which reaches every repository you can. Set ${host.tokenVariable} to a token limited to ${named}.`] : []),
            ], { created, updated, unchanged: plan.unchanged, secret: secret.size, failed: failed.length, left });
        },
    });
}
