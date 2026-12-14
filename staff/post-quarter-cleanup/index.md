---
parent: Staff
layout: default
title: "Post Quarter Cleanup"
description:  "What we do when the quarter is over"
---


# {{page.title}} - {{page.description}}

When the quarter is done, there are a few steps to get things cleaned up and ready to start preparing for the next time the course is offered.

Here's a summary:
1. **Merge the best team's PR** For each project where multiple teams worked in independent repos, choose which one to merge into the legacy repo.  This is typically done using the feedback from the evaluation process done in the last week of the course and finals week.  Merge those PRs.
2. **Cherry pick and merge from other teams' work**.  Do an analysis of any work in the other teams' repos that can be cherry-picked and added to the legacy code repo.   Merge these PRs.
3. **Close Issues that are now finished**.  Do an analysis of which issues have been completed, and tag and close these issues.
4. **Set up next quarter's issues**. Identify which issues should be carried forward to the next term, and tag these for the next term.

## Cherry pick and merge from other teams

Here's an AI prompt for this:

> For the f26 quarter, three student teams took on issues from the backlog in their own team repos: 
>
> * ucsb-cs156-f26/proj-happycows-f26-13
> * ucsb-cs156-f26/proj-happycows-f26-14
> * ucsb-cs156-f26/proj-happycows-f26-15
> 
> The one that was merged into main was the work from f26-13.    However, there may have been valuable work in the other teams PRs too.   What I would like to ask you to do is go through the work from the other two teams and see if there is anything there that is not already addressed in the main branch now that the f26-13 work has been merged.
> 
> In cases where there is, devise a strategy for bringing that work into the repo.  Identify which issue it addresses, and if that issue already exists, add your comments to that issue.  If that issue is already marked with f26-done, remove that tag so that we don't prematurely close the issue. Otherwise, create a new issue.
> 
> Where it is possible to cherry-pick commits from the original repos so to preserve the metadata of the student contributions, please do so.  Where it is not possible, make new commits, but credit the original team by their team name (e.g. f26-14), the original author(s) by their Github ids, and reference the PR and/or issue in the team repo (e.g. ucsb-cs156-f26/proj-happycows-f26-14) with clickable links.
> 
> Then, make a tracking issue that lists all of these issues, with a suggested order for working on them that can be passed to an AI Agent to complete the work.

## Close issues that are now finished

Here's an AI prompt for this:

> Please make a pass through every open issue that is tagged with F26.   For each one, determine whether it has already been addressed by a PR that was merged.   In cases where it has been, please do not yet close the PR, but tag it with a new tag called F26-done, and put a comment on the PR with the details of which PR closed it.   > 
>
> In cases where the PR is the one that merged all of a single f26 student team's work (e.g. a PR from a branch titled F26-xx) you can look in https://github.com/ucsb-cs156-f26 for a repo that starts with the name of this repo (e.g. proj-courses, proj-dining, proj-frontiers, proj-dining-caching-proxy or proj-happycows), and ends with the name of the team (e.g. f26-04).   You should be able to locate a matching closed issue to the F26 issue, and then use that to locate a specfiic PR or PRs in the student team repo; when you can make these linkages, add that to the comments.
