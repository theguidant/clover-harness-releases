import { gitIn } from "../../version-control/git/repository.js";
/** The git setting that sends git to another folder for its hooks. Setup installs nothing while it is set. */
const HOOKS_PATH = "core.hooksPath";
/** Why setup cannot install anything here, or nothing when it can. Changing git's settings is the person's to do. */
export function sentElsewhere(projectDir) {
    const elsewhere = gitIn(projectDir, ["config", "--get", HOOKS_PATH]);
    // git says that the setting is not there without a word. A no with words is git failing to read its settings.
    if (!elsewhere.ok && elsewhere.out !== "") {
        return `git could not read its setting ${HOOKS_PATH}, so setup cannot install the checks that run at a commit: ${elsewhere.out}`;
    }
    if (elsewhere.out === "") {
        return undefined;
    }
    return (`git takes its hooks from "${elsewhere.out}" (its setting ${HOOKS_PATH}), so setup cannot install the checks that run at a commit. ` +
        `\`git config --show-origin --get ${HOOKS_PATH}\` shows where that is set. Take it out, then run setup again.`);
}
