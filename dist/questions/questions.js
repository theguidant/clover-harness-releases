import { z } from "zod";
import { ChoicesAnswer, CommandsAnswer, CountAnswer, LEAST_COUNT, NamesAnswer, OffAnswer, OneAnswer, RepositoryAnswer, YesNoAnswer, alwaysOnRefusal, } from "../contracts/question.js";
import { MIRROR_LEVELS } from "../contracts/mirror.js";
import { BUILT_FOR } from "../contracts/build.js";
import { RISK_LEVELS } from "../contracts/risk.js";
import { Answers } from "../contracts/settings.js";
import { fitTo } from "../files/json.js";
/** The question that switches the features, which hold the parts the question on checks switches. */
const FEATURES_QUESTION = "featuresOff";
/** Where the choices of a question come from. Each list is kept in one place; a question only points at it. */
const OFFERS = {
    activities(catalog) {
        const bundles = [...catalog.templates.values()];
        return {
            choices: bundles.map((bundle) => ({ value: bundle.name, about: bundle.about })),
            always: bundles.filter((bundle) => bundle.always).map((bundle) => bundle.name),
        };
    },
    agents: (_catalog, lists) => ({
        choices: lists.agents.map((agent) => ({ value: agent.id, about: agent.label })),
        always: [],
    }),
    models: (_catalog, lists) => {
        const models = [...new Set(lists.agents.flatMap((agent) => agent.models))];
        return {
            choices: models.map((model) => {
                const by = lists.agents
                    .filter((agent) => agent.models.includes(model))
                    .map((agent) => agent.label);
                return { value: model, about: `Offered by ${by.join(", ")}` };
            }),
            always: [],
        };
    },
    "critical-actions": (catalog) => ({
        choices: [...catalog.criticalActions.values()].map((set) => ({ value: set.name, about: `${set.about}: ${set.commands.join(", ")}` })),
        always: [],
    }),
};
/** Where the switches of a question with switches come from, with the ones that can't be turned off. */
const SWITCH_OFFERS = {
    features: ({ features }) => ({ choices: features.map(({ name, label, about }) => ({ value: name, label, about })), always: [] }),
    checks(catalog) {
        // In the order of the bundles, which starts each feature with the part the others rest on.
        const items = [...new Set([...catalog.templates.values()].flatMap((bundle) => bundle.items))].flatMap((name) => catalog.items.get(name) ?? []);
        return {
            choices: items.map(({ name, label, summary, feature, needs }) => ({
                value: name,
                label,
                about: summary,
                ...(feature === undefined ? {} : { partOf: feature }),
                ...(needs === undefined ? {} : { needs }),
            })),
            always: items.filter(({ feature }) => feature === undefined).map(({ name }) => name),
            within: FEATURES_QUESTION,
        };
    },
};
/** Where the choices of a question with one answer come from. */
const ONE_OFFERS = {
    "risk-levels": () => Object.entries(RISK_LEVELS).map(([value, about]) => ({ value, about })),
    "built-for": () => Object.entries(BUILT_FOR).map(([value, about]) => ({ value, about })),
    "mirror-levels": () => Object.entries(MIRROR_LEVELS).map(([value, about]) => ({ value, about })),
};
/** One setup question, with its choices when it has some, and the answer it gets when none is given. */
function questionFor(entry, preset, catalog, lists) {
    const { name, text, label, asked: isAsked, belongsTo } = entry;
    const asked = { name, text, label, asked: isAsked, ...(belongsTo === undefined ? {} : { belongsTo }) };
    const source = `The default answer to "${entry.name}"`;
    switch (entry.answer) {
        case "choices":
            return {
                ...asked,
                answer: entry.answer,
                ...OFFERS[entry.choicesFrom](catalog, lists),
                default: fitTo(preset, ChoicesAnswer, source),
            };
        case "one":
            return {
                ...asked,
                answer: entry.answer,
                choices: ONE_OFFERS[entry.choicesFrom](),
                default: fitTo(preset, OneAnswer, source),
            };
        case "count":
            return {
                ...asked,
                answer: entry.answer,
                default: fitTo(preset, CountAnswer, source),
            };
        case "yes-no":
            return {
                ...asked,
                answer: entry.answer,
                default: fitTo(preset, YesNoAnswer, source),
            };
        case "names":
            return {
                ...asked,
                answer: entry.answer,
                default: fitTo(preset, NamesAnswer, source),
            };
        case "commands":
            return {
                ...asked,
                answer: entry.answer,
                default: fitTo(preset, CommandsAnswer, source),
            };
        case "switches":
            return {
                ...asked,
                answer: entry.answer,
                ...SWITCH_OFFERS[entry.choicesFrom](catalog),
                default: fitTo(preset, OffAnswer, source),
            };
        case "repository":
            return {
                ...asked,
                answer: entry.answer,
                default: fitTo(preset, RepositoryAnswer, source),
            };
    }
}
/** The setup questions, each with its choices and the answer it gets when none is given. */
export function questionsFor(catalog, lists) {
    const defaults = catalog.defaults;
    return catalog.questions.map((entry) => {
        const preset = defaults[entry.name];
        if (preset === undefined) {
            throw new Error(`The catalog asks "${entry.name}" but its defaults hold no answer to it.`);
        }
        return questionFor(entry, preset, catalog, lists);
    });
}
/** Whether a question has more than one possible answer. */
function canDiffer(question) {
    const always = question.answer === "one" ? 0 : question.always.length;
    return question.choices.length > 1 && question.choices.length > always;
}
/**
 * The questions setup asks a person, at a terminal or through an agent in chat. The others take a default or an option, and
 * one with a single possible answer is not asked.
 */
