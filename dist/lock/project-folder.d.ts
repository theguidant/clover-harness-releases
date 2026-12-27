/**
 * The project a folder is in: the folder itself or the nearest one above it that the harness set up, as git finds its
 * repository. The search ends at the repository's root, so a repository within a project is no part of that project.
 * A folder in no project is returned as it is, for setup to begin there.
 */
export declare function projectAround(folder: string): string;
