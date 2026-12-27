---
name: existing-work
description: How to bring the work a project had before its harness into Backlog.md, such as plans, specs, to-do lists, audits, notes and the saved memory of agents. Use for the task "Bring in the existing work", or when the user asks to sort old documents, plans or notes into the backlog.
---

# Existing work

The goal: a person or an agent who opens the project tomorrow learns from the backlog what is true, what was decided and what is still open. They need no old file to know it.

You do the reading and the judging. The user decides. **Change nothing until the user has agreed to it, in step 5.**

## 1. Find everything

List the files from the project itself, for example with `git ls-files`. A list from memory misses what nobody remembers.

- **Documents:** text files, office files and PDFs, wherever they lie: plans, specs, audits, designs, decision records, release notes.
- **To-do lists:** checklists, `TODO` and `FIXME` comments in the code, open issues on the git host when you can read them.
- **Instructions for agents:** rules files of any agent or editor, and skills or prompts the project keeps.
- **Saved memory:** what you yourself have saved about this project. Other agents keep theirs elsewhere, often under the name the folder had at the time.

Leave out installed packages, other people's code, and files a build or a script made.

Then tell the user how many items of each kind there are, and ask in one message:

- Which other agents worked on this project?
- Did the folder ever have another name or place?
- Is there anything outside the folder, such as notes, a wiki or a board?

## 2. Read and check each item

Read each item in full. Take every statement in it as a claim, because old plans describe things that were never built, and a ticked box or the word "pending" may be long out of date.

Check each claim that will be kept against the code and the project's history:

- Was it built? Name the file or the commit that shows it.
- Is it still true? Look at the code as it is now. The date of a document proves nothing.
- Is it still open? Look for a later fix before you call a finding open.

A claim you cannot check stays marked as not checked, with the reason.

## 3. Give each item one place, or several

| What it holds | Its place |
|---|---|
| How something works or is meant to work now, and it is true | A current document. Join those on one subject into one. |
| Finished work, or what was found or said on a date: a plan that was carried out, an audit, research | A record, with its text as it was. |
| A choice that still holds, with its reason | A decision. |
| Work that is still open | A task. Join small findings that one change would fix, and name the document they came from. |
| A rule every agent must follow here | The project's own part of its rules file. |
| A file that people or tools read where it is, such as the readme, a license or a settings file | It stays. |
| Wrong, double, or of no use to anyone | Left out, with the reason. |

One item often has several places: an audit becomes a record, and its open findings become tasks.

- **When two items disagree,** the code shows how it is, and the user's latest decision says how it should be. When neither settles it, ask the user.
- **Write no overview of the code.** An agent reads the code itself, and a copy goes out of date.
- **Copy no password or key into the backlog.** Tell the user where you found it.

## 4. Show the user the whole list

Work in groups of one kind, such as the plans or the open findings. For each group, show a table with these columns: item, place, reason, evidence.

- Save the full list on the task before you show it, so that the next session can go on from there.
- Show one group at a time and wait for the answer. Only a plain yes counts for that group.
- List apart what you would remove, because removing needs its own yes.
- Ask only what the project cannot tell you, such as whether an old plan is still wanted.

## 5. Bring in what the user agreed to

- One group at a time, each in a commit of its own.
- Search the backlog before you create anything, so that nothing is in it twice.
- Create documents, decisions and tasks with Backlog.md's commands. Records go in the folder `records` of its documents.
- Start a record with one line that gives its old path and its date. Leave the rest of its text as it was.
- After a file has moved, correct the links and paths that pointed to it.
- Remove an original only after the user's yes to that. Never change or delete memory outside the project, since it belongs to the user or to another agent.

## 6. Check the result

- Every item of step 1 has its place. Count both lists and compare.
- Search the backlog for three subjects of the project. Each search leads to one current answer.
- The document Index says what each folder is for. Setup leaves "not described yet" where it could not tell, so write those lines.
- The list of current documents holds nothing that is out of date.

Tick each criterion of the task with its proof, then close the task.
