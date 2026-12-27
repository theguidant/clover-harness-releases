import * as z from "zod";
/** An answer that picks one or more of a question's choices. */
export declare const ChoicesAnswer: z.ZodArray<z.ZodString>;
/** The least a count can be. */
export declare const LEAST_COUNT = 1;
/** An answer that picks exactly one of a question's choices. */
export declare const OneAnswer: z.ZodString;
/** An answer that is a number of things, at least one. */
export declare const CountAnswer: z.ZodInt;
/** An answer that is yes or no. */
export declare const YesNoAnswer: z.ZodBoolean;
/** An answer that names the switches turned off, each once. It may be empty. */
export declare const OffAnswer: z.ZodArray<z.ZodString>;
/** An answer that names at most one repository on the git host, as the host names it, such as "owner/name". None until it is named. */
export declare const RepositoryAnswer: z.ZodArray<z.ZodString>;
/** An answer that is a list of names the project makes up itself, each once. It may be empty. */
export declare const NamesAnswer: z.ZodArray<z.ZodString>;
/** A command as its first words, separated by single spaces, such as "kubectl apply": every command that starts with them. */
export declare const CommandPrefix: z.ZodString;
/** An answer that is a list of commands as their first words, each once. It may be empty. */
export declare const CommandsAnswer: z.ZodArray<z.ZodString>;
/** A setup question as the catalog declares it. The choices of one with choices come from a list the harness already has. */
export declare const QuestionEntry: z.ZodDiscriminatedUnion<[z.ZodObject<{
    answer: z.ZodLiteral<"choices">;
    choicesFrom: z.ZodEnum<{
        activities: "activities";
        agents: "agents";
        models: "models";
        "critical-actions": "critical-actions";
    }>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"one">;
    choicesFrom: z.ZodEnum<{
        "risk-levels": "risk-levels";
        "built-for": "built-for";
        "mirror-levels": "mirror-levels";
    }>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"count">;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"yes-no">;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"names">;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"commands">;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"switches">;
    choicesFrom: z.ZodEnum<{
        checks: "checks";
        features: "features";
    }>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"repository">;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>], "answer">;
export type QuestionEntry = z.infer<typeof QuestionEntry>;
/** A setup question ready to be asked, where several of its choices can be picked. */
export declare const ChoiceQuestion: z.ZodObject<{
    answer: z.ZodLiteral<"choices">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type ChoiceQuestion = z.infer<typeof ChoiceQuestion>;
/** A setup question ready to be asked, where exactly one of its choices is picked. */
export declare const OneQuestion: z.ZodObject<{
    answer: z.ZodLiteral<"one">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    default: z.ZodString;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type OneQuestion = z.infer<typeof OneQuestion>;
/** Why a switch that is always on stays on. */
export declare function alwaysOnRefusal(name: string): string;
/** A setup question whose choices are switches, all on until turned off. Its answer names the ones turned off. */
export declare const SwitchQuestion: z.ZodObject<{
    answer: z.ZodLiteral<"switches">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        about: z.ZodString;
        partOf: z.ZodOptional<z.ZodString>;
        needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    within: z.ZodOptional<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type SwitchQuestion = z.infer<typeof SwitchQuestion>;
/** A question setup can put to a person: one whose answer is picked from its choices. */
export declare const AskedQuestion: z.ZodUnion<readonly [z.ZodObject<{
    answer: z.ZodLiteral<"choices">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"one">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    default: z.ZodString;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"switches">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        about: z.ZodString;
        partOf: z.ZodOptional<z.ZodString>;
        needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    within: z.ZodOptional<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>]>;
export type AskedQuestion = z.infer<typeof AskedQuestion>;
/** A setup question ready to be asked, with the answer it gets when none is given. */
export declare const Question: z.ZodDiscriminatedUnion<[z.ZodObject<{
    answer: z.ZodLiteral<"choices">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"one">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        about: z.ZodString;
    }, z.core.$strict>>;
    default: z.ZodString;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"switches">;
    choices: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        about: z.ZodString;
        partOf: z.ZodOptional<z.ZodString>;
        needs: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strict>>;
    always: z.ZodArray<z.ZodString>;
    within: z.ZodOptional<z.ZodString>;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"count">;
    default: z.ZodInt;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"yes-no">;
    default: z.ZodBoolean;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"names">;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"commands">;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>, z.ZodObject<{
    answer: z.ZodLiteral<"repository">;
    default: z.ZodArray<z.ZodString>;
    name: z.ZodString;
    text: z.ZodString;
    label: z.ZodString;
    asked: z.ZodBoolean;
    belongsTo: z.ZodOptional<z.ZodString>;
}, z.core.$strict>], "answer">;
export type Question = z.infer<typeof Question>;
