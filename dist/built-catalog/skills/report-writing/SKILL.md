---
name: report-writing
description: Use when writing or editing any document, report, diagram, slide or deliverable for the people this project writes for, and when reviewing one for tells that it was machine-written. Covers banned punctuation, title and heading rules, table column headers, sentence constructions to avoid, and how to pick the register for the audience. Apply it before producing the artefact, not after.
---

# Writing style

House rules for anything that leaves this machine. Documents go to clients and
to boards, and anything that reads as machine-written costs the team
credibility. Apply these while drafting. Checking afterwards is too late, because
the structure is already wrong by then.

## Punctuation

**Never use em-dashes, en-dashes or middots.** Not in body text, not in titles,
not in table cells, not in diagram labels, not in chat. Use a comma, a full stop,
or rewrite the sentence.

A clause that wants an em-dash is usually two sentences. Make it two sentences.

Separators in a list of names or actors: comma and a space. Never a middot.

Before shipping, grep the generated artefact for these characters, not just the
source that produced it.

## Titles

**A title is the name of the thing. Nothing else.**

- "Tastify", not "How Tastify works"
- "Key", not "How to read the flow pages"
- "Salesforce push", not "Sending the official result to Salesforce"
- "Line outcomes", not "What each decision on an order line sets off"

Kill every framing construction: "How X does Y", "What X means", "Understanding
X", "X: the N things that Y", and a name followed by a dash or colon and an
explanation. If an explanation is needed it goes in the subtitle or the first
line, never in the title.

## Headings

Use the term the reader's profession already has. Do not invent a heading where a
standard one exists.

| Invented | Standard |
| --- | --- |
| Distance from the Business Requirements | Gap Analysis |
| What We Need from the Client | Outstanding Information |
| System Health | Current State |
| Remaining Work and What Blocks It | Deferred Scope |
| Prerequisites Before Build | Prerequisites |

Equally, avoid the overused boilerplate heading when a plainer one works.
"Summary" beats "Executive Summary".

If a section names N categories, outline all N. Naming three and expanding one is
a structural defect, and the reader notices immediately.

## Table column headers

A column header is a noun or a short noun phrase. Never a sentence fragment.

| Wrong | Right |
| --- | --- |
| Why it gates the work | Why it is needed |
| Why refactoring is required | Problem |
| Exposure if deferred | Risk if deferred |
| What it covers | Description |
| What it means | Description |
| What does not exist yet | What is missing |
| The business expects / The system does | Requirement / Current behaviour |

Watch for a third column that only restates the second in different words. Cut it
or make it carry something new.

## Sentence constructions to avoid

**The X-not-Y.** "Targeted refactoring, not replacement." "Showing the customer's
name rather than the client's internal one." "Delivered by configuration, not by
changing shared behaviour." State the positive. If the contrast genuinely matters,
make it a second sentence.

This covers "rather than", "instead of", ", not ", "and not". A plain factual
negative is fine: "The environment could not be rebuilt from source" is a
statement, not a rhetorical flourish.

**The rule of three.** "Seven are straightforward fixes. Five are new features.
Four conflict with how the software is built." Three parallel short sentences in a
row is the single most recognisable tell. Join two of them.

**Identical row construction.** A seven-row table where every row is
problem-then-consequence reads as generated once the reader notices. Vary it, or
accept that the table is a table and stop writing prose inside it.

**Hedges.** "mainly", "nearly", "roughly", "close to", "a bit". Either you know
the number or you say you do not.

## Register

Ask who reads it before choosing the words.

- **Board or executive.** Business language only. No table names, class names,
  endpoints or file paths. "Signed in?" not "Token valid?". Consequences in terms
  of money, risk, or who is blocked.
- **Business analyst or techno-functional.** Business language, but real
  specifics are welcome: state counts, named systems, process states. This is the
  usual audience for requirements documents.
- **Developer.** Names and paths are fine and wanted.

Getting this wrong in either direction is a failure. Writing endpoint names for a
board is as wrong as writing vague abstractions for a developer.

## Overview means overview

When asked for an overview or a high-level view, give the main path. Leave out
exception branches, error states, every individual notification, and internal
mechanics. Those belong in a separate detailed version, which is worth keeping
rather than deleting.

A good overview page is five to eight boxes. If it needs fifteen, it is not an
overview.

## Claims

Every factual claim gets verified against the source before it ships. Check the
client's current code, not the copy we were handed months ago, because they have
been working too.

Never overstate. An overstated claim that the reader can disprove destroys the
credibility of everything around it. If a mechanism exists but is applied badly,
say that, do not say it does not exist.

Use present tense for a live problem. Past tense reads as "already fixed" and
undersells it.

Where a reader could answer back with "but we have X", name X and say why it does
not count. That is the difference between a claim and an argument.

## Before shipping

- Grep for em-dash, en-dash and middot in the generated file
- Grep for "rather than", "instead of", ", not "
- Read the headings as a list on their own. Do they look like a document a
  professional in that field would produce?
- Read every table header as a list. Any sentence fragments?
- Does any section promise N things and deliver fewer?
- Is every number and claim traceable to something checked?
