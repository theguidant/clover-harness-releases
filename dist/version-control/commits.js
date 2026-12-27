/** How many of the latest commits `harness commits` prints. */
export const COMMITS_SHOWN = 200;
/** The project's latest commits, as `harness commits` prints them: each with the task its subject starts with. */
export function commitsOf(versionControl, workState, projectDir) {
    const number = workState.taskNumber(projectDir);
    return versionControl.recentCommits(projectDir, COMMITS_SHOWN).map((commit) => ({ ...commit, task: number.startOf(commit.subject) ?? null }));
}
