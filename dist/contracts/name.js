import * as z from "zod";
/** The name of anything in the catalog or the registries: lower-case words joined by hyphens. */
export const Name = z.string().regex(/^[a-z][a-z0-9-]*$/);
