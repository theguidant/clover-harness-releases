/**
 * Makes sure a skill is read before the work it is about: the action its options name is refused until the agent
 * that is about to act has loaded the skill in this session. Each agent loads it for itself, because a sub-agent
 * does not get what its main agent loaded. Loading a skill does not prove it was followed.
 */
export declare const requiredSkill: import("./check.js").Check;
