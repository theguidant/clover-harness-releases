import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import * as z from "zod";
import { messageOf, Unusable } from "../errors.js";
export function sha256(text) {
    return createHash("sha256").update(text).digest("hex");
}
export function toJsonText(value) {
    return `${JSON.stringify(value, null, 2)}\n`;
}
/** Writes a file and the folders above it. */
export function writeText(path, text) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
}
export function writeJson(path, value) {
    writeText(path, toJsonText(value));
}
/** A file's bytes. When the system will not open the file, that is told as unusable data, under the file's name. */
export function readBytes(path, name) {
    try {
        return readFileSync(path);
    }
    catch (error) {
        if (error instanceof Error && "code" in error && typeof error.code === "string") {
            throw new Unusable(name, `cannot be opened (${error.code})`, { cause: error });
        }
        throw error;
    }
}
function readText(path, name) {
    return readBytes(path, name).toString("utf8");
}
/** A file's text, or nothing when the file is not there. An error names the file as the user knows it. */
export function readTextIfThere(path, name = path) {
    return existsSync(path) ? readText(path, name) : undefined;
}
/** Checks data against a contract. The error names where the data came from. */
export function fitTo(data, schema, source) {
    const result = schema.safeParse(data);
    if (!result.success) {
        throw new Unusable(source, `does not fit its contract:\n${z.prettifyError(result.error)}`);
    }
    return result.data;
}
export function parseJson(text, schema, source) {
    let data;
    try {
        data = JSON.parse(text);
    }
    catch (error) {
        throw new Unusable(source, `is not JSON: ${messageOf(error)}`, { cause: error });
    }
    return fitTo(data, schema, source);
}
export function readJson(path, schema, name = path) {
    return parseJson(readText(path, name), schema, name);
}
