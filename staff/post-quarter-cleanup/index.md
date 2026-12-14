---
parent: Staff
layout: default
title: "Post Quarter Cleanup"
description:  "What we do when the quarter is over"
---


# {{page.title}} - {{page.description}}


TODO: Elaborate on this.

## Prompt for Claude to close issues


> When finished with that, please make a pass through every open issue that is tagged with F26.   For each one, determine whether it has already been addressed by a PR that was merged.   In cases where it has been, please do not yet close the PR, but tag it with a new tag called F26-done, and put a comment on the PR with the details of which PR closed it.   > 
>
> In cases where the PR is the one that merged all of a single f26 student team's work (e.g. a PR from a branch titled F26-xx) you can look in https://github.com/ucsb-cs156-f26 for a repo that starts with the name of this repo (e.g. proj-courses, proj-dining, proj-frontiers, proj-dining-caching-proxy or proj-happycows), and ends with the name of the team (e.g. f26-04).   You should be able to locate a matching closed issue to the F26 issue, and then use that to locate a specfiic PR or PRs in the student team repo; when you can make these linkages, add that to the comments.
