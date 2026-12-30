# Clover Harness in another app

For the developer or agent of an app that shows the harness as one of its parts. The harness works alone and knows nothing of the app. The app installs one fixed version of it, shows its pages, and asks its server for the rest.

| Part | Owner |
| --- | --- |
| The records of each project, the rules on them, the checks | Harness |
| What needs the user in a project | Harness |
| The pages Now, Tasks and Settings | Harness |
| Where the pages stand, their colours and fonts, the app's own navigation | App |
| The app's list of everything that needs the user, with the harness's items in it | App |
| Its own chats, and whatever reaches the phone | App |

## Installation

A release carries the harness as a program and its pages as a package, compiled to JavaScript with its types. Take both from the same tag:

```json
"clover-harness": "git+https://github.com/theguidant/clover-harness-releases.git#release/v<version>",
"clover-harness-pages": "git+https://github.com/theguidant/clover-harness-releases.git#release/v<version>&path:/pages-package"
```

- `&path:` is pnpm's. The releases repository is public, so the install needs no GitHub sign-in.
- The first install fetches the version from GitHub and can take some minutes. pnpm keeps it.
- To move to a newer version, change both tags together.

## Server

One server answers for every project on the computer, at `http://127.0.0.1:4747`.

1. Ask `GET http://127.0.0.1:4747/openapi.json`. When `info.title` is `Clover Harness`, one runs already, started from a terminal, by the harness's own app or by yours. Use it and leave it running.
2. When nothing answers, start the installed one: `node node_modules/clover-harness/dist/cli.js dashboard --open false --by user`. Start it with the user's whole PATH, because it runs git and the agents' own programs. Stop it when your app stops.

Start `dashboard` here, because `serve` has no pages, and the harness's own app can't use it.

The server listens on this computer only. It refuses a call from a browser page of any other origin, so your page can't call it directly. Your own server passes the calls on, under a path of its own. In SvelteKit, as `src/routes/harness/api/[...path]/+server.ts`:

```ts
import type { RequestHandler } from "./$types";

const HARNESS = "http://127.0.0.1:4747";

const pass: RequestHandler = async ({ params, url, request }) => {
  const answer = await fetch(`${HARNESS}/api/${params.path}${url.search}`, {
    method: request.method,
    headers: { "content-type": request.headers.get("content-type") ?? "application/json", accept: request.headers.get("accept") ?? "*/*" },
    body: request.method === "GET" ? undefined : await request.text(),
    signal: request.signal,
  });
  return new Response(answer.body, { status: answer.status, headers: { "content-type": answer.headers.get("content-type") ?? "application/json" } });
};

export const GET = pass;
export const POST = pass;
```

- Use the global `fetch`. The `fetch` SvelteKit hands to the event adds an `Origin` header, and the harness then refuses the call.
- Hand on the answer as a stream. `changes.watch` never ends.
- Put your app's sign-in in front of this route. The harness has none, so whoever reaches the route can read every project and answer for the user.

## Pages

```svelte
<script lang="ts">
  import { page } from "$app/state";
  import { HarnessPages, type Place } from "clover-harness-pages";

  let place = $state.raw<Place>({ page: "now", project: "all" });
</script>

<HarnessPages server={`${page.url.origin}/harness`} {place} onplace={(to) => (place = to)} />
```

| Property | Meaning |
| --- | --- |
| `server` | The address of the harness's server, or of your route to it, without `/api` |
| `place` | The page (`now`, `tasks` or `settings`) and the project: its folder, or `all` |
| `onplace` | Called when the user goes to another page or project. Keep the place, for example in your address |
| `fetch` | Optional. How each call reaches the server, the stream of changes too, for an app whose requests cross a native side of its own. Takes a `Request` and gives a `Response`. The global `fetch` when not given |
| `shortcuts` | Optional. Whether the pages' keyboard shortcuts are on: Ctrl K or ⌘K for their search, and a page's number. On when not given. Turn them off when your app has shortcuts of its own; the Search button then shows no key |
| `refreshMs` | Optional. How often what changes by time alone is read again, the projects too, in milliseconds. 15000 when not given |
| `reconnectMs` | Optional. How long to wait before a server that is gone is asked again, in milliseconds. 3000 when not given |
| `onreconnect` | Called when the server answers again after it was gone. It can be another version by then |
| `brand` | A snippet for the start of the top bar |
| `appSettings` | A snippet with rows your app adds under This computer, each a `SettingsRow` |

The pages fill the box you give them, at least its height, and bring no `<main>` of their own: put them inside yours. Their own animations and classes start with `harness-`.

The app brings:

