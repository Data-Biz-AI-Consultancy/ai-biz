# Tasks

Linear/JIRA-like project management. The Tasks abstraction is the product model.

**Status:** LATER placeholder. Implementation waits until the owner asks.

Tasks sits in [Tasks & Project Management](../README.md).

Macro inspiration: [Macro Tasks](https://docs.macro.com/product/tasks). Conversations and email can become linked tasks.

## Inspiration

[Plane](https://github.com/makeplane/plane) is the project-management inspiration. [Glideship](https://github.com/mickyarun/glideship) is the AI-native project-management inspiration. Callers still talk to the Tasks abstraction.

A 2026-12-30 local run of Plane Community Edition found that Plane's Linear importer is not on that edition. Linear API ticket pull is the proposed first Tasks adapter. Later borrowing of Plane code or UI stays [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md). See [RFC 0007](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0007-ai-biz-tasks-linear-plane.md).

Tasks are part of the AI Biz aggregator. Linear sits behind this abstraction as the first adapter. JIRA and similar tools stay later adapter candidates.

## Surfaces

- HTTP/OpenAPI
- MCP

## Adapters

| Adapter | Role |
| --- | --- |
| [`linear/`](linear/README.md) | First adapter. Linear API ticket pull |

JIRA and similar trackers stay later adapter candidates.
