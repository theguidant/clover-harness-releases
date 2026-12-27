import type { AnsweredQuestion } from "../../harness/types.ts";
import type { Editing } from "../../rules/answers.ts";
type $$ComponentProps = {
    question: AnsweredQuestion;
    value: Editing;
    disabled: boolean;
    onchange: (value: Editing) => void;
};
declare const QuestionField: import("svelte").Component<$$ComponentProps, {}, "">;
type QuestionField = ReturnType<typeof QuestionField>;
export default QuestionField;
