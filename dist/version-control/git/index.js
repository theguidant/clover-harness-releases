import { changedFiles, committedTextIn, ignoredFoldersIn, projectFilesIn, uncommittedCountIn } from "./changed.js";
import { commitsIn, filesOf, heldAt, linesOf, recentCommitsIn } from "./commits.js";
import { addWorkFolderIn, gitRepository, mainFolderOf, otherWorkFoldersIn, historyFoldersIn, ownHead, remoteUrlIn, stageIn, startRepositoryIn, userNameIn, withoutPointing } from "./repository.js";
import { forEveryFolder, indexedFile, indexNamedIn, stagedFiles } from "./staged.js";
/** git, as the project's version control. */
export const git = {
    id: "git",
    label: "git",
    repository: gitRepository,
    recentCommits: recentCommitsIn,
    commits: commitsIn,
    filesOf,
    heldAt,
    linesOf,
    changedFiles,
    committedText: committedTextIn,
    remoteUrl: remoteUrlIn,
    userName: userNameIn,
    uncommittedCount: uncommittedCountIn,
    otherWorkFolders: otherWorkFoldersIn,
    mainFolder: mainFolderOf,
    addWorkFolder: addWorkFolderIn,
    projectFiles: projectFilesIn,
    ignoredFolders: ignoredFoldersIn,
    stagedFiles,
    stagedFile: indexedFile,
    stagingAreaIn: indexNamedIn,
    withoutHookVariables: withoutPointing,
    forEveryFolder,
    historyFolders: historyFoldersIn,
    ownCommit: ownHead,
    startRepository: startRepositoryIn,
    stage: stageIn,
};
