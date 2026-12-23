# Marketing

Content and channel publishing. The Marketing abstraction is the product model. Callers do not care whether a post goes through Buffer or another channel.

**Status:** v1 placeholder. Implementation has not started.

CGE is the middle layer. Channel adapters sit behind CGE. CGE stays inside Regia. See [ADR 0006](https://github.com/Data-Biz-AI-Consultancy/codice/blob/main/adr/0006-nexus-operator-monolith.md).

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| [`cge/`](cge/README.md) | First adapter. CGE as the marketing middle layer. Buffer is the first channel behind CGE |

AI Biz is the operator surface. It does not absorb CGE or Buffer.
