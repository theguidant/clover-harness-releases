---
name: tangent
description: How to open a side chat, a copy of this chat for questions and plans while its agent works on, and what to do in one. Use when the user types /tangent, or says they want to discuss or plan something apart from the work under way.
argument-hint: "[sync | build TASK-12 | end | help]"
---

# Side chat

A side chat is a copy of the main chat. It knows everything up to the copy. The user asks, discusses and plans there, and the agent of the main chat goes on working. It costs nothing until the user writes in it.

Read what the user typed after `/tangent`, run the command and pass its answer on in one line:

| Typed | Command | Result |
|---|---|---|
| nothing | `sh .harness/harness.sh side open` | Opens a side chat of this chat, in a new tab or window |
| `sync` | `sh .harness/harness.sh side sync` | In a side chat: what happened in the main chat since. Run it again while it says more is left, then say in a few lines what changed |
| `build TASK-12` | `sh .harness/harness.sh side build TASK-12` | In a side chat: opens a second agent that builds the task in a folder and on a branch of its own. In Orca it is a new chat, which knows only the task |
| `end` | `sh .harness/harness.sh side end` | In a side chat: makes it an ordinary chat that may change files here |
| `help` | none | Give the user this list, and start nothing |
| anything else | `sh .harness/harness.sh side open` | Opens a side chat. Tell the user to put their question there, since the copy was made after it and knows it |

- `build` without a task: ask which one. Before you open the agent, read the task as someone who has not seen this chat, and write in what is missing: what the user wants and why, what was decided and what was ruled out, the files it touches, and how to tell that it works. The task has to be in a commit first, so commit its file by name when it is not.
- When a program or an agent has a side chat of its own, such as `/side` in Orca, the user can open that too: the harness finds out that it is a copy.
- `/tangent` typed while the agent works waits until its turn ends. To open one at once, the user can press Side chat on the dashboard, or run the command above in a terminal.
- When a command is refused, tell the user what it said. It names the command to run by hand when no tab could be opened.
