---
name: interface
description: Use when writing or changing any text a person sees in an app's interface - buttons, headings, labels, help text, empty states, results, errors, confirmations, status words. The rules against language tics in screen text - narration, made-up verbs, filler, internals, sentence headings, things that "say" or "ask". Not for documents and reports.
---

# Interface writing

Rules for the text on app screens. They were first set for one of the company's apps after its whole
wording was found machine-like:
things that "say" and "ask", odd verbs, clauses squeezed together. They apply to every app.

The goal: screen text reads like any well-made web app (Linear, Vercel, GitHub, Stripe). People already
know the standard words; use them, plainly. When a string sounds like a narrator describing the app, or
like a translation of internal code, rewrite it.

Documents and reports follow other rules. Screen text wants the same standard words every time, never varied phrasing.

## How to use this skill

1. Before writing a string, decide its kind (button, heading, help, result, and so on) and follow
   that kind's pattern under **Patterns by kind**.
2. Write it, then check it against **The tics** below.
3. Before finishing, run **Self-check** over every string you added or changed.

Before the first change to a screen in a session, find the project's design system: a `components.json`, a
component library among its dependencies, or a folder of shared components. Build with it. When the project has
none, ask the user to choose one before you build, offering two or three that fit its framework, with the one
you recommend first.

## The tics

Each tic below appeared in shipped strings. Recognise it, then apply the fix.

### 1. Things that talk

Servers, logs, settings, accounts, rules, platforms and the app never "say", "ask", "tell", "report",
"know", "beat", "hold" or "find". The app talks to the person; things just have values.

| Tic | Fix |
| --- | --- |
| The server log says why. | Check the server logs. |
| Asks for a two-factor code | Requires a two-factor code |
| Two-factor sign-in goes with a password. | Two-factor sign-in requires a password. |
| Turning one off applies to everything this account reports. | Turning one off applies to all of this account's resources. |
| what it says | its message |
| where it holds now | where it's active |

Platforms are the one exception: a platform's error can be quoted as it came ("The platform returned:
Access denied").

### 2. Process narration

Say the state the person sees, not the request behind it.

| Tic | Fix |
| --- | --- |
| Sync asked for; it shows here as it runs. | Syncing… |
| Requested. / Queued. (for something the person just did) | Syncing… / Sending… / Saved. |
| Transfer run. | Transfer complete. |
| It shows here when it's done. | (cut: the screen updates on its own) |

### 3. Made-up or odd verbs

Use the standard verb. A coined phrase makes the reader stop and translate.

| Tic | Standard |
| --- | --- |
| by hand, picked | Manual, Selected |
| made | Created |
| goes, is gone | Removed, Deleted |
| given up | Cancelled |
| held back | Skipped |
| seated | Added |
| kept apart | Separate |
| let back in | Include again |
| settled, raised (findings) | Resolved, Opened |
| given to | Assigned to |
| taken away | Removed |

### 4. Source instead of value

Show the value itself. Only name where a value comes from when the person has to change it there.

| Tic | Fix |
| --- | --- |
| Kept as long as Settings says. | Kept for 30 days. |
| Uses the organization's schedule. | Every 6 hours (organization default) |
| As the platform reports it. | (cut, or show the value) |

When the person needs to change it elsewhere, say so: "Change this in Settings."

### 5. Filler

Cut words that change nothing. Test: delete the word; if the meaning is the same, leave it out.

Common filler: "on its own", "as it is", "here" (when the person is already looking at it), "its
own", "of its own", "at once", "as such", "now" (when nothing changed), "just", "simply", "actually".

