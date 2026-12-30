/** What the harness's operations give, by the names the pages use. The harness declares each shape once. */
import type { InferClientInputs, InferClientOutputs } from "@orpc/client";
import type { Harness } from "./client.ts";
type Given = InferClientOutputs<Harness>;
type Asked = InferClientInputs<Harness>;
export type KnownProject = Given["projects"]["list"][number];
type Changes = Given["changes"]["watch"];
/** The parts of a project that change apart from each other. */
export type ChangedPart = (Changes extends AsyncIterable<infer Changed> ? Changed : never)["parts"][number];
type Work = Given["work"]["read"];
export type Task = Work["tasks"][number];
export type Decision = Work["decisions"][number];
export type OpenQuestion = Work["questions"][number];
export type OpenTaskQuestion = Work["taskQuestions"][number];
export type Commit = Given["commits"]["list"][number];
export type RuleProposal = Given["rules"]["proposals"][number];
export type LogEvent = Given["checks"]["runs"][number];
export type RunResult = LogEvent["result"];
export type CheckInfo = Given["checks"]["report"]["checks"][number];
/** A change to the checks file that waits for the owner, as the harness gives it. */
export type ChecksChange = NonNullable<Given["checks"]["change"]>;
export type CheckStatus = CheckInfo["status"];
export type SessionView = Given["sessions"]["list"][number];
export type Signal = SessionView["signal"];
export type TranscriptStep = Given["sessions"]["transcript"][number];
/** What the program a session runs in can do to it from outside: type a message, interrupt its turn, end it, bring it to the front. */
export type HostAction = Asked["sessions"]["act"]["action"];
export type Monitored = Given["progress"]["list"][number];
export type WorkDetails = Given["progress"]["show"];
export type AppLogs = Given["logs"]["show"];
export type AnsweredQuestion = Given["setup"]["settings"][number];
/** A question answered by turning switches off, such as the features. */
type SwitchQuestion = Extract<AnsweredQuestion, {
    answer: "switches";
}>;
export type PartSwitch = SwitchQuestion["choices"][number];
export type AnswerValue = AnsweredQuestion["current"];
export type NewestRelease = Given["releases"]["newest"];
export type SetupReport = Given["setup"]["run"];
export type SetupModeState = Given["setupMode"]["show"];
/** The records of one project that the pages show. */
export interface ProjectData {
    budgets: Given["checks"]["report"]["budgets"];
    events: LogEvent[];
    checks: CheckInfo[];
    tasks: Task[];
    decisions: Decision[];
    currentDocs: Work["documents"];
    /** The questions that wait for the user, the ones put off too. */
    questions: OpenQuestion[];
    /** The open questions on tasks. */
    taskQuestions: OpenTaskQuestion[];
    /** The open tasks only the user can do. */
    userTasks: Task[];
    /** The rules proposed for the project and not yet answered. */
    proposals: RuleProposal[];
    /** The change to the checks file that waits for the owner, when there is one. */
    checksChange: ChecksChange | null;
    corrections: Work["corrections"];
    commits: Commit[];
    sessions: SessionView[];
    /** The harness's part of AGENTS.md: the rules every agent reads. */
    rules: string | null;
}
export {};
