import { installedHarness } from "../package.js";
import { updateEverything } from "./update.js";
/**
 * For the harness's developers: the last step of `npm run release`. It runs `harness update` with the version just
 * released: the dashboard and the app on this machine never stay behind this repository (decision-182), and every
 * project on it moves to the new version (TASK-113).
 */
const { releases } = installedHarness({ cliFile: "", nodeFile: "", homeDir: "", sharedDir: "" });
process.stdout.write(`${await updateEverything(releases)}\n`);
