import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import * as z from "zod";
import { readJson, writeJson } from "../files/json.js";
import { sharedFolder } from "../files/shared-folder.js";
import { keptProgram, releaseTag, versionDir } from "../invocation/place.js";
import { LOCK_PATH } from "../lock/lock.js";
import { installedHarness } from "../package.js";
import { shownAnswer } from "../questions/questions.js";
import { SETTINGS_PATH } from "../settings/settings.js";
import { gitIn, must } from "../version-control/git/repository.js";
import { OVER_NETWORK } from "../invocation/over-network.js";
/**
 * For the harness's developers: keeps the harness files of a project set up with a released version, as
 * tests/old-projects/<version>.json. A test moves each of them to the version of the day, so no version is released that
 * an older project cannot move to (decision-155). The project is set up by the released program itself, fetched from the
 * releases into a shared folder of its own, so the user's list of projects stays as it is.
 * `npm run release` runs it for the version it just released. For an older one: `npm run keep-project -- 0.3.1`.
 */
/** Answers other than the defaults, so that the test sees whether a move keeps them. A version is given the ones it asks for. */
const GIVEN = {
    activities: ["core"],
    agents: ["claude-code"],
    criticalActions: ["database-clients"],
    ownCriticalActions: ["kubectl apply"],
    subAgentModels: ["haiku"],
    subAgentSteps: 25,
    subAgentForks: true,
    areas: ["billing"],
    risk: "high",
    build: "trial",
    mirror: "titles",
    mirrorRepository: ["example/app"],
    featuresOff: ["writing"],
    checksOff: ["folder-map"],
};
/** The parts of the user's shared folder a trial setup borrows: the installed tools and what they need. */
const BORROWED = ["cache", "data", "home", "mise"];
const Named = z.object({ files: z.array(z.object({ path: z.string() })) });
/** What a version says to an option it does not have, with the option's name. */
const UNKNOWN_OPTION = /unknown option '--([a-z-]+)/i;
/** The options of setup that give the answers, by option name, such as sub-agent-steps. */
const OPTIONS = new Map(Object.entries(GIVEN).map(([name, value]) => [
    name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`),
    shownAnswer(value).replaceAll(", ", ","),
]));
/** Sets a project up with a released program. An older version has fewer questions: an option it does not know is left out. */
function setUp(projectDir, program, dataDir, options) {
    const ran = spawnSync(process.execPath, [program, "setup", ...[...options].flatMap(([name, value]) => [`--${name}`, value])], {
        cwd: projectDir,
        encoding: "utf8",
        env: { ...process.env, XDG_DATA_HOME: dataDir },
        stdio: ["ignore", "pipe", "pipe"],
    });
    if (ran.status === 0) {
        return;
    }
    const unknown = UNKNOWN_OPTION.exec(ran.stderr)?.[1];
    if (unknown === undefined || !options.has(unknown)) {
        throw new Error(`The setup of ${program} did not finish: ${ran.stderr}${ran.stdout}`);
    }
    setUp(projectDir, program, dataDir, new Map([...options].filter(([name]) => name !== unknown)));
}
const [, cliFile, asked] = process.argv;
if (cliFile === undefined) {
    throw new Error("Node did not say which program it is running.");
}
const sharedDir = sharedFolder(process.env, homedir());
const own = installedHarness({ cliFile, nodeFile: process.execPath, homeDir: homedir(), sharedDir });
const version = asked ?? own.version;
const work = mkdtempSync(join(tmpdir(), "harness-keep-project-"));
try {
    const dataDir = join(work, "data");
    const trialDir = join(dataDir, basename(sharedDir));
    const kept = versionDir(trialDir, version);
    mkdirSync(dirname(kept), { recursive: true });
    for (const part of BORROWED.filter((name) => existsSync(join(sharedDir, name)))) {
        symlinkSync(join(sharedDir, part), join(trialDir, part));
    }
    must(gitIn(work, [...OVER_NETWORK, "clone", "--quiet", "--depth", "1", "--branch", releaseTag(version), own.releases, kept]), `fetch version ${version}`);
    const program = keptProgram(trialDir, version);
    const project = join(work, "project");
    mkdirSync(project);
    must(gitIn(project, ["init", "--quiet"]), "start the project's repository");
    setUp(project, program, dataDir, OPTIONS);
    const paths = [...readJson(join(project, LOCK_PATH), Named).files.map((file) => file.path), SETTINGS_PATH, LOCK_PATH];
    const files = Object.fromEntries([...new Set(paths)].sort().map((path) => [path, readFileSync(join(project, path), "utf8")]));
    const target = join(own.packageDir, "tests", "old-projects", `${version}.json`);
    writeJson(target, files);
    process.stdout.write(`Kept a project of version ${version}: ${target}\n`);
}
finally {
    rmSync(work, { recursive: true, force: true });
}