- **Tailwind 4** with `tw-animate-css` and shadcn-svelte's styles, then `@import "clover-harness-pages/pages.css"`.
- **Its design tokens**, those of shadcn-svelte. Beside them `--rule` for thin lines, and the signal colours `--sig-run` (runs), `--sig-wait` (waits for a person), `--sig-stop` (stopped), `--sig-idle` and `--sig-done`, each with a soft one such as `--sig-run-soft`.
- **A `Toaster`** of svelte-sonner.

## What needs the user

`needs.list` gives what waits for the user in one project, what stops an agent first. The harness's own page Now shows the same list.

```
GET /api/needs/list?project=/path/of/the/project
[{ "kind": "question", "id": "decision-12", "title": "Keep the old format?", "text": "Yes, for one release.", "session": null, "agent": null, "since": "2026-12-28T10:00:00Z", "answers": [{ "label": "Yes", "operation": "decisions.accept", "id": "decision", "text": "note", "textNeeded": false, "fixed": {} }, ...] }]
```

- `session` is the agent's own id of the chat it came up in, and `agent` names that agent, such as `claude-code`. Both are `null` when no chat is known.
- `since` is when it started waiting. It is `null` where the harness keeps no time, as for a check.
- `answers` says how to answer it, one entry per choice the user can make, in the order the pages show them: the `label`, the word on its button as the pages show it, such as `Yes` or `Mark done`; the `operation`; the input field `id` that takes the item's id, the field `text` that takes the user's words (`null` when none) and whether they are needed (`textNeeded`), and `fixed` fields this choice always sends, such as `by: "user"`. Call the operation with `project`, those fields and `fixed`. It is empty where the item goes when its agent goes on. A later version can add kinds, each with its `answers`, so read them from the item and keep no table of your own.

| Kind | Meaning | How its operations are called |
| --- | --- | --- |
| `blocked` | A check stopped this chat | None. It goes when the agent goes on |
| `work` | Work waits for the user, or its agent stopped in the middle of it | `progress.finish` with `by: "user"` and `as: "done"`, `"failed"` or `"cancelled"`, or nothing when the agent goes on |
| `check` | A check stopped working | None. The page Settings shows why |
| `question` | A decision to take. `text` is the recommended answer | `decisions.accept`, `decisions.reject` or `decisions.defer`, with an optional `note` |
| `task-question` | A question on a task. `title` is the task and `text` the question | `tasks.answer`, with the `id` as `question` and the user's words as `answer` |
| `user-task` | A task only the user can do | `tasks.done`, with an optional `note` |
| `rule` | A rule an agent proposed | `rules.accept` with `for: "project"` or `for: "every-project"`, or `rules.reject` |
| `report` | A refusal an agent called wrong. `text` is its reason | `checks.settle` with `as: "wrong"` or `as: "right"` |
| `checks-change` | A change an agent made to the checks file. `title` names each check and how it changed, `text` is the agent's reason; `checks.change` gives each changed field | `checks.accept` or `checks.reject` with `change`. Accept works only for a person |

`projects.list` gives the projects; ask only for those with `present: true`. To open an item from your own list, show the pages with `place` set to `now` and that project. The item stands at the top with its buttons.

Send an answer only when the user gave it. An operation notes it as the user's own.

## Changes

`changes.watch` is a stream of server-sent events. Each names the project that changed and its parts: `activity`, `checks`, `setup`, `work` or `commits`. Read `needs.list` again on any part but `commits`. Listen again when the stream breaks, and when a project was added.

## Every operation

- `/openapi.json` on the server lists all of them, with what each takes and gives.
- From TypeScript: `Operations` from `clover-harness/operations` has the types, and `clover-harness/contract.json` is the contract for oRPC's `OpenAPILink`.
- `clover-harness/needs` has the rule behind `needs.list`, for a screen that has read the records already.
- `node node_modules/clover-harness/dist/cli.js mcp` offers the same operations to an agent as MCP tools.

## Limits

- **Settings.** A server the user started, from the harness's app, a terminal or yours with `--by user`, takes a change of settings or checks that your server passes on as the user's. One an agent started refuses it. The harness does not yet check who is calling, so send such a change only when the user made it.
- **Versions.** The server reads every project. A change in a project set up with another version is made by that version, which the server starts for it.
- **Notifications.** The harness sends its own on the computer, for every project on it. When your app sends them, turn the harness's off with `notifications.set` and back on when your app stops. `notifications.news` gives, per project, what a notification tells of: work that waits for the user, failed or stalled lately. Its `key` stays the same for the same news, so tell each key once. Its `item` is the id of the work or chat it is about, the one `progress.show` takes, so a news line can open that item.
- **Who started the server.** `/openapi.json` names it in `info["x-started-by"]`: `user` or `agent`.
- **Versions of the pages.** The pages promise nothing across versions. `info.version` in `/openapi.json` is the server's version, and the pages package carries its release's version in its `package.json`. When they differ, move your pin. A running harness moves itself to a newer version found on the computer, and `onreconnect` tells you when.
