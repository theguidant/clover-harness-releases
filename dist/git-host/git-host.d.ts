/** An issue on the git host, as the mirror reads it. */
export interface HostIssue {
    number: number;
    title: string;
    body: string;
    closed: boolean;
    labels: string[];
    /** The title of its milestone, when it has one. */
    milestone: string | null;
}
/** What the mirror writes into an issue. */
export interface IssueText {
    title: string;
    body: string;
    labels: string[];
    /** The title of its milestone, when it has one. */
    milestone: string | null;
    closed: boolean;
}
/** How the host is reached: the program of its tool, the one repository written to, and the program's variables. */
export interface HostAccess {
    program: string;
    /** The repository, as the host names it, such as "owner/name". Every call names it. */
    repository: string;
    env: Readonly<Record<string, string>>;
}
/**
 * The service that keeps the project's repository online, reached only through this interface (decisions 147 and 150).
 * A new one is its folder and one line in registered.ts. Every call writes to the repository the access names, and to no other.
 */
export interface GitHost {
    /** Its name, as the harness names it. */
    id: string;
    /** Its name, as a person knows it. */
    label: string;
    /** The tool on the harness's tool list that reaches it. */
    tool: string;
    /** The variable a person sets to a token limited to the one repository. Without it, the tool's own sign-in is used. */
    tokenVariable: string;
    /**
     * The variables its tool runs with: those it needs from this process's, with the token of `tokenVariable` when it is
     * set. `ownSignIn` is true when it is not, and the tool's own sign-in is used.
     */
    environment(env: NodeJS.ProcessEnv): {
        env: Record<string, string>;
        ownSignIn: boolean;
    };
    /** The account signed in to the host on this machine, read without the network. Nothing when nobody is. */
    account(program: string, env: Readonly<Record<string, string>>): string | undefined;
    /** The repository a remote's address names, as the host names it, when the address is on this host. */
    repositoryAt(url: string): string | undefined;
    /** The address where a person reads a file of the repository, by its place in it, on the main branch. */
    fileAddress(repository: string, path: string): string;
    /** The address where a person reads an issue of the repository. */
    issueAddress(repository: string, issue: number): string;
    /** Every issue of the repository, open and closed. */
    issues(access: HostAccess): HostIssue[];
    /** Creates an issue and gives its number. */
    createIssue(access: HostAccess, text: IssueText): number;
    /** Writes an issue as the text says, the labels and the milestone it had before replaced. */
    updateIssue(access: HostAccess, issue: HostIssue, text: IssueText): void;
    /** The labels the repository has. */
    labels(access: HostAccess): string[];
    createLabel(access: HostAccess, name: string): void;
    /** The titles of the repository's milestones, open and closed. */
    milestones(access: HostAccess): string[];
    createMilestone(access: HostAccess, title: string): void;
}
