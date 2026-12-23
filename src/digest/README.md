# Digest

Newsletter and reading digest. The Digest abstraction is the product model. Callers do not care which ingest product fills the digest.

**Status:** placeholder. Implementation has not started.

This abstraction is a source-tree placeholder. Codice still lists the accepted AI Biz map without Digest. Update codice before treating Digest as a locked architecture decision.

## Surfaces

- HTTP/OpenAPI
- MCP

Both surfaces talk to this abstraction.

## Adapters

| Adapter | Role |
| --- | --- |
| [`InShort/`](InShort/README.md) | First adapter. [InShort](https://github.com/Data-Biz-AI-Consultancy/InShort) stays a satellite product. AI Biz consumes it over HTTP |

## Boundaries

- Do not absorb InShort into AI Biz
- InShort publishes its own images and does not deploy from this repository