"Once" is filler when it means "after"; it stays when it means "one time" ("This link can be used
once").

| Tic | Fix |
| --- | --- |
| A rule of your own | A custom rule |
| Make it a resource of its own, kept apart from this one | Split into a separate resource |
| Shown here as it is. | (cut) |

### 6. Squeezed clauses

Help text is one or two normal sentences, the way you'd explain it to a colleague.

- No chains of colons or semicolons: "One rule: what it checks at each level, which resources, its
  message, and where it holds now." becomes "A rule's levels, the resources it checks, its message and
  its open findings."
- No "it", "one" or "they" without a clear noun right before it.
- No list squeezed into a sentence with colons. Write a sentence, or show the list as UI.
- Articles stay in: "Add a password first", never "Add password first" in help text. Buttons and labels
  may drop them ("Add route").

### 7. Internals leaking

The person doesn't know, and shouldn't need to know, how the app works inside. Keep these words off
normal screens: worker, pass, job, queue, partition, store, catalog, resolution, engine, feature id,
dry run, outside steps, provider, adapter, connector, schema, payload, row, key (except API keys).

| Tic | Fix |
| --- | --- |
| The rules pass judges it next time. | Checked on the next sync. |
| Developer mode held the outside steps back. | Skipped (dry run). (developer screens only) |
| The store broke a rule. | Something went wrong. Try again, or check the server logs. |

"Worker" may appear where the person runs the app and must act on it ("The worker isn't running"),
and only there. Developer screens may say "dry run".

### 8. Sentence headings

Headings, tabs, column headers and field labels are nouns or short noun phrases.

| Tic | Fix |
| --- | --- |
| Where the organization's alerts go | Alert routing |
| What {name} shows | Visible items |
| On no team | No teams |
| Why it failed | Error |
| Sends to | Destination (or "To") |

### 9. Narrator sentences in descriptions

Section descriptions say what the section is for, in the person's terms. They don't tour the app.

| Tic | Fix |
| --- | --- |
| Where this organization's alerts go, including server alerts such as a failed backup or a stopped worker. | Send alerts to your channels. Server alerts include failed backups and a stopped worker. |
| One group: its members as far as you see them, the groups it holds and what it leaves out. | (a page needs no sentence explaining what a page is) |

### 10. Emphatic "never" and "nothing"

Help text that states rules as absolutes ("never reaches prod", "nothing changes") sounds like a
contract. Say the fact plainly. Keep "never" only where it is the plain truth and the person needs it
("Never used", "Expires: Never").

| Tic | Fix |
| --- | --- |
| They only exist on a developer's machine and never reach prod. | These settings only apply on this machine. |
| A token never gets more permissions than its member. | A token can't have more permissions than its member. |

### 11. Possessive pile-ups

"The organization's own project's resources" reads like generated text. Use one possessive at most and
prefer "your": "your resources", "this project's resources".

### 12. Over-explaining the obvious

Don't explain what a button does when its label says it, and don't explain that a list is a list. Help
text earns its place by answering a question the person would actually have: what happens next, what it
costs, what can't be undone.

## Patterns by kind

| Kind | Pattern | Examples |
| --- | --- | --- |
| Button | Verb + noun, sentence case | Add route, Save condition, Delete group, Send test |
| Primary button in a form | The action, not "Submit" or "OK" | Create group, Save route |
| Heading, tab, column, label | Noun | Alert routing, Members, Last run |
| Help text | 1-2 plain sentences, answers a real question | Alerts this route sends. Choose by severity, source, rule or resource. |
| Placeholder | An example, not an instruction | ops@example.com |
| Empty state | Title: "No {things}" or "No {things} yet". Text: what to do next | No routes yet. Add a route to send alerts to a channel. |
| Result (toast) | Short, past tense, full stop | Saved. Route deleted. 3 checks completed. |
| In progress | Present participle + ellipsis character | Syncing… Sending… |
| Error | What failed + what to do | Couldn't load the preview. Try again. |
| Platform error | Quote it as it came | The platform returned: Access denied |
| Validation | What's wrong with the field, as a statement | Enter a valid email address. Choose at least one channel. |
| Confirmation title | The question | Delete route? Delete "Web"? |
| Confirmation text | The consequence, one sentence | This can't be undone. Alerts stop going to this channel. |
| Confirmation button | The verb again | Delete |
| Status word | The standard state | Running, Stopped, Failed, Paused, Syncing, Passed |
| Disabled reason | Why, and what unlocks it | Requires a password. Needs the Actions: write permission. |
| Count | Digits, correct plural | 1 route, 3 routes |

## Standard words

Use these, consistently, everywhere:

Create, Add, Edit, Rename, Delete, Remove, Cancel, Save, Saved, Close, Retry, Try again, Copy, Copied,
Upload, Uploading, Download, Sync, Syncing, Synced, Run, Running, Pause, Paused, Resume, Enable,
Disable, Enabled, Disabled, Manual, Automatic, Failed, Passed, Not found, Skipped, Include, Exclude,
Select, Selected, Search, Filter, Sign in, Sign out, Settings, Details.

Don't swap a standard word for a "warmer" one ("Let's get started", "Oops!"), and don't use
exclamation marks.

## Mechanics

- **Case.** Sentence case everywhere: "Add route", "Alert routing". Product and platform names keep
  their case.
- **Voice.** Address the person as "you" when needed, and use active voice: "You'll only see this
  token once."
- **Contractions.** Contractions are fine and read naturally: can't, won't, isn't, you'll.
- **Punctuation.**
  - Full stops on sentences and toasts, none on buttons, headings and labels.
  - Use the real ellipsis character (…) for work in progress.
  - Quote names a person typed: Delete "Web"?
  - No em dashes or en dashes; split the sentence instead.
- **Numbers.** Use digits ("3 routes", "30 days") and units with a space ("512 MB").
- **One idea, one message.** Every string lives in the message catalog (Paraglide/i18n) under a key
  named for its idea. Reuse a message for the same idea, and never create two keys with the same words
  for the same idea.
- **Never splice or lowercase translated words** to build sentences. Use parameters
  (`{name}`, `{count}`).
- **Developer screens** stay plain too: "Skipped (dry run)" is fine, "held back the outside steps" is
  not.

## Self-check

Before finishing, read every string you added or changed and ask:

1. Would Linear or GitHub show this exact sentence? If not, what would they say?
2. Does anything other than the person or the app "say", "ask", "tell", "report", "know", "hold" or
   "find"?
3. Does a verb exist only in this app (by hand, given up, seated, held back)?
4. Does it name where a value comes from instead of showing the value?
5. Can a word go without changing the meaning?
6. Is any heading, tab or label a sentence?
7. Is there a colon or semicolon chain, or an "it" without its noun?
8. Does any internal word leak (worker, pass, store, resolution, provider, dry run)?

To scan a message catalog for the common tics:

```bash
grep -nEi '\b(says|said|asks|tells|reports|knows|beats)\b|by hand|given up|held back|seated|kept apart|on its own|as it is|of its own|at once|\bpass\b|resolution|dry run|outside steps' messages/en.json
```

Every hit is a string to rewrite, or one to keep only for a stated reason (a platform's quoted error,
"once" meaning one time, a developer screen).
