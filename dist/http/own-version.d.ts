/** A change in a project of another version. */
export interface Change {
    project: string;
    /** The version the project is set up with. */
    version: string;
    /** Where the operation is served, the same in every version, such as /api/decisions/accept. */
    path: string;
    input: unknown;
    /** Whether a person makes it, who may then change settings too. */
    byPerson: boolean;
}
/**
 * Makes a change in a project through the version the project is set up with, so the files it writes are ones that version
 * knows. The project's own start script starts that version's server, which has the same operations at the same paths,
 * and it is stopped after the one change. It is told to answer as itself, so it never hands the change on again.
 */
export declare function changeByOwnVersion({ project, version, path, input, byPerson }: Change, host: string, env: Readonly<Record<string, string>>): Promise<unknown>;
