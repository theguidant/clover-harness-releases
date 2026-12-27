import * as z from "zod";
import { Name } from "./name.js";
/** An answer that picks one or more of a question's choices. */
export const ChoicesAnswer = z.array(Name).min(1);
/** The least a count can be. */
export const LEAST_COUNT = 1;
/** An answer that picks exactly one of a question's choices. */
export const OneAnswer = Name;
/** An answer that is a number of things, at least one. */
export const CountAnswer = z.int().min(LEAST_COUNT);
/** An answer that is yes or no. */
export const YesNoAnswer = z.boolean();
/** Whether a list holds each value only once. */
function eachOnce(values) {
    return new Set(values).size === values.length;
}
/** An answer that names the switches turned off, each once. It may be empty. */
export const OffAnswer = z.array(Name).refine(eachOnce, "Each switch may be there only once.");
/** An answer that names at most one repository on the git host, as the host names it, such as "owner/name". None until it is named. */
export const RepositoryAnswer = z.array(z.string().regex(/^[\w.-]+(\/[\w.-]+)+$/)).max(1);
/** An answer that is a list of names the project makes up itself, each once. It may be empty. */
export const NamesAnswer = z.array(Name).refine(eachOnce, "Each name may be there only once.");
/** A command as its first words, separated by single spaces, such as "kubectl apply": every command that starts with them. */
export const CommandPrefix = z.string().regex(/^[^\s,]+( [^\s,]+)*$/);
/** An answer that is a list of commands as their first words, each once. It may be empty. */
export const CommandsAnswer = z.array(CommandPrefix).refine(eachOnce, "Each command may be there only once.");
const Asked = {
    /** The answer in the settings that this question fills. */
    name: z.string().min(1),
    text: z.string().min(1),
    /** A few plain words that name the answer, where the settings are shown. */
    label: z.string().min(1),
    /**
     * True when setup asks it at a terminal. Any other question takes its default,
     * an option, or an answers file, and changes only the way every answer changes.
     */
    asked: z.boolean(),
    /** The item whose work the answer sets. While that item is off the answer changes nothing, so it is not asked for. */
    belongsTo: Name.optional(),
};
/** A setup question as the catalog declares it. The choices of one with choices come from a list the harness already has. */
export const QuestionEntry = z.discriminatedUnion("answer", [
    z.strictObject({
        ...Asked,
        answer: z.literal("choices"),
        choicesFrom: z.enum(["activities", "agents", "models", "critical-actions"]),
    }),
    z.strictObject({ ...Asked, answer: z.literal("one"), choicesFrom: z.enum(["risk-levels", "built-for", "mirror-levels"]) }),
    z.strictObject({ ...Asked, answer: z.literal("count") }),
    z.strictObject({ ...Asked, answer: z.literal("yes-no") }),
    z.strictObject({ ...Asked, answer: z.literal("names") }),
    z.strictObject({ ...Asked, answer: z.literal("commands") }),
    z.strictObject({ ...Asked, answer: z.literal("switches"), choicesFrom: z.enum(["features", "checks"]) }),
    z.strictObject({ ...Asked, answer: z.literal("repository") }),
]);
/** A setup question ready to be asked, where several of its choices can be picked. */
export const ChoiceQuestion = z.strictObject({
    ...Asked,
    answer: z.literal("choices"),
    choices: z
        .array(z.strictObject({ value: Name, about: z.string().min(1) }))
        .min(1),
    /** The choices that are on whatever is answered. */
    always: z.array(Name),
    /** The answer when none is given. */
    default: ChoicesAnswer,
});
/** A setup question ready to be asked, where exactly one of its choices is picked. */
export const OneQuestion = z.strictObject({
    ...Asked,
    answer: z.literal("one"),
    choices: z.array(z.strictObject({ value: OneAnswer, about: z.string().min(1) })).min(1),
    default: OneAnswer,
});
/** Why a switch that is always on stays on. */
export function alwaysOnRefusal(name) {
    return `"${name}" is always on and can't be turned off.`;
}
/** A setup question whose choices are switches, all on until turned off. Its answer names the ones turned off. */
export const SwitchQuestion = z.strictObject({
    ...Asked,
    answer: z.literal("switches"),
    choices: z
        .array(z.strictObject({
        value: Name,
        label: z.string().min(1),
        about: z.string().min(1),
        /** The switch of the question named in `within` this one is a part of: while that one is off, so is this. */
        partOf: Name.optional(),
        /** The switches of this question this one cannot do without: while one of them is off, so is this. */
        needs: z.array(Name).optional(),
    }))
        .min(1),
    /** The switches that can't be turned off. */
    always: z.array(Name),
    /** The question whose switches each hold some of these. */
    within: z.string().min(1).optional(),
    default: OffAnswer,
});
/** A question setup can put to a person: one whose answer is picked from its choices. */
export const AskedQuestion = z.union([ChoiceQuestion, OneQuestion, SwitchQuestion]);
/** A setup question ready to be asked, with the answer it gets when none is given. */
export const Question = z.discriminatedUnion("answer", [
    ChoiceQuestion,
    OneQuestion,
    SwitchQuestion,
    z.strictObject({
        ...Asked,
        answer: z.literal("count"),
        default: CountAnswer,
    }),
    z.strictObject({
        ...Asked,
        answer: z.literal("yes-no"),
        default: YesNoAnswer,
    }),
    z.strictObject({
        ...Asked,
        answer: z.literal("names"),
        default: NamesAnswer,
    }),
    z.strictObject({
        ...Asked,
        answer: z.literal("commands"),
        default: CommandsAnswer,
    }),
    z.strictObject({
        ...Asked,
        answer: z.literal("repository"),
        default: RepositoryAnswer,
    }),
]);
