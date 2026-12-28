---
title: Tasks
---

# Tasks

Linear/JIRA-like project management. The Tasks abstraction is the product model.

**Status:** LATER planned. Implementation waits until the owner asks. Tasks sits in Tasks & Project Management.

Macro inspiration: [Macro Tasks](https://docs.macro.com/product/tasks). Conversations and email can become linked tasks.

## Inspiration

Tasks & Project Management takes inspiration from two open-source project tools. [Plane](https://github.com/makeplane/plane) is the project-management inspiration: work items, cycles, modules, views, and pages. [Glideship](https://github.com/mickyarun/glideship) is the AI-native project-management inspiration: agents draft specs, plans, and estimates, and humans review and approve. Callers still talk to the Tasks abstraction.

Tasks are part of the AI Biz aggregator. Linear, JIRA, and similar tools sit behind this abstraction when adapters land.

## Surfaces

- HTTP/OpenAPI
- MCP

## Adapters

Adapter inventory is later work. Named tools stay in nested folders behind this abstraction. Linear and JIRA are later adapter candidates.

Source tree: [`src/projects/tasks/`](https://github.com/Data-Biz-AI-Consultancy/ai-biz/tree/main/src/projects/tasks).
