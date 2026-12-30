# InShort adapter

First Newsletters adapter. Talks to [InShort](https://github.com/Data-Biz-AI-Consultancy/InShort) over HTTP.

**Status:** NEXT placeholder. Implementation has not started.

InShort is the agent-first newsletter ingest product: sources, articles, and preference triage. This adapter sits behind the [Newsletters](../README.md) abstraction.

[Horizon](https://github.com/Thysrael/Horizon) is the InShort product-direction study. See [RFC 0006](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/rfc/0006-inshort-horizon-reference.md). The adapter contract does not change while [OD-17](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/docs/open-decisions.md) stays open.

Callers talk to Newsletters. They do not talk to InShort as the product model.
