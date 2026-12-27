import { parse } from "yaml";
import { messageOf, Unusable } from "../errors.js";
import { fitTo } from "./json.js";
/** Reads a YAML text and checks it against a contract. The error names where the text came from. */
export function parseYaml(text, schema, source) {
    let data;
    try {
        data = parse(text);
    }
    catch (error) {
        throw new Unusable(source, `is not YAML: ${messageOf(error)}`, { cause: error });
    }
    return fitTo(data, schema, source);
}
