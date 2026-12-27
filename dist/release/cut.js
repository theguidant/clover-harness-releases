import { mkdtempSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { sharedFolder } from "../files/shared-folder.js";
import { releaseTag } from "../invocation/place.js";
import { installedHarness, packageNameIn } from "../package.js";
import { installedMise, miseStarter } from "../tools/mise.js";
import { gitIn } from "../version-control/git/repository.js";
import { notCut, privateIn, projectNamesKeptOut, publish, releaseFolder } from "./release.js";
/**
 * For the harness's developers: releases the version this repository stands on. It writes the folder of the release
 * and commits it to the releases branch under the version's release tag. The version must be cut first, with
 * `npm version`. Needs the network, and git's sign-in for the repository. Run it as `npm run release`.
 * An address given as its one argument takes the release in place of the real repository, for a trial.
 */
const [, cliFile, to] = process.argv;
if (cliFile === undefined) {
    throw new Error("Node did not say which program it is running.");
}
const sharedDir = sharedFolder(process.env, homedir());
const { version, nodeVersion, packageDir, releases } = installedHarness({ cliFile, nodeFile: process.execPath, homeDir: homedir(), sharedDir });
const why = notCut(packageDir, version);
if (why !== undefined) {
    throw new Error(why);
}
const mise = installedMise(sharedDir);
const work = mkdtempSync(join(tmpdir(), "harness-release-folder-"));
try {
    const folder = join(work, version);
    releaseFolder({ packageDir, miseStarter: miseStarter(mise), pin: mise.pin, nodeVersion }, folder);
    // The releases repository is public: this machine's home folder, the email its git commits with and the names of
    // the projects on it stay out of it.
    const email = gitIn(packageDir, ["config", "user.email"]);
    const names = projectNamesKeptOut(sharedDir, packageNameIn(packageDir));
    const found = privateIn(folder, { words: [homedir(), ...(email.ok && email.out !== "" ? [email.out] : [])], names });
    if (found.length > 0) {
        throw new Error(`Version ${version} is not released: these files hold this machine's home folder, the email of its git or the name of a project on it (${names.join(", ")}), and the releases are public:\n${found.join("\n")}`);
    }
    const address = to ?? releases;
    const commit = publish(folder, version, address);
    process.stdout.write(`Version ${version} is released: ${address} has it under the tag ${releaseTag(version)}, at the commit ${commit}.\n`);
}
finally {
    rmSync(work, { recursive: true, force: true });
}
