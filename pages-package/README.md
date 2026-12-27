# Clover Harness pages

The dashboard's pages: what the agents of your projects do, what needs you, and how the harness is set up. Three pages, each with one purpose (TASK-86). They are Svelte components, so the harness's own dashboard and any other Svelte app can show them (decision-176).

## Opening the dashboard

`harness dashboard` serves the pages for every project on this computer and opens them in the browser, at <http://127.0.0.1:4747>. On a Mac, `harness app` opens them as an app. Both work in any folder. In this repository:

```sh
npm install
npm run build
sh .harness/harness.sh dashboard
```

The list in the top bar chooses one project or all projects, and every page shows only that. The choice is in the address and is remembered. The keys 1, 2 and 3 open the pages. ⌘K searches tasks, chats, decisions and checks.

## Pages

| Page | Purpose | Content |
| --- | --- | --- |
| Now | What needs you, and what is going on | What needs you, the running work with its steps, quiet chats and finished work behind their counts, and the tasks and commits finished today |
| Tasks | What is left, and what was decided | To do, In progress and Done, then the latest decisions |
| Settings | How each project is set up, and whether it works | Projects with their setup and version, the checks, and for one project its features, more settings, application logs, agent rules and corrections. Notifications and the theme of this computer |

A chat, task, piece of work, check, decision or document opens in a side panel. Back returns to the item before it, and Close shuts the panel. Every count opens what it counts. The drawing the pages were built from is `drawings/three-pages.html`.

## What needs you

Now is the only page that says something needs you. The harness decides it, in `packages/harness/src/needs/needs.ts`, for these pages and for any app that asks with `needs.list`. A row stands there for:

- a chat a check stopped, until its agent goes on
- work whose agent waits for you or ended its turn in the middle of it, and work with no sign of life, until it goes on or is marked
- a check that stopped working
- a question an agent asked, with its recommendation (decision-152). A deferred question moves behind its count
- a task only you can do, with its steps (decision-168)
- a rule an agent proposed from a mistake made twice (decision-145)
- a refusal an agent reported as a mistake of the check (decision-160)

A chat that finished its turn is quiet. It needs nothing from you.

## Chats and work

- **Running work** has a progress bar and the step it is at. Work with nothing to count has a moving bar. A chat stands in the row of the work it named.
- **A chat's panel** has three tabs. Steps shows the work it named, what it started and its tasks. Messages shows each of your messages, opened into the agent's replies, tool calls, check runs and commits. Blocked actions shows what the checks refused, each with the message to the agent.
- **Open** brings the chat forward in the program it runs in: the tab itself in tmux, kitty, WezTerm and for an Orca terminal agent. For an Orca chat it opens the workspace, because Orca has no command to show one chat.
- **More** has the rest: Mark as, Dismiss, Send message, Pause, Stop, Side chat and Copy resume command. An action the program can't take is greyed out, with the reason below. Stop asks first.

## Another app

`GUIDE.md` tells how another Svelte app shows these pages and reads and answers what the harness knows. `app/` is the smallest such app: the harness's own dashboard.

## Working on the pages

`npm run dev --workspace clover-harness-pages` shows them at <http://localhost:5174> as they are changed. Their reads go to a server on port 4747, so start `harness serve` beside it.

- **Data.** The pages reach the harness only through its server's operations. `src/lib/harness/client.ts` has their types from the harness's own code. The server tells what changed, and only that is read again.
- **Folders.** `src/lib/rules/` decides without showing, `src/lib/harness/` reads and changes, and `src/lib/components/` shows, with a folder for each page and kind of piece. `components/ui/` is shadcn-svelte's.
- **Screen text.** Every word is a message in `messages/en.json`, compiled by Paraglide JS, the inlang project's message compiler, into `src/paraglide/`. Keys are flat snake case named for their idea, `common_` for words several screens share, and `_one` and `_many` for counts. One idea keeps one message.
- **Build.** `npm run build` at the top of the repository puts the built pages into `packages/harness/pages/` and the package for other apps, made by `svelte-package`, into `packages/harness/pages-package/`. A release carries both.

## Changes and safety

Who may make a change is decided with the dashboard's sign-in (decision-148). The server takes one only from its own pages and refuses a request from another site. A change of settings or checks needs a dashboard a person started, in a terminal or as the app (decision-96). An error shows its full message with a Copy button and stays open until it is closed.
