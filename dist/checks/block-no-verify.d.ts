import { type RunProgram } from "../tools/run.js";
import type { CommandJudge } from "./command-judge.js";
/**
 * block-no-verify reads the command as an agent's hook hands it a shell tool's call, in the form it reads for every agent.
 * It refuses `--no-verify`, another hooks folder, aliases and shells that hide them, and a command it cannot read.
 * It is a Node program, so it is run on the Node that runs the harness.
 */
export declare function blockNoVerify(run?: RunProgram, env?: NodeJS.ProcessEnv, nodeFile?: string): CommandJudge;
