---
name: away
description: How to work alone while the user is away from the machine, on what does not need them. Use when the user types /away, or says they are leaving and want the work to go on. Takes modes (tasks, review, test, prepare, or all), a time such as 8h, the word safe, and instructions in the user's own words.
argument-hint: "[tasks|review|test|prepare|all] [8h] [safe] [your own words] | help"
---

# Away

The user is leaving. Until they are back you work alone: finish what does not need them, test the application, and keep every choice that is theirs for their return. A check of the harness sends you on when you stop with work left, and refuses question boxes and pushes.

## 1. Start

Read what the user typed after `/away`:

| Type | Result |
|---|---|
| nothing | Asks 2 to 4 questions, then does `tasks` and `test`, up to 4 hours |
| `tasks` | Finishes the tasks that do not need you |
| `review` | Checks the changes made while you were away, and fixes clear faults |
| `test` | Uses the application as a person would, and fixes clear faults |
| `prepare` | Researches and plans the tasks that wait for you |
| `all` | All four, in that order |
| `8h`, `90m` | How long at most |
| `safe` | No questions, the safe answer to each |
| `help` | Shows this list and starts nothing |
| anything else | Your own instructions, such as "you may push" |

On `help`, give the user this list as it stands, with the line `They combine: /away safe all 8h leave the login page alone`. Start nothing.

Otherwise turn what they typed into options: a `--mode` for each mode, `--hours` in hours (`90m` is 1.5), `--safe`, their own words as typed in `--words "..."`, and `--push` only when those words allow a push.

Start at once, with the safe answers:

```
sh .harness/harness.sh away start --mode tasks --mode test --hours 4
```

Then, unless they typed `safe`, ask. Look at the open tasks and the project, change nothing yet, write two to four questions as your whole reply and end your turn. The check sends you on at once, with the safe answers. Because questions written between two commands get lost, and a question box would hold you until the morning.

- Ask only what changes tonight's work, from what the project is at: its open tasks, its unpushed commits, its build server, where its application runs.
- When nothing needs asking, ask whether you may push and which open task comes first.
- Give each question the safe answer you go by until they say otherwise.
- Not: "Any preferences while you are away?"
- But: "1. May I push to the test app after each task? The build server checks it. Until you say so: no. 2. TASK-14 changes the import. Start on it? Until you say so: I leave it for you."

When an answer comes, take it in and go on. A yes to pushing is `away start` again with `--push` and the same modes and time.

Name one step for each mode on the task monitor (`progress start`), so the user can look in from the dashboard.

## 2. What is safe

Safe is work on a task the user already decided on, whose result git can undo. The user's words can widen that or narrow it.

Only when their words name it: push, publish or release.

Never, whatever their words were: delete or change real data, touch a client's server, spend money, send messages to people, give anyone access. Write down the command and leave it for them.

- **A choice you can undo:** take the one you would recommend, record it as a question with `decision create`, and go on.
- **A choice you cannot undo:** hold the task, `away hold TASK-14 "Which date format do the old files use?"`, and take the next.
- **A refusal by a check:** it stands. Do the work another way that is right, or hold the task. Never go around it.
- **Something is broken that you need**, such as a login or a tool: try what is safe to try, then hold the task and say what would fix it.
- **In a project at high risk** the rules for that still hold: no plan accepted means the task is held, and nothing joins the main branch without the user's yes.

## 3. The modes

They run in this order. Each ends with `away next "<what came of it>"`.

### tasks
Finish every open task that needs nothing from the user, one at a time, each with its checks, its tests, its documents and a commit. Try each change in the running application before the next task. Hold the tasks that need them. Do not invent work: a list with nothing left on it is done.

### review
Start a fresh sub-agent to read everything changed since the user left, against the task it was for and the rules on code. Because you praise your own work. Check each finding yourself. Fix the clear faults, with a test. Record as a question what is a matter of taste.

### test
Use the whole application as a person would, from its entrance to its results. The tests of the code do not count as this.

1. Find out how to start it: the README, a skill for running it, or your agent's own command for that. Use test data and a copy of the database, never the real one. When it cannot run without real data, hold that part.
2. List what a user can do in it, and what connects to what. That list is the plan. Add it as steps on the task monitor.
3. Start a fresh sub-agent for each part, with the means that fit: a browser for a website, a simulator for a phone app, real requests for an API, the terminal for a command line. Its brief: what to do, what should come of it, and to look for what does not fit: errors in the console or the log, wrong numbers, two screens that differ on the same fact, an empty or slow screen, a small window, wrong input, going back, doing it twice.
4. Do again yourself what it reports. A fault you cannot bring back is noted, and not fixed.
5. A clear fault: fix it, with a test that fails without the fix, and try that part again. A fault that needs a choice, or a large change: make a task with the steps that show it.
6. Run the project's own end-to-end tests at the end.

### prepare
For each held task: do the research, write the plan into the task, and record the question with your recommendation, so that a yes is enough to start. Change no code.

## 4. Stopping

- To wait for something in the background, such as a long test run or a sub-agent: `away wait "<what>"`, then end your turn. Its end starts you again. A server that keeps running is nothing to wait for.
- When the time is up, bring the change you are at to a state that works, commit it, and stop.
- When the user writes, they are back, unless they only answer a question or add an instruction.

`away end` ends it and prints the facts. Then write the report. The user reads it first thing, so the fewest words that say it all:

1. **Done:** each task in one line, with what proves it.
2. **To confirm:** each choice you took for them, what you chose, and that a no can be undone.
3. **Held:** each task and the one thing it needs from them.
4. **Found in testing:** what you fixed, and what became a task.
5. **Not reached:** what the time did not allow.

End with the one question whose answer frees the most work.
