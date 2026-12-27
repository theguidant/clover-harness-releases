---
name: sub-agents
description: How to decide whether to start a sub-agent, which model to give it, what its brief must say and what to do with its report. Use before starting any sub-agent, whatever the job (a lookup, research, a review, a build). Each rule has its reason and a pair from a real failure.
---

# Sub-agents

A sub-agent is a second agent you start for one job. It has its own conversation, and only its last message comes back to you.

It is not free help. It starts with tens of thousands of tokens before it does anything, and every step sends its whole conversation again. A system of agents uses about fifteen times the tokens of a chat (Anthropic's own measure). The person you work for pays for all of it from one shared limit.

Form of every rule: what to do, because why, then a pair. "Not" is something that really happened. "But" is the repair.

## What the gate refuses whatever you do

The harness refuses these before they happen, so do not try them: a start that names no model or a model the project does not allow; a sub-agent that starts another agent; a sub-agent that is handed the whole conversation, unless the project allows it; and any step of a sub-agent past its step limit. At the limit it is told to write up what it found.

Everything below is yours to judge.

## 1. Whether to start one

### First ask whether a few direct calls do the job
If you know where the answer is, go and read it yourself. Because a lookup done by an agent costs the agent's whole start and every step after it.

- Not: five agents to look up how one tool is installed, 60 to 85 steps each, 41 million tokens in one round.
- But: read the tool's install page and its release list yourself, four calls.

### Use one when the work stands alone and you need only its conclusion
Good jobs for a sub-agent: wide reading, a search across many files, a review by fresh eyes, a build from a finished plan. Keep the work in your own conversation when it needs back-and-forth with the user, or when the next step needs everything this step learned. Because only the last message comes back, and what the agent learned on the way is lost to you.

- Not: an agent designs a change, and you then build it from its one-page summary, missing what it saw in the code.
- But: you design and write the plan into the task; an agent builds from that plan.

### A question from the user is never a reason to start one
Answer the question. Start work when the user tells you to. Because starting spends their limit and changes their files on your reading of a question.

- Not: the user asks "what do you propose another agent works on now?" and two agents are started before the answer is written.
- But: "I propose the checks after an edit, in a second tab. Should I start it?"

## 2. Which model

### Name the cheapest model that can do the job
Go by the size of the job, not by what it is called. Reading a few files or pages and saying what is in them goes to the small model, also when the job is called research or a review. Weighing sources against each other, reviewing code for faults and a build go to the middle one. The most costly model only when the user asks for it. Because an agent started with no model named takes yours, and yours is usually the most costly. And because every sub-agent pays its whole start again at its model's price.

- Not: five research agents started with no model named. All ran on the session's most costly model.
- But: the page lookup and the reading of three small files on the small model, the comparison and the build on the middle one, each named in the call.

## 3. The brief

### One narrow question per agent
Split a wide subject yourself, into separate briefs. Because a wide brief makes an agent wander, and a vague one makes two agents do the same work.

- Not: "research how tools can be installed." The agent split itself into three more agents.
- But: three briefs: "list every way tool X is published", "try these four install routes by hand in this folder", "what does tool Y's lock file record".

### A brief has five parts
The goal. What is already known or ruled out. Where to look. The limits. What comes back. Because the agent knows nothing you do not write down, and it cannot ask.

The limits always say: what it may not touch; whether it may change files at all; that it starts no other agent; that it runs no command that rewrites files it did not edit itself, such as a formatter or an automatic lint fix; and how many steps it has.

- Not: "build steps 2 to 4 of the plan. Edit nothing outside the plan." The agent ran a formatter over the whole code, 118 files.
- But: the same brief plus "run no command that rewrites files you did not edit by hand".

### Size the step limit to the job
A lookup: about 10 steps. A comparison: 15 to 25. A build: up to the gate's limit, after which it reports and you tell it to go on. Say that writing up what it found comes before more searching. Because cost grows with every step, and an agent that runs out mid-search hands back nothing.

- Not: no limit named; lookups took 60 to 85 steps.
- But: "At most 25 tool calls. At 20, stop reading and write your findings."

### Ask for the answer, short, as text in its last message
Not the material it read, and not a report file. Because everything it sends back lands in your conversation and stays there, and an agent may be refused when it writes a report file.

- Not: "write your findings to a research file." Two agents were refused the write and their work was lost.
- But: "Your last message is the whole report, under 300 words, in this form: ..."

## 4. When it comes back

### A report is a claim. Check it before you repeat it or build on it
Run the tests yourself. Open the file it names. Because an agent's mistakes come back in the same sure voice as its findings.

- Not: passing on a builder's line that a secret staged and then removed is committed unseen. A reviewer showed all four cases were refused.
- But: run the four cases by hand, then report what you saw.

### Building: one agent builds, a fresh one reviews
Each brief names the standards to follow. Agents that share a working copy are each told which files are theirs and who waits for whom. Because a builder does not see its own faults, and two agents in one folder overwrite each other.

- Not: two agents in one folder, each free to edit the shared contract file.
- But: "these twelve files are the other agent's; write only new files until you get its message."

### Tell the user before you start more than one
One line: what starts, and on which model. Because the user sees the cost only afterwards unless you say it first.

- Not: five agents started silently.
- But: "Starting two read-only agents on the middle model to compare the documents with the decisions."
