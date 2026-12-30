# Linear adapter

First Tasks adapter. Talks to the Linear API and pulls tickets into the Tasks model.

**Status:** LATER placeholder. Implementation has not started.

This adapter sits behind the [Tasks](../README.md) abstraction. Linear stays a named tool. Callers talk to Tasks. They do not talk to Linear as the product model.

A 2026-12-30 Plane Community evaluation is why this adapter comes first: that edition does not include Plane's Linear importer. AI Biz pulls tickets through Linear's API. See [RFC 0007](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0007-ai-biz-tasks-linear-plane.md).

[Plane](https://github.com/makeplane/plane) stays a project-management reference. Later borrowing of Plane code or UI stays [OD-18](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md).
