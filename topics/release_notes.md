---
parent: Topics
layout: default
title: "Release Notes"
description:  "Notes that explain the changes in a new release"
---

# {{page.title}}

## {{page.description}}

At the end of the legacy code project, you will be required to submit release notes (as a team) for the work you did during the legacy code project phase.

This document describes the criteria by which these will be evaluated.


### **The Assignment: release notes for your legacy-code project**

Write release notes for everything your team merged into main this quarter. Your notes have two readers:

> * **Users and admins** of the deployed app. They want to know what changed for them.  
> * **The next developers** to inherit this codebase. That may be next quarter's team, or the course staff merging your work upstream.

Good release notes let either reader understand each change in under a minute. They also let a grader confirm each change by following one link.

Submit one Google Doc, shared so that anyone at UCSB with the link can view it. 

If you worked in two repos (e.g. dining, dining-caching-proxy) cover both in the separate documents (since these will go in different repos).

#### **Required structure**

> 1. **Header.** Team number and name, team members, repo link(s), and prod/QA deployment links.  
> 2. **Changes for users.** One entry per user-visible change, grouped by feature area, not by team member.  
> 3. **Bug fixes.** One entry per fix. Say what was broken, how a user would have noticed, and what happens now.  
> 4. **Changes for developers.** New or changed endpoints, database migrations, new dependencies, configuration or deployment steps, refactors, tests and tooling. Mark anything that breaks existing callers (e.g. changes to an API) with "**Breaking:**"  
> 5. **Known issues and incomplete work.** Anything partly done, behind a stub, or known to misbehave. Link the open issue where one exists.  
> 6. **PR summary table.** Every merged PR: number (linked), title, issue it closes (linked), and author.

#### **What every entry must include**

> * **A linked PR number**, and the issue it closes, so every claim can be traced.  
> * **What changed, in one or two sentences**, in plain language for that section's reader.  
> * **Before and after** for user-visible changes. Use two screenshots, each with a caption that says what it shows. The caption alone should make the change clear to someone who can't see the image.  
> * **Exact names** for developer changes: endpoint paths and methods, migration file names, class or component names, config keys.

#### **Quality checklist (check before you submit)**

> * Every merged PR appears in the table and in at least one entry.  
> * Nothing incomplete is described as done. Stubs, empty responses, and "to be added later" work are under Known issues.  
> * Every user-facing entry has a before/after with captions.  
> * Every breaking change and required deployment step is labelled.  
> * All links work for someone outside your team. Avoid expiring image URLs and links to your own doc.  
> * Lists are numbered correctly, no stray markdown symbols, and headings match their content: no features filed under Bugs.  
> * No filler. Cut overview and summary paragraphs that don't name a specific change.

#### **Practices that set the best notes apart**

> * **Explain decisions, not just results.** Say why you chose a design when it isn't obvious. For example: a migration that removes existing duplicates before adding a unique constraint.  
> * **Report what you found.** If you diagnosed a production problem, include a short root-cause write-up: symptom, how you investigated, cause, fix or follow-up issue.  
> * **Show quality work.** Mention mutation-coverage fixes, new tests, Storybook stories, and CI repairs, with links.  
> * **Be honest about limits.** A clear "Known issues" section counts in your favor. Overstating completeness counts against you.

## **Grading rubric**

Grade each of the five criteria A, B, C or D. Average them using A \= 4, B \= 3, C \= 2, D \= 1\. Then apply any caps and convert the result to a grade.

| Criterion | A (high quality) | B (acceptable, some flaws) | C (barely acceptable) | D (substandard) |
| :---- | :---- | :---- | :---- | :---- |
| 1\. Coverage and honesty | Every merged PR is represented. Incomplete or stubbed work is clearly marked under Known issues. | One or two PRs are missing, or "Known issues" is thin but nothing is overstated. | Several PRs are missing, or one incomplete feature is presented as done. | Large parts of the team's work are missing, or several items overstate what shipped. |
| 2\. User-facing clarity | Each user change has a plain-language explanation and a captioned before/after. Entries are grouped by feature. | Most changes have a before/after. A few entries are vague or uncaptioned. | Before/after is rare. Entries are hard to follow, or organized by team member instead of by change. | User changes are missing, or so vague that a reader can't tell what changed. |
| 3\. Developer usefulness | Endpoints, migrations, dependencies and config steps are named exactly. Breaking changes are labelled. Non-obvious design choices are explained. | Most developer changes are named. One breaking change or deployment step is unlabelled, or design choices are rarely explained. | Developer notes are generic ("updated the controller") or missing for several changes. | No developer section, or nothing a new developer could act on. |
| 4\. Traceability | Every entry links its PR, and issue where there is one. There is a complete PR summary table, and all links work for outsiders. | Most entries link PRs. The table is missing or incomplete. | PR links are sparse, so most claims can't be traced without searching the repo. | No PR links, or links are broken or private. |
| 5\. Organization and polish | Required structure is followed. No filler. Formatting is clean. Every item sits under the right heading. | Minor issues: a few formatting glitches, some padding, or an item under the wrong heading. | Several formatting problems or misfiled items, or a required section is missing. | Disorganized, many formatting artifacts, or several required sections missing. |

### **Converting to a grade**

| Average of the five criteria | Grade | Score |
| ----- | ----- | ----- |
| 3.6 to 4.0 | A | 93 to 100 |
| 2.8 to 3.5 | B | 83 to 86 |
| 1.9 to 2.7 | C | 73 to 76 |
| 1.0 to 1.8 | D | 63 to 66 |

Within a band, put the score higher when the strongest criteria are 1 (coverage) and 3 (developer usefulness). Those two matter most to the next team. 

### **Caps (apply after averaging)**

> * **Overstated completeness:** if any feature is described as done but is a stub or returns empty results, the grade is at most C.  
> * **No PR links anywhere:** the grade is at most B, however strong the rest is.  
> * **No developer section, or no user section:** the grade is at most C.  
> * **Doc not viewable by the grader:** grade "zero" until fixed.

### **Bonus recognition (can lift a B to the top of its band, or a borderline B to A)**

> * A root-cause analysis of a real production problem.  
> * Repairing main's test or mutation-coverage health, with evidence.  
> * A security or data-integrity fix that is explained clearly.

## **Instructions to the grader **

1. Grade each of the five criteria A, B, C or D. For each grade, quote or cite the specific passage that justifies it (one or two short quotes, under 15 words each). 
2. Coverage: if you can list merged PRs, compare them with the notes and name any PRs that are missing. If you can't, say so and grade coverage only on internal evidence.
3. Overstatement: look for phrases such as "will be added later", "currently returns empty", "stub", or "partially completed". If incomplete work is described as shipped outside a Known issues section, apply the C cap.
4. Images: you may not be able to see screenshots. Judge before/after evidence by the captions, and state that you did.
5. Links: spot-check at least three PR links. Report any that are broken, private, or point somewhere other than the team's repo.
6. Do not reward length. Padding and filler count against criterion 5.
7. Compute the average (A=4, B=3, C=2, D=1), apply caps, then pick a score within the band.

If possible, please produce:
- Final grade and score (e.g. "B, 85") for each submission
- A table: criterion, grade, one-sentence justification with evidence
- Caps or bonuses applied, and why
- Up to three specific, actionable fixes the team could make

