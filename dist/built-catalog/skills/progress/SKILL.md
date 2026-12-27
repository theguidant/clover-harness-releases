---
name: progress
description: How to show the steps of your work on the user's task monitor, so they can see how far it is without reading the chat. Use at the start of work that takes several steps or many tool calls, when a script of yours handles many items, and before you wait for the user in the middle of such work. For sub-agents too.
---

# Progress

The user has a page with all running work: every chat, sub-agent and background command, each with a bar. Sub-agents and background commands appear there by themselves. How far your own work is, only you can say, by naming its steps.

You never give a percentage. The harness works it out: each step counts the same, and a step with steps of its own counts for the part of them that is done.

## Name the steps

Before you start, when the work has three or more steps the user would recognise:

```
sh .harness/harness.sh progress start "Build the sign-in page" --task TASK-12 --step "Screens" --step "Server" --step "Tests"
```

It prints an id, such as `w-1a2b3c4d`. The first step is running from then on. Leave out `--task` when there is no task.

Short work needs none of this: a question, one small fix, a single command.

### Choose steps the user would name
A step is a part of the result. Because the user reads the list to learn what they will have, and when.

- Not: "Read files", "Edit files", "Run commands".
- But: "Screens", "Server", "Tests", "Documents".

### Make the steps about the same size
Three to eight is usual. Because each counts the same: five quick steps and one that takes an hour show 83% with an hour to go. Split the long one:

```
sh .harness/harness.sh progress add <id> "Accounts" --within 2
sh .harness/harness.sh progress add <id> "Sessions" --within 2
```

### Include the checks and the documents
The last steps are often testing, updating documents and the commit. Because a bar at 100% while you still work for twenty minutes tells the user something false.

## Keep them true

| When | Command |
|---|---|
| A step is done. The next one starts by itself. | `progress step <id> 2` |
| You do a step out of order | `progress step <id> 4 --as running` |
| A step failed, or is not needed after all | `progress step <id> 3 --as failed`, or `--as cancelled` |
| More work turns up | `progress add <id> "Move the old data"` |
| A step handles many items | `progress count <id> 120 800 --unit files --step 2` |
| You need the user's answer to go on | `progress wait <id> "May the old table go?"`, then ask |
| The work is over | `progress finish <id> --note "Sign-in works, 12 tests added."` |

Each starts with `sh .harness/harness.sh`. With the harness's own tools, the same commands are `progress_start`, `progress_step` and so on.

- **Report when it happens.** Mark a step in the same call as the last command of that step, joined with `&&`. Because five steps marked at the end show the user nothing while you work, and a call of its own for each costs time.
- **A step is done when its result is there.** Tests that fail are not a finished step.
- **Finish what you started.** Before you end your turn, finish work that is over, or say with `progress wait` what it waits for. Because the user sees work you left open as still going on, and has to clear it up themselves.
- **When the plan changes, change the steps.** Add or cancel some. Do not start a second piece of work for the same thing.

## Work inside a step

What you start while a step is running stands under that step by itself: a sub-agent, a background command, a check, or work with steps of its own. The step then counts for the share of it that is done. So mark the step you are on before you start its work, because the link is made at the start.

Work that is no part of the running step is started with `progress start "..." --apart`.

The user can mark your work and its steps too, and take work off the page. You are told of what they marked with their next message: go by that. Run `progress dismiss <id>` only when they ask you to.

## Long commands

Run a long command in the background, so it gets its own line. A bar and the time left appear when its output says how far it is: `412/800`, `412 of 800 files` or `45%`.

A script you write that handles many items prints that itself, also when your own try is short and the user runs the long one. Because a script that is silent for an hour looks the same as one that hangs:

```
print(f"{done} of {total} files", flush=True)
```

## As a sub-agent

The same commands work, and your steps appear under your own line. Name them when your job has several parts. A lookup of a few calls needs none.
