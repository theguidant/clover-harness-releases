/**
 * The work state's own files that are changed and not committed. Whoever acts on what the user answered or finished
 * commits its file with that work, so git tells what no agent has picked up, and nothing else is kept. None outside a repository.
 */
export function changedRecords(workState, versionControl, projectDir) {
    return versionControl.uncommittedCount(projectDir) === undefined ? [] : versionControl.changedFiles(projectDir, []).filter((file) => workState.owns(file));
}