export function askedQuestions(questions) {
    return questions.flatMap((question) => ((question.answer === "choices" || question.answer === "one" || question.answer === "switches") && question.asked && canDiffer(question) ? [question] : []));
}
/** The answer to a question asked of a person: one choice, or a list of choices. */
export const AskedAnswer = z.union([z.string(), z.array(z.string())]);
/** A setup question as a person or an agent reads it: its text, then each choice with what it means. */
export function questionLines(question) {
    const always = question.answer === "one" ? [] : question.always;
    const width = Math.max(0, ...question.choices.map((choice) => choice.value.length));
    return [question.text, ...question.choices.map(({ value, about }) => `  ${value.padEnd(width)}  ${about}${always.includes(value) ? " (always on)" : ""}`)];
}
/** What an empty list of names reads as, and is typed as. */
export const NONE = "none";
/** One answer as a person reads it: one choice, a list, a number, or yes or no. */
export function shownAnswer(value) {
    if (typeof value === "string") {
        return value;
    }
    if (typeof value === "boolean") {
        return value ? "yes" : "no";
    }
    if (typeof value === "number") {
        return String(value);
    }
    return value.length === 0 ? NONE : value.join(", ");
}
/** A list typed on one line, as an option or at a prompt: values separated by commas. */
export function listOf(text) {
    return text
        .split(",")
        .map((value) => value.trim())
        .filter((value) => value !== "");
}
/** One answer, of whatever kind its question takes. */
export const AnswerValue = z.union([z.string(), z.array(z.string()), z.number(), z.boolean()]);
const YES_NO = new Map([
    ["yes", true],
    ["no", false],
]);
/** What a question needs, said when an answer is not of that kind. */
function needs(question) {
    const kinds = {
        choices: "a list of choices",
        one: "one of its choices",
        count: `a whole number of at least ${String(LEAST_COUNT)}`,
        "yes-no": "yes or no",
        names: "a list of names, each once, in lower-case words joined by hyphens, such as checks,work-state",
        commands: "a list of commands, each once, as their first words, such as kubectl apply,terraform destroy",
        switches: "a list of the choices to turn off, or nothing",
        repository: "one repository as the git host names it, such as owner/name, or none",
    };
    return `"${question.name}" needs ${kinds[question.answer]}.`;
}
/** An answer typed as text, as an option: one choice, a list of choices or names, a whole number, or yes or no. */
export function readAnswer(question, text) {
    const typed = text.trim();
    switch (question.answer) {
        case "one":
            return typed;
        case "choices":
        case "names":
        case "commands":
        case "switches":
        case "repository":
            return listOf(typed);
        case "count":
            if (!/^\d+$/.test(typed)) {
                throw new Error(needs(question));
            }
            return Number(typed);
        case "yes-no": {
            const value = YES_NO.get(typed);
            if (value === undefined) {
                throw new Error(needs(question));
            }
            return value;
        }
    }
}
/**
 * The answer to one question with choices: what was picked and the choices that are always on, in the order of the choices.
 * The same picks give the same answer in whatever order they were typed. Stops on a pick that is not a choice.
 */
