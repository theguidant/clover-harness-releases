import { miseSource, usersMise } from "./mise.js";
/**
 * For the harness's developers: brings the tools to their pinned state in the shared folder, as setup does,
 * so the tests can run the real ones. Needs the network the first time. Run it as `npm run tools`.
 */
miseSource(usersMise()).bringToState();
