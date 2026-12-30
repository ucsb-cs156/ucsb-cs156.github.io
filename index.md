---
layout: default
title: "CS156"
nav_order: 0
description: "Documentation for CMPSC 156 at UC Santa Barbara"
permalink: /
---

# About this document

The CS156 Docs are a guide for students in 
[CMPSC 156](https://ucsb-cs156.github.io), a software engineering course based on legacy code taught at [UC Santa Barbara](https://ucsb.edu), and designed by [Phill Conrad](https://pconrad.github.io) 

<details markdown="1">
<summary><span style="font-size: 120%; font-weight: bold">Frequently accessed articles</span></summary>

* [PR Checklist](https://ucsb-cs156.github.io/topics/pull_requests/#pr-checklist)
* [Assign your PRs](https://ucsb-cs156.github.io/topics/pull_requests/pull_requests_assigning.html#pull-requests-assigning---how-to-assign-a-pull-request)
* [Deploy your PRs](https://ucsb-cs156.github.io/topics/pull_requests/pull_requests_deployments.html#pull-requests-deployments---link-your-prs-to-a-deployment)
* [Code Review includes reviewing the Deployment](https://ucsb-cs156.github.io/topics/code_reviews/code_review_checking_deployment.html)
* [PR out of date with main](https://ucsb-cs156.github.io/topics/pull_requests/pull_requests_out_of_date_with_main.html)

</details>

## Uptime

[![ucsb-cs156 apps](https://badge.uptimerobot.com/psp/66b6313e6bead03ff6b83cc9aa194c90.svg?style=logo&theme=light)](https://stats.uptimerobot.com/cRGsgpnpFI?utm_source=status_badge&utm_medium=referral)

## Thanks

<a href="https://www.chromatic.com/"><img src="https://user-images.githubusercontent.com/321738/84662277-e3db4f80-af1b-11ea-88f5-91d67a5e59f6.png" width="153" height="30" alt="Chromatic" /></a>

We are very grateful to [Chromatic](https://www.chromatic.com/) for providing the visual testing platform that helps us review UI changes and catch visual regressions.  Read more about how we integrate Chromatic into our projects [here](https://ucsb-cs156.github.io/topics/chromatic/#what-is-chromatic).

## CS156 tech stack

<img width="704" alt="CMPSC 156 tech stack: a grid of tool logos by layer (frontend, backend, database) and purpose (application and five kinds of testing); the same tools are listed below" src="https://github.com/user-attachments/assets/85b51c71-eafd-40f8-a745-e71d7fe95316">

Image credit: Andrew Peng, 2024, Edited P. Conrad, 2024 to add Istanbul, Swagger, Storybook, Chromatic.

The same information as text:

* **Infrastructure:** GitHub, Dokku
* **Frontend, application:** React JS, Node
* **Frontend, testing:** Jest (unit), Istanbul (coverage), Stryker (mutation), Storybook and Chromatic (visual/interactive), Playwright (end-to-end)
* **Backend, application:** Spring Boot
* **Backend, testing:** JUnit 5 (unit), JaCoCo (coverage), Pitest (mutation), Swagger (visual/interactive), WireMock (end-to-end)
* **Database:** PostgreSQL (application), H2 (testing)