function answerTo(question, picked) {
    if (picked.length === 0) {
        throw new Error(`"${question.name}" needs at least one answer.`);
    }
    const choices = question.choices.map((choice) => choice.value);
    for (const value of picked) {
        if (!choices.includes(value)) {
            throw new Error(`"${value}" is not a choice for "${question.name}". The choices are: ${choices.join(", ")}.`);
        }
    }
    const on = new Set([...question.always, ...picked]);
    return choices.filter((value) => on.has(value));
}
/** The switches turned off, each once, in the order of the choices. Stops on one that is not a choice or is always on. */
function offOf(question, off) {
    const choices = question.choices.map((choice) => choice.value);
    for (const value of off) {
        if (!choices.includes(value)) {
            throw new Error(`"${value}" is not a choice for "${question.name}". The choices are: ${choices.join(", ")}.`);
        }
        if (question.always.includes(value)) {
            throw new Error(alwaysOnRefusal(value));
        }
    }
    return choices.filter((value) => off.includes(value));
}
/** The answer to any question. Stops on an answer that is not of the kind the question takes. */
export function answerOf(question, given) {
    switch (question.answer) {
        case "choices":
            if (typeof given !== "object") {
                throw new Error(needs(question));
            }
            return answerTo(question, given);
        case "one": {
            const choices = question.choices.map((choice) => choice.value);
            if (typeof given !== "string" || !choices.includes(given)) {
                throw new Error(`${needs(question)} The choices are: ${choices.join(", ")}.`);
            }
            return given;
        }
        case "count":
            if (!CountAnswer.safeParse(given).success) {
                throw new Error(needs(question));
            }
            return given;
        case "yes-no":
            if (typeof given !== "boolean") {
                throw new Error(needs(question));
            }
            return given;
        case "names":
            if (!NamesAnswer.safeParse(given).success) {
                throw new Error(needs(question));
            }
            return given;
        case "commands":
            if (!CommandsAnswer.safeParse(given).success) {
                throw new Error(needs(question));
            }
            return given;
        case "switches":
            if (typeof given !== "object") {
                throw new Error(needs(question));
            }
            return offOf(question, given);
        case "repository":
            if (!RepositoryAnswer.safeParse(given).success) {
                throw new Error(needs(question));
            }
            return given;
    }
}
/**
 * The full answers: what was given, and the default for the rest.
 * Stops on an answer that is not a choice, and on an answer to a question that does not exist.
 */
export function resolveAnswers(questions, given) {
    const asked = new Set(questions.map((question) => question.name));
    for (const name of Object.keys(given)) {
        if (!asked.has(name)) {
            throw new Error(`There is no setup question "${name}". The questions are: ${[...asked].join(", ")}.`);
        }
    }
    const answers = {};
    for (const question of questions) {
        answers[question.name] = answerOf(question, given[question.name] ?? question.default);
    }
    return fitTo(answers, Answers, "The answers");
}
/** The parts of a stored answer the question no longer offers. Only a question with choices can lose one. */
function noLongerOffered(question, stored) {
    if (question.answer !== "choices" && question.answer !== "one" && question.answer !== "switches") {
        return [];
    }
    const picks = typeof stored === "string" ? [stored] : typeof stored === "object" ? stored : [];
    const locked = question.answer === "switches" ? question.always : [];
    return picks.filter((value) => locked.includes(value) || !question.choices.some((choice) => choice.value === value));
}
/**
 * The stored answers of a project, fitted to the questions of this version. A choice this version no longer has is left
 * out, so that it never stops an update; an answer with nothing left gets the default. An answer given now is not fitted:
 * a wrong one is refused.
 */
export function fitStored(questions, stored) {
    const answers = { ...stored };
    const added = [];
    const gone = [];
    for (const question of questions) {
        const value = stored[question.name];
        if (value === undefined) {
            added.push(question);
            continue;
        }
        const values = noLongerOffered(question, value);
        if (values.length > 0) {
            gone.push({ question, values });
            const left = typeof value === "object" ? value.filter((pick) => !values.includes(pick)) : [];
            answers[question.name] = left.length === 0 ? undefined : left;
        }
    }
    return { answers, added, gone };
}
