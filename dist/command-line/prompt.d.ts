import type { AskedQuestion } from "../contracts/question.js";
import { type AskedAnswer } from "../questions/questions.js";
/** Shows a prompt in the terminal and gives back the line the person typed. */
export type ReadLine = (prompt: string) => Promise<string>;
/** Asks one setup question in a terminal. Enter alone keeps the current answer. */
export declare function askInTerminal(question: AskedQuestion, current: AskedAnswer, readLine: ReadLine): Promise<AskedAnswer>;
