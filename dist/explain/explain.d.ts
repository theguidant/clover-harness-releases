import type { Catalog } from "../catalog/catalog.js";
/** For each item that is on: the layer that switched it on, when it runs and why it exists. */
export declare function explain(projectDir: string, catalog: Catalog): string[];
