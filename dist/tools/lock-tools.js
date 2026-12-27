import { lockTools, usersMise } from "./mise.js";
/**
 * For the harness's developers: writes `catalog/tools/mise.lock` again after the tool list changed,
 * with the pinned mise in the shared folder. Needs the network. Run it as `npm run lock-tools`.
 */
lockTools(usersMise());
