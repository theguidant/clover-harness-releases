import { mkdirSync } from "node:fs";
import { join } from "node:path";
import * as z from "zod";
import { writeJson } from "../files/json.js";
import { contracts } from "./all.js";
/** Writes one JSON Schema file per contract into the given folder. Run by the build. */
const [, , outDir] = process.argv;
if (outDir === undefined) {
    throw new Error("Give the folder to write the JSON Schema files into.");
}
mkdirSync(outDir, { recursive: true });
for (const [name, schema] of contracts) {
    writeJson(join(outDir, `${name}.schema.json`), z.toJSONSchema(schema));
}
