---
parent: Chromatic
grand_parent: Topics
layout: default
title: "Chromatic: Pull Requests"
description:  "When to run Chromatic on your PR, how to start it, and what the label means"
---

# {{page.title}} - {{page.description}}

If your PR changes the frontend, **you** start Chromatic. It does not start by itself.

* Run it **once when the PR is ready for code review**.
* Run it **again if the frontend changes after that**, for example because of a code review.

This applies to every repo that has the file `.github/workflows/54-storybook-pr.yml`. Older repos, such as the team repos of Fall 2026, don't have that file. In those, Chromatic runs on every push, and you don't need to start it.

## Why there are two Storybooks

Your repo's Github Pages site has a row for each PR, with links to two versions of its [Storybook](/topics/storybook):

| | Storybook | Chromatic |
|-|-----------|-----------|
| What it is for | Looking at your components | Finding out what looks *different* from before |
| When it is updated | On every push | When you start it |
| Workflow | `54-storybook-pr` | `55-chromatic-pr` |

Chromatic takes a picture of every story that your change can affect, and compares it with the picture from the main branch. This finds mistakes that tests don't, such as a button that moved on a page that you never meant to change.

Each picture (a *snapshot*) counts against a monthly quota that the whole course shares. That is why Chromatic does not run on every push.

## How to run Chromatic on your PR

1. Push all of your commits, and wait until the other checks on the PR are green.
2. In your repo on Github, click the **Actions** tab.
3. In the list at the left, click the workflow that starts with **55-chromatic-pr**.
4. Click **Run workflow**. A small form opens.
5. Under **Use workflow from**, choose **the branch of your PR**, not `main`.
6. Leave **Force rebuild** unchecked.
7. Click the green **Run workflow** button.

When the run is finished, the PR has a check with `Chromatic` and your PR number in its name, and the links to Chromatic on the Github Pages site work.

If you chose `main` by mistake, the run stops with an error before it takes any pictures. Start it again with the right branch.

## What to do with the result

**If nothing looks different**, you are done. When your change can't affect any story, Chromatic takes no pictures at all, and its links lead to the Storybook of the main branch. That is fine.

**If something looks different**, the check `UI Tests` on the PR stays yellow until somebody has looked at the changes:

* If a change is what you wanted, accept it.
* If it is not, deny it, fix your code, push, and run Chromatic again.

The page about the [yellow circle](/topics/chromatic/chromatic_yellow_circle.html) shows the steps, with screenshots.

## The label "Chromatic Has Run"

A PR gets the label **Chromatic Has Run** by itself, the first time that Chromatic has run on it. You don't need to add it or remove it.

The label says that Chromatic has run **at least once**. It stays when you push more commits, so it does **not** say that Chromatic has run on your newest commit. To find that out, look at the list of checks on the PR: if there is no check with `Chromatic` in its name, Chromatic has not run on the newest commit.

## If you are reviewing a PR

If the PR changes anything in the `frontend` folder:

1. Look for the label. If it is missing, ask the author to run Chromatic.
2. Look at the checks. If Chromatic has not run on the newest commit, and the frontend has changed since it last ran, ask the author to run it again.
3. Look at the differences that Chromatic found. Are they what the PR says it changes?

## After the merge

Chromatic runs on the main branch by itself after every merge that changes the frontend (workflow `53-chromatic-main-branch`). You don't need to do anything for that.
