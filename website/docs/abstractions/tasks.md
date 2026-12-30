---
title: Tasks
---

# Tasks

Linear/JIRA-like project management. The Tasks abstraction is the product model.

**Status:** LATER planned. Implementation waits until the owner asks. Tasks sits in Tasks & Project Management.

Macro inspiration: [Macro Tasks](https://docs.macro.com/product/tasks). Conversations and email can become linked tasks.

## Inspiration

Tasks & Project Management takes inspiration from two open-source project tools. [Plane](https://github.com/makeplane/plane) is the project-management inspiration: work items, cycles, modules, views, and pages. [Glideship](https://github.com/mickyarun/glideship) is the AI-native project-management inspiration: agents draft specs, plans, and estimates, and humans review and approve. Callers still talk to the Tasks abstraction.

A 2026-12-30 local run of Plane Community Edition showed that Plane's Linear importer is a Cloud and Commercial Edition feature. For AI Biz, the important Tasks work is Linear integration through the API so the adapter can pull tickets. Later borrowing of Plane code or UI stays open in [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [RFC 0007](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0007-ai-biz-tasks-linear-plane.md).

Tasks are part of the AI Biz aggregator. Linear sits behind this abstraction as the first adapter when Tasks lands. JIRA and similar tools stay later adapter candidates.

## Surfaces

- HTTP/OpenAPI
- MCP

## Adapters

| Adapter | Role |
| --- | --- |
| Linear | First adapter. Talks to the Linear API and pulls tickets into the Tasks model |

JIRA and similar trackers stay later adapter candidates. Named tools stay in nested folders behind this abstraction.

## Boundaries

- Do not treat Linear as the product model
- Do not absorb Plane into AI Biz or run Plane as the Tasks product
- Plane is AGPL-3.0. A later code or UI borrow needs a license review

Source tree: [`src/projects/tasks/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/projects/tasks).
