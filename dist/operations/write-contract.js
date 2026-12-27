import { minifyContractRouter } from "@orpc/contract";
import { writeJson } from "../files/json.js";
import { operations } from "./operations.js";
/**
 * Writes the method and address of every operation into the given file, for programs that call them over HTTP, such as
 * the dashboard's pages. Its types are in `operations.d.ts`, so a caller takes no code of the harness. Run by the build.
 */
const [, , outFile] = process.argv;
if (outFile === undefined) {
    throw new Error("Give the file to write the operations into.");
}
writeJson(outFile, minifyContractRouter(operations));
