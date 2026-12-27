---
name: logging
description: How to build the log of an application, so an agent or a person can see afterwards what the user did and what went wrong. Use when starting an application or a service, when adding a part to one that has no log yet, for the task "Give the application a log that shows what went wrong", and when a fault was reported that the log did not show.
---

# Logging

The user works in the application, notices something wrong and tells you. The log has to show by then what they did, what the application did and why. It only helps when it was written before that.

## Build it once

- **One logger for the whole application**, in one file, from the language's most used library: `logging` in Python, pino for JavaScript and TypeScript. For another language, look up which it is. Every part uses that logger.
- **The level comes from the variable `LOG_LEVEL`**: debug when nothing is set in development, info in production. Nobody changes code to see more.
- **In development it also goes to a file**, `logs/<app>/<date>.log`, one JSON object per line: the time, the level, the part of the application, the message and its values. Put `logs/` in `.gitignore`. In production it goes to standard output only.
- **The browser's log goes to the same place.** Vite and Next.js can hand the browser's log to the server (`server.forwardConsole`, `logging.browserToTerminal`).
- **Nothing clears the log by itself.** The user may come back to a fault after days.

## What to write

| Level | What |
| --- | --- |
| error | Something failed that the user notices. With its cause, and the values that led to it |
| warn | Something is wrong and the application went on |
| info | What happened, in the words of the application: a booking was made, a service started |
| debug | Each request with its result and time, each call to another service, each choice that decides a result |

- A refusal gets a line with its reason. The user calls it a fault, and the code does not.
- Write what differs: the room, the number, the answer. "Failed" alone helps nobody.

## What the user did

A fault starts with something the user pressed, so the screen writes to the log too, at info:

- each page opened, each button or link pressed, each form sent, by its name on the screen
- each request that failed, and each error or refusal shown, with its words

Write it in one place: one listener for presses on the whole page and one on the page changes. Error trackers such as Sentry record the same trail this way. A new button is then in the log without a line of its own.

**Link it to the server.** The screen gives each request an id in the header `X-Request-Id`, and the server puts that id in every line it writes for the request. So a press, its request and what the server did are found together.

An application without screens writes what it was asked in the same way: each command, message or file it was given.

Where the user uses it on a server, the screen sends its lines to that server as well. Write in the README how to read the log there.

## In an application that exists

1. Find what it logs now. Keep its logger when it has one, and bring it to these rules.
2. List its parts on the task: screens, requests, jobs that run by themselves, services it calls. Cover each.
3. Change nothing else about how it works.

## Test the log

A log is good enough when it explains a fault to someone who did not see it. So try it, on test data, never on a client's server:

1. Cause at least three faults the way the user would meet them, such as something refused, a service that does not answer, an error on the screen and a wrong result.
2. Read only the log. Does it show what the user did, what failed and why? You know the answer already, so a sub-agent on a small model, given only the log and the user's complaint, is the better reader.
3. Add what was missing, in the shared place, and try that fault again.
4. Take the faults out. Write on the task which ones you caused and what the log showed.

A wrong colour or a crooked layout shows in no log. Ask for a screenshot of those.

## What never goes in

Passwords, tokens, keys, session ids, card numbers, what a person typed into a field, and anything private. Name the fields to leave out in the logger itself, so a new line cannot forget it. An id is enough to find the person.

## After a fault

When the log did not show the cause, add the line that would have, in the same change as the fix.
