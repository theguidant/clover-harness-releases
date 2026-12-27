import * as z from "zod";
import { toldShape } from "./told.js";
/** What every check that reads prose against wording rules is told by its item. */
export const ProseOptions = z.strictObject({
    /** The linter's settings file, relative to the catalog folder. It names the wording rules. */
    rulesFile: z.string().min(1),
    ...toldShape,
});
